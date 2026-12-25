/* 洛洛装备/站位计算核心：node 和网页 Worker 共用。依赖 DPS（engine.js）和 DATA（data.json）。
   规则和校正来自本地战斗模拟真打三局洛洛局。 */
const VIC='维多利亚', LING='灵巧';
const NEED={炎:3,萨尔贡:3,维多利亚:3,谢拉格:3,阿戈尔:3,叙拉古:3,卡西米尔:3,乌萨斯:3,伊比利亚:3,莱塔尼亚:3,精准:2,迅捷:2,灵巧:2,突袭:2,奥术:2,协防干员:2,不屈:2};
const KEY={炎:'yan',维多利亚:'vic',谢拉格:'she',叙拉古:'sira',卡西米尔:'kaz',乌萨斯:'us',伊比利亚:'iberia',莱塔尼亚:'ley',精准:'precise',迅捷:'swift',灵巧:'ling',突袭:'assault',奥术:'arc',协防干员:'fang',不屈:'bq'};
/* 装备：[普通, 进阶]；a 攻击力 s 攻速 m 伤害倍数 bone 骨刀次数 bot 瓶装 re 技力 dag 短刀 tmp 补剂临时层数；far 近战不吃；c 同构体能配出的盟约 */
const H=(a,b,s,x)=>[{a:a,s:s||0,...x},{a:b,s:s||0,...x}];
const EQ={
 维式重锤:H(.15,.25),战栗维式重锤:H(.2,.35),坚固维式重锤:H(.25,.45),加速维式重锤:H(.25,.45,30),灼燃维式重锤:H(.3,.5,0,{fire:1}),电流维式重锤:H(.3,.5),终极维式重锤:[{ult:1}],
 瓶装烈性反应:[{bot:.3},{bot:.5}],伊比利亚骨刺刀:[{bone:1},{bone:2}],精准狙击镜:[{m:1.3,far:1},{m:1.5,far:1}],
 阿戈尔重刃:H(.4,.6,-10),源石溶剂:H(.4,.6),双模机械臂:H(.3,.5),佣兵名牌:[{bond:.06},{bond:.12}],灵巧涡轮手套:[{s:36.8,far:1},{s:55.2,far:1}],
 动能加速器:[{s:100}],动能单手弩:[{m:1.09}],动能轰击弩:[{s:100,m:1.09}],汲取者之心:[{a:.3,s:30}],汲取者之镰:[{a:.3,s:30}],天马之枪:[{a:.5}],天马之耀:[{a:.5,m:1.3}],
 叙拉古正装:[{s:15},{s:25}],乌萨斯呼吸器:H(.2,.3),卡西米尔竞技旗:[{m:1.039},{m:1.066}],炎国短刀:[{dag:.05},{dag:.08}],萨尔贡浓茶:[{re:.15},{re:.25}],多功能补剂:[{tmp:12},{tmp:24}],
 变形同构体:[{iso:1}],
 /* 只用来配同构体转职，自身效果没算 */
 奥术法阵:[{tf:1},{tf:1}],谢拉格不融冰:[{tf:1},{tf:1}],莱塔尼亚小鼓:[{tf:1},{tf:1}],迅捷作战粮:[{tf:1},{tf:1}],坚守盾牌:[{tf:1},{tf:1}],突袭手雷:[{tf:1},{tf:1}],不屈弹射器:[{tf:1},{tf:1}],
 其他装备:[{},{}]};
const HAMS=['战栗维式重锤','坚固维式重锤','加速维式重锤','灼燃维式重锤','电流维式重锤'];
const isHam=n=>n.endsWith('维式重锤');
/* 模拟逐秒记录里首次挂上共享的秒数；凯瑟琳、哈洛德、华法琳开不出共享。慕斯没实测，按游戏数据：打 4 下开一次，每下 1.25 秒 */
const START={水灯心:3,莫菲丝:4,遥:4,空弦:4,佩佩:4,隐德来希:5,涤火杰西卡:6,烛煌:9,'维娜·维多利亚':13,承曦格雷伊:19,塞雷娅:27,白铁:28,'Miss.Christine':35,慕斯:5};
const NOSHARE={凯瑟琳:1,哈洛德:1,华法琳:1};
const BOSS=[['胄',1200,30],['铳',1100,60],['管',700,50],['械',600,30],['茧',800,30],['鳍',600,30]];
/* 六个首领在雪原图上逐格减益（时间 %），键 = 列+行*7（行 0 最上） */
const RC={械:'21:42 23:54 24:61 25:61 31:42 32:54 33:54 34:61 35:61 41:42 42:54 43:54 44:61 45:61 46:61',茧:'11:14 13:42 16:27 17:22 21:42 23:21 24:42 31:42 32:21 33:28 41:14 43:27 44:56 45:14 46:29',
 胄:'12:37 13:9 15:9 16:9 17:38 23:37 24:9 25:9 32:37 33:37 34:9 35:9 45:13 46:13',鳍:'11:17 12:17 15:17 16:25 17:9 21:9 23:17 24:9 25:4 31:9 32:9 33:17',管:'33:13 43:13 45:7 46:8',铳:''};
const BAD={};for(const b in RC){BAD[b]={};RC[b].split(' ').filter(Boolean).forEach(t=>{const[k,v]=t.split(':');BAD[b][(+k[1]-1)+(4-+k[0])*7]=v/100})}
/* 减益格换到别的地图：械的「冲击之械」在游戏关卡里固定从 (3,6) 飞到 (3,1)，不分地图，所以第 2~4 排照列填满；
   胄/茧/管 点名打人（攻击最高、血最多……），和格子无关，别的图一律按平均；鳍的减益跟着它走，最下面三排按平均 */
const BADM={};
function badOf(boss,map){if(!map||map==='m09')return BAD[boss];const k=boss+map;if(BADM[k])return BADM[k];const o=BADM[k]={},B=BAD[boss],v=Object.values(B),avg=v.reduce((a,b)=>a+b,0)/21;
  const col=[.42,.54,.54,.61,.61,.61,.61];
  for(let c=0;c<28;c++)o[c]=boss==='械'?(c<21?col[c%7]:0):boss==='鳍'?(c>=7?avg*21/15:0):avg;return o}
