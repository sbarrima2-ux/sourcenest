const assert = require('node:assert/strict')
const analyze = require('./engine.js')
assert.equal(analyze('Trial?\nTrial lasts 14 days').status,'Matching passage')
assert.equal(analyze('Trial cost?\nTrial lasts 14 days').status,'Insufficient evidence')
assert.throws(()=>analyze('trial'))

assert.match(analyze('How long is the trial?\nTrial starts today.\nTrial lasts 14 days.').output,/Line 3/)
assert.equal(analyze('How long is the trial?\nTrial starts today.').status,'Insufficient evidence')
assert.equal(analyze('How long is the trial?\nTrial lasts two weeks.').status,'Matching passage')
assert.equal(analyze('Trial?\nTrial is free.\nTrial is paid.').status,'Compare passages')
assert.match(analyze('Trial?\n\nTrial lasts 14 days.').output,/Line 3/)
assert.equal(analyze('café?\ncafe\u0301').status,'Matching passage')

console.log('SourceNest tests passed')
