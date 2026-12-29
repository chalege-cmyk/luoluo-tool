/* 找最优：模拟退火（换站位 + 换装备）。inp={units,bag:[[名,进阶]],cells:[可站格],L,boss,lockEq,lockPos,noCrash} */
const val=(units,inp,detail)=>evalTeam(units,ctx(units,inp.L,inp.boss,inp.map),detail,inp);
const OFF=1e12;   // 会拖住铳、鳍的摆法一律排在不拖的后面（inp.free 时不管），两边各自再比伤害
/* 打铳、鳍时白铁的两个炮台放哪：一个一个加，取整队伤害最高的空地面格。炮台不挡路（阻挡数 0，游戏数据）。
   sure：先用搜索时的粗算挑 3 格（每格重挑技能，不然会记住没炮台时的技能），再用显示用的细算比一遍，比不放低就不放 */
function bestTur(units,inp,sure){if(!WALK[inp.boss]||!units.some(u=>u.n==='白铁'))return inp.tur;const T=(inp.tur||[]).slice(),I={...inp,skm:new Map()},hi=new Set(inp.high||[]),v=t=>val(units,{...I,...(sure?{skm:new Map()}:{}),tur:t}),w=t=>sure?val(units,{...inp,_tm:1,skm:null,tur:t.length?t:undefined},true).tot:v(t);if(T.length>1)return T;
  const cs=inp.cells.filter(c=>{const z=tileOf(c,inp.map);return!hi.has(c)&&!T.includes(c)&&!units.some(u=>u.cell===c)&&!(z&&z.n==='隐匿格')});let b=w(T);
  while(T.length<2){const L=cs.filter(c=>!T.includes(c)).map(c=>{const x=v([...T,c]);return[x+c%7*1e-6*x,c]}).sort((x,y)=>y[0]-x[0]).slice(0,sure?3:1);let m=null;for(const[x,c]of L){const y=sure?w([...T,c]):x;if(y>=b*.9999&&(!m||y>m[0]*1.0001))m=[y,c]}if(!m)break;b=m[0];T.push(m[1])}
  return T.length?T:undefined}
