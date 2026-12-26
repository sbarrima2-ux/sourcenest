function analyze(input) {
  const [question,...lines]=input.split(/\r?\n/)
  const stop=new Set('what which is a the an to are by in of on how long does do can i for when where my'.split(' '))
  const words=s=>(s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!stop.has(w))
  const query=[...new Set(words(question))]
  if(!query.length || !lines.some(s=>s.trim())) throw Error('Add a specific question and at least one passage.')
  const ranked=lines.map((line,i)=>{
    const terms=new Set(words(line))
    return {line,n:i+2,hits:query.filter(w=>terms.has(w)).length}
  }).sort((a,b)=>b.hits-a.hits)
  const best=ranked[0], found=best.hits===query.length
  return {status:found?'Matching passage':'Insufficient evidence',
    details:[best.hits+' / '+query.length+(query.length===1?' keyword':' keywords'),lines.length+(lines.length===1?' passage':' passages')],
    output:found?'Line '+best.n+'\n\n“'+best.line+'”':'Not found in the source documents.'}
}

if (typeof module !== 'undefined') module.exports = analyze