const OPI={};DATA.ops.forEach(o=>OPI[o[0]]={t:o[1],cov:o[2],melee:!!o[3]});
const GA=[0,.4,.8,1.2,1.8,2.6,3.6,5,7,10],GS=[-80,-40,0,30,60,80,100,120,140,160,180,200,220,240,260,280,300,320,340,360,380,400,420,440,460,480,500];
// m：超过最后一格最多往外推几倍。攻击力接近直线，可以推；攻速到 +500 封顶（出手间隔取整有台阶），不能推
const seg=(g,x,m)=>{let i=0;while(i<g.length-2&&x>g[i+1])i++;return[i,Math.min(Math.max((x-g[i])/(g[i+1]-g[i]),0),i===g.length-2?m:1)]};
/* 引擎里叫法不一样的人 */
const DN={'“暴躁铁皮”':'暴躁铁皮',赤刃明霄陈:'火陈'};DATA.iv['赤刃明霄陈']=1.25;
/* 整队增益（来自本地战斗模拟和游戏数据）。BASE：[普通白值, 精锐白值, 职业]，职业 0 术师 */
const BASE={"拜松":[350,397,3],"截云":[664,842,1],"风絮":[454,530,4],"诗怀雅":[579,678,2],"余":[636,736,3],"仇白":[639,778,2],"黍":[486,550,3],"老鲤":[780,878,6],"烛煌":[612,779,0],"夕":[969,1076,0],"艾丝黛尔":[576,733,2],"泡泡":[345,398,3],"莎草":[453,526,4],"卡涅利安":[888,975,0],"至简":[339,382,0],"森蚺":[996,1121,3],"异客":[722,807,0],"佩佩":[1083,1307,2],"鸿雪":[741,977,1],"真言":[641,818,0],"慕斯":[605,726,2],"Miss.Christine":[603,679,0],"哈洛德":[377,441,4],"水灯心":[652,752,1],"凯瑟琳":[546,623,5],"涤火杰西卡":[542,607,3],"白铁":[585,659,5],"维娜·维多利亚":[601,726,2],"酒神":[496,553,5],"角峰":[350,404,3],"雪猎":[831,1013,1],"极光":[882,1009,3],"耶拉":[337,376,0],"初雪":[463,524,5],"灵知":[503,560,5],"圣聆初雪":[790,931,0],"凛御银灰":[596,678,7],"锏":[600,702,2],"幽灵鲨":[694,837,2],"安哲拉":[1009,1167,1],"深巡":[450,512,3],"斯卡蒂":[1014,1141,2],"归溟幽灵鲨":[752,849,6],"水月":[882,1009,6],"歌蕾蒂娅":[759,877,6],"乌尔比安":[1537,1720,2],"浊心斯卡蒂":[391,437,5],"克莱门莎":[960,1075,2],"拉普兰德":[692,800,2],"复奏":[824,927,0],"忍冬":[572,647,7],"奥斯塔":[710,801,1],"伺夜":[504,565,7],"斥罪":[795,936,3],"安洁莉娜":[576,645,5],"铃兰":[558,623,5],"贝洛内":[565,704,2],"荒芜拉普兰德":[316,392,0],"野鬃":[592,666,7],"砾":[387,482,6],"瑕光":[541,606,3],"历阵锐枪芬":[603,679,7],"远牙":[1188,1345,1],"玛恩纳":[331,390,2],"薇薇安娜":[685,776,2],"焰尾":[568,637,7],"耀骑士临光":[1065,1197,2],"折桠":[741,899,3],"烈夏":[649,756,2],"真理":[543,616,5],"乌啾":[448,520,4],"奥尔佳":[563,660,2],"赫拉格":[772,867,2],"维伊":[1142,1405,0],"怒潮凛冬":[1221,1368,2],"冻河":[785,886,5],"塔露拉":[817,914,2],"深靛":[1103,1304,0],"蓝毒":[460,576,1],"瑰盐":[323,377,4],"海沫":[670,752,2],"旅骨":[443,516,6],"温蒂":[652,747,6],"流明":[525,604,4],"艾丽妮":[620,721,2],"棘刺":[666,765,2],"引星棘刺":[490,560,6],"地灵":[493,570,5],"折光":[605,681,0],"车尔尼":[594,696,3],"黑键":[1247,1525,0],"艾雅法拉":[588,713,0],"纯烬艾雅法拉":[422,484,4],"灰喉":[545,620,1],"承曦格雷伊":[652,730,1],"空弦":[470,562,1],"霍尔海雅":[677,756,0],"迷迭香":[708,784,1],"蕾缪安":[1192,1351,1],"陨星":[835,992,1],"波登可":[504,583,5],"青枳":[422,497,7],"W":[892,1038,1],"妮芙":[704,781,0],"霜叶":[587,706,2],"云迹":[639,777,6],"华法琳":[527,609,4],"隐德来希":[694,781,2],"帕拉斯":[690,770,2],"摆渡人":[690,840,2],"蛇屠箱":[341,393,3],"罗比菈塔":[527,613,5],"塞雷娅":[482,552,3],"机械师":[534,597,3],"夏栎":[422,487,5],"星源":[657,746,0],"淬羽赫默":[486,545,5],"渡桥":[512,585,7],"寒檀":[810,912,0],"逻各斯":[641,791,0],"星极":[620,724,2],"吉星":[743,838,1],"阿米娅":[642,723,0],"遥":[498,558,5],"锡人":[450,524,6],"山":[572,653,2],"可露希尔":[498,562,7],"杰克":[537,631,2],"铸铁":[552,649,2],"伊桑":[661,794,6],"赫德雷":[1543,1728,2],"史尔特尔":[708,802,2],"宴":[666,777,2],"风丸":[712,814,6],"魔王":[370,416,5],"夜莺":[385,436,4],"Mon3tr":[497,574,4],"“暴躁铁皮”":[760,903,3],"缪尔赛思":[492,558,7],"褐果":[381,454,4],"卡达":[356,405,0],"溯光星源":[569,635,5],"赤刃明霄陈":[596,723,2],"维什戴尔":[641,819,1],"镜匠":[522,660,3],"莫菲丝":[624,747,0]};
const CORE10=['炎','萨尔贡','维多利亚','谢拉格','阿戈尔','叙拉古','卡西米尔','乌萨斯','伊比利亚','莱塔尼亚'];
/* 盟约给的攻击力，只用来算给鼓舞的人自己的面板 */
const BATK={莱塔尼亚:[.3,.01],乌萨斯:[.35,.0075],突袭:[.25,.01],精准:[.1,.012],炎:[.23,.009]};
/* 鼓舞：2 格内的队友固定加攻 = 给的人面板 × 比例 + 固定值，已乘技能覆盖率。[普通比例, 精锐比例, 普通固定, 精锐固定]。浊心自己不吃别人的鼓舞 */
const INSP={魔王:[.298,.467,0,0],浊心斯卡蒂:[.195,.2925,82,123]};
/* 天赋类：[给的人, 攻击 a / 攻速 s, 给谁（all 全体，near 周围 8 格，0 术师）, 普通, 精锐] */
const AURA=[['艾雅法拉','a',0,.07,.14],['奥尔佳','a','near',.04,.06],['Mon3tr','a','all',.0225,.07],['Mon3tr','s','all',4.5,9],['引星棘刺','s','all',0,10],['黍','s','all',0,12]];
const L9=x=>Math.min(999,x||0);
const tabCache=new Map();
function table(u,on,L,el5,bosses,fl){            // 一名干员在这套盟约下的伤害表：[攻击力加成 × 攻速加成] → 每秒
  const{p3,a3,k6,s6,sw}=fl||{};let key=u.n+u.el+(el5?1:0)+(p3?'p':'')+(a3?'a'+a3:'')+(k6?'k':'')+(s6?'s':'')+(sw?'w':'')+(bosses.length>1?'*':bosses[0][0]);for(const k in on)key+=k+L[k];let T=tabCache.get(key);if(T)return T;
  const B=bosses.map(b=>({def:b[1],res:b[2]}));
  const X=x=>({...(x&&x.burst?{burst:1}:{}),...(k6?{kaz6:1}:{}),...(s6?{sira6:1}:{})});if(a3&&!on.arc)L={...L,arc:a3};
  const run=(a,s,x)=>DPS.run({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:a,aspd:s},g:{j2:false,j5:el5,p3,a3:!!a3},sw,x:X(x),eq:(x&&x.eq)||[],bosses:B})||0;
  const boneI=[24,0];
  const mk=x=>GA.map(a=>GS.map(s=>run(a,s,x)));
  T={base:mk()};const mag=DATA.iv[u.n]!==undefined;
  T.zero=T.base[3][6]<=60||u.n==='夜莺'||u.n==='瑰盐';   // 这两人只治疗不打人，引擎会误给一点普攻伤害
  DPS.run({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:1,aspd:0},g:{j5:el5,p3,a3:!!a3},x:X(),bosses:B});T.cyc=DPS.last()||{T:0,t0:0};
  if(!T.zero){
    DPS.bone(1);T.bone=mk().map((r,i)=>r.map((v,j)=>v-T.base[i][j]));DPS.bone(0);
    if(mag||on.arc){DPS.resCut(20);T.burn=mk({burst:1});if(T.bone){DPS.bone(1);T.bburn=mk({burst:1}).map((r,i)=>r.map((v,j)=>v-T.burn[i][j]));DPS.bone(0)}DPS.resCut(0)}
  }
  if(bosses.length===1&&WALK[bosses[0][0]]&&!T.zero){   // 真实伤害和元素伤害占几成：把防御法抗拉满，物理法术只剩保底 5%，多出来的就是
    const f=x=>{const r=(def,res)=>DPS.run({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:1.2,aspd:60},g:{j2:false,j5:el5,p3,a3:!!a3},sw,x:X(x),eq:[],bosses:[{def,res}]})||0,v=r(bosses[0][1],bosses[0][2]);return v>0?Math.min(1,Math.max(0,(r(1e9,1e3)-.05*r(0,0))/.95/v)):0};
    T.tr=f();if(T.burn){DPS.resCut(20);T.trb=f({burst:1});DPS.resCut(0)}}
  tabCache.set(key,T);return T}