function optimize(inp,ms,seed){
  let s=seed||7;const rnd=()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296);
  const RI={...inp,reach:1,skm:new Map()};const U0=inp.units.map(({dir,...u})=>({...u,eq:u.eq.map(e=>[...e])}));   // 推荐的摆法不沿用手动朝向，一律自动
  const n=U0.length;if(!n)return null;
  const slots=[],fixed=U0.map(u=>inp.lockEq?u.eq.filter(e=>e[0]):[]);
  U0.forEach((u,i)=>{const mv=inp.lockEq?[]:u.eq.filter(e=>e[0]);for(let k=0;k<2-fixed[i].length;k++)slots.push([i,mv[k]||null])});
  inp.bag.forEach(e=>slots.push([-1,e]));
  const home=slots.map(x=>x[1]),cells=inp.cells.slice();
  U0.forEach(u=>{if(!cells.includes(u.cell)&&inp.lockPos)cells.push(u.cell)});
  let ban=[];const canPos=!inp.lockPos&&cells.length>1,canEq=slots.some(x=>x[1])&&slots.length>1;
  const hi=new Set(inp.high||[]),can=(i,c)=>!hi.has(c)||!OPI[U0[i].n].melee;   // 高台只能放远程
  const dupOf=it=>{let d=0;for(let i=0;i<n;i++){const s=[...fixed[i]];for(let k=0;k<slots.length;k++)if(slots[k][0]===i&&it[k])s.push(it[k]);if(s.length===2&&s[0][0]===s[1][0]&&s[0][0]!=='其他装备')d++}return d};
  const pairU=[];for(let i=0;i<n;i++){const k=[];slots.forEach((x,j)=>{if(x[0]===i)k.push(j)});if(k.length===2)pairU.push(k)}
  const same=(a,b)=>a===b||(a&&b&&a[0]===b[0]&&!a[1]===!b[1]);
  const start=U0.map(u=>u.cell);
  // 起点在不能站的格上：先挪到空格
  {const used=new Set(start.filter(c=>cells.includes(c)));U0.forEach((u,i)=>{if(!cells.includes(u.cell)||!can(i,u.cell)){const f=cells.find(c=>!used.has(c)&&can(i,c));if(f!==undefined){u.cell=f;used.add(f)}}})}
  const build=(pos,it)=>U0.map((u,i)=>{const eq=fixed[i].slice();for(let k=0;k<slots.length;k++)if(slots[k][0]===i&&it[k])eq.push(it[k]);return{n:u.n,el:u.el,cell:pos[i],eq}});
  // 没选首领时六个都算很慢（走动的铳、鳍占大头），前三轮先用四个不走的首领粗搜，后两轮再用六个
  let BL=inp.boss?null:['胄','管','械','茧'];const vb=us=>BL?BL.reduce((x,b)=>x+evalTeam(us,ctx(us,inp.L,b,inp.map),false,RI),0)/BL.length:val(us,RI);
  const score=(pos,it)=>{DRG=0;const us=build(pos,it),v=vb(us),bad=!inp.free&&(DRG||BL&&dragQuick(us,inp.map))?OFF:0;let c=0;for(let i=0;i<n;i++)if(pos[i]!==start[i])c++;for(let k=0;k<slots.length;k++)if(slots[k][0]>=0&&!same(it[k],home[k]))c++;return v*(1-4e-4*c)*(inp.dupOk?1:Math.pow(.9,dupOf(it)))-bad};   // 同一人两件同名：模拟没单独验证过，除非明显更好否则不推荐
  const p0=U0.map(u=>u.cell),i0=home.slice();let best=score(p0,i0),bp=p0.slice(),bi=i0.slice(),ev=0;
  const mut=(p,it)=>{
    if(canPos&&(!canEq||rnd()<.5)){const a=rnd()*n|0,c=cells[rnd()*cells.length|0],b=p.indexOf(c);if(b===a||ban.includes(c)||!can(a,c)||(b>=0&&!can(b,p[a])))return false;if(b>=0)p[b]=p[a];p[a]=c;return true}
    if(!canEq)return false;
    // 转职要两件一起到同一个人身上：一次挪两件，否则很难搜到
    if(pairU.length&&rnd()<.12){const isoS=[],tfS=[];for(let k=0;k<slots.length;k++){const e=it[k];if(!e)continue;if(e[0]==='变形同构体')isoS.push(k);else if(isHam(e[0]))tfS.push(k)}
      if(isoS.length&&tfS.length){const u=pairU[rnd()*pairU.length|0],x=isoS[rnd()*isoS.length|0],y=tfS[rnd()*tfS.length|0],sw=(p,q)=>{const t=it[p];it[p]=it[q];it[q]=t};
        if(u[0]!==x)sw(u[0],x);const y2=y===u[0]?x:y;if(u[1]!==y2)sw(u[1],y2);return true}}
    const a=rnd()*slots.length|0,b=rnd()*slots.length|0;if(slots[a][0]===slots[b][0]||same(it[a],it[b]))return false;const t=it[a];it[a]=it[b];it[b]=t;return true};
  // 整队平移、上下翻转：一格一格挪会先拆散相邻关系，分数先掉再涨，很难走过去
  const shift=p=>{const dx=(rnd()*7|0)-3,dy=(rnd()*4|0)-(rnd()*4|0),fl=rnd()<.3,q=p.map(c=>{const x=c%7+dx,y=(fl?3-(c/7|0):(c/7|0))+dy;return x<0||x>6||y<0||y>3?-1:x+y*7});
    const used=new Set(),ok=q.map((c,i)=>c>=0&&!ban.includes(c)&&cells.includes(c)&&can(i,c)&&(used.add(c),true));let miss=0;
    for(let i=0;i<n;i++){if(ok[i])continue;if(++miss>3)return false;const f=cells.filter(c=>!used.has(c)&&!ban.includes(c)&&can(i,c));if(!f.length)return false;q[i]=f[rnd()*f.length|0];used.add(q[i])}
    for(let i=0;i<n;i++)p[i]=q[i];return true};
  // 两个人的装备整套对调
  const swapEq=it=>{const a=pairU[rnd()*pairU.length|0],b=pairU[rnd()*pairU.length|0];if(a===b)return false;for(let k=0;k<2;k++){const t=it[a[k]];it[a[k]]=it[b[k]];it[b[k]]=t}return true};
  const step=(p,it)=>{const x=rnd();if(canPos&&x<.06)return shift(p);if(canEq&&pairU.length>1&&x<.12)return swapEq(it);if(!mut(p,it))return false;if(rnd()<.25)mut(p,it);return true};
  if(canPos||canEq){const R=inp.boss==='铳'?2:5,t0=Date.now();for(let r=0;r<R;r++){if(r===3)BL=null;RI.skm.clear();RI.skm.loose=inp.boss==='铳'&&r<R-1;if((r||inp.boss==='铳')&&WALK[inp.boss]){RI.tur=undefined;const t=bestTur(build(bp,bi),inp);RI.tur=t;ban=t||[];RI.skm.clear()}if(r)best=score(bp,bi);   // 记住的技能是在当时的摆法下挑的，摆法变好以后可能就不对了，每轮重挑
    const lo=r%2||r===R-1;let p=(lo?bp:p0).slice(),it=(lo?bi:i0).slice(),cur=score(p,it);const te=t0+ms*(r+1)/R,ts=t0+ms*r/R;let T=1;
    for(let k=0;;k++){if(k%32===0){const x=(Date.now()-ts)/(te-ts);if(x>=1)break;T=(lo?.03:.12)*(inp.boss==='铳'?2:1)*Math.pow(.004,x)}
      const p2=p.slice(),i2=it.slice();if(!step(p2,i2))continue;const v=score(p2,i2);ev++;
      if(v>=cur||rnd()<Math.exp((v-cur)/(T*Math.max(best<0?best+OFF:best,1)))){p=p2;it=i2;cur=v;if(v>best){best=v;bp=p.slice();bi=it.slice()}}}}}
  const units=build(bp,bi).map((u,i)=>({...U0[i],cell:u.cell,eq:u.eq}));
  const left=[];slots.forEach((x,k)=>{if(x[0]<0&&bi[k])left.push(bi[k])});
  return{units,bag:left,ev}}
