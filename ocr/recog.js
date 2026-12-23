// 截图识别：在浏览器里跑，图片不上传。
// 棋盘定位、阶数角标、顶栏层数的做法改写自 LBEILC/StrongholdAssistant v1.4.1（Apache-2.0，见 NOTICE.txt）；文字模型是 PaddleOCR（Apache-2.0）。
// 图片一律是 {d:Uint8 RGBA, w, h}。
'use strict';
const RG=(()=>{
let D=null,NET=null;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));

/* ---------- 图片 ---------- */
// 取 (x,y,w,h) 这块缩放成 W×H；缩小时按面积平均，放大时双线性。越界是黑的
function crop(im,x,y,w,h,W,H){
  const o=new Uint8ClampedArray(W*H*4),ax=axis(x,w,W,im.w),ay=axis(y,h,H,im.h),d=im.d,row=im.w*4;
  for(let j=0;j<H;j++){const Y=ay[j];for(let i=0;i<W;i++){const X=ax[i];let r=0,g=0,b=0;
    for(let q=0;q<Y.length;q+=2){const yo=Y[q]*row,wy=Y[q+1];for(let p=0;p<X.length;p+=2){const k=yo+X[p]*4,v=wy*X[p+1];r+=d[k]*v;g+=d[k+1]*v;b+=d[k+2]*v}}
    const k=(j*W+i)*4;o[k]=r;o[k+1]=g;o[k+2]=b;o[k+3]=255}}
  return{d:o,w:W,h:H}}
function axis(x,w,W,lim){const s=w/W,r=[];for(let i=0;i<W;i++){const a=[];
    if(s>1){const p=x+i*s,q=p+s;for(let k=Math.floor(p);k<q;k++){const v=(Math.min(q,k+1)-Math.max(p,k))/s;if(v>1e-6&&k>=0&&k<lim)a.push(k,v)}}
    else{const c=x+(i+.5)*s-.5,k=Math.floor(c),f=c-k;if(k>=0&&k<lim)a.push(k,1-f);if(f>1e-6&&k+1>=0&&k+1<lim)a.push(k+1,f)}
    r.push(a)}return r}
const gray=im=>{const g=new Float32Array(im.w*im.h);for(let i=0,k=0;i<g.length;i++,k+=4)g[i]=(im.d[k]*77+im.d[k+1]*150+im.d[k+2]*29)/256;return g};
// 棋盘在画面正中按短边等比：非 16:9 的画面裁出中间的 16:9
function view169(im){const s=Math.max(1920/im.w,1080/im.h),w=1920/s,h=1080/s,x=(im.w-w)/2,y=(im.h-h)/2;return{x,y,w,h,im:crop(im,x,y,w,h,1920,1080)}}

/* ---------- 地图和镜头 ---------- */
function solve(A,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let r=i;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];
    for(let r=0;r<n;r++)if(r!==i){const f=A[r][i]/A[i][i];if(f){for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}}
  return b.map((v,i)=>v/A[i][i])}