const look=(t,a,s)=>{const[i,x]=seg(GA,a,3),[j,y]=seg(GS,s,1);const p=t[i],q=t[i+1];return(p[j]*(1-y)+p[j+1]*y)*(1-x)+(q[j]*(1-y)+q[j+1]*y)*x};
/* st = {units:[{n,el,cell,eq:[[名,进阶]],conv}], L:{盟约:层}, map, boss} → 环境（与站位、装备分配无关的部分按需重算） */
function convOf(u){let iso=0,b=null;for(const[n]of u.eq){if(n==='变形同构体')iso=1;else if(isHam(n))b=VIC;else if(TF[n])b=b||TF[n]}return iso?b:null}
const covC=new Map();
function covOf(u){const b=convOf(u),c=OPI[u.n].cov;if(!b||c.includes(b))return c;const k=u.n+b;let v=covC.get(k);if(!v)covC.set(k,v=[...c,b]);return v}
function ctx(units,L,boss,map){
  const cnt={};const seen={};units.forEach(u=>covOf(u).forEach(b=>{const k=u.n+'/'+b;if(!seen[k]){seen[k]=1;cnt[b]=(cnt[b]||0)+1}}));   // 同名只算 1 名；其中一个转了职，转到的盟约也算
  if(units.some(u=>OPI[u.n].cov.includes('调和')))CORE10.forEach(b=>cnt[b]=(cnt[b]||0)+1);   // 调和：10 个核心盟约的激活人数各 +1
  L={...L};for(const b in L)L[b]=L9(L[b]);
  const act=b=>(cnt[b]||0)>=(NEED[b]||99);const nel=new Set(units.filter(u=>u.el).map(u=>u.n)).size;
  return{cnt,act,vicOn:act(VIC),share:(cnt[VIC]||0)>=6,j2:nel>=2,j5:nel>=5,lingR:(L[LING]||0)>=40?2:1,ling:act(LING)?10+(L[LING]||0):0,p3:(cnt['精准']||0)>=3,a3:(cnt['奥术']||0)>=3,a50:act('突袭')&&(L['突袭']||0)>=50?50:0,sw40:act('迅捷')&&(L['迅捷']||0)>=40,nb:Math.min(8,Object.keys(cnt).filter(b=>(cnt[b]>=(NEED[b]||2))).length),
    bosses:boss?BOSS.filter(b=>b[0]===boss):BOSS,boss,L,map:map||'m09'}}
function fx(u,C,ham){                       // 一个人自己带的装备效果（共享时整包给别人）
  const e={A:0,S:0,As:0,Ss:0,M:1,Ms:1,bone:0,bot:[],re:0,dag:0,tmp:0,fire:0,n:0,items:[]};
  for(const[n,adv]of u.eq){if(!n)continue;e.n++;const d=EQ[n];const f=d[adv&&d[1]?1:0];e.items.push([n,f]);
    if(f.ult){e.A+=.2*ham.size;if(ham.has('加速维式重锤'))e.S+=30;if(ham.has('灼燃维式重锤'))e.fire=1;continue}
    if(f.far){if(f.s)e.Ss+=f.s;if(f.m)e.Ms*=f.m}else{e.A+=f.a||0;e.S+=f.s||0;if(f.m)e.M*=f.m}
    if(f.bond)e.A+=f.bond*C.nb;if(f.bone)e.bone+=f.bone;if(f.bot)e.bot.push(f.bot);if(f.re)e.re+=f.re;if(f.dag)e.dag+=f.dag;if(f.tmp)e.tmp+=f.tmp;if(f.fire)e.fire=1}
  return e}
/* 逐人校正 = 模拟真打 ÷ 本计算器（四局共 18 种摆法几何平均，2026-12-23，fit2.js）。没列的人没有洛洛局真打数据，按 1 */
/* 单段到 30 万就作废，而且这一下的骨刀、奥术附加也不触发（它们在主伤害扣完血之后才发出）；附伤自己到 30 万只丢附伤，洛洛阵容里骨刀每段最多约 4 万，不用管。
   6 局逐段记录对得上：20–30 万的主段都带骨刀，过 30 万的 23 段一段骨刀都没有。
   引擎只给每秒总数，所以按这 6 局各主段的大小，随 (1+加攻)×倍率×维多利亚增伤 同比放大，查作废比例。莫菲丝的撞击、普攻、3 技能大段，烛煌的普攻、元素段、元素爆发，各算各的主段。
   b：每多 1 段骨刀，总伤占主段加多少；t 每行 [技能加攻, 作废主段的比例, 作废主段每段骨刀的比例]，横轴 h=30×1.05^j，按 ±15% 抹平。没有逐段记录的人不算。CAPSET.on=0 是旧算法 */
