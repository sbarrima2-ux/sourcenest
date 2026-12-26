// Models run in the visitor's browser or the Node process. No hosted inference.
const node=typeof process!=='undefined' && process.versions?.node
const models=new Map()
async function load(task,name,revision,progress){
  if(!models.has(name)){
    const pending=(async()=>{
      const {pipeline,env}=await import(node?'@huggingface/transformers':
        'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js')
      if(!node){
        env.allowLocalModels=false
        env.backends.onnx.wasm.numThreads=1
      } else if(process.env.MODEL_DIR){
        env.allowRemoteModels=false
        env.localModelPath=process.env.MODEL_DIR+'/'
      }
      return pipeline(task,name,{dtype:'q8',revision,
        ...(node?{session_options:{intraOpNumThreads:3}}:{device:'wasm'}),
        progress_callback:e=>{
          if(e.status==='progress' && e.total>1e6) progress('Loading '+name.split('/').at(-1)+' · '+Math.round(e.progress)+'%')
        }})
    })()
    models.set(name,pending)
    pending.catch(()=>models.delete(name))
  }
  return models.get(name)
}
export function runtime(progress=()=>{}){
  return {progress,
    async generate(prompt,max=24){
      const model=await load('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',
        '22942cb7d7ba4cc81bb4673549ca4d4614469b5e',progress)
      progress('Running Qwen on this device… This can take several minutes.')
      const [out]=await model(prompt,{max_new_tokens:max,do_sample:false,repetition_penalty:1,temperature:1,top_p:1,return_full_text:false})
      const raw=out.generated_text
      const count=s=>model.tokenizer.encode(s,{add_special_tokens:false}).length
      return {text:raw.trim().split('\n')[0].trim(),tokens:count(prompt)+count(raw)}
    },
    async embed(inputs){
      const embedder=await load('feature-extraction','Xenova/all-MiniLM-L6-v2',
        '751bff37182d3f1213fa05d7196b954e230abad9',progress)
      progress('Embedding passages…')
      return (await embedder(inputs,{pooling:'mean',normalize:true})).tolist()
    }
  }
}