function homo(src,dst){const A=[],b=[];src.forEach(([x,y],i)=>{const[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)});return[...solve(A,b),1]}
const proj=(H,x,y)=>{const z=H[6]*x+H[7]*y+1;return[(H[0]*x+H[1]*y+H[2])/z,(H[3]*x+H[4]*y+H[5])/z]};
const SP=[];for(let r=0;r<5;r++)for(let c=-1;c<8;c++)for(const[a,b]of[[.32,.72],[.72,.32]])SP.push([c+a,r+b]);
const med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[n>>1]:(s[n/2-1]+s[n/2])/2};
function board(v){
  const W=400,H=225,px=crop(v,0,0,v.w,v.h,W,H),I=[0,1,2].map(()=>new Float64Array((W+1)*(H+1)));   // 积分图，取方块平均
  for(let y=0;y<H;y++)for(let c=0;c<3;c++){let s=0;for(let x=0;x<W;x++){s+=px.d[(y*W+x)*4+c];I[c][(y+1)*(W+1)+x+1]=I[c][y*(W+1)+x+1]+s}}
  const smp=h=>SP.map(([x,y])=>{const p=proj(h,x,y),q=proj(h,x+.1,y),cx=Math.trunc(p[0]*W),cy=Math.trunc(p[1]*H),r=Math.max(2,Math.trunc(Math.abs(q[0]-p[0])*W)),
    x0=Math.max(0,cx-r),x1=Math.min(W,cx+r+1),y0=Math.max(0,cy-r),y1=Math.min(H,cy+r+1),n=(x1-x0)*(y1-y0);
    return n>0&&x1>x0?I.map(t=>(t[y1*(W+1)+x1]-t[y0*(W+1)+x1]-t[y1*(W+1)+x0]+t[y0*(W+1)+x0])/n):[0,0,0]});
  const cl=x=>Math.max(-40,Math.min(40,x));
  const dist=(s,ref)=>{let off=[0,1,2].map(c=>cl(med(s.map((v,i)=>v[c]-ref[i][c]))));
    const r=s.map((v,i)=>[Math.abs(v[0]-ref[i][0]-off[0])+Math.abs(v[1]-ref[i][1]-off[1])+Math.abs(v[2]-ref[i][2]-off[2]),i]).sort((a,b)=>a[0]-b[0]).slice(0,s.length>>1).map(t=>t[1]);
    off=[0,1,2].map(c=>cl(med(r.map(i=>s[i][c]-ref[i][c]))));
    const d=s.map((v,i)=>Math.min(45,Math.hypot(v[0]-ref[i][0]-off[0],v[1]-ref[i][1]-off[1],v[2]-ref[i][2]-off[2])));
    const full=d.reduce((a,b)=>a+b)/d.length;d.sort((a,b)=>a-b);const k=Math.trunc(d.length*.7);return[full,d.slice(0,k).reduce((a,b)=>a+b)/k]};
  const all=[];
  for(const cam in D.cams){const g=D.cams[cam].map(p=>p[0]),sc=D.cams[cam].map(p=>p[1]);let best=null;
    const ev=(z,dx,dy)=>{const h=homo(g,sc.map(([x,y])=>[(x-.5)*z+.5+dx,(y-.5)*z+.5+dy])),s=smp(h);
      for(const m in D.refs){const ref=D.refs[m][cam]||Object.values(D.refs[m])[0],[full,tr]=dist(s,ref),f={full,tr,map:m,cam,H:h,z,dx,dy};all.push(f);if(!best||full<best.full)best=f}};
    for(let s=-1;s<3;s++)for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)ev(1+s*.08,x*.025,y*.03);
    for(const st of[.02,.005]){const c=best;for(let s=-1;s<2;s++)for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)ev(c.z+s*st,c.dx+x*st/3,c.dy+y*st/3)}}
  const w=all.reduce((a,b)=>b.full<a.full?b:a);let gap=99;for(const f of all)if(f.map!==w.map)gap=Math.min(gap,f.tr-w.tr);
  return{map:w.map,cam:w.cam,H:w.H,score:w.tr,gap}}

/* ---------- 阶数角标 ---------- */
let TPL=null;
const norm=a=>{let m=0,s=0;for(const v of a)m+=v;m/=a.length;for(let i=0;i<a.length;i++){a[i]-=m;s+=a[i]*a[i]}s=Math.sqrt(s)||1;for(let i=0;i<a.length;i++)a[i]/=s;return a};
function tpls(){if(TPL)return TPL;TPL=[];for(const t in D.badge){const raw=b64(D.badge[t]),d=new Uint8Array(6400);for(let i=0;i<1600;i++){d[i*4]=raw[i*3];d[i*4+1]=raw[i*3+1];d[i*4+2]=raw[i*3+2]}
    for(const z of[30,33,36,40,44,48]){const s=crop({d,w:40,h:40},0,0,40,40,z,z),g=gray(s);TPL.push({t:t==='7'?6:+t,z,lo:pick(g,z,0,0,z,10),rgb:rgbv(s,0,0,z)})}}
  return TPL}