const CAPSET={on:1};
const CAPT={莫菲丝:{b:.239,t:[[1.3,[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.004,.005,.011,.019,.024,.077,.104,.168,.243,.279,.338,.391,.434,.447,.462,.463,.463,.464,.465,.475,.491,.517,.542,.572,.603,.644,.684,.716,.748,.769,.79,.817],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.0005,.0006,.0014,.0025,.0035,.0105,.013,.0213,.0324,.0373,.0447,.0532,.0584,.061,.0637,.0638,.064,.0642,.0644,.0656,.0668,.07,.0741,.0779,.0822,.0906,.097,.1029,.1091,.1135,.1186,.1242]]]},烛煌:{b:.242,t:[[.85,[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.002,.006,.015,.024,.034,.051,.074,.111,.132,.177,.216,.264,.316,.345,.394,.423,.445,.468,.47],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,.0009,.0009,.0031,.0065,.0089,.0138,.0192,.0284,.0361,.0494,.0604,.0751,.0885,.0985,.1134,.1222,.1288,.1348,.1349]],[0,[0,0,0,0,0,0,0,0,0,.002,.005,.008,.011,.021,.029,.041,.055,.06,.073,.082,.087,.093,.095,.096,.096,.096,.096,.097,.099,.103,.105,.109,.113,.116,.12,.122,.124,.125,.126,.126,.127,.127,.127,.128,.128,.128,.129,.139,.152,.163,.179,.196,.208,.224,.236,.241,.246,.247,.248,.249],[0,0,0,0,0,0,0,0,0,.0001,.0001,.0002,.0004,.0009,.0012,.0018,.0025,.0028,.0035,.0041,.0043,.0046,.0047,.0048,.0048,.0048,.0048,.0048,.0049,.005,.0051,.0052,.0054,.0055,.0056,.0058,.0058,.0059,.0061,.0061,.0062,.0063,.0063,.0064,.0065,.0065,.0066,.0093,.0127,.0172,.0233,.0286,.0338,.0395,.0448,.0474,.0499,.0504,.0506,.0508]]]}};
const capLeft=(n,A,m,bone)=>{const T=CAPSET.on&&CAPT[n];if(!T)return 1;let l=0;for(const t of T.t){const j=Math.min(58.999,Math.log((1+A+t[0])*m/30)/Math.log(1.05));if(j<=0)continue;const i=j|0,at=a=>a[i]+(j-i)*(a[i+1]-a[i]);l+=at(t[1])+bone*at(t[2])}return 1-l/(1+T.b*bone)};
const CAL={烛煌:.97,隐德来希:.88,莫菲丝:.79,涤火杰西卡:.98,水灯心:.27,凯瑟琳:.95,'维娜·维多利亚':1.24,白铁:1.13,慕斯:1.06,塞雷娅:0};
/* 洛洛换掉时另用的校正（同三局不选洛洛的模拟真打，只有 2 局，粗） */
const CAL_NL={'维娜·维多利亚':1.2};
const TF={奥术法阵:'奥术',灵巧涡轮手套:'灵巧',炎国短刀:'炎',卡西米尔竞技旗:'卡西米尔',精准狙击镜:'精准',乌萨斯呼吸器:'乌萨斯',叙拉古正装:'叙拉古',伊比利亚骨刺刀:'伊比利亚',萨尔贡浓茶:'萨尔贡',阿戈尔重刃:'阿戈尔',谢拉格不融冰:'谢拉格',莱塔尼亚小鼓:'莱塔尼亚',迅捷作战粮:'迅捷',坚守盾牌:'坚守',突袭手雷:'突袭',不屈弹射器:'不屈'};
/* 够不够得着首领：2 平时就够得着，1 只有开技能才够得着（按 7 成算，估计值），0 够不着 */
const WALK={铳:1,鳍:1};   // 会走的首领：模拟路线在最下排第 7 列和第 1 列之间来回巡逻，绕开走不了的格
/* 手动定的朝向放在 u.dir（0 右 1 上 2 左 3 下），没有就是自动挑。推荐摆法不带 dir，一律自动 */
const DQ=(u,a)=>u.dir===undefined?a:[u.dir],DK=u=>u.dir===undefined?'':'d'+u.dir;
const A36='0123456789abcdefghijklmnopqrstuvwxyz',RG={},WC={};
const rgOf=(n,el,sk)=>{const v=DATA.rg[n];if(!v)return null;const s=(sk&&v[el*2+1])||v[el*2],k=n+el+sk;if(RG[k])return RG[k];const r=[];for(let i=0;i<s.length;i+=2)r.push([A36.indexOf(s[i])-12,A36.indexOf(s[i+1])-12]);return RG[k]=r};
/* 会走的首领：巡逻路线上有几成的时间在攻击范围里。朝向取最好的一个（0 右 1 上 2 左 3 下）。平时 3 成、开技能 7 成，和不动的首领同一口径 */
function walkOf(u,map){const k=u.n+(u.el?1:0)+u.cell+(map||'m09')+DK(u);if(WC[k])return WC[k];const P=DATA.path[map||'m09'],r=4-(u.cell/7|0),c=u.cell%7+1,b=rgOf(u.n,u.el?1:0,0),s=rgOf(u.n,u.el?1:0,1);if(!b)return WC[k]={f:1,q:u.dir||0};
  let best={f:0,q:u.dir||0};for(const q of DQ(u,[0,1,3,2])){const hit=g=>{const S=new Set(g.map(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return(r+y)+','+(c+x)}));return P.filter(p=>S.has(p[0]+','+p[1])).length/P.length};
    const f=.3*hit(b)+.7*hit(s);if(f>best.f+1e-9)best={f,q}}
  return WC[k]=best}
/* 莫菲丝的影子（卡尔顿）生成在哪：3 技能范围里空着的地面格，炮台和人占着就不出（模拟 6 局逐 0.5 秒记录，全部符合）。
   首领被溅射时，1.5 格内的影子每次都会一起被打倒、撞首领、原地重生：模拟里 (1,7) 能出影子的局她伤害约翻倍，出在 (1,6)、(1,5)、(4,6) 的几乎不撞。溅射圆心是首领根坐标（本地战斗模拟里记了 40 发落点，全在那），半径 1.5，影子半径 0.25，碰到就中：械到 (1,7) 1.49 格，中；到 (1,6) 2.28 格，不中 */
/* 每个首领的体型。at 根坐标（行、列，关卡文件），box 碰撞框 [行下,行上,列左,列右]。大小和偏移来自游戏数据：四个大体型都是 4.95 列 × 2.95 行，中心比根坐标高 1 行，管再往右 1 列；铳、鳍是半径 0.1 的圆 */
const BODY={胄:{at:[2,8],box:[1.525,4.475,5.525,10.475],big:1},械:{at:[2.1,8],box:[1.625,4.575,5.525,10.475],big:1},茧:{at:[2,8],box:[1.525,4.475,5.525,10.475],big:1},管:{at:[2,7],box:[1.525,4.475,5.525,10.475],big:1},铳:{at:[2,8]},鳍:{at:[2,8]}};
const BC=b=>(BODY[b]||BODY.械).at;
/* 攻击范围的格子（1×1）和碰撞框有重叠就算够得着。t: 2 平时、1 只有开技能、0 够不着；q 朝向 0 右 1 上 3 下 */
const BR={};
function boxReach(u,boss){const B=(BODY[boss]||BODY.械).box,el=u.el?1:0,k=u.n+el+u.cell+B+DK(u);if(BR[k])return BR[k];const b=rgOf(u.n,el,0),s=rgOf(u.n,el,1),r=4-(u.cell/7|0),c=u.cell%7+1;if(!b)return BR[k]={t:2,q:u.dir||0};
  const f=g=>{for(const q of DQ(u,[0,1,3]))if(g.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return c+x+.5>B[2]&&c+x-.5<B[3]&&r+y+.5>B[0]&&r+y-.5<B[1]}))return q;return-1};
  const a=f(b),z=f(s);return BR[k]={t:a>=0?2:z>=0?1:0,q:u.dir===undefined?Math.max(0,a>=0?a:z):u.dir}}
/* 莫菲丝 3 技能溅射：圆心是弹打中的位置，半径 1.5 格，碰到首领碰撞框就算（游戏数据） */
const splashHit=(k,boss)=>{const B=(BODY[boss]||BODY.械).box,r=4-(k/7|0),c=k%7+1;return Math.hypot(Math.max(0,B[0]-r,r-B[1]),Math.max(0,B[2]-c))<=1.5};
/* 特殊地面（游戏关卡数据的格子）。优化模块攻速 +25、活性源石攻击 +20% 攻速 +20，数值在关卡文件里；沼泽每秒攻速 −5%、最多 10 层，数值来自 arknights.wiki.gg，和游戏效果数据（每秒叠一层、乘算）对得上。隐匿格不改输出 */
const TILE={m06:{n:'沼泽',c:[4,11,18],mire:1},m12:{n:'蓝箭头',c:[4,11,25],S:25},m04:{n:'红地板',c:[10,17],A:.2,S:20},m09:{n:'隐匿格',c:[10,11,18,25]}};
const tileOf=(k,map)=>{const t=TILE[map||'m09'];return t&&t.c.includes(k)?t:null};
const G2=s=>{const o=[];DATA.maps.find(m=>m.id===s).g.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='G'||ch==='T')o[y*7+x]=1}));return o},GM={};
function ghosts(units,boss,map,tur,fq,who){const u=who||units.find(x=>x.n==='莫菲丝');if(!u)return[];map=map||'m09';const g=GM[map]=GM[map]||G2(map),rg=rgOf(u.n,u.el?1:0,1);if(!rg)return[];
  const q=u.dir!==undefined?u.dir:WALK[boss]?fq||0:boxReach(u,boss).q,r=4-(u.cell/7|0),c=u.cell%7+1,o=[];
  for(let[x,y]of rg){for(let i=0;i<q;i++)[x,y]=[-y,x];const R=r+y,K=c+x;if(R<1||R>4||K<1||K>7)continue;const k=(4-R)*7+K-1;if(!g[k]||units.some(z=>z.cell===k)||(tur&&tur.includes(k)))continue;o.push(k)}return o}
