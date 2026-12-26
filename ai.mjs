const stop=new Set('how long is are a an what when does do did for to the can my much please tell me'.split(' '))
const words=s=>(s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!stop.has(w))
const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0)
export function rank(question,docs,vectors){
  const query=[...new Set(words(question))]
  const avg=docs.reduce((n,d)=>n+d.terms.length,0)/docs.length||1
  const scored=docs.map((doc,i)=>{
    let bm=0
    for(const term of query){
      const df=docs.filter(d=>d.terms.includes(term)).length
      const tf=doc.terms.filter(w=>w===term).length
      const idf=Math.log(1+(docs.length-df+0.5)/(df+0.5))
      bm+=idf*tf*2.2/(tf+1.2*(0.25+0.75*doc.terms.length/avg))
    }
    const cosine=dot(vectors[0],vectors[i+1])
    return {...doc,bm,cosine,score:0.65*cosine+0.35*bm/(1+bm)}
  })
  return scored.sort((a,b)=>b.score-a.score)
}
export async function run(input,api){
  const [q,...lines]=input.trim().split(/\r?\n/)
  const docs=lines.map((text,i)=>({text,n:i+2,terms:words(text)})).filter(d=>d.text.trim())
  if(!words(q).length||!docs.length||docs.length>20||q.length>250||docs.some(d=>d.text.length>600))
    throw Error('Enter a specific question (250 characters max) and 1–20 passages of up to 600 characters each.')
  const vectors=await api.embed([q,...docs.map(d=>d.text)])
  const trace=[]
  const candidates=new Map()
  const duration=/how long|duration/i.test(q)
  const unit=/\b\d+[- ](?:day|week|month|year|hour|minute|second)s?\b/i
  const rewrite=words(q).join(' ')+(duration?' duration lasts days weeks':' facts details')
  for(const search of [q,rewrite]){
    if(search!==q) vectors[0]=(await api.embed([search]))[0]
    const ranked=rank(search,docs,vectors)
    trace.push('Search · '+search)
    const supported=[]
    for(const d of ranked.slice(0,3)){
      trace.push('Line '+d.n+' · BM25 '+d.bm.toFixed(2)+' · cosine '+d.cosine.toFixed(2))
      if(d.cosine<0.34 || (duration&&!unit.test(d.text))) continue
      // Keep only direct subject + duration statements. Do not guess across clauses.
      if(duration && d.cosine>=0.5 && words(q).length===1){
        const direct=/^\s*(?:the |a )?(?:free )?([a-z]+) (?:lasts|runs for|is) (\d+ (?:days?|hours?|weeks?|months?|years?))(?: long)?[.!]?\s*$/i.exec(d.text)
        if(direct && direct[1].toLowerCase()!==words(q)[0]) continue
        if(direct) candidates.set(d.n,{answer:direct[2],d})
      }
      const prompt='Passage: Accounts cost $5.\nQuestion: What does an account cost?\nAnswer: $5\nPassage: The gym is closed.\nQuestion: What does an account cost?\nAnswer: UNKNOWN\nPassage: '+d.text+'\nQuestion: '+q+'\nAnswer:'
      const answer=(await api.generate(prompt,16)).text.replace(/[.!]+$/,'').trim()
      const pos=d.text.toLowerCase().indexOf(answer.toLowerCase())
      if(answer.length<2||pos<0||/^unknown$/i.test(answer)||(duration&&!unit.test(answer))) continue
      if(/[\p{L}\p{N}]/u.test(d.text[pos-1]||'')||/[\p{L}\p{N}]/u.test(d.text[pos+answer.length]||'')) continue
      supported.push({answer,d})
    }
    if(supported.length){
      const conflict=new Set(supported.map(s=>s.answer.toLowerCase())).size>1
      return {title:conflict?'Different answers · review sources':'Cited answer',
        meta:search===q?'First retrieval':'Recovered after query rewrite',
        body:supported.map(({answer,d})=>answer+'\nLine '+d.n+' · “'+d.text+'”').join('\n\n')+'\n\n'+trace.join('\n')}
    }
  }
  if(candidates.size===1){
    const [{answer,d}]=candidates.values()
    return {title:'Cited duration',meta:'Direct quote after two inconclusive model searches',
      body:answer+'\nLine '+d.n+' · “'+d.text+'”\n\n'+trace.join('\n')}
  }
  return {title:'Insufficient evidence',meta:'Two searches · no verified quote',
    body:'Not found in the source documents.\n\n'+trace.join('\n')}
}