const pick=(g,W,x,y,z,n)=>{const a=new Float32Array(n*n);for(let r=0;r<n;r++){const yo=(y+((r+.5)*z/n|0))*W+x;for(let c=0;c<n;c++)a[r*n+c]=g[yo+((c+.5)*z/n|0)]}return norm(a)};
const rgbv=(im,x,y,z)=>{const n=20,a=new Float32Array(n*n*3);let k=0;for(let r=0;r<n;r++)for(let c=0;c<n;c++){const i=((y+((r+.5)*z/n|0))*im.w+x+((c+.5)*z/n|0))*4;a[k++]=im.d[i];a[k++]=im.d[i+1];a[k++]=im.d[i+2]}return norm(a)};
const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};
function badge(v,g,cx,cy,rx,ry){const T=tpls(),sizes=[...new Set(T.map(t=>t.z))],c=[];
  for(const z of sizes){const ts=T.filter(t=>t.z===z),h=z>>1;
    for(let y=Math.max(0,Math.round(cy-ry-h));y<=Math.min(1079-z,cy+ry-h);y+=2)for(let x=Math.max(0,Math.round(cx-rx-h));x<=Math.min(1919-z,cx+rx-h);x+=2){
      const m=(y+h)*1920+x;if(g[m+2]<g[m+7]+5&&g[m+z-3]<g[m+z-8]+5&&g[m+1]<g[m+6]+5)continue;
      const a=pick(g,1920,x,y,z,10);let b=0;for(const t of ts)b=Math.max(b,dot(a,t.lo));if(b>.45)c.push([b,x,y,z])}}
  c.sort((a,b)=>b[0]-a[0]);let best=null;
  for(const[,x0,y0,z]of c.slice(0,14))for(let y=y0-1;y<=y0+1;y++)for(let x=x0-1;x<=x0+1;x++){if(x<0||y<0||x+z>1920||y+z>1080)continue;const a=rgbv(v,x,y,z);for(const t of T)if(t.z===z){const s=dot(a,t.rgb);if(!best||s>best.s)best={s,t:t.t,x:x+z/2,y:y+z/2,z}}}
  return best}
// 角标右下方几段的横向明暗变化：有人才有轮廓
function body(g,bx,by,t,bench){const E=top=>{let e=0;for(let r=top;r<top+20;r+=2){const y=Math.trunc(by+r);if(y>=1080)break;for(let c=18;c<65;c+=2){const x=Math.trunc(bx+c);if(x+2<1920&&Math.abs(g[y*1920+x]-g[y*1920+x+2])>32)e++}}return e};
  const m=E(55);if(m<22)return!bench&&t<=3&&m>=8&&E(15)>=40&&E(75)>=22&&E(95)>=45;if(t!==4&&t!==6)return true;if(E(15)<(bench?22:12))return false;
  const lo=E(75),up=E(35);return m+Math.max(up,lo)>=130||!bench&&Math.min(up,lo)>=40&&m+up+lo>=180}

/* ---------- 小人 ---------- */
async function who(v,b,bench){const k0=b.z/44,L=[];
  for(const[k,dx,dy]of D.tta||[[.85,0,0],[.8,-6,-6],[.9,6,6],[.85,-8,4],[.85,8,-4]]){const fx=b.x+(48+dx)*k0,fy=b.y+(120+dy)*k0,kk=k*k0*(44/44);
    const c=crop(v,fx-90*kk,fy-(bench?180:156)*kk,180*kk,204*kk,160,192),a=new Float32Array(3*160*192);
    for(let i=0;i<30720;i++){a[i]=c.d[i*4]/255;a[i+30720]=c.d[i*4+1]/255;a[i+61440]=c.d[i*4+2]/255}
    L.push(await NET('sprite',a,[1,3,192,160]))}
  const n=D.cls.length,m=new Float64Array(n);for(const l of L)for(let i=0;i<n;i++)m[i]+=l.data[i]/L.length;
  const mx=Math.max(...m),e=m.map(x=>Math.exp(x-mx)),tot=e.reduce((a,b)=>a+b),r=[];let same=0,tok=0,bi=0;
  D.cls.forEach((c,i)=>{e[i]/=tot;if(c[0]==='@'){tok+=e[i];return}if(e[i]>e[bi]||D.cls[bi][0]==='@')bi=i;if(D.tier[c]===b.t){same+=e[i];r.push([c,e[i]])}});r.sort((a,b)=>b[1]-a[1]);
  // 一般只在角标那一阶里挑；角标认错阶、但小人非常像别阶的某个人时听小人的
  let[name,p]=r[0]||['',0],q=p/(same||1);if(e[bi]>.6&&e[bi]>p*4){name=D.cls[bi];p=q=e[bi]}
  return{name,p,q,tok,alt:r.slice(1,3).map(x=>x[0]),sure:p>=.5&&q>=.8}}