const nearP=(k,[r,c])=>Math.hypot(4-(k/7|0)-r,k%7+1-c)<=1.75,nearBoss=(k,boss)=>nearP(k,BC(boss));
/* 铳、鳍会走，走到第一个被占的地面格就被挡住：站在地面格的干员都能挡（作者实战确认），莫菲丝的影子也能挡；阻挡数是 0 的不行。
   停的位置取前一格和这一格的正中间：本地战斗模拟里被 (1,7) 的影子挡住时，铳停在 (1.49,7.49)、鳍停在 (1.4,7.4)，整场不动。
   路上没人时算没挡住，按巡逻路线估。每边半场各有一只，右边那只不归这边打，不算 */
const NOBLK={水月:1,伊桑:1};
function stopAt(gs,map,units){const P=DATA.path[map||'m09'];let q=[2,8];for(const p of P){const k=(4-p[0])*7+p[1]-1,u=units.find(x=>x.cell===k&&!NOBLK[x.n]),g=!u&&gs.includes(k);if(u||g)return{k,by:u?u.n:'影子',p:[(q[0]+p[0])/2,(q[1]+p[1])/2]};q=p}return null}
/* 场上不止一个莫菲丝。游戏效果数据：影子各出各的、上限各算各的；自己的影子倒下，撞击算自己的；自己打倒的必定重生，别人打倒的 68% 重生。
   本地战斗模拟 3 局（两个莫菲丝，打管、械）：每人只打自己的影子，打不到对方的；撞击各算各的，不打折；排在前面的先上场、先开技能，把他够得着的影子格全占了，后面的人只能用剩下的格。
   所以按名单先后占格：前面的人占掉首领旁边他能出影子的格，后面的人没有剩格就没有撞击。
   返回 gs 影子格、sp 会走的首领停在哪、face 每个莫菲丝的朝向、f 每个莫菲丝有撞击的时间占比 */
function multiMo(units,M,boss,map,tur,noGhost,noStop){const P=DATA.path[map||'m09'],walk=WALK[boss],face=new Map(M.map(u=>[u,u.dir||0]));let sp=null;
  const G=M.map(u=>noGhost?[[],[],[],[]]:walk?[0,1,2,3].map(q=>ghosts(units,boss,map,tur,q,u)):Array(4).fill(ghosts(units,boss,map,tur,0,u)));
  let pick=M.map(u=>u.dir||0);
  if(walk&&!noStop){let best=-1,q0=[2,8];const seen=[];
    // 沿路线一格一格试：首领停在这格前面时，每个人挑一个能打到它、影子又不会更早挡住它的朝向；能打到的人最多的那格胜出
    for(const p of P){const k=(4-p[0])*7+p[1]-1,by=units.find(x=>x.cell===k&&!NOBLK[x.n]),s={k,by:by?by.n:'影子',p:[(q0[0]+p[0])/2,(q0[1]+p[1])/2]};q0=p;
      const op=M.map((u,i)=>DQ(u,[0,1,3,2]).filter(q=>!G[i][q].some(c=>seen.includes(c))).map(q=>({q,r:pointReach(u,s.p,q).t?1:0,c:G[i][q].includes(k)?1:0})));
      if(op.some(o=>!o.length))break;
      const c=op.map(o=>o.reduce((a,b)=>b.r*2+b.c>a.r*2+a.c?b:a));
      if(!by&&!c.some(x=>x.c)){let j=-1,b=null;op.forEach((o,i)=>o.forEach(x=>{if(x.c&&(!b||x.r-c[i].r>b.r-c[j].r)){b=x;j=i}}));if(b)c[j]=b}
      if(by||c.some(x=>x.c)){const v=c.reduce((a,x)=>a+x.r,0);if(v>best){best=v;sp=s;pick=c.map(x=>x.q)}}
      if(by)break;seen.push(k)}}
  const own=M.map((u,i)=>{face.set(u,pick[i]);return G[i][pick[i]]||[]}),near=k=>sp?nearP(k,sp.p):!walk&&nearBoss(k,boss),hit=M.map(u=>walk?!!sp&&pointReach(u,sp.p,face.get(u)).t>0:boxReach(u,boss).t>0);
  const took=new Set(),f=new Map(M.map((u,i)=>{const mine=hit[i]?own[i].filter(k=>near(k)&&!took.has(k)):[];mine.forEach(k=>took.add(k));return[u,mine.length?1:0]}));
  return{gs:[...new Set(own.flat())],sp,face,f}}
/* 减伤：鳍没被挡住时有护盾，只吃 3 成伤害（游戏数据），挡住就没了。铳有小车连着时只吃 2 成；打小车的伤害差不多全传给另一只铳，不算在挡住的这只上。*/
/* 两种减伤都只减物理和法术，真实伤害、元素伤害照吃（游戏效果数据）。tr 是这个人真实、元素伤害占几成。元素伤害要靠灼燃爆发，爆发靠伤害攒，铳只吃 2 成，按少一半算（3 局里烛煌反推） */
const CUT=(boss,sp,tr)=>{const c=boss==='铳'?.2:boss==='鳍'&&!sp?.3:1;return c+(1-c)*(tr||0)};
/* 塔露拉的簇火一波并排 3 个，大体型首领 3 个全中（1 个全额、2 个 15%）；铳、鳍是一个点，按只中 1 个算（推断，没核对） */
const SMALL={塔露拉:1/1.3};
/* 走到停的地方要花时间：模拟逐秒坐标里，鳍 4.2 秒起步、每秒 0.4 格，铳 2.7 秒起步、每秒 0.2 格。
   返回 [停下后占整场几成, 路上打得到的时间占几成]（鳍没停下时只吃 3 成） */
const WK={鳍:[4.2,.4,.3],铳:[2.7,.2,1]};
function walkIn(u,boss,map,sp){const[t0,v,c]=WK[boss];let q=[2,8],t=t0,w=0;for(const p of DATA.path[map||'m09']){const end=(4-p[0])*7+p[1]-1===sp.k,d=Math.hypot(p[0]-q[0],p[1]-q[1])/(end?2:1)/v,r=pointReach(u,[(q[0]+p[0])/2,(q[1]+p[1])/2]).t;
    t+=d;w+=d*c*(r===2?1:r?R1[boss]:0);if(end)break;q=p}return[Math.max(0,120-t)/117,w/117]}   // 不动的首领也是约 3 秒才出场，所以除以 117
