function analyze(input) {
  const [question,...lines]=input.split(/\r?\n/)
  const stop=new Set('what which is a the an to are by in of on how does do can i for when where my'.split(' '))
  const duration=/\bhow long\b/i.test(question)
  const words=s=>(s.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(w=>!stop.has(w))
  const query=[...new Set(words(question.replace(/\bhow long\b/ig,'')))]
  if(!query.length || !lines.some(s=>s.trim())) throw Error('Add a specific question and at least one passage.')
  const unit=/\b(?:\d+(?:\.\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirty)[ -]+(?:seconds?|minutes?|hours?|days?|weeks?|months?|years?)\b/i
  const ranked=lines.map((line,i)=>{
    const terms=new Set(words(line))
    return {line,n:i+2,hits:query.filter(w=>terms.has(w)).length}
  }).filter(r=>r.line.trim()).sort((a,b)=>b.hits-a.hits)
  const full=ranked.filter(r=>r.hits===query.length && (!duration||unit.test(r.line)))
  const details=[ranked[0].hits+' / '+query.length+(query.length===1?' keyword':' keywords'),full.length+' qualifying']
  if(!full.length) return {status:'Insufficient evidence',details,output:'Not found in the source documents.'+
    (duration?'\nA duration and all keywords must appear together.':'')}
  if(full.length>3) details.push('Showing first 3')
  return {status:full.length===1?'Matching passage':'Compare passages',details,
    output:full.slice(0,3).map(r=>'Line '+r.n+'\n“'+r.line+'”').join('\n\n')}
}

if (typeof module !== 'undefined') module.exports = analyze
