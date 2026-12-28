import assert from 'node:assert/strict'
import {run} from './ai.mjs'
const input='How long is the trial?\nTrial lasts 14 days.'
const api={embed:async xs=>xs.map(()=>[1,0]),generate:async()=>({text:'4 days'})}
const corrected=await run(input,api)
assert.equal(corrected.title,'Cited duration')
assert.match(corrected.body,/^14 days/)
assert.equal((await run('How long is the trial?\nShipping lasts 14 days.',api)).title,'Insufficient evidence')
api.generate=async()=>({text:'14 days'})
assert.equal((await run(input,api)).title,'Cited answer')
assert.equal((await run('How long is the trial?\nTrial starts today',api)).title,'Insufficient evidence')
let calls=0
api.generate=async()=>({text:++calls===1?'UNKNOWN':'14 days'})
assert.match((await run(input,api)).meta,/rewrite/)

// A direct statement about another subject is not evidence for the trial,
// even when its similarity clears retrieval but not the fallback threshold.
const moderate={
  embed:async xs=>xs.map((_,i)=>i?[0.4,Math.sqrt(0.84)]:[1,0]),
  generate:async()=>({text:'14 days'})
}
assert.equal((await run('How long is the trial?\nShipping lasts 14 days.',moderate)).title,'Insufficient evidence')
assert.equal((await run(input,moderate)).title,'Cited answer')
assert.equal((await run(input,{...moderate,generate:async()=>({text:'UNKNOWN'})})).title,'Insufficient evidence')
