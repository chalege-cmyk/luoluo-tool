importScripts('data.js?v=324b0e64','engine.js?v=324b0e64','core.js?v=324b0e64','opt.js?v=324b0e64');
const pack=(units,inp)=>{const d=val(units,inp,true);const C=ctx(units,inp.L,inp.boss,inp.map);
  return{units,tot:d.tot,burn:d.burn,vic:C.cnt[VIC]||0,share:C.share,cnt:C.cnt,gs:d.gs,crash:d.crash,sp:d.sp,face:d.face,cf:d.cf,mech:d.mech||0,drag:d.drag,walk:d.walk,kill:d.kill||[[inp.boss,d.sec,d.dead]],out:d.out.map(o=>({v:o.v,cl:o.cl,up:o.up||0,from:o.r.from,A:o.A||0,S:o.S||0,bad:o.bad||0,reach:o.reach,sk:o.sk,mf:o.mf===undefined?1:o.mf,miss:o.miss,ling:!!o.ling}))}};
const next=(units,inp)=>({add:nextItems(units,inp).slice(0,8),swap:swapItems(units,inp).slice(0,8),conv:convList(units,inp)});
/* now 只算现在的摆法；seek 搜一遍最优（几个 Worker 用不同的种子各搜一遍）；fin 把页面挑出来的最好一份算细 */
onmessage=e=>{const{id,cmd,inp,seed,k,units,bag}=e.data;try{
  const say=x=>postMessage({id,...x}),I=lockEq=>({...inp,lockEq,tur:undefined});
  if(cmd==='seek'){for(const[k,lockEq,ms]of[['keep',true,3000],['all',false,6000]]){const J=I(lockEq),r=optimize(J,ms,seed);DRG=0;const v=val(r.units,J);say({seek:k,r:{units:r.units,bag:r.bag,v,drag:DRG}})}return}
  if(cmd==='fin'){const J=I(k==='keep');say({[k]:{...pack(units,J),bag}});return say({nx:k,next:next(units,J)})}
  if(!inp.units.length)return say({now:null,end:1});
  if(cmd!=='next')say({now:pack(inp.units,inp)});
  if(cmd!=='pre')say({nx:'now',next:next(inp.units,inp),end:1})
}catch(x){postMessage({id,err:String(x&&x.message||x)})}};
