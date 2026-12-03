import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { randomUUID } from 'node:crypto';
import * as core from './public/core.js';

// A small DOM/storage harness tests the client data flow. It is not a browser or visual test.
const code = (await readFile(new URL('./public/app.js', import.meta.url), 'utf8')).replace(/^import[^\n]+\n/, 'const {sentences,normalize,blanks,isCorrect,status}=core;\n');
function harness(fetcher) {
  const nodes = { '#app': { innerHTML: '' }, '#toast': { textContent: '', style: {} }, '#difficulty': { value: '기본' }, '#format': { value: '객관식' } };
  Object.values(nodes).forEach(node => node.addEventListener = () => {});
  const saved = new Map();
  const context = vm.createContext({ core, crypto: { randomUUID }, console, AbortSignal, setTimeout, clearTimeout, Blob, URL,
    confirm: () => true,
    window: { scrollTo() {}, addEventListener() {} },
    document: { querySelector: s => nodes[s] || null, querySelectorAll: () => [] },
    localStorage: { getItem: k => saved.get(k) || null, setItem: (k,v) => saved.set(k,v) },
    fetch: fetcher
  });
  vm.runInContext(code, context);
  return { run: s => vm.runInContext(s, context), saved, nodes };
}
const q = { type: 'mc', prompt: '작은 습관에 관한 내용은?', options: ['큰 변화를 만든다', '아무 효과가 없다', '반복이 필요 없다', '항상 해롭다'], answer: 0, evidence: 'Small habits can make a big difference in our lives.', explanation: '첫 문장에서 직접 설명한다.' };
const ready = () => new Response(JSON.stringify({ ready: true }));

test('generated sets and partial answers survive tab resets and reload of local records', async () => {
  const h = harness(async (url) => url.includes('/status') ? ready() : new Response(JSON.stringify({ questions: [q] })));
  h.run("data.passages.push(newPassage(demo));open(data.passages[0].id);tab='문제 연습';");
  await h.run('generate()');
  h.run("answers[0]='0';stashQuiz();reset();restoreQuiz();");
  assert.equal(h.run('quiz.questions.length'), 1); assert.equal(h.run('answers[0]'), '0');
  const record = JSON.parse(h.saved.get('passage-lab-v1')).passages[0];
  assert.equal(record.sets.length, 1); assert.equal(record.draft.answers[0], '0');
});
test('retry retains original history and resolves all outstanding errors in the same set', async () => {
  const h = harness(async url => url.includes('/status') ? ready() : new Response(JSON.stringify({ questions: [q] })));
  h.run("data.passages.push(newPassage(demo));open(data.passages[0].id);tab='문제 연습';");
  await h.run('generate()'); h.run("answers[0]='1';"); await h.run('submitQuiz()');
  assert.equal(h.run('status(p())'), '복습 필요');
  h.run("retry(current+':'+p().attempts[0].id);answers[0]='0';"); await h.run('submitQuiz()');
  assert.equal(h.run('p().attempts.length'), 2);
  assert.equal(h.run('p().attempts[0].results[0].state'), 'wrong');
  assert.equal(h.run('p().attempts[0].resolved'), true);
  assert.notEqual(h.run('status(p())'), '복습 필요');
});
test('AI failure preserves existing generated sets and submitted history', async () => {
  let failing = false;
  const h = harness(async url => url.includes('/status') ? ready() : failing ? new Response(JSON.stringify({ error: '요청 한도 초과' }), { status: 429 }) : new Response(JSON.stringify({ questions: [q] })));
  h.run("data.passages.push(newPassage(demo));open(data.passages[0].id);tab='문제 연습';");
  await h.run('generate()'); h.run("answers[0]='0';"); await h.run('submitQuiz()');
  const previous = h.saved.get('passage-lab-v1'); failing = true; h.run('reset()'); await h.run('generate()');
  assert.equal(h.saved.get('passage-lab-v1'), previous);
  assert.match(h.nodes['#toast'].textContent, /한도/);
});
test('static HTML returned for a missing AI route produces a useful error', async () => {
  const h = harness(async () => new Response('<html>Not Found</html>', { status: 404 }));
  h.run('data.passages.push(newPassage(demo));open(data.passages[0].id);');
  await assert.rejects(h.run("ai('analyze')"), /AI 서버 경로/);
});
