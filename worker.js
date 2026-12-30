importScripts('data.js?v=cc24d725','engine.js?v=cc24d725','core.js?v=cc24d725','delay.js?v=cc24d725','opt.js?v=cc24d725');
const pack=(units,inp)=>{const d=val(units,inp,true);const C=ctx(units,inp.L,inp.boss,inp.map),late=mayDrag(units,inp.boss)?lateTeam(units,C,inp):null;
  return{units,tur:inp.tur,tot:d.tot,burn:d.burn,vic:C.cnt[VIC]||0,share:C.share,cnt:C.cnt,gs:d.gs,crash:d.crash,sp:d.sp,face:d.face,cf:d.cf,mech:d.mech||0,drag:d.drag,walk:d.walk,late,face6:d.face6,kill:d.kill||[[inp.boss,d.sec,d.dead]],out:d.out.map(o=>({v:o.v,cl:o.cl,up:o.up||0,from:o.r.from,A:o.A||0,S:o.S||0,bad:o.bad||0,reach:o.reach,sk:o.sk,mf:o.mf===undefined?1:o.mf,miss:o.miss,ling:!!o.ling}))}};
const next=(units,inp)=>({add:nextItems(units,inp).slice(0,8),swap:swapItems(units,inp).slice(0,8),conv:convList(units,inp)});
/* now 只算现在的摆法；seek 搜一遍最优（几个 Worker 用不同的种子各搜一遍）；fin 把页面挑出来的最好一份算细 */
onmessage=e=>{const{id,cmd,inp,seed,k,units,bag}=e.data,sk2=cmd==='seek2';try{
  const say=x=>postMessage({id,...x}),I=lockEq=>({...inp,lockEq,tur:undefined,free:undefined});
  if(cmd==='seek'||sk2){const ev=(u,J0)=>{const J={...J0,tur:bestTur(u,J0,g?0:1)};DRG=0;const v=val(u,J,true).tot;return{v,drag:DRG}},two=mayDrag(inp.units,inp.boss),g=inp.boss==='铳';   // g：打铳这几步只用来互相比，炮台粗放就够，最后 fin 再细放

    for(const[k,lockEq,ms,m2]of sk2?[['all',false,6000,2500]]:g?[['keep',true,3000,1500],['all',false,9000,2500]]:[['keep',true,3000,1500],['all',false,9000,2500]]){const J=I(lockEq);let r=optimize(sk2?{...J,units,bag}:J,two&&!sk2?ms-500:ms,seed);
      // 打铳：先各搜各的，页面收齐以后挑最好的一份发回来，大家从它接着搜（seek2）
      if(inp.boss==='铳'&&k==='all'&&!sk2)return say({mid:{units:r.units,bag:r.bag,...ev(r.units,J)}});let o={units:r.units,bag:r.bag,...ev(r.units,J)};
      // 有人会拖住首领时，再搜一遍不管拖不拖的，给页面并排写
      let f=null;if(two){const F={...J,units:r.units,bag:r.bag,free:1},x=optimize(F,m2,seed+50);f={units:x.units,bag:x.bag,...ev(x.units,J),f:ev(x.units,F)};
        // 不避开的那套往往离更好的“不拖”不远：从它出发再搜一遍不拖的，取高的
        const y=optimize({...J,units:x.units,bag:x.bag},m2,seed+90),g={units:y.units,bag:y.bag,...ev(y.units,J)};if(((g.drag?0:1)-(o.drag?0:1)||g.v-o.v)>0)o=g}
      say({seek:k,r:o,f})}return}
  if(cmd==='fin'){const J={...I(k[0]==='k'),...(k.endsWith('F')?{free:1}:{})};J.tur=bestTur(units,J,1);say({[k]:{...pack(units,J),bag}});return say({nx:k,next:next(units,J)})}
  if(!inp.units.length)return say({now:null,end:1});
  // 打铳细放炮台要几秒：先用粗放的炮台报一个数，细放算完再换掉
  if(cmd==='now'&&inp.boss==='铳'&&inp.units.some(u=>u.n==='白铁')&&(inp.tur||[]).length<2)say({now:{...pack(inp.units,{...inp,tur:bestTur(inp.units,inp,0)}),rough:1}});
  inp.tur=bestTur(inp.units,inp,1);
  if(cmd!=='next')say({now:pack(inp.units,inp)});
  if(cmd!=='pre')say({nx:'now',next:next(inp.units,inp),end:1})
}catch(x){postMessage({id,err:String(x&&x.message||x)})}};
