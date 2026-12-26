importScripts('data.js?v=606251d0','engine.js?v=606251d0','core.js?v=606251d0','opt.js?v=606251d0');
const pack=(units,inp)=>{const d=val(units,inp,true);const C=ctx(units,inp.L,inp.boss,inp.map);
  return{units,tot:d.tot,burn:d.burn,vic:C.cnt[VIC]||0,share:C.share,cnt:C.cnt,gs:d.gs,crash:d.crash,sp:d.sp,face:d.face,cf:d.cf,mech:d.mech||0,kill:d.kill||[[inp.boss,d.sec,d.dead]],out:d.out.map(o=>({v:o.v,cl:o.cl,up:o.up||0,from:o.r.from,A:o.A||0,S:o.S||0,bad:o.bad||0,reach:o.reach,sk:o.sk,mf:o.mf===undefined?1:o.mf,miss:o.miss,ling:!!o.ling}))}};
const next=(units,inp)=>({add:nextItems(units,inp).slice(0,8),swap:swapItems(units,inp).slice(0,8),conv:convList(units,inp)});
onmessage=e=>{const{id,cmd,inp,ms}=e.data;try{
  const say=x=>postMessage({id,...x});
  if(!inp.units.length)return say({now:null,end:1});
  say({now:pack(inp.units,inp)});
  if(cmd==='opt')for(const[k,lockEq]of[['keep',true],['all',false]]){const I={...inp,lockEq,tur:undefined},r=optimize(I,ms,11);say({[k]:{...pack(r.units,I),bag:r.bag}});say({nx:k,next:next(r.units,I)})}
  say({nx:'now',next:next(inp.units,inp)});say({end:1})
}catch(x){postMessage({id,err:String(x&&x.message||x)})}};