/* 停下后只有开技能才够得着的人能打几成：鳍 1 成（模拟里烛煌一次没开出来）；铳旁边有小车给人打，开得出几次，3 局平均 35% */
const R1={鳍:.1,铳:.35};
const PR={};
function pointReach(u,p,only){if(only===undefined)only=u.dir;const el=u.el?1:0,k=u.n+el+u.cell+p+'/'+only;if(PR[k])return PR[k];const b=rgOf(u.n,el,0),s=rgOf(u.n,el,1),r=4-(u.cell/7|0),c=u.cell%7+1;if(!b)return PR[k]={t:2,q:only||0};
  const f=g=>{for(const q of only===undefined?[0,1,3,2]:[only])if(g.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return Math.hypot(Math.max(0,Math.abs(c+x-p[1])-.5),Math.max(0,Math.abs(r+y-p[0])-.5))<=.1}))return q;return-1};
  const a=f(b),z=f(s);return PR[k]={t:a>=0?2:z>=0?1:0,q:only===undefined?Math.max(0,a>=0?a:z):only}}
const farOf=(cell,map,sp)=>{const P=sp?[sp.p]:DATA.path[map||'m09'],r=4-(cell/7|0),c=cell%7+1;return P.filter(p=>Math.hypot(p[0]-r,p[1]-c)>=3).length/P.length};   // 精准狙击镜：离首领 3 格以上才生效
/* 莫菲丝的特性：自己影子挡住的敌人，不在攻击范围里也打得到。所以手动转了朝向，只要影子还挡得住，就算够得着 */
const reachOf=(u,boss,map,sp)=>{if(WALK[boss]){if(sp&&u.dir!==undefined&&u.n==='莫菲丝'&&sp.by==='影子')return 2;if(sp)return pointReach(u,sp.p).t;const f=walkOf(u,map).f;return f>=.5?2:f>0?1:0}return boxReach(u,boss).t};
const faceOf=(u,boss,map,sp)=>WALK[boss]?(sp?pointReach(u,sp.p):walkOf(u,map)).q:boxReach(u,boss).q;
/* 灵巧涡轮手套挨打就整场失效。只让后排吃满。后排 = 离首领远的左边 3 列；其余的列按一半算：模拟逐秒记录里第 4、5 列有人保住、有人丢掉 */
const BACK=3,FRONT=.5;
const cheb=(a,b)=>Math.max(Math.abs(a%7-b%7),Math.abs((a/7|0)-(b/7|0))),manh=(a,b)=>Math.abs(a%7-b%7)+Math.abs((a/7|0)-(b/7|0));
/* 会走的首领停下后，只有开技能才够得着的人几乎开不出技能（鳍那局烛煌一次没放），按 1 成算 */
/* 每个人的朝向（0 右 1 上 2 左 3 下）。能打到首领的朝首领；医疗朝能罩住最多队友的一边，一样多时先右；其余朝右 */
const MEDIC=new Set(["风絮", "莎草", "哈洛德", "乌啾", "瑰盐", "流明", "纯烬艾雅法拉", "华法琳", "夜莺", "Mon3tr", "褐果"]);
function faces(units,boss,map,sp,mq){return units.map(u=>{if(u.dir!==undefined)return u.dir;const el=u.el?1:0;
  if(MEDIC.has(u.n)){const g=rgOf(u.n,el,0)||[],r=4-(u.cell/7|0),c=u.cell%7+1;let b=[-1,0];for(const q of[0,1,3,2]){const S=new Set(g.map(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return(4-r-y)*7+c+x-1+(c+x<1||c+x>7?1000:0)}));const n=units.filter(z=>z!==u&&S.has(z.cell)).length;if(n>b[0])b=[n,q]}return b[1]}
  if(sp&&u.n==='莫菲丝')return mq instanceof Map?mq.get(u):mq;return reachOf(u,boss,map,sp)?faceOf(u,boss,map,sp):0})}
/* 白铁的炮台：前方 3 格的范围（3-13），朝能罩住首领的一边；哪边都罩不住返回 -1 */
const TRG=[[0,0],[1,0],[2,0],[3,0],[1,1],[2,1],[1,-1],[2,-1]];
function turFace(k,boss,sp,qs){const r=4-(k/7|0),c=k%7+1,B=WALK[boss]?sp?[sp.p[0]-.1,sp.p[0]+.1,sp.p[1]-.1,sp.p[1]+.1]:null:(BODY[boss]||BODY.械).box;if(!B)return-1;
  for(const q of qs||[0,1,3,2])if(TRG.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return c+x+.5>B[2]&&c+x-.5<B[3]&&r+y+.5>B[0]&&r+y-.5<B[1]}))return q;return-1}
/* 没选首领时算六个平均：四个不动的合着算，铳、鳍各按自己的走动、体型和减伤单独算 */
const BIG=BOSS.filter(b=>!WALK[b[0]]);
/* 鳍：干员挡它约 16 秒就会放开（本地模拟 6 局，多半是神经损伤让人晕住），它接着往下一个能挡的人走；莫菲丝的影子不会放开。
   没被挡的时间护盾回来，物理和法术只吃 3 成。被挡占比：路线上头两个里有影子 1，两人以上 .85，只有一人 .35 */
function holdOf(gs,map,units){const P=DATA.path[map||'m09'],b=[];for(const p of P){const k=(4-p[0])*7+p[1]-1,u=units.find(x=>x.cell===k&&!NOBLK[x.n]);if(u)b.push(1);else if(gs.includes(k))b.push(2)}return b.slice(0,2).includes(2)?1:b.length>1?.85:.35}
/* 校准用的多半是打械的局，械有一段时间伤害减半；鳍没有这个机制，补回来。只补给按打械校准过的人：没校准过的人本来就没扣过（7 局别的阵容打鳍，都补会偏高六成多） */
const HK=1.3;
function evalTeam(units,C,detail,opt){if(C.boss)return evalOne(units,C,detail,opt);
  const r=[evalOne(units,{...C,bosses:BIG},detail,opt),...Object.keys(WALK).map(b=>evalOne(units,{...C,boss:b,bosses:BOSS.filter(x=>x[0]===b)},detail,opt))],mean=a=>(a[0]*4+a[1]+a[2])/6;
  if(!detail)return mean(r);r[0].out.forEach((o,i)=>o.v=mean(r.map(x=>x.out[i].v)));return{...r[0],tot:mean(r.map(x=>x.tot))}}
