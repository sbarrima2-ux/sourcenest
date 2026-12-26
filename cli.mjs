import {readFileSync} from 'node:fs'
import {run} from './ai.mjs'
import {runtime} from './runtime.mjs'

const input=readFileSync(process.argv[2]||0,'utf8')
if(!input.trim()||input.length>8000) throw Error('Use 1 to 8000 characters.')
const api=runtime()
const report=await run(input,api)
console.log(JSON.stringify(report,null,2))
