import test from 'node:test';
import assert from 'node:assert/strict';
import { api } from './api.js';
import { vercelHandler } from './server/vercel.js';

const text = 'Small habits can make a big difference in our lives. We should focus on taking one small step at a time.';
const key = { OPENAI_API_KEY: 'test-only-placeholder' };
const payload = (action, extra = {}) => ({ action, text, grade: '고1', ...extra });
const request = body => new Request('https://example.test/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://example.test' }, body: JSON.stringify(body) });
const upstream = output => async () => new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(output) } }] }));
const question = { type: 'mc', prompt: '지문이 권하는 행동은?', options: ['작게 시작하기', '모두 포기하기', '한꺼번에 바꾸기', '독서 멈추기'], answer: 0, evidence: 'We should focus on taking one small step at a time.', explanation: '작은 단계에 집중하라고 했다. 나머지 선지는 근거가 없다.' };

test('status distinguishes a deployed route from an absent server key without leaking secrets', async () => {
  const r = await api(new Request('https://example.test/api/status'), key);
  const result = await r.json();
  assert.equal(result.ready, true); assert.equal(result.version, '2.0');
  assert(!JSON.stringify(result).includes(key.OPENAI_API_KEY));
});
test('Vercel status adapter returns the actual API JSON rather than static HTML', async () => {
  let body; const headers = {};
  const res = { setHeader: (k,v) => headers[k] = v, end: b => body = b };
  await vercelHandler('/api/status', {})({ method: 'GET', headers: { host: 'example.test' } }, res);
  assert.equal(res.statusCode, 200); assert.equal(JSON.parse(body).ready, false); assert.match(headers['content-type'], /json/);
});
test('Vercel handles a parsed POST body and forwards only the server-side key', async () => {
  let sent; let body;
  const fetcher = async (url, options) => { sent = options; return upstream({ questions: [question] })(); };
  const res = { setHeader() {}, end: b => body = b };
  await vercelHandler('/api/ai', key, fetcher)({ method: 'POST', headers: { host: 'example.test', origin: 'https://example.test' }, body: payload('quiz', { format: '객관식', difficulty: '기본' }) }, res);
  assert.equal(res.statusCode, 200); assert.equal(JSON.parse(body).questions[0].answer, 0);
  assert.equal(sent.headers.Authorization, 'Bearer '+key.OPENAI_API_KEY);
});
test('analysis preserves sentences and drops invented chunk boundaries and vocabulary', async () => {
  const output = { sentences: [
    { translation: '작은 습관은 큰 차이를 만든다.', grammar: 'Small habits가 주어이다.', chunks: ['Invented sentence.'], words: [{ word: 'habits', meaning: '습관' }, { word: 'invented', meaning: '가짜' }] },
    { translation: '한 번에 한 걸음에 집중해야 한다.', grammar: 'should 뒤 동사원형', chunks: ['We should focus', 'on taking one small step at a time.'], words: [] }
  ] };
  const r = await api(request(payload('analyze')), key, upstream(output)); const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.sentences[0].words.length, 1); assert.equal(j.sentences[0].chunks[0], text.split('. ')[0]+'.');
});
test('quiz rejects fabricated evidence and wrong selected question format', async () => {
  for (const q of [{ ...question, evidence: 'Students must sleep early.' }, { ...question, type: 'open', answer: 'Start small.' }]) {
    const r = await api(request(payload('quiz', { format: '객관식', difficulty: '기본' })), key, upstream({ questions: [q] }));
    assert.equal(r.status, 502); assert.equal((await r.json()).code, 'AI_INVALID_OUTPUT');
  }
});
test('mixed practice accepts multiple choice and open-ended answers together', async () => {
  const q = { ...question, type: 'open', answer: 'We should take one small step at a time.' }; delete q.options;
  const r = await api(request(payload('quiz', { format: '혼합', difficulty: '심화' })), key, upstream({ questions: [question, q] }));
  assert.equal(r.status, 200); assert.equal((await r.json()).questions.length, 2);
});
test('pre-submission questions omit answer keys from the upstream context', async () => {
  let sent;
  const f = async (url, options) => { sent = JSON.parse(options.body); return upstream({ answer: '작은 변화에 관한 문장을 살펴보세요.', evidence: question.evidence })(); };
  const r = await api(request(payload('chat', { question: '힌트를 줘', submitted: false, quiz: [question] })), key, f);
  const context = JSON.parse(sent.messages[1].content);
  assert.equal(r.status, 200); assert(!('answer' in context.quiz[0])); assert(!('explanation' in context.quiz[0]));
});
test('open-ended grading supports correct, wrong and uncertain review states', async () => {
  for (const state of ['correct', 'wrong', 'review']) {
    const r = await api(request(payload('grade', { question, answer: 'A small step.' })), key, upstream({ state, feedback: '의미·문법·조건을 검토했습니다.' }));
    assert.equal((await r.json()).state, state);
  }
});
test('authentication and rate errors are actionable and do not return provider error bodies', async () => {
  for (const [status, code] of [[401, 'AI_AUTH_ERROR'], [429, 'AI_LIMIT']]) {
    const r = await api(request(payload('analyze')), key, async () => new Response('provider-secret-error', { status }));
    const j = await r.json(); assert.equal(j.code, code); assert(!JSON.stringify(j).includes('provider-secret-error'));
  }
});
test('bad inputs and cross-origin requests never reach the paid upstream', async () => {
  const never = () => { throw Error('Unexpected upstream request'); };
  const invalid = await api(request(payload('quiz', { format: 'unknown' })), key, never); assert.equal(invalid.status, 400);
  const foreign = new Request('https://example.test/api/ai', { method: 'POST', headers: { Origin: 'https://other.test' } });
  assert.equal((await api(foreign, key, never)).status, 403);
});
