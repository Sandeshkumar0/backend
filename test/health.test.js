const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createServer}=require('../src/app');
test('health and unknown route have stable JSON responses',async()=>{
 const server=createServer();server.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));
 try{const base=`http://127.0.0.1:${server.address().port}`;
 assert.deepEqual(await (await fetch(base+'/api/health')).json(),{status:'ok',service:'backend-starter'});
 const missing=await fetch(base+'/missing');assert.equal(missing.status,404);assert.deepEqual(await missing.json(),{error:'Route not found'});
 }finally{await new Promise(resolve=>server.close(resolve));}
});
