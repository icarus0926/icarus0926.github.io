'use strict'
// Original three-choice and dialogue questions, entirely in memory. Keep the
// option IDs for changing interface language without drawing another question.
function createLocalQuiz(words, questions, random = () => Math.random()) {
  const themed = Object.values(words).filter(w => w.topic)
  const languages = ['cn', 'tw', 'en']
  const check = (ok, message = '请检查输入') => { if (!ok) throw Error(message) }
  return function question({id, lang, qid, mode}) {
    const w = Object.hasOwn(words, id) ? words[id] : null
    check(w && languages.includes(lang))
    const q = Object.hasOwn(questions, qid) ? questions[qid] : null
    if (q) {
      check(q.word === id)
      return { mode:'dialogue', prompt:q[lang], choices:q.options, correct:q.right,
        why:q[{cn:'why', tw:'whyTw', en:'whyEn'}[lang]] }
    }
    check(['meaning','tone','listen','recall'].includes(mode))
    if (!w[lang] && mode !== 'listen') mode = 'tone'
    const k = mode === 'meaning' ? lang : mode === 'tone' ? 'jp' : 'yue'
    const prompt = mode === 'listen' ? '' : mode === 'recall' ? w[lang] : w.yue
    const answer = w[k], choices = [answer], picked = new Map([[answer,w.id]])
    check(answer, '此题暂缺读音')
    if (mode === 'tone') {
      const other = globalThis.CGReview36?.tones(w) ?? ['1','2','3','4','5','6'].filter(x => !answer.endsWith(x))
      check(other.length >= 2, '此题暂缺可用的声调选项')
      for (const tone of other.sort(() => random() - .5).slice(0,2)) choices.push(answer.slice(0,-1) + tone)
    } else {
      const pool = themed.filter(v => v.topic === w.topic)
      const candidates = pool.length > 4 ? pool : themed
      const offset = Math.floor(random() * candidates.length)
      for (let j = 0; j < candidates.length && choices.length < 3; j++) {
        const v = candidates[(j+offset) % candidates.length]
        const same = (a,b) => a.trim().normalize('NFKC').toLowerCase() === b.trim().normalize('NFKC').toLowerCase()
        if (v.yue !== w.yue && v.jp !== w.jp && v[k] && languages.every(code => v[code] && [...picked.values()].every(i=>!same(words[i][code]||'', v[code]))) && !choices.some(c => same(c,v[k]))) {
          choices.push(v[k])
          picked.set(v[k], v.id)
        }
      }
    }
    check(choices.length === 3)
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(random() * (i+1))
      ;[choices[i],choices[j]] = [choices[j],choices[i]]
    }
    return { mode, prompt, choices, ...(mode === 'tone' ? {} : {choiceIds:choices.map(t => picked.get(t))}),
      correct:choices.indexOf(answer), why:'' }
  }
}