async function field(im,all){
  const v0=view169(im),v=v0.im,g=gray(v),b=board(v),out=[];if(!(b.score<=(b.gap>=3?14:11)))return{b,units:[]};
  const cells=D.maps[b.map],ex=b.cam==='expanded',seen=[];
  for(let r=0;r<4;r++)for(let c=0;c<7;c++){const k=cells[r][c];if(k==='X')continue;
    const p=proj(b.H,c+.5,r+.5),q=proj(b.H,c+1.5,r+.5),tile=Math.abs(q[0]-p[0])*1920,ax=p[0]*1920-tile*(ex?.4:.35),ay=p[1]*1080-(ex?110:116-r*2);
    let m=null;for(const up of k==='H'?[0,26]:[0]){const t=badge(v,g,ax,ay-up,18,28);if(t&&(!m||t.s>m.s))m=t}
    if(!m||m.s<.6)continue;if(seen.find(s=>Math.abs(s.x-m.x)<20&&Math.abs(s.y-m.y)<20))continue;
    const u={r,c,tier:m.t,bs:m.s,x:m.x,y:m.y,z:m.z,bd:body(g,m.x,m.y,m.t),...await who(v,m)};
    // 炮台、影子这些召唤物和空格也带角标，不算人
    if(!all&&(u.tok>.5||u.p<.12||!u.bd&&u.p<.5))continue;
    seen.push(m);out.push(u)}
  return{b,units:out}}

/* ---------- 文字 ---------- */
async function rec(im,x,y,w,h){const W=Math.max(48,Math.min(960,Math.round(48*w/h/8)*8)),c=crop(im,x,y,w,h,W,48),a=new Float32Array(3*48*W),n=48*W;
  for(let i=0;i<n;i++){a[i]=c.d[i*4+2]/127.5-1;a[i+n]=c.d[i*4+1]/127.5-1;a[i+2*n]=c.d[i*4]/127.5-1}
  const o=await NET('rec',a,[1,3,48,W]),T=o.dims[1],K=o.dims[2];let s='',last=0,p=0,k=0;
  for(let t=0;t<T;t++){let b=0,bv=0;for(let i=0;i<K;i++){const q=o.data[t*K+i];if(q>bv){bv=q;b=i}}if(b&&b!==last){s+=D.chars[b];p+=bv;k++}last=b}
  return{s,p:k?p/k:0}}