function evalOne(units,C,detail,opt){
  const noLuo=!!(opt&&opt.noLuo);   // 洛洛换掉了：不共享，6 名维多利亚恢复原效果（自己每件装备攻击 +40%，进阶 +80%）
  const n=units.length,ham=new Set();units.forEach(u=>u.eq.forEach(e=>HAMS.includes(e[0])&&ham.add(e[0])));
  const E=units.map(u=>fx(u,C,ham)),cov=units.map(covOf),isV=cov.map(c=>c.includes(VIC));
  const L=C.L,Lv=L[VIC]||0,dur=Math.min(200,30+.1*Lv);
  // 每个人的伤害表和共享时间占比
  const T=units.map((u,i)=>{const on={},l={};(cov[i].includes('调和')?[...new Set([...cov[i],...CORE10])]:cov[i]).forEach(b=>{const k=KEY[b];if(k&&C.act(b)&&b!==LING&&!(b===VIC&&!E[i].n)){on[k]=true;l[k]=L[b]||0}});
    if(C.p3&&!OPI[u.n].melee&&!on.precise){on.precise=true;l.precise=L['精准']||0}
    const sw=on.swift?1:0;if(C.sw40&&!on.swift){on.swift=true;l.swift=L['迅捷']}   // 迅捷 40 层起，全队放完技能都有机会回技力
    return table(u,on,l,C.j5&&!!u.el,C.bosses,{p3:C.p3&&!!on.precise,a3:C.a3?(L['奥术']||0)+1e-3:0,k6:!!on.kaz&&(C.cnt['卡西米尔']||0)>=6,s6:!!on.sira&&(C.cnt['叙拉古']||0)>=6,sw})});
  const M=units.filter(u=>u.n==='莫菲丝'),mm=M.length>1?multiMo(units,M,C.boss,C.map,opt&&opt.tur,!!(opt&&opt.noGhost),!!(opt&&opt.noStop)):null;
  let gs=mm?mm.gs:opt&&opt.noGhost?[]:ghosts(units,C.boss,C.map,opt&&opt.tur),sp=mm?mm.sp:WALK[C.boss]&&!(opt&&opt.noStop)?stopAt(gs,C.map,units):null,mq=mm?mm.face:0;
  {const mo=!mm&&sp&&units.find(u=>u.n==='莫菲丝');if(mo&&gs.length)for(const q of DQ(mo,[0,1,3,2])){const g=ghosts(units,C.boss,C.map,opt&&opt.tur,q),s=stopAt(g,C.map,units);if(s&&pointReach(mo,s.p,q).t){gs=g;sp=s;mq=q;break}}}   // 影子出在哪跟她的朝向走：找一个朝过去能打到首领的方向
  const crash=!(opt&&opt.noCrash)&&gs.some(k=>sp?nearP(k,sp.p):!WALK[C.boss]&&nearBoss(k,C.boss));
  const cf=u=>!crash?0:mm?mm.f.get(u):1;   // 这个莫菲丝有多少时间有影子可撞
  const rch=units.map(u=>opt&&opt.noReach?2:reachOf(u,C.boss,C.map,sp));const walk=WALK[C.boss]&&!(opt&&opt.noReach);
  const up=units.map((u,i)=>{if(opt&&opt.miss0&&!rch[i]&&opt.miss0.includes(u.n))return 0;if(C.boss==='鳍'&&walk&&rch[i]<2&&!MEDIC.has(u.n))return 0;   // 鳍：平时够不着它的人没有目标，开不出技能，也就共享不了（模拟 3 局：这样算 13.9/13.9/61，模拟 12.5/22.5/79 万）。铳有小车路过当目标，不这样算
    if(noLuo||!C.share||!isV[i]||!E[i].n||NOSHARE[u.n])return 0;const c=T[i].cyc,s=START[u.n]!==undefined?START[u.n]:Math.min(60,Math.max(3,c.t0||10));const per=c.T>0?c.T:1;return Math.max(0,(120-s)/120*Math.min(1,dur/per))});
  const R=units.map((u,i)=>{const r={...E[i],from:[],bot:E[i].bot.map(x=>[x,1])};const far=!OPI[u.n].melee||u.n==='涤火杰西卡';
    if(!far)r.Ss=0;   // 手套只给远程；狙击镜近战也吃（维娜 6 种摆法对模拟：不给时偏差 0.60–1.83，给了 0.75–1.27）
    for(let j=0;j<n;j++)if(j!==i&&up[j]&&cheb(u.cell,units[j].cell)<=1){const e=E[j],w=up[j];r.from.push(j);
      r.A+=e.A*w;r.S+=e.S*w;r.M*=1+(e.M-1)*w;if(far)r.Ss+=e.Ss*w;r.Ms*=1+(e.Ms-1)*w;r.bone+=e.bone*w;for(const x of e.bot)r.bot.push([x,w]);r.re+=e.re*w;r.dag+=e.dag*w;r.tmp+=e.tmp*w;if(e.fire)r.fire=Math.max(r.fire,w)}
    const dd=opt&&opt.dd;   // 只给检验用：同名装备不叠。模拟对照局证实同名锤完整叠加，默认叠
    if(dd){const best={};const put=(it,w)=>{for(const[nm,f]of it){if(!dd(nm))continue;const a=(f.a||0)*w,o=best[nm];const sp=(f.s||0)*w;if(!o){best[nm]=[a,sp,f,w];continue}
        r.A-=Math.min(a,o[0]);r.S-=f.s>=0?Math.min(sp,o[1]):0;if(f.bone)r.bone-=f.bone*Math.min(w,o[3]);
        if(f.m){const lo=Math.min(w,o[3]);const d=1+((w<=o[3]?f.m:o[2].m)-1)*lo;if(f.far){if(far)r.Ms/=d}else r.M/=d}
        if(f.bot){const k=r.bot.findIndex(x=>x[1]===Math.min(w,o[3]));if(k>=0)r.bot.splice(k,1)}
        best[nm]=[Math.max(a,o[0]),Math.max(sp,o[1]),f,Math.max(w,o[3])]}};put(E[i].items,1);for(const j of r.from)put(E[j].items,up[j])}
    if(opt&&opt.glove){const k=opt.glove(u.n);for(const j of[i,...r.from])for(const[nm,f]of E[j].items)if(nm==='灵巧涡轮手套'&&far)r.Ss-=(1-k)*f.s*(j===i?1:up[j])}
    if(opt&&opt.tb){r.bot=[];for(let j=0;j<n;j++){const w=j===i?1:opt.tb===2?1:up[j];if(w)for(const x of E[j].bot)r.bot.push([x,w])}}
    r.Ss*=u.cell%7<BACK?1:(opt&&opt.front!==undefined?opt.front:FRONT);
    if(walk)r.Ms=1+(r.Ms-1)*farOf(u.cell,C.map,sp);else if(u.cell%7>(C.boss==='管'?3:4))r.Ms=1;r.S+=r.Ss;r.M*=r.Ms;return r});
  // 首领灼燃爆发覆盖率：法术干员带（或被共享到）灼燃锤；塔露拉在场 0.88
  let burn=units.some(u=>u.n==='塔露拉')?.88:0;
  units.forEach((u,i)=>{const iv=DATA.iv[u.n];if(iv&&R[i].fire&&!T[i].zero&&rch[i])burn=Math.max(burn,R[i].fire*Math.min(.96,Math.max(.58,.96-.38*(iv-1.6)/1.4)))});
  if(opt&&opt.burn!==undefined)burn=opt.burn;
  // 多功能补剂：带着它（或被共享到）的人每次造成伤害，给自己的盟约加临时层数，每人封顶 12/24。层数是全队共用的，所以几个人吃到就叠几份

  let tmpV=0,tmpL=0;if(!(opt&&opt.tmp0))R.forEach((r,i)=>{if(!r.tmp||T[i].zero||!rch[i])return;if(isV[i])tmpV+=r.tmp;if(cov[i].includes(LING))tmpL+=r.tmp});
  const hold=C.boss==='鳍'&&sp?holdOf(gs,C.map,units):1;
  let tot=0;const out=[];const has=(n,el)=>units.findIndex((x,j)=>x.n===n&&(!el||x.el)&&rch[j]>0);
  const same3=(()=>{const c={},sn={};units.forEach(u=>{const b=BASE[u.n];if(b&&!sn[u.n]){sn[u.n]=1;c[b[2]]=(c[b[2]]||0)+1}});return Object.values(c).some(x=>x>=3)})();
  const insp=[];units.forEach((u,i)=>{const p=INSP[u.n],e=u.el?1:0;if(!p)return;let a=R[i].A+(C.j2&&e?.3:0);const cv=u.n==='魔王'?[...cov[i],...CORE10]:cov[i].slice();if(C.p3&&!cv.includes('精准'))cv.push('精准');for(const b in BATK)if(cv.includes(b)&&C.act(b))a+=BATK[b][0]+BATK[b][1]*(L[b]||0);insp.push([i,BASE[u.n][e]*(1+a)*p[e]+p[2+e]])});
  const gv=AURA.filter(x=>units.some(z=>z.n===x[0])&&(x[0]!=='黍'||same3));
  const aura=(u,i)=>{let A=0,S=C.a50;const e=u.el?1:0,b=BASE[u.n];if(!b)return[A,S];if(u.n!=='浊心斯卡蒂'){const g={};for(const[j,v]of insp)if(j!==i&&units[j].n!==u.n&&manh(u.cell,units[j].cell)<=2)g[units[j].n]=Math.max(g[units[j].n]||0,v);for(const k in g)A+=g[k]/b[e]}
    for(const[n,k,to,v0,v1]of gv){let v=0;units.forEach((z,j)=>{if(z.n!==n||j===i||u.n===n)return;if(to==='all'||(to==='near'?cheb(u.cell,z.cell)<=1:b[2]===to))v=Math.max(v,z.el?v1:v0)});if(k==='a')A+=v;else S+=v}
    return[A,S]};
  // 敌人受到的伤害增加：凛御银灰（不给自己）和精锐铃兰，两个取大的，不相乘
  const sv=has('凛御银灰'),li=has('铃兰',1),svm=sv<0?1:units.some(u=>u.n==='凛御银灰'&&u.el)?1.18:1.1;
  const lim=li<0?1:1+.2*Math.min(1,.39*Math.min(6,1+(Math.max(0,R[li].S)+C.a50+(C.act('叙拉古')&&cov[li].includes('叙拉古')?25+.8*(L['叙拉古']||0):0))/100));
  const vuln=u=>Math.max(u.n==='凛御银灰'?1:svm,lim)*(u.n==='贝洛内'?u.el?1.25:1.12:1);   // 贝洛内：首领血越少伤害越高，按从满血打到空平均
  // 谢拉格要首领在寒冷里才吃满：不融冰按件数和出手快慢估，耶拉自己也给，6 谢拉格另算。引擎按全程寒冷算，这里折回来
  let cold=1;if(C.act('谢拉格')){let ice=0,h=0,k=0;units.forEach((u,i)=>{const c=u.eq.reduce((a,e)=>a+(e[0]==='谢拉格不融冰'?e[1]?2:1:0),0);if(c&&!T[i].zero&&rch[i]){ice+=c;h++;k+=Math.max(1,Math.min(6,1+Math.max(0,R[i].S+(cov[i].includes(LING)?C.ling:0))/100)/(DATA.iv[u.n]||1.3)*1.3)}});
    const y=units.some(u=>u.n==='耶拉'&&u.el)?.47:units.some(u=>u.n==='耶拉')?.38:0,Ls=L['谢拉格']||0,c0=ice?1-.9*Math.pow(.845,ice/h*k):0,c6=(C.cnt['谢拉格']||0)>=6?.8*Math.min(1,(20+.1*Ls)/25):0,c=1-(1-c0)*(1-y)*(1-c6);cold=(1.25+c*(.1+.01*Ls))/(1.35+.01*Ls)}
  units.forEach((u,i)=>{const r=R[i],t=T[i];if(t.zero){if(detail)out.push({v:0,r,up:up[i],reach:rch[i]});return}
    let ling=cov[i].includes(LING)?C.ling:0;if(!ling&&C.ling)for(let j=0;j<n;j++)if(j!==i&&cov[j].includes(LING)&&(C.lingR===2?cheb(u.cell,units[j].cell)<=1:manh(u.cell,units[j].cell)<=1)){ling=C.ling;break}
    if(ling)ling+=tmpL;
    let A=r.A+(C.j2&&u.el?.3:0)+(noLuo&&C.share&&isV[i]?u.eq.reduce((a,e)=>a+(e[1]&&EQ[e[0]][1]?.8:.4),0):0),S=r.S+ling;{const z=aura(u,i);A+=z[0];S+=z[1]}const xm=vuln(u)*(cold<1&&(cov[i].includes('谢拉格')||cov[i].includes('调和'))?cold:1);
    if(r.dag&&t.cyc.T>0){const T0=t.cyc.t0+9,P=t.cyc.T+2.2;let ac=0;for(let k=0;k<10;k++)ac+=Math.max(0,120-T0-k*P);A+=r.dag*ac/120}
    const ti=opt&&opt.noTile?null:tileOf(u.cell,C.map);if(ti){A+=ti.A||0;S+=ti.S||0}
    const at0=(s)=>{let v=look(t.base,A,s),b=r.bone?look(t.bone,A,s)*r.bone:0;if(u.n==='莫菲丝'){const f=cf(u),h=(1+s/100)/1.6;if(b&&f<1)b*=f+(1-f)*(h/(h+5));if(mm)v*=(2*h+.5*f)/(2*h+.5)}   // 骨刀每跳撞击都触发，没有撞击就只剩普攻；不止一个莫菲丝时，分不到撞击的人连表里默认的半数撞击也去掉
      if(burn&&t.burn){v=v*(1-burn)+burn*look(t.burn,A,s);if(b){const q=look(t.bone,A,s);if(q>0)b*=1-burn+burn*look(t.bburn,A,s)/q}}
      v+=b;for(const x of r.bot)v*=1+x[0]*x[1]*burn;return v}   // 几瓶共享到同一人是相乘：模拟带瓶/去瓶对照 1 瓶 ×1.5、2 瓶 ×2.25;
    const at=ti&&ti.mire?s=>.04*at0(s)+.96*at0(Math.max(-80,(100+s)/2-100)):at0;   // 沼泽约 10 秒叠满，之后攻速减半
    let v;const bad=C.boss&&badOf(C.boss,C.map)[u.cell]||0;
    if(C.boss==='械'&&bad)v=(1-bad)*at(S)+bad*at(Math.max(-80,S-((opt&&opt.slow)??40)));
    else if(C.boss==='茧')v=(.58*at(S)+.42*at(Math.max(-80,S-50)))*(1-bad*.5);
    else v=at(S)*(1-bad);
    v*=r.M*(walk?sp?((w,f)=>f*w[0]+w[1])(walkIn(u,C.boss,C.map,sp),[0,R1[C.boss],1][rch[i]]):walkOf(u,C.map).f:[0,.7,1][rch[i]])*(walk?CUT(C.boss,sp,burn&&t.burn?t.tr*(1-burn)+t.trb*burn*(C.boss==='铳'?.5:1):t.tr)*(SMALL[u.n]||1)*(C.boss==='鳍'&&sp?(CAL[u.n]===undefined?1:HK)*(hold+(1-hold)*(.3+.7*(t.tr||0))):1):1);if(!(opt&&opt.raw)){const k=(noLuo&&CAL_NL[u.n])||CAL[u.n];v*=k===undefined?1:k}if(r.re&&t.cyc.T>8)v*=1+Math.min(.15,.5*r.re*.4);
    if(tmpV&&isV[i]&&E[i].n&&C.vicOn)v*=(1.25+.008*L9(Lv+tmpV))/(1.25+.008*Lv);
    v*=xm;
    if(opt&&opt.reach){const x=u.cell%7;if(!walk)v*=1-.005*(4-Math.min(x,4))}   // 只在找最优时用：同样好就站得离首领近一点
    const cl=C.boss==='铳'?1:capLeft(u.n,A,xm*r.M*r.bot.reduce((p,x)=>p*(1+x[0]*x[1]),1)*(isV[i]&&E[i].n&&C.vicOn?1.25+.008*L9(Lv+tmpV):1),r.bone+(C.act('奥术')&&cov[i].includes('奥术')?(.2+.004*(C.L['奥术']||0))/.25:0));v*=cl;   // 铳连着小车只吃 2 成，每段都小，不算上限
    tot+=v;if(detail)out.push({cl,v,r,A,S,burn,up:up[i],bad,ling:!!ling,reach:rch[i]})});
  return detail?{tot,out,burn,gs,crash,sp,face:faces(units,C.boss,C.map,sp,mq),...(mm?{cf:units.map(u=>u.n==='莫菲丝'?cf(u):0)}:{})}:tot}