/* 再来一件装备：给谁、涨多少（位置和已有装备不动）。返回按涨幅排序 */
/* 先粗排（每人记住挑过的技能），再把前 10 名重算准 */
const fine=(r,units,inp,b,put)=>r.sort((x,y)=>y.g-x.g).slice(0,10).map(m=>({...m,g:val(units.map((x,j)=>j===m.to?{...x,eq:put(x.eq,m)}:x),inp)-b})).filter(m=>m.g>b*.001).sort((x,y)=>y.g-x.g);
function nextItems(units,inp0){const b=val(units,inp0),r=[],inp={...inp0,skm:new Map()};
  for(const n in EQ){if(n==='其他装备'||EQ[n][0].tf)continue;const adv=!!EQ[n][1];let m=null;
    units.forEach((u,i)=>{if(u.eq.length>=2)return;const t=units.map((x,j)=>j===i?{...x,eq:[...x.eq,[n,adv]]}:x);const g=val(t,inp)-b;if(!m||g>m.g)m={n,adv,g,to:i}});
    if(m&&m.g>b*.001)r.push(m)}
  return fine(r,units,inp0,b,(eq,m)=>[...eq,[m.n,m.adv]])}
/* 满格时：把哪件换掉最赚 */
function swapItems(units,inp0){const b=val(units,inp0),r=[],inp={...inp0,skm:new Map()};
  for(const n in EQ){if(n==='其他装备'||EQ[n][0].tf)continue;const adv=!!EQ[n][1];let m=null;
    units.forEach((u,i)=>u.eq.forEach((e,k)=>{if(e[0]==='变形同构体'||(e[0]===n&&!!e[1]===adv))return;const t=units.map((x,j)=>j===i?{...x,eq:x.eq.map((y,q)=>q===k?[n,adv]:y)}:x);const g=val(t,inp)-b;if(!m||g>m.g)m={n,adv,g,to:i,out:e,k}}));
    if(m&&m.g>b*.001)r.push(m)}
  return fine(r,units,inp0,b,(eq,m)=>eq.map((y,q)=>q===m.k?[m.n,m.adv]:y))}

/* 转职给谁：场上还不是维多利亚的人，换成 同构体 + 一把维式重锤 后全队涨多少。已有锤子就留着用 */
function convList(units,inp){const b=val(units,inp),r=[];
  units.forEach((u,i)=>{if(covOf(u).includes(VIC)||OPI[u.n].cov.includes(VIC))return;const h=u.eq.find(e=>isHam(e[0]))||['维式重锤',true];
    const t=units.map((x,j)=>j===i?{...x,eq:[['变形同构体',false],h]}:x);const v=val(t,inp);r.push({to:i,g:v-b,ham:h,out:u.eq.filter(e=>e!==h&&e[0]!=='变形同构体'),vic:ctx(t,inp.L,inp.boss,inp.map).cnt[VIC]||0})});
  return r.sort((a,b)=>b.g-a.g)}