async function det(im,x,y,w,h,side){const k=Math.min(1,side/Math.max(w,h)),W=Math.max(32,Math.round(w*k/32)*32),H=Math.max(32,Math.round(h*k/32)*32),c=crop(im,x,y,w,h,W,H),n=W*H,a=new Float32Array(3*n);
  const M=[.406,.456,.485],S=[.225,.224,.229];for(let i=0;i<n;i++)for(let q=0;q<3;q++)a[i+q*n]=(c.d[i*4+2-q]/255-M[q])/S[q];
  const o=(await NET('det',a,[1,3,H,W])).data,seen=new Uint8Array(n),R=[];
  for(let s=0;s<n;s++){if(seen[s]||o[s]<.3)continue;const st=[s];seen[s]=1;let l=W,r=0,t=H,b=0,sum=0,cnt=0;
    while(st.length){const i=st.pop(),X=i%W,Y=(i-X)/W;l=Math.min(l,X);r=Math.max(r,X);t=Math.min(t,Y);b=Math.max(b,Y);sum+=o[i];cnt++;
      if(X&&!seen[i-1]&&o[i-1]>=.3){seen[i-1]=1;st.push(i-1)}if(X<W-1&&!seen[i+1]&&o[i+1]>=.3){seen[i+1]=1;st.push(i+1)}if(Y&&!seen[i-W]&&o[i-W]>=.3){seen[i-W]=1;st.push(i-W)}if(Y<H-1&&!seen[i+W]&&o[i+W]>=.3){seen[i+W]=1;st.push(i+W)}}
    const bw=r-l+1,bh=b-t+1;if(cnt<20||sum/cnt<.5||bh<4)continue;const e=bw*bh*1.6/(2*(bw+bh)),sx=w/W,sy=h/H;
    R.push({x:Math.max(0,x+(l-e)*sx),y:Math.max(0,y+(t-e)*sy),w:(bw+2*e)*sx,h:(bh+2*e)*sy})}
  return R}

/* ---------- 顶栏盟约层数 ---------- */
const isB=(im,x,y)=>{if(x<0||y<0||x>=im.w||y>=im.h)return false;const i=(y*im.w+x)*4,r=im.d[i],g=im.d[i+1],b=im.d[i+2];return b>100&&b>r*1.4&&b>g*1.05};
const isW=(im,x,y)=>{const i=(y*im.w+x)*4,r=im.d[i],g=im.d[i+1],b=im.d[i+2],m=Math.min(r,g,b);return m>=145&&Math.max(r,g,b)-m<80};
function barScale(im){const u=im.h/1080,A=[];for(let i=0;i<10;i++){const t=(174+i*8)*Math.PI/180;A.push([Math.cos(t),Math.sin(t)])}let best=0,res=u;
  for(const z of[1,100/90,92/90,94/90,96/90,98/90,.95,.9]){const s=u*z,y=Math.round(119*s),half=Math.min((im.w>>1)-Math.ceil(42*s),Math.trunc(380*s));
    for(let x=(im.w>>1)-half;x<=(im.w>>1)+half;x+=Math.max(1,Math.trunc(s))){if(!isB(im,x-Math.round(32*s),y))continue;let h=0;for(const[a,b]of A){const at=r=>isB(im,x+Math.round(r*s*a),y+Math.round(r*s*b));if(at(39)||!at(32))continue;h+=1+at(31)+at(34)}if(h===30)return s;if(h>=24&&h>best){best=h;res=s}}}
  return res}
