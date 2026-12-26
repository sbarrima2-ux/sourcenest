import {run} from './ai.mjs?v=3'
import {runtime} from './runtime.mjs?v=3'
const api=runtime(progress=>postMessage({progress}))
onmessage=async e=>{
  try{postMessage({result:await run(e.data,api)})}
  catch(error){postMessage({error:error.message})}
}
