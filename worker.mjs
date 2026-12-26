import {run} from './ai.mjs?v=33'
import {runtime} from './runtime.mjs?v=32'
const api=runtime(progress=>postMessage({progress}))
self.onmessage=async e=>{
  try{postMessage({result:await run(e.data,api)})}
  catch(error){postMessage({error:error.message})}
}