function comps(W,H,on){const seen=new Uint8Array(W*H),o=[];for(let s=0;s<W*H;s++){if(seen[s]||!on(s%W,s/W|0))continue;const st=[s];seen[s]=1;let l=W,r=0,t=H,b=0,n=0;while(st.length){const i=st.pop(),x=i%W,y=i/W|0;n++;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const a=x+dx,c=y+dy;if(a<0||c<0||a>=W||c>=H)continue;const j=c*W+a;if(!seen[j]&&on(a,c)){seen[j]=1;st.push(j)}}}o.push({l,t,w:r-l+1,h:b-t+1,n})}return o.sort((a,b)=>a.l-b.l)}
async function layers(im){const s=barScale(im),X=im.w/2-420*s,bar=crop(im,X,70*s,860*s,125*s,860,125),cols=[],L={},bad=[];
  for(let x=0;x<860;x++){let n=0;for(let y=22;y<61;y++)if(isB(bar,x,y))n++;if(n>=5)cols.push(x)}
  const runs=[];for(const x of cols){if(!runs.length||x-runs.at(-1).at(-1)>15)runs.push([]);runs.at(-1).push(x)}
  const R=runs.filter(r=>r.at(-1)-r[0]>=12);if(!R.length)return{L,bad,n:0};
  let n=0;for(let c=R[0][0]+34;c<Math.min(R.at(-1)[0]+35,825);c+=108){if(c-51<0||c+52>820)continue;
    const t=await rec(im,X+(c-51)*s,(70+89)*s,103*s,29*s),name=near(t.s,COV,.5);if(!name)continue;n++;
    const m=(x,y)=>isW(bar,c-28+x,64+y);let val='',ok=true;
    for(const b of comps(57,20,m)){if(b.h<8||b.n<15||b.w<4||b.w>17)continue;const w=Math.round(b.w*24/b.h),off=(32-w)>>1,p=new Uint8Array(896);
      for(let y=0;y<24;y++)for(let x=0;x<w;x++)if(m(b.l+Math.min(b.w-1,(x+.5)*b.w/w|0),b.t+Math.min(b.h-1,(y+.5)*b.h/24|0)))p[(y+2)*32+x+off]=1;
      const sc={};for(const[d,q]of D.digits){let e=0;for(let i=0;i<896;i++)if(p[i]!=q[i])e++;e/=896;if(!(sc[d]<e))sc[d]=e}
      const o=Object.entries(sc).sort((a,b)=>a[1]-b[1]);if(o[0][1]>.2||o[1][1]-o[0][1]<.025)ok=false;val+=o[0][0]}
    const e=await rec(im,X+(c-30)*s,(70+62)*s,60*s,24*s),dg=e.s.replace(/[oO〇]/g,'0').replace(/[lI|]/g,'1').replace(/\D/g,'');
    if(!val&&!dg)continue;
    // 两种读法互相核对：一样就算准；字形少切出一位时信文字模型；对不上的标出来
    const sure=dg&&e.p>.9;if(ok&&val&&val===dg)L[name]=+val;
    else if(sure&&(!ok||!val||dg.length>val.length))L[name]=+dg;
    else if(ok&&val){L[name]=+val;if(!(val==='0'&&/^[68]$/.test(dg)))bad.push(name)}
    else{L[name]=+dg;bad.push(name)}}
  return{L,bad,n}}

/* ---------- 名字对照 ---------- */
let COV=[],EQS=[],OPS=[],BOSS=['胄','铳','管','械','茧','鳍'];
const clean=s=>String(s||'').replace(/[\s·.“”"'’‘・（）()\-—_,，。:：<>《》【】\[\]]/g,'').toLowerCase();
function lev(a,b){const r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let d=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const p=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=p}}return r[b.length]}
function near(s,list,min){s=clean(s);if(!s)return'';let b='',bv=0,tie=false;for(const n of list){const c=clean(n);if(c===s)return n;const v=1-lev(s,c)/Math.max(s.length,c.length);if(v>bv+1e-9){bv=v;b=n;tie=false}else if(Math.abs(v-bv)<1e-9)tie=true}return bv>=min&&!tie?b:''}

