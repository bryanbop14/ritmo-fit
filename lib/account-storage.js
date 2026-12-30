import {get,head,put,BlobNotFoundError,BlobPreconditionFailedError} from "@vercel/blob";
export const accountError=(status,message)=>Object.assign(new Error(message),{status});
const conflict=()=>accountError(409,"Os registros mudaram. Atualize a tela e tente novamente.");
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export function createAccountStorage(client={get,head,put}){
 const meta=async path=>{try{return await client.head(path)}catch(e){if(e instanceof BlobNotFoundError||e?.name==="BlobNotFoundError")return null;throw e}};
 return {
  // Read the canonical storage API ETag, not the CDN response ETag. Check
  // metadata on both sides of the uncached body read for concurrent updates.
  async read(path){
   for(let attempt=0;attempt<4;attempt++){
    const before=await meta(path);
    if(!before)return null;
    if(!before.etag)throw accountError(503,"Não foi possível validar a revisão dos registros.");
    const result=await client.get(path,{access:"private",useCache:false});
    if(!result||result.statusCode===404){await sleep(30);continue}
    if(result.statusCode!==200||!result.stream)throw accountError(503,"Não foi possível ler seus registros.");
    const data=await new Response(result.stream).json();
    const after=await meta(path);
    if(after&&before.etag===after.etag)return {data,etag:after.etag};
    await sleep(40*(attempt+1));
   }
   throw conflict();
  },
  async write(path,data,etag){
   const options={access:"private",addRandomSuffix:false,contentType:"application/json",cacheControlMaxAge:60,...(etag?{ifMatch:etag,allowOverwrite:true}:{allowOverwrite:false})};
   try{return await client.put(path,JSON.stringify(data),options)}catch(e){
    // Only known write conflicts map to 409; other storage failures stay distinct.
    if(e instanceof BlobPreconditionFailedError||e?.name==="BlobPreconditionFailedError"||(!etag&&/already exists/i.test(e?.message||"")))throw conflict();
    throw e;
   }
  }
 };
}
export async function retryConflict(fn,attempts=4){
 for(let i=0;i<attempts;i++){
  try{return await fn()}catch(e){if(e?.status!==409||i===attempts-1)throw e;await sleep(70*(i+1))}
 }
}
