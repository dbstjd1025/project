export const sentences=t=>t.match(/[^.!?]+[.!?]+(?:["']|\s|$)|[^.!?]+$/g)?.map(s=>s.trim()).filter(Boolean)||[t];
export const normalize=t=>t.trim().replace(/\s+/g,' ').replace(/^[A-Z]/,s=>s.toLowerCase()).replace(/\.$/,'');
export function blanks(s,level){let words=s.split(/\s+/);return words.map((w,i)=>({word:w,hidden:level===3||i%4===1||(level>=1&&i%4===3)||(level>=2&&i%4===0)}));}
export const isCorrect=(a,b)=>normalize(a)===normalize(b);
export function status(p){if(p.attempts.some(a=>a.version===p.version&&a.results.some(r=>r.state==='wrong')&&!a.resolved))return '복습 필요';return p.complete?'학습 완료':p.started?'학습 중':'학습 전';}
