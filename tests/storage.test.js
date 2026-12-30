import test from "node:test";
import assert from "node:assert/strict";
import {createAccountStorage,retryConflict} from "../lib/account-storage.js";
import {BlobPreconditionFailedError,BlobNotFoundError} from "@vercel/blob";
const fake=()=>{
 let v=0,data=null;
 return {get:async()=>data?{statusCode:200,stream:new Response(JSON.stringify(data)).body,blob:{etag:"cdn-"+v}}:null,
 head:async()=>{if(!data)throw new BlobNotFoundError();return {etag:'"store-'+v+'"'}},
 put:async(_,body,opts)=>{if(data&&opts.ifMatch!==('"store-'+v+'"'))throw new BlobPreconditionFailedError();data=JSON.parse(body);v++;return {etag:'"store-'+v+'"'}}
 };
};
test("storage uses the canonical HEAD ETag instead of the different delivery ETag",async()=>{
 const store=createAccountStorage(fake());assert.equal(await store.read("test"),null);
 await store.write("test",{revision:1});
 const read=await store.read("test");
 assert.equal(read.etag,'"store-1"');
 await store.write("test",{revision:2},read.etag);
 assert.deepEqual((await store.read("test")).data,{revision:2});
 await assert.rejects(store.write("test",{revision:3},read.etag),e=>e.status===409);
});
test("read retries when a concurrent write changes metadata",async()=>{
 const client=fake();const store=createAccountStorage(client);
 await store.write("test",{revision:1});const originalGet=client.get;let changed=false;
 client.get=async path=>{const result=await originalGet(path);if(!changed){changed=true;await client.put(path,JSON.stringify({revision:2}),{ifMatch:'"store-1"'})}return result};
 const current=await store.read("test");assert.equal(current.data.revision,2);assert.equal(current.etag,'"store-2"');
});
test("conflict retries use a fresh read and do not retry authentication failures",async()=>{
 const store=createAccountStorage(fake());await store.write("test",{revision:1});let count=0;
 await retryConflict(async()=>{const r=await store.read("test");if(!count++){await store.write("test",{revision:2},r.etag)}await store.write("test",{revision:r.data.revision+1},r.etag)});
 assert.equal(count,2);assert.equal((await store.read("test")).data.revision,3);
 let failures=0;await assert.rejects(retryConflict(async()=>{failures++;throw Object.assign(Error("bad password"),{status:401})}),e=>e.status===401);assert.equal(failures,1);
});
