// 截图识别的后台线程：第一次用时下载模型（约 39 MB），之后浏览器会留着。图片只在这个页面里处理，不上传。
importScripts('ort.wasm.min.js?v=05cb4ed9','recog.js?v=05cb4ed9');
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./',self.location.href).href;
const SZ={rec:10747239,det:6331859,sprite:9400000,wasm:11210254};let ready=null;
const grab=async(f,on)=>{const r=await fetch(f);if(!r.ok)throw new Error(f+' '+r.status);if(!r.body)return new Uint8Array(await r.arrayBuffer());
  const rd=r.body.getReader(),p=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;p.push(value);n+=value.length;on(n)}const o=new Uint8Array(n);let k=0;for(const x of p){o.set(x,k);k+=x.length}return o};
function boot(cov){return ready||(ready=(async()=>{const got={},T=Object.values(SZ).reduce((a,b)=>a+b),on=k=>n=>{got[k]=Math.min(n,SZ[k]);postMessage({load:Object.values(got).reduce((a,b)=>a+b)/T})};
  const[D,wasm,...ms]=await Promise.all([fetch('recdata.json').then(r=>r.json()),grab('ort-wasm-simd-threaded.wasm',on('wasm')),...['rec','det','sprite'].map(k=>grab(k+'.json',on(k)))]);
  ort.env.wasm.wasmBinary=wasm.buffer;const S={},N=['rec','det','sprite'];
  for(let i=0;i<3;i++){const b=RG.b64(JSON.parse(new TextDecoder().decode(ms[i])).b64);ms[i]=null;S[N[i]]=await ort.InferenceSession.create(b,{executionProviders:['wasm']})}
  RG.init(D,async(n,a,d)=>{const s=S[n],r=await s.run({[s.inputNames[0]]:new ort.Tensor('float32',a,d)});return r[s.outputNames[0]]},cov)})().catch(e=>{ready=null;throw e}))}
onmessage=async e=>{const{cov,ims}=e.data;try{await boot(cov);const R=[];for(let i=0;i<ims.length;i++){postMessage({step:i});R.push(await RG.read(ims[i]))}postMessage({done:R})}catch(x){postMessage({err:String(x&&x.message||x)})}};