/* ---------- 点开干员 / 装备的面板 ---------- */
// 左边半屏的字全读一遍，按位置找：等级下面有“攻击 防御 法抗”，它上面那行就是名字；图标右边那行是装备名
async function panel(im){const u=im.h/1080,w=Math.min(im.w*.42,760*u);
  const bx=await det(im,0,150*u,w,im.h-150*u,1120),T=[];
  for(const b of bx){if(b.h<14*u||b.w<b.h*.6)continue;const t=await rec(im,b.x,b.y,b.w,b.h);if(t.s&&t.p>.5)T.push({...b,...t})}
  T.sort((a,b)=>a.y-b.y);
  const atk=T.find(t=>/^攻击\d/.test(clean(t.s)))||T.find(t=>/^(防御|法抗|阻挡|费用)\d/.test(clean(t.s)));
  const life=T.find(t=>/^\d{2,6}\/\d{2,6}$/.test(clean(t.s)));
  if(!atk||!life)return null;
  const up=T.filter(t=>t.y+t.h<=atk.y+12*u&&t.y>atk.y-190*u&&t.x<atk.x+60*u);let name='',eq='';
  for(const t of up){name=name||near(t.s,OPS,.6);eq=eq||near(t.s,EQS,.7)}
  // 等级：60 或 55 是精锐，1 是普通。字小，先看整行里的数字，没有就把那一小块单独放大再读
  let lv=0;for(const t of up){if(t.y<atk.y-75*u||t.x>200*u)continue;const m=clean(t.s).match(/(\d{1,2})$/);if(m)lv=Math.max(lv,+m[1])}
  if(!lv){const t=await rec(im,118*u,atk.y-48*u,110*u,50*u),m=clean(t.s).replace(/[il|]/g,'1').match(/(\d{1,2})$/);if(m)lv=+m[1]}
  if(eq&&!name)return{item:eq,adv:gold(im,T.find(t=>t.y>life.y&&near(t.s,[eq],.7)),u)};
  const E=[],B=T.filter(t=>t.y>life.y+90*u&&t.x>90*u&&t.x<260*u);
  for(const t of B){const n=near(t.s,EQS,.72);if(n&&!E.some(e=>Math.abs(e.y-t.y)<40*u))E.push({n,y:t.y,adv:gold(im,t,u)})}
  // 数一下左边有几个白框图标，和认出的名字对不上就要核对
  return{name,lv,eq:E,icons:icons(im,life.y+life.h,u)}}
// 装备图标的底：金色是进阶
function gold(im,t,u){if(!t)return null;let y=0,n=0;for(let j=0;j<74;j+=3)for(let i=46;i<118;i+=3){const X=Math.round((t.x/u-140+i)*u),Y=Math.round(t.y+(j+6)*u);if(X<0||Y>=im.h)continue;const k=(Y*im.w+X)*4,r=im.d[k],g=im.d[k+1],b=im.d[k+2];n++;if(r>70&&r>b*1.5&&g>b*1.25&&r>=g)y++}return n?y/n>.25:null}
function icons(im,y0,u){let n=0,run=0;const X=[35,36,37,38,39].map(x=>Math.round(x*u));for(let y=Math.round(y0);y<im.h;y++){if(X.some(x=>{const k=(y*im.w+x)*4;return Math.min(im.d[k],im.d[k+1],im.d[k+2])>150}))run++;else{if(run>=50*u&&run<=110*u)n++;run=0}}return n}
// 蓝色生命条横贯左边：有面板
function hasPanel(im){const u=im.h/1080;for(let y=Math.round(400*u);y<680*u;y+=3){let n=0,m=0;for(let x=0;x<600*u;x+=4){const k=(y*im.w+x)*4;m++;if(im.d[k+2]>120&&im.d[k+1]>65&&im.d[k]<95)n++}if(n/m>.55)return true}return false}
// 盟约总览里的首领名字
async function bossName(im){const u=im.h/1080,x=im.w*.66,bx=await det(im,x,im.h*.15,im.w-x,im.h*.6,800);for(const b of bx){const t=await rec(im,b.x,b.y,b.w,b.h),m=clean(t.s).match(/假想敌(.)/);if(m&&BOSS.includes(m[1]))return m[1]}return''}

async function read(im){
  const o={panel:null,units:[],L:{},bad:[],map:'',boss:'',rest:false};
  if(hasPanel(im)){o.panel=await panel(im)}
  const f=await field(im);o.fit={map:f.b.map,cam:f.b.cam,score:+f.b.score.toFixed(1),gap:+f.b.gap.toFixed(1)};
  if(f.b.score<=14)o.map=f.b.map;o.units=f.units;
  if(o.map||o.panel){const l=await layers(im);o.L=l.L;o.bad=l.bad}
  else o.boss=await bossName(im);
  return o}
function init(d,net,cov){D=d;NET=net;COV=cov;EQS=d.eqs;OPS=Object.keys(d.tier);TPL=null}
return{init,read,field,panel,layers,board,view169,badge,who,rec,det,crop,gray,b64,near,clean,hasPanel,bossName}})();
if(typeof module!=='undefined')module.exports=RG;
