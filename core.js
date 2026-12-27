/* 洛洛装备/站位计算核心：node 和网页 Worker 共用。依赖 DPS（engine.js）和 DATA（data.json）。
   规则和数值来自游戏数据；没有照模拟结果凑的系数，模拟只用来检查误差。 */
const VIC='维多利亚', LING='灵巧';
const NEED={炎:3,萨尔贡:3,维多利亚:3,谢拉格:3,阿戈尔:3,叙拉古:3,卡西米尔:3,乌萨斯:3,伊比利亚:3,莱塔尼亚:3,精准:2,迅捷:2,灵巧:2,突袭:2,奥术:2,协防干员:2,不屈:2};
const KEY={炎:'yan',维多利亚:'vic',谢拉格:'she',叙拉古:'sira',卡西米尔:'kaz',乌萨斯:'us',伊比利亚:'iberia',莱塔尼亚:'ley',精准:'precise',迅捷:'swift',灵巧:'ling',突袭:'assault',奥术:'arc',协防干员:'fang',不屈:'bq'};
/* 装备：[普通, 进阶]；a 攻击力 s 攻速 m 伤害倍数 bone 骨刀次数 bot 瓶装 re 技力 dag 短刀 tmp 补剂临时层数；far 近战不吃；c 同构体能配出的盟约 */
/* 竞技旗：部署后 15 秒加成 a，之后每 0.5 秒少 d；首领 3 秒出场，按 117 秒平均 */
const FLAG=(a,d)=>{let v=a*12;for(let x=a-d;x>0;x-=d)v+=x*.5;return 1+v/117};
const H=(a,b,s,x)=>[{a:a,s:s||0,...x},{a:b,s:s||0,...x}];
const EQ={
 维式重锤:H(.15,.25),战栗维式重锤:H(.2,.35),坚固维式重锤:H(.25,.45),加速维式重锤:H(.25,.45,30),灼燃维式重锤:H(.3,.5,0,{fire:1}),电流维式重锤:H(.3,.5),终极维式重锤:[{ult:1}],
 瓶装烈性反应:[{bot:.3},{bot:.5}],伊比利亚骨刺刀:[{bone:1},{bone:2}],精准狙击镜:[{m:1.3,far:1},{m:1.5,far:1}],
 阿戈尔重刃:H(.4,.6,-10),源石溶剂:H(.4,.6),双模机械臂:H(.3,.5,0,{weak:1}),佣兵名牌:[{bond:.06},{bond:.12}],灵巧涡轮手套:[{s:36.8,far:1},{s:55.2,far:1}],
 动能加速器:[{acc:1}],动能单手弩:[{m:1.09}],动能轰击弩:[{acc:1,m:1.09}],汲取者之心:[{a:.3,s:30}],汲取者之镰:[{a:.3,s:30}],天马之枪:[{a:.5}],天马之耀:[{a:.5}],
 叙拉古正装:[{s:15},{s:25}],乌萨斯呼吸器:H(.2,.3),卡西米尔竞技旗:[{m:FLAG(.35,.04)},{m:FLAG(.6,.07)}],炎国短刀:[{dag:.05},{dag:.08}],萨尔贡浓茶:[{re:.15},{re:.25}],多功能补剂:[{tmp:12},{tmp:24}],
 变形同构体:[{iso:1}],
 /* 只用来配同构体转职，自身效果没算 */
 奥术法阵:[{tf:1},{tf:1}],谢拉格不融冰:[{tf:1},{tf:1}],莱塔尼亚小鼓:[{tf:1},{tf:1}],迅捷作战粮:[{tf:1},{tf:1}],坚守盾牌:[{tf:1},{tf:1}],突袭手雷:[{tf:1},{tf:1}],不屈弹射器:[{tf:1},{tf:1}],
 其他装备:[{},{}]};
/* 这两件的效果没法折成加攻或倍数，逐人用引擎量好倍率：[普通, 精锐]。天马之耀 = 每段伤害另加 30% 攻击力的真伤；汲取者之镰 = 技能期间效果翻倍 */
const EQX={天马之耀:{tr:.3},汲取者之镰:{sk:.3}};
/* 组合装备没有进阶版，在「每件 +40% / 进阶 +80%」里按进阶算 */
const ADV6={天马之耀:1,汲取者之镰:1,动能轰击弩:1};
const HAMS=['战栗维式重锤','坚固维式重锤','加速维式重锤','灼燃维式重锤','电流维式重锤'];
const isHam=n=>n.endsWith('维式重锤');
/* 开技能的条件，来自游戏数据里的技能触发表。N（没列的人）和 S：技能范围够得着敌人、技力攒满就开，平时的攻击范围里有没有人不管。本地战斗模拟逐个试过：打胄 S 类 14 个；N 类的逻各斯 3、凛御银灰 3、铃兰 3、酒神 3、贝洛内 2、维娜 2 打胄、铳、鳍共 7 局，都是这样。其余没逐个试，按同一条默认规则推；
   A：随时能开；M：治疗技能，要有队友受伤，按开不出算；P：被动技能，没有开启这一下；数组：游戏给这个技能单独定的范围，没逐个试过 */
const TG={"拜松":["S","S"],"截云":["S","S"],"风絮":["M","M"],"余":["S","S",[[0,2],[1,2],[2,2],[0,1],[1,1],[2,1],[3,1],[0,0],[1,0],[2,0],[3,0],[0,-1],[1,-1],[2,-1],[3,-1],[0,-2],[1,-2],[2,-2]]],"黍":["S","S","N"],"烛煌":["S","S","S"],"夕":["S","S","S"],"泡泡":["S","S"],"莎草":["M","M"],"卡涅利安":["S","S","S"],"至简":["S","S"],"森蚺":["P","S","S"],"异客":["S","S","A"],"鸿雪":["S","S","S"],"真言":["S","S","S"],"Miss.Christine":["S","S"],"哈洛德":["M","M"],"水灯心":["S","S"],"凯瑟琳":["P","N"],"涤火杰西卡":["S","S","S"],"维娜·维多利亚":["N","A",[[-1,1],[0,1],[1,1],[-1,0],[0,0],[1,0],[-1,-1],[0,-1],[1,-1]]],"角峰":["S","S"],"雪猎":["S","S"],"极光":["S","S"],"耶拉":["S","S"],"圣聆初雪":["S","S",[[-1,2],[0,2],[1,2],[-2,1],[-1,1],[0,1],[1,1],[2,1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[-1,-2],[0,-2],[1,-2]]],"锏":["N","A","A"],"安哲拉":["S","S"],"深巡":["S","S"],"斯卡蒂":["N","P","N"],"乌尔比安":["N","N",[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0]]],"浊心斯卡蒂":["A","A","A"],"复奏":["S","S"],"奥斯塔":["S","S"],"伺夜":["A","A","A"],"斥罪":["S","S","S"],"安洁莉娜":["N","S","S"],"贝洛内":["N","N",[[-1,2],[0,2],[1,2],[-2,1],[-1,1],[0,1],[1,1],[2,1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-2,-1],[-1,-1],[0,-1],[1,-1],[2,-1],[-1,-2],[0,-2],[1,-2]]],"荒芜拉普兰德":["S","S","A"],"野鬃":["P","N"],"砾":["P","P"],"瑕光":["S","S","S"],"历阵锐枪芬":["N","P"],"远牙":["S","S",[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0]]],"玛恩纳":["S","S",[[0,2],[1,2],[0,1],[1,1],[2,1],[0,0],[1,0],[2,0],[3,0],[0,-1],[1,-1],[2,-1],[0,-2],[1,-2]]],"耀骑士临光":["N","P","N"],"折桠":["S","S"],"乌啾":["M","M"],"维伊":["S","S","S"],"怒潮凛冬":["N","N",[[1,1],[0,0],[1,0],[2,0],[1,-1]]],"冻河":["A","A","A"],"塔露拉":["N","N","A"],"深靛":["S","S"],"蓝毒":["S","S"],"瑰盐":["M","M"],"旅骨":["S","S"],"流明":["M","M","M"],"艾丽妮":["N","A","A"],"引星棘刺":["S","S","S"],"折光":["S","S"],"车尔尼":["S","S"],"黑键":["S","S","S"],"艾雅法拉":["S","S","S"],"纯烬艾雅法拉":["M","M","A"],"灰喉":["S","S"],"承曦格雷伊":["S","S"],"空弦":["S","S","S"],"霍尔海雅":["S","S","S"],"迷迭香":["S","S","S"],"蕾缪安":["S","S","S"],"陨星":["S","S"],"W":["S","S","S"],"妮芙":["S","S","S"],"云迹":["P","N"],"华法琳":["M","M"],"蛇屠箱":["S","S"],"塞雷娅":["S","S","S"],"机械师":["S","S","S"],"星源":["S","S"],"渡桥":["A","A"],"寒檀":["S","S"],"逻各斯":["S","S","N"],"吉星":["S","S"],"阿米娅":["S","S","S"],"锡人":["S","S"],"可露希尔":["A","A","A"],"伊桑":["P","N"],"史尔特尔":["N",[[0,0],[1,0],[2,0]],[[0,0],[1,0],[2,0],[3,0]]],"宴":["N","P"],"魔王":["A","A","A"],"夜莺":["M","M","M"],"Mon3tr":["M","M","M"],"“暴躁铁皮”":["S"],"缪尔赛思":["A","A","A"],"褐果":["M","M"],"卡达":["S","S"],"赤刃明霄陈":["N","A","N"],"维什戴尔":["S","S","A"],"镜匠":["S","S"],"莫菲丝":["S","S","S"]};   // 每个技能一项
/* 引擎给出的序号换成第几个技能。引擎整局用伤害最高的那个技能，攻击范围、开技能条件都跟着它走；没用技能（-1）时按 DATA.sk */
const SKM={艾雅法拉:[3,2],仇白:[1,3],真言:[1,2],圣聆初雪:[3,2],塔露拉:[3,1],'维娜·维多利亚':[3,1,2],黑键:[1,3],鸿雪:[3,2],雪猎:[2,1],莫菲丝:[3,1],夏栎:[2]},SKU={};
let OPSG;const near=(G,x)=>{let b=0;for(let i=1;i<G.length;i++)if(Math.abs(G[i]-x)<Math.abs(G[b]-x))b=i;return b};
const skNo=(n,k)=>n==='阿米娅'||!(k>=0)||k===null?DATA.sk[n]||0:SKM[n]?SKM[n][k]:(OPSG=OPSG||new Set(DPS.gen())).has(n)?k+1:DATA.sk[n]||0;
const skOf=(n,el)=>SKU[n+(el?1:0)]||DATA.sk[n]||0,trig=(n,el,k)=>{const g=(TG[n]||[])[Math.max(1,k||skOf(n,el))-1];return g==='N'?undefined:g};
const skSame=(n,a,b)=>((DATA.rs[n]||[])[a-1]||'')===((DATA.rs[n]||[])[b-1]||'')&&JSON.stringify(trig(n,0,a))===JSON.stringify(trig(n,0,b));
const BOSS=[['胄',1200,30],['铳',1100,60],['管',700,50],['械',600,30],['茧',800,30],['鳍',600,30]];
/* 械的机制（游戏数据）：两侧各有一个「冲击之械」，从第 6 列飞向左边。它挡在你和首领中间时，你的伤害减半；飞过去以后，第 2~4 排的人攻速 −100。
   一轮的动作时间（出场、飞出、重新召唤）取自本地战斗模拟的逐秒记录：3–28 秒、76–97 秒挡在前面，其余时间是攻速区域。首领 3 秒出场，所以按 117 秒算占比 */
/* 冲击之械挨一下 500 以上的伤害就往首领那边退 0.05 格，每秒最多半格，退到首领身上就没了。莫菲丝 3 技能在首领左边炸开（半径 1.5 格），正好打在它起飞的地方：
   它起飞时她在开技能，这一轮就没有攻速区域；没开的话，到她下次开技能为止。别的群攻能不能推走它没有算 */
const ARM={col:5,half:[[0,28],[77,97]],win:[[28,75],[97,120]]};
/* 时间都从开战算起。首领胄、管 3.45 秒才出现，其余 3.35 秒（本地战斗模拟里读到的帧数，由哪个数据决定没查清），每秒伤害从它出现算到被打死，120 秒打不死就算到 120 秒。
   LOCK=true（或 opt.lock）是只给核对用的旧口径：首领不死，算满 120 秒 */
let LOCK=false;const BORN={胄:3.45,管:3.45},bornAt=b=>BORN[b]||3.35;
// 械降攻速的两段：莫菲丝开着技能时不会开始，中途开技能就打断
const slowWin=c=>!c||!(c.T>32)?ARM.win:ARM.win.map(([a,b])=>{let e=b;for(let k=Math.max(3,c.t0);k<120;k+=c.T){if(k<=a&&a<k+32)e=a;else if(k>a)e=Math.min(e,Math.max(a,k))}return[a,e]});
const OPI={};DATA.ops.forEach(o=>OPI[o[0]]={t:o[1],cov:o[2],melee:!!o[3]});
const GA=[0,.4,.8,1.2,1.8,2.6,3.6,5,7,10],GS=[-100,-80,-40,0,30,60,80,100,120,140,160,180,200,220,240,260,280,300,320,340,360,380,400,420,440,460,480,500];
// m：超过最后一格最多往外推几倍。攻击力接近直线，可以推；攻速到 +500 封顶（出手间隔取整有台阶），不能推
const seg=(g,x,m)=>{let i=0;while(i<g.length-2&&x>g[i+1])i++;return[i,Math.min(Math.max((x-g[i])/(g[i+1]-g[i]),0),i===g.length-2?m:1)]};
/* 引擎里叫法不一样的人 */
const DN={'“暴躁铁皮”':'暴躁铁皮',赤刃明霄陈:'火陈'};DATA.iv['赤刃明霄陈']=1.25;
/* 整队增益（来自本地战斗模拟和游戏数据）。BASE：[普通白值, 精锐白值, 职业]，职业 0 术师 */
const BASE={"拜松":[334.5,388.7,3],"截云":[695.2,895.1,1],"风絮":[404.8,480.4,4],"诗怀雅":[634.7,776.0,2],"余":[602.8,763.2,3],"仇白":[667.7,806.1,2],"黍":[458.7,555.1,3],"老鲤":[752.4,911.3,6],"烛煌":[645.7,813.2,0],"夕":[885.5,1080.7,0],"艾丝黛尔":[563.6,741.3,2],"泡泡":[345.4,393.6,3],"莎草":[371.4,495.2,4],"卡涅利安":[837.1,996.5,0],"至简":[294.8,359.5,0],"森蚺":[918.5,1131.9,3],"异客":[663.3,820.8,0],"佩佩":[1229.8,1476.4,2],"鸿雪":[774.4,1009.7,1],"真言":[675.4,852.8,0],"慕斯":[584.0,717.9,2],"Miss.Christine":[515.8,639.0,0],"哈洛德":[324.9,418.7,4],"水灯心":[569.8,689.8,1],"凯瑟琳":[501.6,600.8,5],"涤火杰西卡":[507.1,627.0,3],"白铁":[568.7,669.9,5],"维娜·维多利亚":[631.4,756.3,2],"酒神":[477.4,581.2,5],"角峰":[343.8,394.3,3],"雪猎":[913.9,1114.6,1],"极光":[821.7,1014.2,3],"耶拉":[270.6,329.8,0],"初雪":[391.6,452.4,5],"灵知":[451.0,524.4,5],"圣聆初雪":[827.2,968.2,0],"凛御银灰":[557.7,682.6,7],"锏":[569.8,726.9,2],"幽灵鲨":[601.4,791.9,2],"安哲拉":[969.6,1219.8,1],"深巡":[400.4,503.8,3],"斯卡蒂":[962.5,1149.2,2],"归溟幽灵鲨":[700.7,852.7,6],"水月":[796.4,988.6,6],"歌蕾蒂娅":[704.0,870.9,6],"乌尔比安":[1498.2,1774.4,2],"浊心斯卡蒂":[365.2,449.6,5],"克莱门莎":[877.8,992.3,2],"拉普兰德":[606.3,748.3,2],"复奏":[737.0,915.3,0],"忍冬":[533.5,646.4,7],"奥斯塔":[645.7,788.6,1],"伺夜":[415.8,499.1,7],"斥罪":[782.1,961.3,3],"安洁莉娜":[521.4,627.7,5],"铃兰":[502.7,567.6,5],"贝洛内":[565.4,704.3,2],"荒芜拉普兰德":[343.2,419.6,0],"野鬃":[486.8,620.2,7],"砾":[387.2,473.3,6],"瑕光":[470.8,574.2,3],"历阵锐枪芬":[553.3,672.9,7],"远牙":[1122.0,1356.5,1],"玛恩纳":[358.6,417.8,2],"薇薇安娜":[606.1,728.8,2],"焰尾":[501.6,609.4,7],"耀骑士临光":[1009.8,1257.3,2],"折桠":[701.0,871.7,3],"烈夏":[603.2,766.3,2],"真理":[480.0,564.1,5],"乌啾":[413.6,527.7,4],"奥尔佳":[619.3,725.9,2],"赫拉格":[723.8,879.1,2],"维伊":[1256.2,1545.1,0],"怒潮凛冬":[1210.0,1426.6,2],"冻河":[774.4,874.3,5],"塔露拉":[855.8,952.1,2],"深靛":[1013.5,1248.8,0],"蓝毒":[485.7,603.1,1],"瑰盐":[279.4,367.5,4],"海沫":[625.9,708.9,2],"旅骨":[410.3,504.6,6],"温蒂":[602.8,751.9,6],"流明":[475.2,587.0,4],"艾丽妮":[557.7,712.6,2],"棘刺":[661.1,803.2,2],"引星棘刺":[445.5,570.5,6],"地灵":[451.6,525.0,5],"折光":[545.5,669.4,0],"车尔尼":[550.0,652.7,3],"黑键":[1304.6,1582.2,0],"艾雅法拉":[618.2,742.4,0],"纯烬艾雅法拉":[398.2,487.7,4],"灰喉":[456.0,577.2,1],"承曦格雷伊":[603.6,714.9,1],"空弦":[499.4,591.8,1],"霍尔海雅":[607.2,730.0,0],"迷迭香":[677.6,813.9,1],"蕾缪安":[1133.0,1423.2,1],"陨星":[747.6,950.9,1],"波登可":[471.9,571.7,5],"青枳":[400.4,475.2,7],"W":[820.6,1026.6,1],"妮芙":[634.7,799.3,0],"霜叶":[574.9,723.2,2],"云迹":[628.1,753.8,6],"华法琳":[474.1,590.1,4],"隐德来希":[672.1,813.9,2],"帕拉斯":[662.2,833.7,2],"摆渡人":[598.6,812.4,2],"蛇屠箱":[341.0,388.3,3],"罗比菈塔":[488.4,574.0,5],"塞雷娅":[426.8,552.5,3],"机械师":[467.5,641.7,3],"夏栎":[402.1,492.8,5],"星源":[586.7,735.7,0],"淬羽赫默":[425.7,533.5,5],"渡桥":[429.9,540.7,7],"寒檀":[745.8,891.7,0],"逻各斯":[641.3,791.2,0],"星极":[567.8,709.6,2],"吉星":[705.1,841.9,1],"阿米娅":[491.7,607.1,0],"遥":[465.3,582.3,5],"锡人":[402.4,506.6,6],"山":[548.9,669.1,2],"可露希尔":[459.8,545.2,7],"杰克":[483.9,594.8,2],"铸铁":[533.7,668.4,2],"伊桑":[661.1,832.2,6],"赫德雷":[1504.8,1790.5,2],"史尔特尔":[629.2,788.5,2],"宴":[657.8,808.9,2],"风丸":[653.4,805.6,6],"魔王":[336.6,412.2,5],"夜莺":[308.0,403.0,4],"Mon3tr":[491.7,613.0,4],"“暴躁铁皮”":[760.1,936.0,3],"缪尔赛思":[475.2,568.3,7],"褐果":[350.4,436.0,4],"卡达":[284.9,346.7,0],"溯光星源":[486.2,591.1,5],"赤刃明霄陈":[627.0,753.4,2],"维什戴尔":[676.5,801.7,1],"镜匠":[522.6,659.8,3],"莫菲丝":[653.4,776.2,0]};
const CORE10=['炎','萨尔贡','维多利亚','谢拉格','阿戈尔','叙拉古','卡西米尔','乌萨斯','伊比利亚','莱塔尼亚'];
/* 盟约给的攻击力，只用来算给鼓舞的人自己的面板 */
const BATK={莱塔尼亚:[.3,.01],乌萨斯:[.35,.0075],突袭:[.25,.01],精准:[.1,.012],炎:[.23,.009]};
/* 鼓舞：2 格内的队友固定加攻 = 给的人面板 × 比例 [普通, 精锐]，再乘技能开着的时间。INW：[技力, 初始技力, 开多少秒（0 = 开到结束）]。浊心自己不吃别人的鼓舞 */
const INSP={魔王:[.65,.8],浊心斯卡蒂:[.3,.45]},INW={魔王:[[35,5,35],[35,10,35]],浊心斯卡蒂:[[66,0,0],[64,0,0]]};
/* 天赋类：[给的人, 攻击 a / 攻速 s / 最终伤害 m, 给谁（all 全体，near 周围 8 格，数字 = BASE 里的职业，名单，盟约名）, 普通, 精锐]。怒潮凛冬另外乘她开技能的时间；奥尔佳打得到首领时再加 7%；Mon3tr 的重构体单独算 */
const SEA=["幽灵鲨","斯卡蒂","歌蕾蒂娅","归溟幽灵鲨","乌尔比安","安哲拉"];
const AURA=[['艾雅法拉','a',0,.16,.16],['奥尔佳','a','near',.05,.05],['引星棘刺','s','all',5,5],['黍','s','all',12,12],['帕拉斯','a',['铸铁','摆渡人'],.25,.3],['佩佩','a',2,.2,.2],
 ['安洁莉娜','s','all',8,8],['安哲拉','s',SEA,8,14],['斯卡蒂','a',SEA,.16,.16],['波登可','a',5,.07,.11],['怒潮凛冬','a','all',.18,.18],['怒潮凛冬','a',['烈夏','真理'],.18,.18],['蕾缪安','m',['空弦'],.18,.18]];
/* 受击回复技能的人，瑕光在场时多回技力，逐人用引擎算好的倍率 [普通, 精锐]。空弦给狙击的那份当场直接算，见 T.ratio 的 l */
const TEAMX={"瑕光":{"艾丝黛尔":[1.078,1.08],"镜匠":[1.316,1.393]}};
const L9=x=>Math.min(999,x||0);
const AIV={"拜松":1.2,"截云":2.8,"风絮":2.85,"诗怀雅":1.05,"余":1.6,"仇白":1.3,"黍":1.2,"老鲤":1.0,"烛煌":1.6,"夕":2.9,"艾丝黛尔":1.2,"泡泡":1.2,"莎草":2.85,"卡涅利安":2.0,"至简":1.3,"森蚺":1.6,"异客":2.3,"佩佩":1.8,"鸿雪":1.6,"真言":1.6,"慕斯":1.25,"Miss.Christine":1.6,"哈洛德":2.85,"水灯心":1.0,"凯瑟琳":1.5,"涤火杰西卡":1.2,"白铁":1.5,"维娜·维多利亚":1.25,"酒神":1.6,"角峰":1.2,"雪猎":1.6,"极光":1.6,"耶拉":1.3,"初雪":1.6,"灵知":1.6,"圣聆初雪":2.0,"凛御银灰":1.2,"锏":1.3,"幽灵鲨":1.2,"安哲拉":2.7,"深巡":1.2,"斯卡蒂":1.5,"归溟幽灵鲨":1.2,"水月":3.5,"歌蕾蒂娅":1.8,"乌尔比安":2.5,"浊心斯卡蒂":1.3,"克莱门莎":1.2,"拉普兰德":1.3,"复奏":2.9,"忍冬":1.05,"奥斯塔":2.3,"伺夜":1.0,"斥罪":1.6,"安洁莉娜":1.9,"铃兰":1.9,"贝洛内":0.78,"荒芜拉普兰德":1.3,"野鬃":1.0,"砾":0.93,"瑕光":1.2,"历阵锐枪芬":1.0,"远牙":2.7,"玛恩纳":1.2,"薇薇安娜":1.25,"焰尾":1.05,"耀骑士临光":1.5,"折桠":1.6,"烈夏":1.3,"真理":1.9,"乌啾":2.85,"奥尔佳":1.05,"赫拉格":1.2,"维伊":3.0,"怒潮凛冬":1.8,"冻河":2.1,"塔露拉":1.2,"深靛":3.0,"蓝毒":1.0,"瑰盐":2.85,"海沫":1.3,"旅骨":1.5,"温蒂":1.2,"流明":2.85,"艾丽妮":1.3,"棘刺":1.3,"引星棘刺":1.5,"地灵":1.9,"折光":1.6,"车尔尼":1.6,"黑键":3.0,"艾雅法拉":1.6,"纯烬艾雅法拉":2.85,"灰喉":1.0,"承曦格雷伊":2.1,"空弦":1.0,"霍尔海雅":1.6,"迷迭香":2.1,"蕾缪安":2.7,"陨星":2.8,"波登可":1.9,"青枳":1.05,"W":2.8,"妮芙":1.6,"霜叶":1.3,"云迹":1.5,"华法琳":2.85,"隐德来希":1.3,"帕拉斯":1.05,"摆渡人":1.2,"蛇屠箱":1.2,"罗比菈塔":1.5,"塞雷娅":1.2,"机械师":1.2,"夏栎":1.6,"星源":2.3,"淬羽赫默":1.6,"渡桥":1.0,"寒檀":2.9,"逻各斯":1.6,"星极":1.25,"吉星":2.3,"阿米娅":1.6,"遥":1.6,"锡人":1.5,"山":0.78,"可露希尔":1.0,"杰克":0.78,"铸铁":1.25,"伊桑":3.5,"赫德雷":2.5,"史尔特尔":1.25,"宴":1.2,"风丸":1.2,"魔王":1.3,"夜莺":2.85,"Mon3tr":2.85,"“暴躁铁皮”":1.6,"缪尔赛思":1.0,"褐果":2.85,"卡达":1.3,"溯光星源":1.9,"赤刃明霄陈":1.25,"维什戴尔":2.1,"镜匠":1.6,"莫菲丝":1.6};   // 基础攻击间隔
/* 动能加速器：每次出手攻速 +2，叠到 60 层。按这个人的出手间隔一下一下数，返回 117 秒的平均攻速 */
const accC={};const accS=(n,S)=>{S=Math.round(S/5)*5;const k=n+S;if(accC[k]!==undefined)return accC[k];const b=AIV[n]||1.2;let t=0,v=0;for(let i=0;i<60&&t<117;i++){const d=Math.min(117-t,b*100/Math.max(20,Math.min(600,100+S+2*i)));v+=2*i*d;t+=d}return accC[k]=(v+120*Math.max(0,117-t))/117};
// 加速器从开始出手起，第 15、30、45、60 下各是第几秒；每一段按段中间的层数算
const ACS=[15,45,75,105,120],accTC={},accT=(n,S)=>{S=Math.round(S/5)*5;const k=n+S;if(accTC[k])return accTC[k];const b=AIV[n]||1.2,o=[];let t=0;for(let i=0;i<60;i++){t+=b*100/Math.max(20,Math.min(600,100+S+2*i));if(i%15===14)o.push(t)}return accTC[k]=o};
/* 技能时间，来自游戏技能表：[普通, 精锐] → [平时, 场上 5 名精锐时] → [一轮几秒, 第一次几秒开, 第几个技能, 开多少秒] */
const WIN={"凛御银灰":[[[103,16,2,48.0],[87,0,2,48.0]],[[103,13,2,48.0],[87,0,2,48.0]]],"铃兰":[[[37.286,14.286,0,23.0],[33,10,0,23.0]],[[38.5,12.5,0,26.0],[34.75,8.75,0,26.0]]],"耶拉":[[[72,32,1,25.0],[58,18,1,25.0]],[[69,24,1,25.0],[56,11,1,25.0]]],"雪猎":[[[20,13,null,0.0],[14,7,null,0.0]],[[14,7,null,0.0],[10,3,null,0.0]]],"寒檀":[[[62,27,1,15.0],[48,13,1,15.0]],[[59,24,1,15.0],[46,11,1,15.0]]],"Mon3tr":[[[44.5,13.0,2,25.0],[39.3,7.8,2,25.0]],[[44.5,10.4,2,25.0],[39.3,5.2,2,25.0]]]};
const MAG={"Miss.Christine":[1.0,1.0],"仇白":[0.339,0.387],"伺夜":[0.816,0.593],"余":[0.653,0.655],"冻河":[0.109,0.1],"初雪":[1.0,1.0],"卡涅利安":[1.0,1.0],"卡达":[1.0,1.0],"史尔特尔":[0.639,0.639],"圣聆初雪":[1.0,1.0],"地灵":[1.0,1.0],"塔露拉":[0.757,0.54],"复奏":[1.0,1.0],"夏栎":[1.0,1.0],"夕":[1.0,1.0],"夜莺":[0.192,0.169],"妮芙":[1.0,0.693],"安洁莉娜":[1.0,1.0],"宴":[0.16,0.172],"寒檀":[1.0,1.0],"山":[0.277,0.138],"异客":[1.0,1.0],"引星棘刺":[0.54,0.613],"忍冬":[0.0,0.263],"慕斯":[1.0,1.0],"承曦格雷伊":[0.197,0.203],"折光":[1.0,1.0],"拉普兰德":[0.0,0.075],"斥罪":[0.208,0.258],"旅骨":[0.561,0.612],"星极":[1.0,1.0],"星源":[1.0,1.0],"棘刺":[0.078,0.121],"歌蕾蒂娅":[0.1,0.0],"水月":[0.276,0.264],"水灯心":[0.378,0.197],"波登可":[1.0,1.0],"淬羽赫默":[1.0,1.0],"深巡":[0.063,0.043],"深靛":[1.0,1.0],"温蒂":[0.073,0.08],"溯光星源":[1.0,1.0],"灵知":[1.0,1.0],"烛煌":[1.0,1.0],"瑕光":[0.241,0.264],"瑰盐":[0.665,0.63],"真理":[1.0,1.0],"真言":[0.907,0.894],"维伊":[1.0,1.0],"维娜·维多利亚":[0.492,0.477],"老鲤":[0.236,0.297],"耶拉":[1.0,1.0],"至简":[1.0,1.0],"艾雅法拉":[0.915,0.778],"荒芜拉普兰德":[1.0,1.0],"莫菲丝":[0.774,0.774],"蓝毒":[0.017,0.022],"薇薇安娜":[1.0,1.0],"赤刃明霄陈":[0.123,0.035],"车尔尼":[0.369,0.424],"迷迭香":[0.105,0.114],"逻各斯":[0.86,0.86],"遥":[1.0,1.0],"酒神":[1.0,1.0],"铃兰":[1.0,1.0],"铸铁":[1.0,1.0],"锡人":[0.348,0.455],"阿米娅":[0.138,0.092],"隐德来希":[0.048,0.029],"霍尔海雅":[1.0,0.86],"霜叶":[0.0,0.078],"黑键":[1.0,1.0]};   // 伤害里法术占几成
const HP={胄:10773000,铳:8073000,管:14079000,械:8229375,茧:10644750,鳍:8196875};   // 首领血量，一人一份
const TN=240,DT=.5,LAG=.1;   // 把 120 秒切成半秒一格；限时状态比写的多 2 帧
const spans=(t0,per,d)=>{const o=[];for(let t=Math.max(0,t0);t<120;t+=Math.max(per,.05))o.push([t,Math.min(120,t+d)]);return o};
const line=(p,sp)=>{const a=new Float64Array(TN);if(!sp)return a.fill(p);for(const[x,y]of sp)for(let i=Math.floor(x/DT);i<TN&&i*DT<y;i++)a[i]=Math.min(p,a[i]+p*(Math.min(y,i*DT+DT)-Math.max(x,i*DT))/DT);return a};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
/* 回技力让技能开得更勤。x = {rg 每秒多回, s0 开局多给, R 迅捷每次放完技能回多少, p 迅捷的概率}；铃兰自己的光环 +0.4、精锐模组 +0.2 已经在表里 */
const winOf=(u,j5,x)=>{const w=WIN[u.n]&&WIN[u.n][u.el?1:0][j5&&u.el?1:0];if(!w||!x||w[3]===null||!(x.rg||x.s0||x.R))return w||null;const r=u.n==='铃兰'?u.el?1.6:1.4:1,[a,b]=spAdj(x,w[0],w[1],w[3],r);return[a,b,w[2],w[3]]};
const swRet=(c,x)=>x.p*Math.max(0,c-Math.min(x.R,c-1))+(1-x.p)*c;   // 迅捷按平均算，至少留 1 点
const spAdj=(x,cyc,first,d,r)=>[d+swRet((cyc-d)*r,x)/(r+x.rg),Math.max(0,first*r-x.s0)/(r+x.rg)];
/* 给技力自然回复的人看职业：铃兰在场时所有辅助每秒 +0.4 */
const SUPP=new Set('冻河 凯瑟琳 初雪 地灵 夏栎 安洁莉娜 波登可 浊心斯卡蒂 淬羽赫默 溯光星源 灵知 白铁 真理 罗比菈塔 遥 酒神 魔王'.split(' '));
const SNOW=[[40,13,14,.6,.77],[40,16,18,.55,.74]];   // 初雪 2 技能：技力、初始、秒数、防御乘数、法抗乘数
const KAZ=['砾','野鬃','远牙','焰尾','瑕光','耀骑士临光'];
/* 6 格以上连成一排的地面，引星棘刺给站在上面的人再加 5 攻速 */
const RD={};const road=(k,map)=>{map=map||'m09';let S=RD[map];if(!S){S=RD[map]=new Set();DATA.maps.find(m=>m.id===map).g.forEach((g,y)=>{for(let x=0;x<7;){let e=x;while(e<7&&g[e]==='G')e++;if(e-x>=6)for(let i=x;i<e;i++)S.add(y*7+i);x=e+1}})}return S.has(k)};
/* 水灯心要等投射物飞回来才能再出手：去程每秒 15 格、回程 3.75 格，按她站的格子到首领算飞几帧 [普攻, 2 技能, 占几成时间] */
const flyF=(cell,p)=>{const r=4-(cell/7|0),c=cell%7+1,g=dy=>{const a=Math.hypot(p[0]+dy-r-.321,p[1]-c-.337)-.1,b=Math.hypot(p[0]+dy-r-.232,p[1]-c-.002)-.1;return Math.max(1,Math.ceil(a/.75-1e-9))+Math.max(1,Math.ceil(b/.1875-1e-9))};return[g(0),g(.221)]};
/* 首轮技能排时间：每人一条倍率曲线，没开技能时是 r，开着时抬高，正常开的话 120 秒平均正好是 1。首领出现前不开技能；靠出手、受击回技力的，从打得到首领起才攒。
   返回 [[起, 止, 平时就够得着时的倍数, 只有开技能才够得着时的倍数], …]，没写到的时间倍数是 [r, 0]。op 是首领第一次进到能开技能的范围的时刻 */
const LLX=[5,10,15,20,30,45,60,90];
function skLine(e,born,op){
  if(e.ll){const o=[];let x0=0,g0=0;[...LLX,120].forEach((x,i)=>{const g=i<LLX.length?e.ll[i]:1,m=(g-g0)/(x-x0)*120;o.push([x0,x,m,null]);x0=x;g0=g});return{r:0,ll:1,p:o}}
  const{r,T,dur}=e,n0=e.atk?born+e.t0:Math.max(e.t0,born),s=op===null?120:e.atk?Math.max(op,born)+e.t0:Math.max(n0,op),p=[];if(n0>=120)return null;
  if(dur<0){if(s<120)p.push([s,120,(120-r*n0)/(120-n0)]);}
  else if(dur>0){let c=0;for(let t=n0;t<120;t+=T)c+=Math.min(120,t+dur)-t;const v=(120-r*(120-c))/c;
    for(let t=s;t<120;t+=T){if(e.wk&&dur>=20){const a=Math.min(120,t+12.5),b=Math.min(120,t+25),z=v*(b-t)/(a-t+e.wk*(b-a));p.push([t,a,z]);if(b>a)p.push([a,b,z*e.wk])}else p.push([t,Math.min(120,t+dur),v])}}
  else{let c=0;for(let t=n0;t<120-1e-9;t+=T)c++;const v=(1-r)*120/c/.05;for(let t=s;t<119.95;t+=T)p.push([t,t+.05,r+v,v])}
  return{r,p,s,T}}
const tabCache=new Map();
function table(u,on,L,el5,bosses,fl){            // 一名干员在这套盟约下的伤害表：[攻击力加成 × 攻速加成] → 每秒
  const{p3,a3,k6,s6,sw,i6,nc,br,hb}=fl||{};let key=(br?br.join('_'):'')+(hb?'h'+hb:'')+(u.sk===undefined?'':'k'+u.sk)+u.n+u.el+(el5?1:0)+(p3?'p':'')+(a3?'a'+a3:'')+(k6?'k':'')+(s6?'s':'')+(i6?'i':'')+(nc?'n':'')+(sw?'w':'')+(bosses.length>1?'*':bosses[0][0]);for(const k in on)key+=k+L[k];let T=tabCache.get(key);if(T)return T;
  const RUN=c=>{if(br)DPS.brig(br);if(hb)DPS.hbx(hb);if(u.sk!==undefined)DPS.sk(u.sk);const v=DPS.run(c);if(br)DPS.brig(null);if(hb)DPS.hbx(null);if(u.sk!==undefined)DPS.sk(null);return v};   // u.sk：只在核对时用，指定第几个技能
  const B=bosses.map(b=>({name:b[0],def:b[1],res:b[2]}));
  const X=x=>({...(x&&x.burst?{burst:1}:{}),...(k6?{kaz6:1}:{}),...(s6?{sira6:1}:{}),...(i6?{i6:1}:{}),...(nc?{mfnc:1}:{})});if(a3&&!on.arc)L={...L,arc:a3};
  const run=(a,s,x)=>RUN({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:a,aspd:s},g:{j2:false,j5:el5,p3,a3:!!a3},sw,x:X(x),eq:(x&&x.eq)||[],bosses:B})||0;
  const boneI=[24,0];
  const mk=f=>{const c=[];const h=[];return{g:(i,j)=>{const k=i*GS.length+j;if(c[k]===undefined){c[k]=f(GA[i],GS[j]);h[k]=DPS.lastSk()}return c[k]},h:(i,j)=>{const k=i*GS.length+j;if(h[k]===undefined){f(GA[i],GS[j]);h[k]=DPS.lastSk()}return h[k]}}};   // 用到哪格算哪格
  const bn=x=>(a,s)=>{DPS.bone(1);const v=run(a,s,x);DPS.bone(0);return v-run(a,s,x)},rc=f=>(a,s)=>{DPS.resCut(20);const v=f(a,s);DPS.resCut(0);return v},BU={burst:1};
  T={base:mk((a,s)=>run(a,s))};const mag=DATA.iv[u.n]!==undefined;
  T.raw=(a,s,burn)=>{const v=run(a,s,burn?{burst:1}:0);return v};T.memo=new Map();
  T.ratio=(kind,a,s,p,q)=>{   // 同一个技能重算一遍，和原来的比：kind n 只算技能期，c 单段上限 p、骨刀 q 件，r 多回 p 点技力，g 每秒段数
    a=Math.round(a*10)/10;s=Math.round(s/10)*10;if(kind==='c')p=Math.round(Math.log(p)*50);const k=kind+a+'/'+s+'/'+p+'/'+q;let v=T.memo.get(k);if(v!==undefined)return v;
    const b=kind==='c'&&q>=100?1:0,bone=kind==='c'?q%100:0;if(b)DPS.resCut(20);if(bone)DPS.bone(bone);DPS.sk(null);const v0=T.raw(a,s,b);DPS.sk(DPS.lastSk());
    if(kind==='n'){DPS.noN(1);v=v0>0?T.raw(a,s,b)/v0:0;DPS.noN(0)}
    else if(kind==='c'){DPS.cap(Math.exp(p/50));v=v0>0?T.raw(a,s,b)/v0:1;DPS.cap(0)}
    else if(kind==='l'){DPS.lan(1);v=v0>0?T.raw(a,s,b)/v0:1;DPS.lan(0)}   // 空弦在场，攻击回复的狙击每 2.5 秒多回 1 点
    else if(kind==='r'){DPS.re(p);v=v0>0?T.raw(a,s,b)/v0:1;DPS.re(0)}
    else{DPS.seg(1e6);v=(T.raw(a,s,b)-v0)/1e6;DPS.seg(0)}
    DPS.sk(null);if(bone)DPS.bone(0);if(b)DPS.resCut(0);T.memo.set(k,v);return v};
  T.xr=(a,s,burn,xs)=>{   // 首领减防、减抗、弱点伤害、开局多给技力：同一个技能重算一遍，和原来的比
    a=Math.round(a*2.5)/2.5;s=Math.round(s/40)*40;const k=xs.tr||xs.sk?'x'+a+'/'+s+'/'+burn+JSON.stringify(xs):((((a*2.5*32+s/40+8)*2+(burn?1:0))*1001+Math.round((xs.dm||1)*1e3))*1001+Math.round((xs.rm||1)*1e3))*512+(xs.rs?1:0)+(xs.ma?2:0)+(xs.weak?4:0)+(xs.isp||0)*8;let v=T.memo.get(k);if(v!==undefined)return v;
    if(burn)DPS.resCut(20);DPS.sk(null);const v0=T.raw(a,s,burn);DPS.sk(DPS.lastSk());DPS.xs(xs);v=v0>0?T.raw(a,s,burn)/v0:1;DPS.xs(null);DPS.sk(null);if(burn)DPS.resCut(0);T.memo.set(k,v);return v};
  T.hit=(a,burn)=>{const k='h'+Math.ceil(a*5)+burn;let v=T.memo.get(k);if(v===undefined){if(burn)DPS.resCut(20);DPS.hit();T.raw(Math.ceil(a*5)/5,60,burn);v=DPS.hit();if(burn)DPS.resCut(0);T.memo.set(k,v)}return v};
  // 这个人用的技能：r 不开技能时是平均的几成，t0 攒满要几秒，T 一轮几秒，dur 开多久（0 瞬发，-1 开到结束），atk 技力靠出手或受击回。排不了的返回 null
  T.tl=(a,s,re,isp,lan)=>{a=Math.round(a*2.5)/2.5;s=Math.round(s/20)*20;re=Math.round(re*20)/20;const k='t'+a+'/'+s+'/'+re+'/'+isp+(lan?'l':'');let v=T.memo.get(k);if(v!==undefined)return v;
    DPS.re(re);DPS.xs(isp?{isp}:null);if(lan)DPS.lan(1);DPS.sk(null);const v0=T.raw(a,s,0),c={...DPS.last()},fix=f=>{const k0=DPS.lastSk();DPS.sk(k0);const x=f();DPS.sk(null);return x};v=null;
    if(v0>0){if(c.win){if(u.n==='荒芜拉普兰德')v={ll:fix(()=>LLX.map(x=>{DPS.llo(x*20);const y=T.raw(a,s,0);DPS.llo(0);return Math.min(1,Math.max(0,1-y/v0))}))}}
      else if(c.T>3&&!(c.dur>0&&c.dur<119&&c.dur>=c.T)){const wk=u.n==='维什戴尔'?DPS.wk():0,r=fix(()=>{DPS.nsk(1);const y=T.raw(a,s,0);DPS.nsk(0);return Math.min(1,y/v0)});if(r<.9999)v={r,t0:c.t0,T:c.T,dur:c.dur>=119?-1:c.dur,atk:c.atk,wk}}}
    if(lan)DPS.lan(0);DPS.xs(null);DPS.re(0);T.memo.set(k,v);return v};
  T.zero=T.base.g(3,7)<=60||u.n==='夜莺'||u.n==='瑰盐';   // 这两人只治疗不打人，引擎会误给一点普攻伤害
  RUN({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:1,aspd:0},g:{j5:el5,p3,a3:!!a3},sw,x:X(),bosses:B});T.cyc=DPS.last()||{T:0,t0:0};T.sk=DPS.lastSk();if(on.arc||a3){const v0=T.raw(1.2,60);DPS.sk(DPS.lastSk());DPS.noArc(1);T.ex=v0>0?Math.max(0,1-T.raw(1.2,60)/v0):0;DPS.noArc(0);DPS.sk(null)}else T.ex=0;
  T.cy=re=>{re=Math.round(re*20)/20;if(!re)return T.cyc;const k='y'+re;let v=T.memo.get(k);if(v)return v;DPS.re(re);RUN({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:1,aspd:0},g:{j5:el5,p3,a3:!!a3},sw,x:X(),bosses:B});v=DPS.last()||{T:0,t0:0};DPS.re(0);T.memo.set(k,v);return v};   // 带着浓茶、铃兰光环时的技能周期
  T.nu=(x)=>{const{t0:a,T:P}=T.cy(x.rg),t0=Math.max(0,a-x.s0/(1+x.rg)),k=T.sk;let on=0;if(P>0&&k===0)for(let t=t0;t<120;t+=P)on+=Math.min(30,120-t);else if(P>0&&k===1)on=Math.max(0,Math.min(16,120-t0))+Math.max(0,120-t0-P);else if(P>=0&&k===2)for(let t=t0;t<120;t+=P)on+=Math.min(9.2,120-t);return on/120};   // 1 技能每次 30 秒；2 技能第一次 16 秒，第二次起一直开着；3 技能五次锤击 9.2 秒
  if(!T.zero){
    T.bone=mk(bn());
    if(mag||on.arc){T.burn=mk(rc((a,s)=>run(a,s,BU)));T.bburn=mk(rc(bn(BU)))}
  }
  if(bosses.length===1&&!T.zero){   // 真实伤害和元素伤害占几成：把防御法抗拉满，物理法术只剩保底 5%，多出来的就是
    const f=x=>{const r=(def,res)=>RUN({name:DN[u.n]||u.n,elite:u.el,on,L,sx:{atk:1.2,aspd:60},g:{j2:false,j5:el5,p3,a3:!!a3},sw,x:X(x),eq:[],bosses:[{name:bosses[0][0],def,res}]})||0,v=r(bosses[0][1],bosses[0][2]);return v>0?Math.min(1,Math.max(0,(r(1e9,1e3)-.05*r(0,0))/.95/v)):0};
    T.tr=f();if(T.burn){DPS.resCut(20);T.trb=f({burst:1});DPS.resCut(0)}}
  tabCache.set(key,T);return T}
const look=(t,a,s)=>{const[i,x]=seg(GA,a,3),[j,y]=seg(GS,s,1);const h=i=>y?t.g(i,j)*(1-y)+t.g(i,j+1)*y:t.g(i,j);return x?h(i)*(1-x)+h(i+1)*x:h(i)};
/* st = {units:[{n,el,cell,eq:[[名,进阶]],conv}], L:{盟约:层}, map, boss} → 环境（与站位、装备分配无关的部分按需重算） */
function convOf(u){let iso=0,b=null;for(const[n]of u.eq){if(n==='变形同构体')iso=1;else if(isHam(n))b=VIC;else if(TF[n])b=b||TF[n]}return iso?b:null}
const covC=new Map();
function covOf(u){const b=convOf(u),c=OPI[u.n].cov;if(!b||c.includes(b))return c;const k=u.n+b;let v=covC.get(k);if(!v)covC.set(k,v=[...c,b]);return v}
function ctx(units,L,boss,map){
  const cnt={};const seen={};units.forEach(u=>covOf(u).forEach(b=>{const k=u.n+'/'+b;if(!seen[k]){seen[k]=1;cnt[b]=(cnt[b]||0)+1}}));   // 同名只算 1 名；其中一个转了职，转到的盟约也算
  if(units.some(u=>OPI[u.n].cov.includes('调和')))CORE10.forEach(b=>cnt[b]=(cnt[b]||0)+1);   // 调和：10 个核心盟约的激活人数各 +1
  L={...L};for(const b in L)L[b]=L9(L[b]);
  const act=b=>(cnt[b]||0)>=(NEED[b]||99);const nel=units.filter(u=>u.el).length;
  return{cnt,act,vicOn:act(VIC),share:(cnt[VIC]||0)>=6,j2:nel>=2,j5:nel>=5,lingR:(L[LING]||0)>=40?2:1,ling:act(LING)?10+(L[LING]||0):0,p3:(cnt['精准']||0)>=3,a3:(cnt['奥术']||0)>=3,a50:act('突袭')&&(L['突袭']||0)>=50?50:0,sw40:act('迅捷')&&(L['迅捷']||0)>=40,nb:Math.min(8,Object.keys(cnt).filter(b=>b==='独行'?cnt[b]===1:cnt[b]>=(b==='投资人'?3:b==='调和'?1:NEED[b]||2)).length+(nel>=2?1:0)),
    bosses:boss?BOSS.filter(b=>b[0]===boss):BOSS,boss,L,map:map||'m09'}}
function fx(u,C,ham){                       // 一个人自己带的装备效果（共享时整包给别人）
  const e={tq:[],A:0,S:0,As:0,Ss:0,M:1,Ms:1,bone:0,bot:[],re:0,dag:0,tmp:0,fire:0,weak:0,acc:0,n:0,items:[]};
  for(const[n,adv]of u.eq){if(!n)continue;e.n++;const d=EQ[n];const f=d[adv&&d[1]?1:0];if(EQX[n])e.tq.push([n,1]);e.items.push([n,f]);
    if(f.ult){e.A+=.2*(ham.size+1);if(ham.has('加速维式重锤'))e.S+=30;if(ham.has('灼燃维式重锤'))e.fire=1;continue}
    if(f.far){if(f.s)e.Ss+=f.s;if(f.m)e.Ms*=f.m}else{e.A+=f.a||0;e.S+=f.s||0;if(f.m)e.M*=f.m}
    if(f.bond)e.A+=f.bond*C.nb;if(f.bone)e.bone+=f.bone;if(f.bot)e.bot.push(f.bot);if(f.re)e.re+=f.re;if(f.dag)e.dag+=f.dag;if(f.tmp)e.tmp+=f.tmp;if(f.fire)e.fire=1;if(f.weak)e.weak=1;if(f.acc)e.acc+=1}
  return e}
/* 单段到 30 万就作废，而且这一下的骨刀、奥术附加也不触发（它们在主伤害扣完血之后才发出）；附伤自己到 30 万只丢附伤。
   做法：把引擎外面乘的倍数折进上限，让引擎逐段判断，再和不设上限的比。CAPSET.on=0 是不算上限 */
const CAPSET={on:1};
const capLeft=(T,a,s,m,bone,burn)=>{if(!CAPSET.on||!(m>0))return 1;const th=3e5/m;return T.hit(a,burn)*1.05<th?1:Math.min(1,T.ratio('c',a,s,th,Math.min(9,Math.round(bone))+(burn?100:0)))};
const TF={奥术法阵:'奥术',灵巧涡轮手套:'灵巧',炎国短刀:'炎',卡西米尔竞技旗:'卡西米尔',精准狙击镜:'精准',乌萨斯呼吸器:'乌萨斯',叙拉古正装:'叙拉古',伊比利亚骨刺刀:'伊比利亚',萨尔贡浓茶:'萨尔贡',阿戈尔重刃:'阿戈尔',谢拉格不融冰:'谢拉格',莱塔尼亚小鼓:'莱塔尼亚',迅捷作战粮:'迅捷',坚守盾牌:'坚守',突袭手雷:'突袭',不屈弹射器:'不屈'};
/* 够不够得着首领：2 平时就够得着，1 只有开技能才够得着（只算技能期的伤害），0 够不着 */
const WALK={铳:1,鳍:1};   // 会走的首领：模拟路线在最下排第 7 列和第 1 列之间来回巡逻，绕开走不了的格
/* 手动定的朝向放在 u.dir（0 右 1 上 2 左 3 下），没有就是自动挑。推荐摆法不带 dir，一律自动 */
const DQ=(u,a)=>u.dir===undefined?a:[u.dir],DK=u=>u.dir===undefined?'':'d'+u.dir;
const A36='0123456789abcdefghijklmnopqrstuvwxyz',RG={},WC={};
const rgOf=(n,el,sk)=>{const v=DATA.rg[n];if(!v)return null;const w=sk?skOf(n,el):0,s=(sk&&(DATA.rs[n]||[])[w-1])||v[el*2],k=n+el+w;if(RG[k])return RG[k];const r=[];for(let i=0;i<s.length;i+=2)r.push([A36.indexOf(s[i])-12,A36.indexOf(s[i+1])-12]);return RG[k]=r};
/* 会走的首领：巡逻路线上有几成的时间在攻击范围里。朝向取最好的一个（0 右 1 上 2 左 3 下）。平时 3 成、开技能 7 成，和不动的首领同一口径 */
function walkOf(u,map){const k=u.n+(u.el?1:0)+'k'+skOf(u.n,u.el)+'/'+u.cell+(map||'m09')+DK(u);if(WC[k])return WC[k];const P=DATA.path[map||'m09'],r=4-(u.cell/7|0),c=u.cell%7+1,b=rgOf(u.n,u.el?1:0,0),s=rgOf(u.n,u.el?1:0,1);if(!b)return WC[k]={f:1,q:u.dir||0};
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
function boxReach(u,boss){const B=(BODY[boss]||BODY.械).box,el=u.el?1:0,k=u.n+el+'k'+skOf(u.n,el)+'/'+u.cell+B+DK(u);if(BR[k])return BR[k];const b=rgOf(u.n,el,0),s=rgOf(u.n,el,1),r=4-(u.cell/7|0),c=u.cell%7+1;if(!b)return BR[k]={t:2,q:u.dir||0};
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
   停在离挡它的格子中心约 0.7 格的地方：本地战斗模拟逐秒坐标里，挡在 (1,7) 停 (1.5,7.5)，挡在 (1,6) 停 (1.0,6.7)，挡在 (3,5) 停 (2.3,5.0)。
   路上没人时算没挡住，按巡逻路线估。每边半场各有一只，右边那只不归这边打，不算 */
const stopP=(q,p)=>{const L=Math.hypot(p[0]-q[0],p[1]-q[1])||1,z=Math.min(1,.7/L);return[p[0]+(q[0]-p[0])*z,p[1]+(q[1]-p[1])*z]};
const NOBLK={水月:1,伊桑:1};
function stopAt(gs,map,units,mo,dir,boss){const P=DATA.path[map||'m09'];let q=[2,8];for(const p of P){const k=(4-p[0])*7+p[1]-1,u=units.find(x=>x.cell===k&&!NOBLK[x.n]),g=!u&&gs.includes(k);if(u||g)return{k,by:u?u.n:'影子',p:u?stopP(q,p):stopG(mo?[mo]:units.filter(x=>x.n==='莫菲丝'),dir,k,map,boss)};q=p}return null}
/* 莫菲丝的影子要先放出来才挡得住。首领的身子（半径 0.1 的圆，游戏数据）碰到她 3 技能的范围（游戏数据），她才会开技能；开技能到放出影子是 11 帧，每秒 20 帧（本地战斗模拟的逐帧记录，5 局都是 11 帧，攻速 260 到 363 都一样；写在程序哪里没查清）。这 11 帧首领照走。
   没查清、没算的：碰到范围以后隔几帧才开技能。所以算出来的停点偏早，实际会再往前走一点。
   首领一出场她就够得着（打铳时够得着小车也算），影子就早早等在那里，照常在 0.707 格挡住 */
const SG=new Map(),
stopG=(us,dir,k,map,boss)=>{map=map||'m09';const P=finPath(map),c=[4-(k/7|0),k%7+1],D=dir===undefined?[0,1,2,3]:[dir],key=us.map(u=>u.cell+(u.el?'e':'')).join()+'/'+dir+'/'+k+map+boss;let r=SG.get(key);if(r)return r;
  const S=new Set();for(const u of us)for(const q of D)for(let[x,y]of rgOf(u.n,u.el?1:0,1)||[]){for(let i=0;i<q;i++)[x,y]=[-y,x];S.add((4-(u.cell/7|0)+y)+','+(u.cell%7+1+x))}
  let a=P.findIndex(p=>(p[0]-c[0])**2+(p[1]-c[1])**2<=.49999);if(a<0)a=0;
  if(!S.has('2,8')&&!(boss==='铳'&&(S.has('3,7')||S.has('3,8')))){const e=P.findIndex(p=>{for(const r of[Math.round(p[0]-.1),Math.round(p[0]+.1)])for(const c of[Math.round(p[1]-.1),Math.round(p[1]+.1)])if(S.has(r+','+c)&&Math.hypot(Math.max(0,Math.abs(p[0]-r)-.5),Math.max(0,Math.abs(p[1]-c)-.5))<=.1+1e-9)return true;return false});if(e>=0)a=Math.max(a,e+Math.round(11/20*WK[boss==='铳'?'铳':'鳍'][1]/.04))}
  const p=P[Math.min(a,P.length-1)],z=v=>Math.round(v*1000)/1000;r=[z(p[0]),z(p[1])];if(SG.size>4000)SG.clear();SG.set(key,r);return r};
/* 场上不止一个莫菲丝。游戏效果数据：影子各出各的、上限各算各的；自己的影子倒下，撞击算自己的；自己打倒的必定重生，别人打倒的 68% 重生。
   本地战斗模拟 3 局（两个莫菲丝，打管、械）：每人只打自己的影子，打不到对方的；撞击各算各的，不打折；排在前面的先上场、先开技能，把他够得着的影子格全占了，后面的人只能用剩下的格。
   所以按名单先后占格：前面的人占掉首领旁边他能出影子的格，后面的人没有剩格就没有撞击。
   返回 gs 影子格、sp 会走的首领停在哪、face 每个莫菲丝的朝向、f 每个莫菲丝有撞击的时间占比 */
function multiMo(units,M,boss,map,tur,noGhost,noStop){const P=DATA.path[map||'m09'],walk=WALK[boss],face=new Map(M.map(u=>[u,u.dir||0]));let sp=null;
  const G=M.map(u=>noGhost?[[],[],[],[]]:walk?[0,1,2,3].map(q=>ghosts(units,boss,map,tur,q,u)):Array(4).fill(ghosts(units,boss,map,tur,0,u)));
  let pick=M.map(u=>u.dir||0);
  if(walk&&!noStop){let best=-1,q0=[2,8];const seen=[];
    // 沿路线一格一格试：首领停在这格前面时，每个人挑一个能打到它、影子又不会更早挡住它的朝向；能打到的人最多的那格胜出
    for(const p of P){const k=(4-p[0])*7+p[1]-1,by=units.find(x=>x.cell===k&&!NOBLK[x.n]),s={k,by:by?by.n:'影子',p:by?stopP(q0,p):stopG(M,undefined,k,map,boss)};q0=p;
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
/* 铳、鳍的行动，按游戏数据逐段走。移动速度数据是 .4 和 .8，换成格每秒是一半。
   铳被挡住就停在那。鳍被挡住约 2 秒后出手，每 5 秒一次（寒冷时攻速 −30，约 7.1 秒一次；它免疫晕眩和冻结），每下附带 750×40% = 300 点神经损伤，还会跳到 1.5 格内最近的两个人身上（七成五）；谁攒满 1000 就晕 10 秒，挡不住了，它接着往前走。莫菲丝的影子不会晕。
   没人挡就在路线上来回走。返回一段一段的 {p 位置, t0, dt, b 有没有被挡} */
/* 起步秒、每秒几格。移速是游戏数据。起步帧是本地战斗模拟的逐帧记录，各局相差不到两帧：3.35 秒出场，铳第 71 到 72 帧起步，鳍先放护盾（动作 1.667 秒，动画文件），第 102 到 103 帧起步，每秒 20 帧；再加起步加速拖的 1/8 秒（移动程序里的加速系数 8；这是多数地面敌人的数，铳、鳍没单独读过，沿用） */
const WK={鳍:[5.2,.4],铳:[3.7,.2]};
function walkSim(boss,map,units,gs,sp,cold,late){const at5=5/(1-.3*(cold||0));const[t1,v]=WK[boss],P=DATA.path[map||'m09'],o=[],free=new Map(),ner=new Map();const Q0=[2,8];let t=3.4,q=Q0,i=0,d=1;if(!P.length)return o;
  const add=(p,dt,b)=>{dt=Math.min(dt,120-t);if(dt>0)o.push({p,t0:t,dt,b});t+=dt};add([2,8],t1-t,0);
  while(t<120){const p=P[i],k=(4-p[0])*7+p[1]-1,mid=stopP(q,p),D=Math.hypot(p[0]-q[0],p[1]-q[1])/v+(q===Q0?(gs.includes(k)||units.some(x=>x.cell===k&&!NOBLK[x.n])?2:1)*(late||0):0);add([(q[0]*3+p[0])/4,(q[1]*3+p[1])/4],D/2,0);if(t>=120)break;
    const u=units.find(x=>x.cell===k&&!NOBLK[x.n]);if(!u&&gs.includes(k)){add(sp&&sp.k===k?sp.p:mid,120,1);break}
    if(u&&!(free.get(u)>t)){if(boss==='铳'){add(mid,120,1);break}let h=2;for(;;h+=at5){const at=t+h,hit=(x,n)=>{if(free.get(x)>at)return;const z=(ner.get(x)||0)+n;if(z>=1000){ner.set(x,0);free.set(x,at+10)}else ner.set(x,z)};
      hit(u,300);units.map(x=>[x,Math.hypot((x.cell/7|0)-(u.cell/7|0),x.cell%7-u.cell%7)]).filter(x=>x[0]!==u&&x[1]<=1.5).sort((a,b)=>a[1]-b[1]).slice(0,2).forEach(x=>hit(x[0],225));if(free.get(u)>at||at>120)break}add(mid,h,1)}
    add([(q[0]+p[0]*3)/4,(q[1]+p[1]*3)/4],Math.max(D/2,.01),0);q=p;if(P.length<2){add(p,120,0);break}if(i+d<0||i+d>=P.length)d=-d;i+=d}
  return o}
/* 鳍 120 秒逐步推算（数都来自游戏数据和客户端）。走：每秒 0.4 格，3.4 秒出场，先放护盾，放完开始走（约 5.2 秒），走到头再回来。挡：离干员 0.707 格以内。打：5 秒一下（寒冷攻速 −30），挥出 0.967 秒后打中，挡它的人神经损伤 300，再传给 1.75 格内最近的 2 人各 225；草地上没在挡的人隐匿，传不到。
   晕：满 1000 晕 10 秒，不挡也不出手；聚合每秒回复神经损伤。护盾：每次没人挡就放，动作 1.667 秒，放的时候不走；被挡住就没了。浮空（霍尔海雅 1 技能，2 秒）：不走、不挡，近战和投掷手打不到。
   莫菲丝的影子要鳍先走进她的范围才出来，所以挡的位置更近（和 stopG 一致），影子不会晕。
   没算诱导（平时的 6 叙拉古是恐惧，鳍免疫）；几个聚合叠不叠没查清，按最强的一个 */
const NOAIR=new Set(["“暴躁铁皮”","乌尔比安","伊桑","余","佩佩","克莱门莎","凛御银灰","凯瑟琳","历阵锐枪芬","史尔特尔","塔露拉","塞雷娅","奥尔佳","宴","山","帕拉斯","幽灵鲨","归溟幽灵鲨","忍冬","怒潮凛冬","慕斯","承曦格雷伊","折桠","拜松","摆渡人","斥罪","斯卡蒂","星极","杰克","极光","森蚺","歌蕾蒂娅","水月","泡泡","海沫","温蒂","焰尾","玛恩纳","瑕光","白铁","砾","维什戴尔","维娜·维多利亚","罗比菈塔","耀骑士临光","老鲤","艾丝黛尔","艾丽妮","薇薇安娜","蛇屠箱","角峰","诗怀雅","贝洛内","赤刃明霄陈","赫德雷","赫拉格","车尔尼","迷迭香","野鬃","铸铁","锏","镜匠","隐德来希","青枳","风丸","黍"]),FT={},FC=new Map();
const FGR={m09:[25,18,11,10]};
function finPath(map){if(FT[map])return FT[map];const P=[[2,8],...DATA.path[map]],T=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],c=P[i+1];if(i===1||!c||(b[0]-a[0])!==(c[0]-b[0])||(b[1]-a[1])!==(c[1]-b[1]))T.push(b)}
  const st=.04;let p=T[0].slice();const o=[p],go=(q,chk)=>{for(;;){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(chk?d<1e-9:Math.max(Math.abs(p[0]-q[0]),Math.abs(p[1]-q[1]))<.5)return;p=d<=st?q.slice():[p[0]+(q[0]-p[0])*st/d,p[1]+(q[1]-p[1])*st/d];o.push(p)}};
  for(let i=1;i<T.length;i++)go(T[i],i===1||i===T.length-1);const back=T.slice(1,-1).reverse();back.forEach((q,i)=>go(q,i===back.length-1));return FT[map]=o}
function walkFin(map,units,gs,cold,heal,lev,sp,late){late=late||0;map=map||'m09';if(!DATA.path[map].length)return[];const g=GM[map]=GM[map]||G2(map),us=units.map((u,i)=>({c:u.cell,i})).filter(x=>g[x.c]),hi=units.map((u,i)=>({c:u.cell,i})).filter(x=>!g[x.c]),nb=units.map(u=>!!NOBLK[u.n]);
  const key=map+units.map(u=>u.cell+(NOBLK[u.n]?'n':''))+'/'+gs+'/'+Math.round(cold*20)+'/'+heal+'/'+(lev||'')+'/'+late+'/'+(sp&&sp.by==='影子'?sp.p:'');let R=FC.get(key);if(R)return R;
  const P=finPath(map),pt=c=>[4-(c/7|0),c%7+1],all=[...us,...hi].map(x=>({...x,p:pt(x.c),b:!nb[x.i]&&!!g[x.c],ep:0,st:-1})),gh=gs.map(c=>{const x={c,i:-1,p:pt(c),b:true,ep:0,st:-1};if(sp&&sp.by==='影子'&&sp.k===c){x.at=sp.p;x.r2=(sp.p[0]-x.p[0])**2+(sp.p[1]-x.p[1])**2+.002}return x}),oc=all.filter(x=>x.b).concat(gh),gr=FGR[map]||[],DT=.1,cs=1-.3*cold,near={},ch=new Map();
  const link=m=>{let v=ch.get(m);if(!v)ch.set(m,v=all.filter(x=>x!==m&&!gr.includes(x.c)).map(x=>[Math.hypot(x.p[0]-m.p[0],x.p[1]-m.p[1]),x]).filter(x=>x[0]<1.75).sort((a,b)=>a[0]-b[0]).slice(0,2).map(x=>x[1]));return v};
  const sf=1.77/(1.77+late);let go=0,arr=!late,i=0,ready=0,b=null,sh=false,need=true,act=null;const o=[];
  for(let z=0;z<1200;z++){const t=z*DT,A=!!lev&&t>=lev[0]&&(t-lev[0])%lev[1]<2;for(const x of all)if(t>=x.st&&x.ep>0&&heal)x.ep=Math.max(0,x.ep-heal*DT);if(ready>0)ready-=cs*DT;
    const j=i%P.length,q=near[j]||(near[j]=oc.map(x=>[Math.hypot(P[j][0]-x.p[0],P[j][1]-x.p[1]),x]).filter(x=>x[0]*x[0]<=Math.min(.49999,x[1].r2||1)).sort((x,y)=>x[0]-y[0]).map(x=>x[1])),was=b;
    if(A)b=null;else if(!b||t<b.st||!q.includes(b))b=q.find(x=>t>=x.st)||null;if(was&&!b)need=true;if(b){sh=false;arr=true}
    if(A)act=null;else if(act){const e=t-act[1];if(act[0]==='a'){if(!b&&!act[2])act=null;else if(e>=.967&&!act[2]){act[2]=1;for(const[x,v]of[[b,300],...link(b).map(x=>[x,225])])if(x.i>=0&&t>=x.st){x.ep+=v;if(x.ep>=1000){x.ep=0;x.st=t+10}}}else if(e>=1.367)act=null}else{if(e>=.867&&!act[2]){act[2]=1;need=false;sh=!b}if(e>=1.667)act=null}}
    if(!A&&!act&&t>=3.5){if(need)act=['g',t,0];else if(b){if(ready<=0){act=['a',t,0];ready=5}}else if(arr||(go+=sf)>=1-1e-9){i++;if(!arr){go-=1;if(P[i%P.length][0]<=1.5)arr=true}}}
    if(t<3.4)continue;const p=b&&b.at?b.at:[Math.round(P[j][0]*10)/10,Math.round(P[j][1]*10)/10],s=all.filter(x=>x.i>=0&&t<x.st).map(x=>x.i).sort().join(),l=o[o.length-1],k=p+'/'+(b?1:0)+(sh?1:0)+(A?1:0)+s;
    if(l&&l.k===k)l.dt+=DT;else o.push({k,p,t0:t,dt:DT,b:b?1:0,sh:sh?1:0,air:A?1:0,s:s?new Set(s.split(',').map(Number)):null})}
  if(FC.size>4000)FC.clear();FC.set(key,o);return o}
const PR={};
/* 怒潮凛冬的天赋（游戏数据）：普攻、1、2 技能打中首领时，首领周围 1 格碰到的高台各震一下，每块打自己和上下左右四格，27%；3 技能圆心是她正前方一格，第 n 锤沿相连的高台再扩 n−1 层，27% × 3.5。
   HIG 是每张图哪些格是高台（关卡文件），行 −1 到 6、列 −1 到 11。铁板箱图那四格箱子，关卡文件写的是地面，这里按地面算；战斗里箱子会不会变成高台，没查清。按她站的格子、朝向和首领占的格子数出 [普攻类每下打中几次, 每下触发几块, 3 技能五锤各打中几次] */
const HIG={"m09":["1111111111111","1101111111111","1000010000000","1101010100010","1100000100010","1100000000000","1111111111111","1111110000000"],"m01":["1111111111111","1101111111111","1000111000001","1100000000000","1100000000000","1100000000000","1111111111111","1111110000000"],"m10":["1111111111111","1101111111111","1000000100010","1110000000000","1110000000000","1110000000000","1111111111111","1111110000000"],"m06":["1111111111111","1101111111111","1000000000000","1111000000000","1111100000000","1111110000000","1111111111111","1111110000000"],"m03":["1111111111111","1101111111111","1000000000000","1100000000000","1111000000000","1111000000000","1111111111111","1111110000000"],"m12":["1111111111111","1101111111111","1000000000000","1100010100010","1100010000000","1100000100010","1111111111111","1111110000000"],"m04":["1111111111111","1101111111111","1000111000001","1100000000000","1100000000000","1100111000001","1111111111111","1111110000000"],"m05":["1111111111111","1101111111111","1000010000000","1111010000000","1111000000000","1111000000000","1111111111111","1111110000000"],"m02":["1111111111111","1101111111111","1000001100011","1100001100011","1100000000000","1100000000000","1111111111111","1111110000000"],"m11":["1111111111111","1101111111111","1000000100010","1101100000000","1100000000000","1100000000000","1111111111111","1111110000000"]};
const N4=[[1,0],[-1,0],[0,1],[0,-1]];
function shock(u,boss,map,sp,q){const G=HIG[map||'m09'],W=WALK[boss],at=W?sp&&sp.p:BC(boss);if(!at)return[0,0,[0,0,0,0,0]];
  const hi=(r,c)=>r>=-1&&r<=6&&c>=-1&&c<=11&&G[r+1][c+1]==='1',a=[Math.round(at[0]),Math.round(at[1])],occ=(r,c)=>W?r===a[0]&&c===a[1]:r>=2&&r<=4&&c>=6&&c<=10,ok=(r,c)=>occ(r,c)||N4.some(d=>occ(r+d[0],c+d[1]));
  const st=c=>{const o=[];for(let r=-1;r<=6;r++)for(let k=-1;k<=11;k++)if(hi(r,k)&&Math.max(Math.abs(c[0]-r)-.5,0)**2+Math.max(Math.abs(c[1]-k)-.5,0)**2<=1+1e-9)o.push([r,k]);return o};
  const n=st(at),d=[[0,1],[1,0],[0,-1],[-1,0]][q],S=new Map();let cur=st([4-(u.cell/7|0)+d[0],u.cell%7+1+d[1]]);const f=[];cur.forEach(p=>S.set(p+'',p));
  for(let i=0;i<5;i++){f.push([...S.values()].filter(p=>ok(p[0],p[1])).length);const x=[];for(const p of cur)for(const e of N4){const z=[p[0]+e[0],p[1]+e[1]];if(hi(z[0],z[1])&&!S.has(z+'')){S.set(z+'',z);x.push(z)}}cur=x}
  return[n.filter(p=>ok(p[0],p[1])).length,n.length,f]}
function pointReach(u,p,only){if(only===undefined)only=u.dir;const el=u.el?1:0,k=u.n+el+'k'+skOf(u.n,el)+'/'+u.cell+p+'/'+only;if(PR[k])return PR[k];const b=rgOf(u.n,el,0),s=rgOf(u.n,el,1),r=4-(u.cell/7|0),c=u.cell%7+1;if(!b)return PR[k]={t:2,q:only||0};
  const f=g=>{for(const q of only===undefined?[0,1,3,2]:[only])if(g.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return Math.hypot(Math.max(0,Math.abs(c+x-p[1])-.5),Math.max(0,Math.abs(r+y-p[0])-.5))<=.1}))return q;return-1};
  const a=f(b),z=f(s);return PR[k]={t:a>=0?2:z>=0?1:0,q:only===undefined?Math.max(0,a>=0?a:z):only}}
/* 会拖住铳、鳍的人：首领还在路上就被他们打到，会被停顿、减速，晚几秒才到位（都在本地战斗模拟里看到过晚到：前三人 82 局打铳，后八人每人单独短测一局）。
   DRAG2 是照技能和天赋描述会拖、但测的那局没触发的，只提醒、不避开；数字是要用第几个技能才会拖，0 是普攻或天赋就会。
   晚到几秒没有算进伤害，只看会不会拖：从出场走到停下之前，每段路取五个点，平时范围或技能范围罩得到就算；刚好擦着边不算，所以每个点往回收一点。
   逻各斯 3 技能初始 18 点、每秒 1 点，不打人要十几秒才攒满，那时首领早到位了；普攻打中首领、小车能回技力，所以要平时的范围早早照得到，才会在路上开出来 */
const DRAG=new Set('承曦格雷伊 逻各斯 溯光星源 异客 伊桑 真理 地灵 安洁莉娜 铃兰 星源 波登可'.split(' ')),DRAG2={深靛:0,仇白:0,霜叶:1,酒神:1};
const wayPts=(map,sp)=>{const o=[];let q=[2,8];for(const p of DATA.path[map||'m09']){const last=sp&&(4-p[0])*7+p[1]-1===sp.k,z=last?sp.p:p;for(let i=0;i<5;i++){const f=i/5-(i?.012:0);o.push([q[0]+(z[0]-q[0])*f,q[1]+(z[1]-q[1])*f])};if(last)break;q=p}return o};
const drags=(u,q,pts,boss)=>{if(u.n!=='逻各斯')return pts.some(p=>pointReach(u,p,q).t>0);const z={...u,dir:q},can=p=>{const t=pointReach(u,p,q).t;return trig(u.n,u.el)?canOpen(z,t,boss,p):t===2};let on=boss==='铳'&&CARTS.some(can);for(const p of pts){on=on||can(p);const t=pointReach(u,p,q).t;if(t===2||t&&on)return true}return false};
/* 不算伤害，快速看一套摆法打铳、鳍躲不躲得开：有人只剩会拖的朝向才打得到首领，就是躲不开。找六首领平均的最优时，粗搜只算不走路的首领，靠它先排除 */
const dragQuick=(units,map)=>{const w=units.filter(u=>DRAG.has(u.n));if(!w.length)return 0;const sp=stopAt(ghosts(units,'铳',map),map,units,undefined,undefined,'铳'),pts=wayPts(map,sp);let n=0;
  for(const u of w){let ok=0,bad=0;for(const q of DQ(u,[0,1,2,3])){const d=drags(u,q,pts,'铳');if(sp&&!pointReach(u,sp.p,q).t&&!d)continue;d?bad=1:ok=1}if(bad&&!ok)n++}return n};
const mayDrag=(units,boss)=>(!boss||!!WALK[boss])&&units.some(u=>DRAG.has(u.n));
/* 这些人自动定朝向时，先挑首领到位后才打得到的一边 */
const dragDir=(u,sp,pts,boss)=>{let b=null;for(const q of[0,1,3,2]){const t=pointReach(u,sp.p,q).t;if(!t)continue;const s=(drags(u,q,pts,boss)?0:10)+t;if(!b||s>b.s)b={q,s}}return b?b.q:undefined};
let DRG=0;   // 最近算过的摆法里，会拖住首领的有几人次（只数 DRAG）。找最优时看它
const far3=(c,b)=>Math.hypot(4-(c/7|0)-b[0],c%7+1-b[1])>3+1e-6;   // 精准狙击镜：首领在 3 格以内（正好 3 格也算以内）不加伤害，按格子中心到首领中心量
/* 莫菲丝的特性：自己影子挡住的敌人，不在攻击范围里也打得到。所以手动转了朝向，只要影子还挡得住，就算够得着 */
const reachOf=(u,boss,map,sp)=>{if(WALK[boss]){if(sp&&(u.dir!==undefined||sp.solo)&&u.n==='莫菲丝'&&sp.by==='影子')return 2;if(sp)return pointReach(u,sp.p).t;const f=walkOf(u,map).f;return f>=.5?2:f>0?1:0}return boxReach(u,boss).t};
const faceOf=(u,boss,map,sp)=>WALK[boss]?(sp?pointReach(u,sp.p):walkOf(u,map)).q:boxReach(u,boss).q;
/* 灵巧涡轮手套挨打就整场失效。只让后排吃满。后排 = 离首领远的左边 3 列；其余的列按会挨打算，不给 */
const BACK=3,FRONT=0;
const cheb=(a,b)=>Math.max(Math.abs(a%7-b%7),Math.abs((a/7|0)-(b/7|0))),manh=(a,b)=>Math.abs(a%7-b%7)+Math.abs((a/7|0)-(b/7|0));
/* 会走的首领停下后，只有开技能才够得着的人几乎开不出技能（鳍那局烛煌一次没放），按 1 成算 */
/* 每个人的朝向（0 右 1 上 2 左 3 下）。能打到首领的朝首领；医疗朝能罩住最多队友的一边，一样多时先右；其余朝右 */
const MEDIC=new Set(["风絮", "莎草", "哈洛德", "乌啾", "瑰盐", "流明", "纯烬艾雅法拉", "华法琳", "夜莺", "褐果"]);
// 一个人朝 q 时，治疗范围（平时的攻击范围）罩不到哪些队友
const healMiss=(units,i,q)=>{const u=units[i],r=4-(u.cell/7|0),c=u.cell%7+1,S=new Set((rgOf(u.n,u.el?1:0,0)||[]).map(([x,y])=>{for(let j=0;j<q;j++)[x,y]=[-y,x];return(r+y)+','+(c+x)}));return units.map((z,j)=>j).filter(j=>j!==i&&!S.has((4-(units[j].cell/7|0))+','+(units[j].cell%7+1)))};
function faces(units,boss,map,sp,mq){return units.map(u=>{if(u.dir!==undefined)return u.dir;const el=u.el?1:0;
  if(MEDIC.has(u.n)){const g=rgOf(u.n,el,0)||[],r=4-(u.cell/7|0),c=u.cell%7+1;let b=[-1,0];for(const q of[0,1,3,2]){const S=new Set(g.map(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return(4-r-y)*7+c+x-1+(c+x<1||c+x>7?1000:0)}));const n=units.filter(z=>z!==u&&S.has(z.cell)).length;if(n>b[0])b=[n,q]}return b[1]}
  if(sp&&u.n==='莫菲丝')return mq instanceof Map?mq.get(u):mq;return reachOf(u,boss,map,sp)?faceOf(u,boss,map,sp):0})}
/* 白铁的炮台：前方 3 格的范围（3-13），朝能罩住首领的一边；哪边都罩不住返回 -1 */
/* 除了鳍，首领都会往场上放小怪（械的步兵、胄的无人机、管的余音、茧的网、铳的小车），够不着首领的人也有东西可打，照样开得出技能；鳍不放小怪，要看首领在不在条件写的范围里。
   这个人开得出技能吗：rc 是他对首领的够得着情况（2 平时就够得着，1 只有技能范围够得着，0 够不着） */
function custom(u,boss,p){const g=trig(u.n,u.el),r=4-(u.cell/7|0),c=u.cell%7+1,B=p?[p[0]-.1,p[0]+.1,p[1]-.1,p[1]+.1]:(BODY[boss]||BODY.械).box;for(const q of DQ(u,[0,1,3,2]))if(g.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return c+x+.5>B[2]&&c+x-.5<B[3]&&r+y+.5>B[0]&&r+y-.5<B[1]}))return 1;return 0}
/* 平时就打得到的（擦着边也算），技力满就开。只有技能范围够得着的，首领的位置要真的在格子里，只擦着边开不出：最强阵容打铳里凛御银灰 3 站 (3,5) 朝右 9 局都只在小车还在时开了 1 次，真够得着时每局 2 次；平时擦边打得到的蕾缪安、阿米娅、遥照样开。技能开着时擦边打得到，所以算伤害仍用 pointReach。正好落在两格交界上的，算靠近挡它的人的那一格 */
const ST={},inSk=(u,p)=>{if(!p)return true;const el=u.el?1:0,k=u.n+el+'k'+skOf(u.n,el)+'/'+u.cell+p+'/'+u.dir;if(ST[k]!==undefined)return ST[k];const s=rgOf(u.n,el,1),r=4-(u.cell/7|0),c=u.cell%7+1,inn=d=>d<=.5+1e-9&&d>-.5+1e-9;return ST[k]=!s||DQ(u,[0,1,3,2]).some(q=>s.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return inn(p[1]-c-x)&&inn(p[0]-r-y)}))};
const canOpen=(u,rc,boss,p)=>{const g=trig(u.n,u.el);if(g==='M'||g==='P')return false;if(boss!=='鳍'&&boss!=='铳')return true;if(g==='A')return true;return!g||g==='S'?rc===2||rc===1&&inSk(u,p):!!custom(u,boss,p)};
const CARTS=[[3,7],[3,8]];   // 铳的头两辆小车停的格子。够得着小车也能开技能；小车没了以后就靠首领，见 cart1
const TRG=[[0,0],[1,0],[2,0],[3,0],[1,1],[2,1],[1,-1],[2,-1]];
function turFace(k,boss,sp,qs){const r=4-(k/7|0),c=k%7+1,B=WALK[boss]?sp?[sp.p[0]-.1,sp.p[0]+.1,sp.p[1]-.1,sp.p[1]+.1]:null:(BODY[boss]||BODY.械).box;if(!B)return-1;
  for(const q of qs||[0,1,3,2])if(TRG.some(([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return c+x+.5>B[2]&&c+x-.5<B[3]&&r+y+.5>B[0]&&r+y-.5<B[1]}))return q;return-1}
/* 没选首领时六个各算一遍再平均 */
function evalTeam(units,C,detail,opt){if(C.boss)return evalOne(units,C,detail,opt);
  const r=BOSS.map(x=>evalOne(units,{...C,boss:x[0],bosses:[x]},detail,opt)),mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
  if(!detail)return mean(r);r[0].out.forEach((o,i)=>{const z=r.map(x=>x.out[i]);o.v=mean(z.map(x=>x.v));if(o.reach===undefined)return;o.miss=BOSS.filter((b,j)=>!z[j].reach).map(b=>b[0]);o.reach=Math.max(...z.map(x=>x.reach||0));o.cl=mean(z.map(x=>x.cl===undefined?1:x.cl));o.bad=mean(z.map(x=>x.bad||0));o.avg=1});return{...r[0],face6:r.map((x,i)=>[BOSS[i][0],x.face]),mech:mean(r.map(x=>x.mech||0)),kill:r.map((x,i)=>[BOSS[i][0],x.sec,x.dead]),walk:r.map((x,i)=>({b:BOSS[i][0],drag:x.drag,face:x.face,on:x.out.map(o=>o.v>0)})).filter(x=>WALK[x.b]),tot:mean(r.map(x=>x.tot))}}
/* 首领被拖住会晚几秒到位（delay.js：按游戏数据里的移速、停顿、几率和攻速间隔表推，靠几率的人跑 300 次取平均）。把首领走过来的那一段拉长，再算一遍伤害。
   返回 tot 平均晚到时的伤害，lo、hi 是晚得多和晚得少的（九成、一成位置），late 每个首领晚几秒，miss 有份拖住、但没算进去的人，low 拖住的人里有晚到会算少的，zero 有首领来路末尾才被打到、算出来几乎不晚（模拟里这种铳晚 0 到 1.2 秒、鳍 0.7 到 2.3 秒，原因没查清）。没人拖住就返回 null。
   开技能的时间取两个里晚的：技能周期算的技力攒满，和敌人（打铳时含小车）第一次进开技能的范围。开打前技力攒了多少没查清，所以逻各斯、溯光星源的晚到秒数算不准 */
const LATE0={水灯心:2,圣聆初雪:3,仇白:-1,深靛:-1,霜叶:1,酒神:1};
function lateTeam(units,C,opt){const B=C.boss?[[C.boss]]:BOSS,D=globalThis.BossDelay;let any=false;const o={tot:0,lo:0,hi:0,late:[],miss:new Set(),kill:[]};if(!D)return null;
  for(const x of B){const b=x[0],c={...C,boss:b,bosses:C.boss?C.bosses:[x]},e=evalOne(units,c,true,opt),n=B.length;let v=[e.tot,e.tot,e.tot],kill=[b,e.sec,e.dead];
    if(WALK[b]){const pts=wayPts(C.map,e.sp);units.forEach((u,i)=>{if(u.n in LATE0&&(LATE0[u.n]<0||e.sks[i]===LATE0[u.n])&&drags(u,e.face[i],pts,b))o.miss.add(i)})}
    const W=WALK[b]?e.drag.filter(y=>y[1]===1).map(y=>y[0]):[];
    if(W.some(i=>units[i].n==='逻各斯'||units[i].n==='溯光星源'))o.low=true;if(W.length){const us=W.map(i=>{const u=units[i],q=e.face[i],r=4-(u.cell/7|0),c0=u.cell%7+1,k=e.sks[i],cl=w=>(rgOf(u.n,u.el?1:0,w)||[]).map(([x,y])=>{for(let j=0;j<q;j++)[x,y]=[-y,x];return[r+y,c0+x]}),cy=e.cyc[i],on=k===3&&cy.T>0&&e.open[i]!==null?Math.max(cy.t0,e.open[i])*20:1e9;
        if(u.n==='承曦格雷伊'&&k===2)o.miss.add(i);return{k:u.n,elite:!!u.el,cells:cl(0),cells2:cl(1),aspd:100+(e.out[i].S||0),skOn:on,skOff:on+(u.n==='溯光星源'?500:600)}});
      const p=e.sp&&e.sp.p,st=!p?[1.5,7.5]:p[1]<7.05?[1.05,7.05]:p,L=D.run(us,b,{stop:st,n:300,seed:1});
      if(L.late>.05){any=true;const fx=units.map((u,i)=>!MEDIC.has(u.n)&&(u.n!=='莫菲丝'||!M2(units))?{...u,dir:e.face[i]}:u),f=t=>evalOne(fx,c,true,{...opt,late:Math.max(0,Math.round(t*10)/10)}),m=f(L.late);v=[m.tot,f(L.p90-L.base).tot,f(L.p10-L.base).tot];kill=[b,m.sec,m.dead];o.late.push([b,L.late,Math.max(0,L.p10-L.base),L.p90-L.base])}else o.zero=true}
    o.tot+=v[0]/n;o.lo+=v[1]/n;o.hi+=v[2]/n;o.kill.push(kill)}
  o.miss=[...o.miss];return any?o:o.miss.length||o.low||o.zero?{miss:o.miss,low:o.low,zero:o.zero}:null}
/* 每个人固定一个技能从头算到尾，留他自己伤害最高的。引擎的表是一格一格按当时的攻击攻速挑技能，减速的时候会换一个，混着用会比哪个技能都高；够不够得着也得跟着技能一起算 */
let EI=null;const GK2=new Set('拜松 矩 风絮 乌有 艾丝黛尔 泡泡 莎草 至简 慕斯 Miss.Christine 哈洛德 水灯心 凯瑟琳 角峰 极光 耶拉 初雪 幽灵鲨 安哲拉 深巡 拉普兰德 复奏 奥斯塔 野鬃 砾 历阵锐枪芬 耀骑士临光 折桠 烈夏 真理 乌啾 深靛 瑰盐 海沫 旅骨 地灵 折光 车尔尼 灰喉 承曦格雷伊 陨星 波登可 青枳 霜叶 云迹 华法琳 摆渡人 蛇屠箱 罗比菈塔 星源 渡桥 寒檀 星极 吉星 阿米娅 锡人 杰克 铸铁 伊桑 宴 风丸 褐果 卡达 截云 诗怀雅 镜匠'.split(' '));   // 通用公式里只有两个技能的人，其余是三个
const SKF=new Set(['霍尔海雅','薇薇安娜','夏栎']);   // 固定用一个技能的人，和引擎里的一致
const altSk=(u,C)=>{const gen=!SKM[u.n]&&(OPSG=OPSG||new Set(DPS.gen())).has(u.n),m=u.sk!==undefined||u.n==='阿米娅'||SKF.has(u.n)?0:SKM[u.n]?SKM[u.n].length:gen?GK2.has(u.n)?2:3:0,o=[],key=u.n+(u.el?1:0),old=SKU[key],{wk,sp}=EI;if(m<2)return o;
  for(let k=gen?-1:0;k<m;k++){SKU[key]=skNo(u.n,k);if(wk?wk.some(g=>{const t=pointReach(u,g.p).t;return t===2||t===1&&k>=0&&canOpen(u,1,C.boss,g.p)}):(t=>t===2||t===1&&k>=0&&canOpen(u,1,C.boss))(reachOf(u,C.boss,C.map,sp)))o.push(k)}   // −1 = 不开技能，只普攻
  SKU[key]=old;return o};
const M2=us=>us.filter(u=>u.n==='莫菲丝').length>1;
function evalOne(units,C,detail,opt){
  // 找最优要算几万次：同一个人同一格同样装备，挑过一次就记住，不再重挑；最后显示的结果照样全部重挑
  // 最后显示的结果：Mon3tr 朝哪边，既决定她打不打得到，也决定重构体能放哪些格，四个朝向各算一遍整队伤害，再定死
  if(detail&&!(opt&&(opt.noReach||opt._sk||opt.noStop))){const mi=units.findIndex(u=>u.n==='Mon3tr'&&u.dir===undefined);if(mi>=0){let b=-1,bk=0,bq=0;const d0=DRG,o={...opt,skm:null};for(const q of[0,1,3,2]){const v=evalOne(units.map((u,i)=>i===mi?{...u,dir:q}:u),C,false,o),k=opt&&opt.free?0:EI.drag.filter(x=>x[1]===1).length;if(b<0||k<bk||k===bk&&v>b*(1+1e-9)){b=v;bk=k;bq=q}}DRG=d0;return evalOne(units.map((u,i)=>i===mi?{...u,dir:bq}:u),C,detail,opt)}}
  // 最后显示的结果：一个莫菲丝朝哪边会改影子和首领停的地方，别人跟着变，所以四个朝向各从头算一遍，先比拖住首领的人数，再比整队伤害
  if(detail&&WALK[C.boss]&&!(opt&&(opt.noReach||opt._sk||opt.noStop))&&!M2(units)){const mi=units.findIndex(u=>u.n==='莫菲丝'&&u.dir===undefined);if(mi>=0){let b=null,bk;const d0=DRG;let dg=0;for(const q of[0,1,3,2]){DRG=0;const e=evalOne(units.map((u,i)=>i===mi?{...u,dir:q}:u),C,detail,opt),k=opt&&opt.free?0:e.drag.filter(x=>x[1]===1).length;if(!b||k<bk||k===bk&&e.tot>b.tot*(1+1e-9)){b=e;bk=k;dg=DRG}}DRG=d0+dg;return b}}
  const units0=units,mem=opt&&opt.skm||null,mk=u=>C.boss+u.n+(u.el?1:0)+'/'+u.cell+u.eq.map(e=>e[0]+(e[1]?1:0)).sort(),old=mem&&units.map(u=>mem.get(mk(u)));
  if(mem)units=units.map((u,i)=>old[i]>-9&&old[i]!==null?{...u,sk:old[i]}:u);
  const m2=M2(units),todoD=WALK[C.boss]&&!(opt&&opt._fix)?units.map((u,i)=>i).filter(i=>(DRAG.has(units[i].n)||units[i].n==='莫菲丝'&&!m2||detail&&!MEDIC.has(units[i].n)&&units[i].n!=='莫菲丝')&&units[i].dir===undefined).sort((a,b)=>(units[b].n==='莫菲丝')-(units[a].n==='莫菲丝')||DRAG.has(units[b].n)-DRAG.has(units[a].n)):[],kd=todoD.map(i=>'d'+mk(units[i]));
  if(mem)todoD.forEach((i,j)=>{const q=mem.get(kd[j]);if(q!==undefined){units=units.slice();units[i]={...units[i],dir:q}}});
  let best=eval1(units,C,detail,opt);if(opt&&(opt.noReach||opt._sk))return best;
  let I=EI;const same=i=>units.map((z,j)=>j).filter(j=>units[j].n===units[i].n&&!units[j].el===!units[i].el),todo=units.map((u,i)=>i).filter(i=>I.ks[i]!==null&&!(old&&old[i]!==undefined)&&same(i)[0]===i);
  for(const i of todo){const u=units[i],g=same(i),own=e=>g.reduce((a,j)=>a+(e.v[j]||0),0);EI=I;const ks=altSk(u,C);let bu=units,bv=ks.length?-1:own(I),bi=I;for(const k of ks){const us=units.map((z,j)=>g.includes(j)?{...z,sk:k}:z),v=eval1(us,C,detail,opt),w=own(EI);if(w>bv*(1+1e-9)){best=v;bu=us;bv=w;bi=EI}}units=bu;I=bi;if(mem)for(const j of g)mem.set(mk(units[j]),units[j].sk===undefined?null:units[j].sk)}
  // 会拖住首领的人自动朝哪边：先挑不拖、又打得到首领的，没有才用会拖的；同一类里四个朝向各算一遍整队伤害，取最高的。opt.free 是不管拖不拖，只比伤害。
  // 鳍挡不住时会接着走，只看它第一次停在哪会选到差的一边
  // 一个莫菲丝也这样，她朝哪边会改影子的位置和首领停在哪；先比拖住首领的人数，再比整队伤害
  const rk=(e,i)=>{if(opt&&opt.free)return 0;if(!DRAG.has(units[i].n))return-e.drag.filter(x=>x[1]===1).length;const d=e.drag.some(x=>x[0]===i&&x[1]===1),h=e.v[i]>0;return d?h?2:0:h?3:1},tv=v=>detail?v.tot:v;
  // 最后显示的结果：莫菲丝先定（她动了，影子和首领停的地方都会变），再把其他人的朝向定死，逐个试别的朝向，数和箭头才对得上
  let fixed=!detail||!WALK[C.boss];const orig=units0;
  todoD.forEach((i,j)=>{if(!fixed&&units[i].n!=='莫菲丝'){fixed=true;units=units.map((z,k)=>todoD.includes(k)&&z.dir===undefined&&I.dir[k]!==undefined?{...z,dir:I.dir[k]}:z);best=eval1(units,C,detail,opt);I=EI}
    if(!detail&&units[i].dir!==undefined&&(!DRAG.has(units[i].n)||rk(I,i)===3||opt&&opt.free))return;const q0=I.dir[i];let r=rk(I,i),b=tv(best),bq=q0;for(let q=0;q<4;q++){if(q===q0)continue;const us=units.map((z,k)=>k===i?{...z,dir:q}:z),v=eval1(us,C,detail,opt),x=tv(v),y=rk(EI,i);if(y>r||y===r&&x>b*(1+1e-9)){r=y;b=x;bq=q;best=v;I=EI}}
    if(bq!==undefined){units=units.map((z,k)=>k===i?{...z,dir:bq}:z);if(mem)mem.set(kd[j],bq)}});
  if(detail&&todoD.length)return evalOne(orig.map((z,k)=>units[k].dir!==undefined?{...z,dir:units[k].dir}:z),C,detail,{...opt,skm:null,_fix:1});   // 朝向定好以后，技能再挑一遍
  EI=I;DRG+=I.drag.filter(x=>x[1]===1).length;return best}
// 一个人朝一边时，首领每一段路在不在范围里（2 平时就够得着，1 开技能才够得着）。走法和范围都记住，不重算
const RV=new WeakMap(),reachV=(u,wk,q)=>{let m=RV.get(wk);if(!m)RV.set(wk,m=new Map());const k=u.n+(u.el?1:0)+'k'+skOf(u.n,u.el)+'/'+u.cell+'/'+q;let v=m.get(k);if(!v)m.set(k,v=wk.map(g=>pointReach(u,g.p,q).t));return v};
function eval1(units,C,detail,opt){
  const noLuo=!!(opt&&opt.noLuo);   // 洛洛换掉了：不共享，6 名维多利亚恢复原效果（自己每件装备攻击 +40%，进阶 +80%）
  const n=units.length,ham=new Set();units.forEach(u=>u.eq.forEach(e=>HAMS.includes(e[0])&&ham.add(e[0])));
  const E=units.map(u=>fx(u,C,ham)),cov=units.map(covOf),isV=cov.map(c=>c.includes(VIC));
  const L=C.L,Lv=L[VIC]||0,dur=Math.min(200,30+.1*Lv);
  const hbF=new Map(),brF=new Map();if(C.boss&&!WALK[C.boss])units.forEach(u=>{if(u.n==='水灯心')brF.set(u,[[...flyF(u.cell,BC(C.boss)),1]])});
  // 每个人的伤害表和共享时间占比
  const tb=(u,i,nc)=>{const on={},l={};(cov[i].includes('调和')?[...new Set([...cov[i],...CORE10])]:cov[i]).forEach(b=>{const k=KEY[b];if(k&&C.act(b)&&b!==LING&&!(b===VIC&&!E[i].n)){on[k]=true;l[k]=L[b]||0}});
    if(C.p3&&!OPI[u.n].melee&&!on.precise){on.precise=true;l.precise=L['精准']||0}
    const sw=on.swift?1:0;if(C.sw40&&!on.swift){on.swift=true;l.swift=L['迅捷']}   // 迅捷 40 层起，全队放完技能都有机会回技力
    return table(u,on,l,C.j5&&!!u.el,C.bosses,{p3:C.p3&&!!on.precise,a3:C.a3?(L['奥术']||0)+1e-3:0,k6:!!on.kaz&&(C.cnt['卡西米尔']||0)>=6,s6:!!on.sira&&(C.cnt['叙拉古']||0)>=6,sw,i6:!!on.iberia&&(C.cnt['伊比利亚']||0)>=6,nc,br:brF.get(u),hb:hbF.get(u)})},T=units.map((u,i)=>tb(u,i));
  units.forEach((u,i)=>{const k=opt&&opt._sk&&opt._sk[i];SKU[u.n+(u.el?1:0)]=k||skNo(u.n,T[i].sk)});
  const M=units.filter(u=>u.n==='莫菲丝'),mm=M.length>1?multiMo(units,M,C.boss,C.map,opt&&opt.tur,!!(opt&&opt.noGhost),!!(opt&&opt.noStop)):null;
  let gs=mm?mm.gs:opt&&opt.noGhost?[]:ghosts(units,C.boss,C.map,opt&&opt.tur),sp=mm?mm.sp:WALK[C.boss]&&!(opt&&opt.noStop)?stopAt(gs,C.map,units,undefined,undefined,C.boss):null,mq=mm?mm.face:0;
  {const mo=!mm&&sp&&units.find(u=>u.n==='莫菲丝');if(mo&&gs.length)for(const q of DQ(mo,[0,1,3,2])){const g=ghosts(units,C.boss,C.map,opt&&opt.tur,q),s=stopAt(g,C.map,units,mo,q,C.boss);if(s&&(s.by==='影子'||pointReach(mo,s.p,q).t)){gs=g;sp={...s,solo:1};mq=q;break}}}   // 影子出在哪跟她的朝向走：找一个朝过去能打到首领的方向
  const crash=!(opt&&opt.noCrash)&&gs.some(k=>sp?nearP(k,sp.p):!WALK[C.boss]&&nearBoss(k,C.boss));
  const cf=u=>!crash?0:mm?mm.f.get(u):1;   // 这个莫菲丝有多少时间有影子可撞
  units.forEach((u,i)=>{if(u.n==='莫菲丝'&&!cf(u))T[i]=tb(u,i,1)});   // 影子撞不到首领，就只有普攻和技能本身
  units.forEach((u,i)=>{if(u.n==='怒潮凛冬'&&C.boss){hbF.set(u,shock(u,C.boss,C.map,sp,faceOf(u,C.boss,C.map,sp)));T[i]=tb(u,i)}});
  const drag=[];if(WALK[C.boss]&&!(opt&&(opt.noReach||opt.noStop))&&units.some(u=>DRAG.has(u.n)||u.n in DRAG2)){const pts=wayPts(C.map,sp);
    units=units.map((u,i)=>{const a=DRAG.has(u.n);if(!a&&!(u.n in DRAG2&&(!DRAG2[u.n]||skOf(u.n,u.el)===DRAG2[u.n])))return u;const q=u.dir!==undefined?u.dir:a&&sp?dragDir(u,sp,pts,C.boss):undefined,z=q===undefined?u:{...u,dir:q};
      if(drags(z,q===undefined?faceOf(u,C.boss,C.map,sp):q,pts,C.boss))drag.push([i,a?1:2]);return z})}
  const rch=units.map(u=>opt&&opt.noReach?2:reachOf(u,C.boss,C.map,sp));const walk=WALK[C.boss]&&!(opt&&opt.noReach);
  const heal=C.boss==='鳍'&&(C.cnt['聚合']||0)>=(NEED['聚合']||2)?Math.max(0,...units.map((u,i)=>cov[i].includes('聚合')&&BASE[u.n]?Math.round(BASE[u.n][u.el?1:0]*(1+E[i].A)*(.08+.0006*L9(L['聚合']))/5)*5:0)):0;
  const lev=C.boss==='鳍'?(i=>i<0||!rch[i]||T[i].sk!==0||!(T[i].cyc.T>0)?null:[Math.max(7.1,T[i].cyc.t0),T[i].cyc.T])(units.findIndex(u=>u.n==='霍尔海雅')):null;
  const wk=walk?C.boss==='鳍'?walkFin(C.map,units,gs,opt&&opt._cold||0,heal,lev,sp,opt&&opt.late):walkSim(C.boss,C.map,units,gs,sp,opt&&opt._cold||0,opt&&opt.late):null,fd=units.map((u,i)=>{   // 没定朝向的人：四个朝向里，挑首领在范围内时间最长的（有护盾的时间按 3 成算，只有开技能才够得着的按 7 成算）
    if(!wk||u.dir!==undefined||MEDIC.has(u.n))return u.dir;if(u.n==='莫菲丝'&&sp&&(mm||sp.solo))return mq instanceof Map?mq.get(u):mq;if(u.n==='怒潮凛冬')return faceOf(u,C.boss,C.map,sp);
    let b=0,bq;for(const q of[0,1,3,2]){let w=0;const V=reachV(u,wk,q);for(let j=0;j<wk.length;j++){const x=V[j];if(!x)continue;const g=wk[j];if(g.s&&g.s.has(i)||g.air&&NOAIR.has(u.n))continue;w+=g.dt*(C.boss==='铳'||(g.sh===undefined?g.b:!g.sh)?1:.3)*(x===2?1:.7)}if(w>b+1e-9){b=w;bq=q}}return bq}),wr=wk&&units.map((u,i)=>{const V=reachV(u,wk,fd[i]);return wk.map((g,j)=>sp&&sp.by==='影子'&&u.n==='莫菲丝'&&(u.dir!==undefined||sp.solo)&&g.b?2:V[j])});
  if(wk)units.forEach((u,i)=>{if(u.n!=='水灯心')return;const m={};let w=0;wk.forEach((g,j)=>{if(!wr[i][j])return;const f=flyF(u.cell,g.p)+'';m[f]=(m[f]||0)+g.dt;w+=g.dt});if(w){brF.set(u,Object.keys(m).map(k=>[...k.split(',').map(Number),Math.round(m[k]/w*20)/20]).filter(x=>x[2]>0));const q=brF.get(u).reduce((a,x)=>a+x[2],0);brF.get(u).forEach(x=>x[2]/=q);T[i]=tb(u,i)}});
  const moI=C.boss==='械'?units.findIndex((u,i)=>u.n==='莫菲丝'&&rch[i]>0):-1,slowW=C.boss==='械'?slowWin(moI>=0?T[moI].cyc:null):C.boss==='茧'?[[28,53],[83,108]]:[];
  // 第一次能开技能的时间；开不出来是 null
  const cartO=units.map((u,i)=>!!wk&&C.boss==='铳'&&CARTS.some(p=>canOpen(fd[i]===undefined?u:{...u,dir:fd[i]},pointReach(u,p,fd[i]).t,'铳',p)));
  const dq=(u,i)=>fd[i]===undefined?u:{...u,dir:fd[i]};
  const open=units.map((u,i)=>{if(!wk)return canOpen(u,rch[i],C.boss)?bornAt(C.boss):null;if(cartO[i])return 3.4;const j=wk.findIndex((g,j)=>canOpen(dq(u,i),wr[i][j],C.boss,g.p));return j<0?null:wk[j].t0});
  const cart1=units.map((u,i)=>!!wk&&open[i]!==null);   // 铳、鳍会走：第二次起，每次都等它又进到能开的范围
  // 开局多给的技力：独行只有 1 人时 +15；荒芜拉普兰德在场，别的叙拉古 +6；迅捷作战粮 3/6 点，场上每有一名同盟约队友再给一份
  const solo=C.cnt['独行']===1,lapp=units.some(u=>u.n==='荒芜拉普兰德'),lapE=units.some(u=>u.n==='荒芜拉普兰德'&&u.el);
  const isp=units.map((u,i)=>{let p=0;if(solo&&OPI[u.n].cov.includes('独行'))p+=15;if(lapp&&u.n!=='荒芜拉普兰德'&&cov[i].includes('叙拉古'))p+=6;for(const e of u.eq)if(e[0]==='迅捷作战粮')p+=(e[1]?6:3)*units.filter((z,j)=>j===i||cov[j].some(b=>cov[i].includes(b))).length;return p});
  const first=i=>open[i]===null?120:Math.max(open[i],(T[i].cyc.t0||0)-isp[i]);
  const up=units.map((u,i)=>{if(noLuo||!C.share||!isV[i]||!E[i].n||open[i]===null)return 0;const c=T[i].cyc,s=first(i),per=c.T>0?c.T:1;return Math.max(0,(120-s)/120*Math.min(1,dur/per))});
  const lis=units.some(u=>u.n==='铃兰'),swL=C.act('迅捷')?L['迅捷']||0:-1;
  const RF=(u,i,up,ap)=>{const r={...E[i],from:[],tq:E[i].tq.slice(),bot:E[i].bot.map(x=>[x,1])};const far=!OPI[u.n].melee||u.n==='涤火杰西卡';
    if(!far)r.Ss=0;   // 手套只给远程；狙击镜近战也吃（维娜 6 种摆法对模拟：不给时偏差 0.60–1.83，给了 0.75–1.27）
    for(let j=0;j<n;j++)if(j!==i&&up[j]&&cheb(u.cell,units[j].cell)<=1){const e=E[j],w=up[j];r.from.push(j);
      r.A+=e.A*w;r.S+=e.S*w;r.M*=1+(e.M-1)*w;if(far)r.Ss+=e.Ss*w;r.Ms*=1+(e.Ms-1)*w;r.bone+=e.bone*w;for(const x of e.bot)r.bot.push([x,w]);for(const x of e.tq)r.tq.push([x[0],w]);r.re+=e.re*w;r.dag+=e.dag*w;r.tmp+=e.tmp*w;if(e.fire)r.fire=Math.max(r.fire,w);if(e.weak)r.weak=Math.max(r.weak,w);r.acc+=e.acc*w}
    const dd=opt&&opt.dd;   // 只给检验用：同名装备不叠。模拟对照局证实同名锤完整叠加，默认叠
    if(dd){const best={};const put=(it,w)=>{for(const[nm,f]of it){if(!dd(nm))continue;const a=(f.a||0)*w,o=best[nm];const sp=(f.s||0)*w;if(!o){best[nm]=[a,sp,f,w];continue}
        r.A-=Math.min(a,o[0]);r.S-=f.s>=0?Math.min(sp,o[1]):0;if(f.bone)r.bone-=f.bone*Math.min(w,o[3]);
        if(f.m){const lo=Math.min(w,o[3]);const d=1+((w<=o[3]?f.m:o[2].m)-1)*lo;if(f.far){if(far)r.Ms/=d}else r.M/=d}
        if(f.bot){const k=r.bot.findIndex(x=>x[1]===Math.min(w,o[3]));if(k>=0)r.bot.splice(k,1)}
        best[nm]=[Math.max(a,o[0]),Math.max(sp,o[1]),f,Math.max(w,o[3])]}};put(E[i].items,1);for(const j of r.from)put(E[j].items,up[j])}
    if(opt&&opt.glove){const k=opt.glove(u.n);for(const j of[i,...r.from])for(const[nm,f]of E[j].items)if(nm==='灵巧涡轮手套'&&far)r.Ss-=(1-k)*f.s*(j===i?1:up[j])}
    if(opt&&opt.tb){r.bot=[];for(let j=0;j<n;j++){const w=j===i?1:opt.tb===2?1:up[j];if(w)for(const x of E[j].bot)r.bot.push([x,w])}}
    r.Ss*=u.cell%7<BACK?1:(opt&&opt.front!==undefined?opt.front:FRONT);
    if(walk){if(r.Ms!==1){let a=0,b=0;wk.forEach((g,j)=>{if(!wr[i][j]||g.s&&g.s.has(i)||g.air&&NOAIR.has(u.n))return;const w=g.dt*(C.boss==='铳'||(g.sh===undefined?g.b:!g.sh)?1:.3);b+=w;if(far3(u.cell,g.p))a+=w});r.Ms=1+(r.Ms-1)*(b?a/b:0)}}else if(!far3(u.cell,(BODY[C.boss]||BODY.械).at))r.Ms=1;r.S+=r.Ss;if(r.acc){r.S0=r.S+(cov[i].includes(LING)?C.ling:0);r.S+=r.acc*(ap>=0?ACS[ap]:accS(u.n,r.S0))}r.M*=r.Ms;if(lis&&SUPP.has(u.n))r.re+=.4;return r},R=units.map((u,i)=>RF(u,i,up));
  const spx=units.map((u,i)=>({rg:R[i].re,s0:isp[i],R:swL<0?0:(cov[i].includes('迅捷')?12:0)+(swL>=40?15:0),p:swL<0?0:Math.min(1,.2+.0035*swL)})),lan=units.some((u,i)=>u.n==='空弦'&&rch[i]>0);
  // 首领灼燃爆发：灼燃锤给法术伤害附带 10% 的灼燃损伤，塔露拉自带 13%。首领攒满 2000 爆发 10 秒，爆发期间不攒。攒的时候不受首领自己的减伤影响
  let ep=0,en=0;const epi=units.map(()=>0);units.forEach((u,i)=>{const k=(MAG[u.n]&&R[i].fire?.1*R[i].fire:0)+(u.n==='塔露拉'?.13:0);if(!k||T[i].zero||!rch[i])return;const A=R[i].A,S=Math.min(500,R[i].S+(cov[i].includes(LING)?C.ling:0)),n=T[i].ratio('g',A,S,0,0);const e=MAG[u.n][u.el?1:0]*look(T[i].base,A,S)*R[i].M;epi[i]=e;ep+=k*e;en+=n});
  let burnA=0;if(ep>0&&en>0){const f=Math.max(1/en,2000/ep);for(let t=f;t<120;t+=10+LAG+f)burnA+=Math.min(10+LAG,120-t);burnA/=120}
  if(opt&&opt.burn!==undefined)burnA=opt.burn;let burn=burnA;
  // 多功能补剂：带着它（或被共享到）的人每次造成伤害，给自己的盟约加临时层数，每人封顶 12/24。层数是全队共用的，所以几个人吃到就叠几份

  let tmpVA=0,tmpLA=0;if(!(opt&&opt.tmp0))R.forEach((r,i)=>{if(!r.tmp||T[i].zero||!rch[i])return;if(isV[i])tmpVA+=r.tmp;if(cov[i].includes(LING))tmpLA+=r.tmp});
  let tot=0;const out=[];const has=(n,el)=>units.findIndex((x,j)=>x.n===n&&(!el||x.el)&&rch[j]>0);
  const same3=(()=>{const c={},sn={};units.forEach(u=>{const b=BASE[u.n];if(b&&!sn[u.n]){sn[u.n]=1;c[b[2]]=(c[b[2]]||0)+1}});return Object.values(c).some(x=>x>=3)})();
  const insp=[];units.forEach((u,i)=>{const p=INSP[u.n],e=u.el?1:0;if(!p||open[i]===null)return;let a=R[i].A+(C.j2&&e?.3:0)+(e?.08:0)+(u.n==='浊心斯卡蒂'?units.some(z=>SEA.includes(z.n))?.18:.09:0);const cv=u.n==='魔王'?[...cov[i],...CORE10]:cov[i].slice();if(C.p3&&!cv.includes('精准'))cv.push('精准');for(const b in BATK)if(cv.includes(b)&&C.act(b))a+=BATK[b][0]+BATK[b][1]*(L[b]||0);
    let[c,i0,d]=INW[u.n][e];if(C.j5&&e)c=Math.ceil(c*.7-1e-9);const x=spx[i],[cy,f]=spAdj(x,c+d,c-i0,d,1);const f1=Math.max(f,open[i]);insp.push([i,BASE[u.n][e]*(1+a)*p[e],d?spans(f1,cy,d):f1<120?[[f1,120]]:[]])});   // 鼓舞：[谁, 加多少攻击, 哪几段时间开着]，开技能那一刻起才有
  // Mon3tr 的重构体：周围 8 格攻击 +20%；她治疗后给 3 个人攻速 +22，留 10 秒，开 3 技能时不治疗。重构体放在她范围里、离她 1 格以外的空地面格，挑能罩住最多输出的那格
  const mon=new Map();let core=null;{const mi=units.findIndex(u=>u.n==='Mon3tr');if(mi>=0){const u=units[mi],g=GM[C.map]=GM[C.map]||G2(C.map),r0=4-(u.cell/7|0),c0=u.cell%7+1;let best=[0,[]];
    for(const q of DQ(u,[0,1,3,2]))for(let[x,y]of rgOf(u.n,u.el?1:0,0)||[]){for(let i=0;i<q;i++)[x,y]=[-y,x];if(Math.max(Math.abs(x),Math.abs(y))<2)continue;const R0=r0+y,K=c0+x;if(R0<1||R0>4||K<1||K>7)continue;const k=(4-R0)*7+K-1;if(!g[k]||units.some(z=>z.cell===k)||gs.includes(k)||(opt&&opt.tur&&opt.tur.includes(k)))continue;
      const h=units.map((z,i)=>i).filter(i=>i!==mi&&!T[i].zero&&rch[i]&&cheb(units[i].cell,k)<=1).sort((a,b)=>T[b].base.g(3,7)-T[a].base.g(3,7)),v=h.reduce((a,i)=>a+T[i].base.g(3,7),0);if(v>best[0]+1e-9){best=[v,h];core=k}}
    const w=winOf(u,C.j5,spx[units.indexOf(u)]);let tm=1;if(w&&w[2]===2){const a=new Float64Array(TN).fill(1);for(const[x,y]of spans(Math.max(w[1],open[mi]||0),w[0],w[3]))for(let i=0;i<TN;i++)if(i*DT>=x+10&&i*DT<y)a[i]=0;tm=mean(a)}
    best[1].forEach((i,j)=>mon.set(i,[.2,j<3?22*tm:0]))}}
  const gv=AURA.filter(x=>units.some(z=>z.n===x[0])&&(x[0]!=='黍'||same3));
  const aura=(u,i)=>{let A=0,S=C.a50,X=1;const e=u.el?1:0,b=BASE[u.n];if(!b)return[A,S,X];
    for(const[n,k,to,v0,v1]of gv){let v=0;units.forEach((z,j)=>{if(z.n!==n||(n!=='奥尔佳'&&(j===i||u.n===n)))return;if(to==='all'||(to==='near'?cheb(u.cell,z.cell)<=1:Array.isArray(to)?to.includes(u.n):typeof to==='string'?cov[i].includes(to):b[2]===to))v=Math.max(v,(z.el?v1:v0)*(n==='怒潮凛冬'?(T[j].nu?T[j].nu(spx[j]):0):n==='奥尔佳'&&rch[j]>0?2.4:1)+(n==='引星棘刺'&&road(u.cell,C.map)?5:0))});if(k==='a')A+=v;else if(k==='s')S+=v;else X*=1+v}
    const mc=mon.get(i);if(mc){A+=mc[0];S+=mc[1]}
    if(solo&&OPI[u.n].cov.includes('独行'))A+=.6;                                                                   // 独行只有 1 人
    if(lapE&&u.n!=='荒芜拉普兰德'&&cov[i].includes('叙拉古'))S+=10*(120-first(i))/120;                                    // 荒芜拉普兰德（精锐）：第一次开技能以后 +10
    units.forEach((z,j)=>{if(z.n==='深巡'&&C.act('阿戈尔')&&manh(u.cell,z.cell)<=1)S+=Math.floor((L['阿戈尔']||0)/(z.el?10:20))*30/120;   // 深巡：部署后 30 秒，自己和上下左右
      if(j!==i&&(u.cell/7|0)===(z.cell/7|0)&&Math.abs(u.cell-z.cell)===1){let m=0;for(const q of z.eq)if(q[0]==='叙拉古正装')m=Math.max(m,q[1]?15:10);S+=m}});   // 叙拉古正装：左右两人
    for(const g in TEAMX){const q=TEAMX[g][u.n];if(q&&u.n!==g&&has(g)>=0)X*=q[e]}
    return[A,S,X]};
  // 首领身上的寒冷和脆弱，都放在同一条 120 秒时间轴上。寒冷：不融冰每段 12%（进阶 20%）给 1.5 秒；耶拉 2 技能每段 15%（20%）给 2.5 秒；雪猎开技能给 2（3）秒；寒檀 2 技能期间；极光第一下 4（8）秒；灵知每下 1 秒；6 谢拉格每 25 秒刮一次 20+0.1×层 秒
  const Sx=i=>R[i].S+(cov[i].includes(LING)?C.ling:0)+C.a50+(C.act('叙拉古')&&cov[i].includes('叙拉古')?25+.8*(L['叙拉古']||0):0),Ls=L['谢拉格']||0;
  const coldT=(()=>{if(!C.act('谢拉格')&&has('灵知')<0)return null;const no=new Float64Array(TN).fill(1),put=(p,sp)=>{const a=line(Math.min(1,p),sp);for(let i=0;i<TN;i++)no[i]*=1-a[i]};
    units.forEach((u,i)=>{if(T[i].zero||!rch[i])return;const w=winOf(u,C.j5,spx[units.indexOf(u)]),op=open[i]!==null;let q=1;u.eq.forEach(e=>{if(e[0]==='谢拉格不融冰')q*=e[1]?.8:.88});
      if(q<1)put(1-Math.pow(q,(1.5+LAG)*T[i].ratio('g',R[i].A,Math.max(-80,Math.min(500,R[i].S+(cov[i].includes(LING)?C.ling:0)+C.a50)),0,0)));
      if(u.n==='耶拉'&&op&&w[2]===1)put(1-Math.pow(u.el?.8:.85,3*(2.5+LAG)/DPS.iv(1.3,Sx(i),'耶拉')),spans(Math.max(w[1],open[i]||0),w[0],w[3]));
      if(u.n==='雪猎'&&op){let a=w[1],b=w[0];if((u.sk===undefined?T[i].sk:u.sk)===1){const x=spx[i],i0=DPS.iv(1.6,Sx(i),'雪猎'),g=u.el?8:6,ni=120/(g+Math.max(0,120-g*i0)/(i0+DPS.iv(1.6,0,'雪猎')/(u.el?2:1))),c=C.j5&&u.el?3:4,v=1/ni+(lan?.4:0);b=(c-x.p*Math.min(c,x.R))/v+ni;a=Math.max(0,c-x.s0)/v}put(1,spans(Math.max(a,open[i]),b,(u.el?3:2)+LAG))}if(u.n==='寒檀'&&op&&w[2]===1)put(1,spans(Math.max(w[1],open[i]||0),w[0],w[3]+.5+LAG));if(u.n==='极光')put(1,[[0,(u.el?8:4)+LAG]]);
      if(u.n==='灵知')put((1+LAG)/DPS.iv(1.6,Sx(i),'灵知'))});
    if(C.act('谢拉格')&&(C.cnt['谢拉格']||0)>=6)put(1,spans(25,25,20+.1*Ls+LAG));return no.map(x=>1-x)})();
  // 实际攻击力、攻速下用的技能和开头假设的不同（范围或开技能条件也不同），或鳍身上有寒冷：带着新值重算一遍
  if(!(opt&&opt._sk)){const ks=units.map((u,i)=>T[i].zero?skOf(u.n,u.el):skNo(u.n,T[i].base.h(near(GA,R[i].A),near(GS,R[i].S)))),cd=C.boss==='鳍'&&coldT?mean(coldT):0;
    if(cd>.02||units.some((u,i)=>!skSame(u.n,ks[i],skOf(u.n,u.el))))return eval1(units,C,detail,{...(opt||{}),_sk:ks,_cold:cd})}
  EI={drag,dir:units.map((u,i)=>u.dir!==undefined?u.dir:fd[i]),wk,rch,wr,sp,ks:units.map((u,i)=>T[i].zero?null:T[i].base.h(near(GA,R[i].A),near(GS,R[i].S)))};
  let cold=1;if(C.act('谢拉格'))cold=(1.25+mean(coldT)*(.1+.01*Ls))/(1.35+.01*Ls);   // 引擎按全程寒冷算，这里折回来
  // 脆弱：凛御银灰 3 技能期间 20%（精锐 25%，不给自己）、铃兰停顿到的时候 23%（3 技能翻到 1.4/1.7 倍）、溯光星源 16%（前 7 秒 12%，满潜能各多 2%）、灵知 27%（首领寒冷时）。同一时刻取最高的
  const vul=[];units.forEach((u,i)=>{if(!rch[i])return;const w=winOf(u,C.j5,spx[units.indexOf(u)]),op=open[i]!==null;
    if(u.n==='凛御银灰'&&op&&w[2]===2)vul.push([line(1,spans(Math.max(w[1],open[i]||0),w[0],w[3])),u.el?.25:.2,u.n]);
    if(u.n==='铃兰'){const S=Sx(i)+(u.el?4:0),c=x=>Math.min(1,(.8+LAG)/DPS.iv(1.9,x,'铃兰')),a=line(c(S)),sp=op?spans(Math.max(w[1],open[i]||0),w[0],w[3]):[],k=line(1,sp),b=w[2]===0?c(S+(u.el?15:10)):1;for(let i=0;i<TN;i++)a[i]=a[i]*(1-k[i])+(w[2]===0?b*k[i]:0);vul.push([a,.23]);if(w[2]===2)vul.push([k,.23*(u.el?1.7:1.4)])}
    if(u.n==='溯光星源'){vul.push([line(1),.12]);vul.push([line(1,[[7,120]]),.16])}
    if(u.n==='灵知'&&coldT)vul.push([coldT,.27])});vul.sort((a,b)=>b[1]-a[1]);
  const vmC={},vm=n=>{const k=n==='凛御银灰'?1:0;if(!vul.length)return 1;if(vmC[k])return vmC[k];let v=0;for(let i=0;i<TN;i++){let l=1;for(const[a,m,z]of vul){if(k&&z===n)continue;v+=l*a[i]*m;l*=1-a[i]}}return vmC[k]=1+v/TN};
  // 减防减抗、弱点伤害放进引擎一起算：贝洛内防御 ×0.65，逻各斯在场时首领受到的每段法术 +165、法抗 −10（和 3 奥术一起减，减到 0 为止），初雪 2 技能期间防御 ×0.6/0.55、法抗 ×0.77/0.74
  const bel=has('贝洛内')>=0,lgs=has('逻各斯')>=0,sno=(()=>{const i=units.findIndex(u=>u.n==='初雪'&&u.el),j=i>=0?i:units.findIndex(u=>u.n==='初雪');if(j<0||!rch[j]||open[j]===null)return null;const e=units[j].el?1:0,z=SNOW[e],c=C.j5&&e?Math.ceil(z[0]*.7-1e-9):z[0];const[cy,f0]=spAdj(spx[j],c+z[2],c-z[1],z[2],1);return{f:mean(line(1,spans(f0,cy,z[2]))),dm:z[3],rm:z[4]}})();
  const xsM=(u,i,A,S,b,one)=>{const o={};if(bel&&u.n!=='贝洛内')o.dm=.65;if(lgs&&u.n!=='逻各斯'){o.ma=165;o.rs=10}if(isp[i]&&!one)o.isp=isp[i];const go=(w,o)=>w?{...o,weak:1}:o,f=o=>Object.keys(o).length?T[i].xr(A,S,b,o):1,wk=R[i].weak||0;let v=0;
    for(const[p,w]of wk?wk<1?[[1-wk,0],[wk,1]]:[[1,1]]:[[1,0]]){const a=go(w,o);v+=p*(sno&&u.n!=='初雪'?(1-sno.f)*f(a)+sno.f*f({...a,dm:(a.dm||1)*sno.dm,rm:sno.rm}):f(a))}return v};
  // 玛恩纳 3 技能期间，卡西米尔队友每段附带他攻击力 10%（11%）的真伤
  const mly=(()=>{const i=units.findIndex(u=>u.n==='玛恩纳');if(i<0||open[i]===null||T[i].sk!==2)return 0;const e=units[i].el?1:0;let[c,i0,d,k]=[[50,15,26,.1],[45,20,26,.11]][e];if(C.j5&&e)c=Math.ceil(c*.7-1e-9);let tot=0,rd=0,t0=e,A=R[i].A+(C.j2&&e?.3:0);
    const x=spx[i],[cy,f]=spAdj(x,c+d,c-i0,d,1);
    for(let a=Math.max(open[i],f);a<120;a+=cy){const b=Math.min(120,a+d),tr=2*Math.min(2,t0+2*(a-rd)/40);tot+=(1+A+tr)*(BASE['玛恩纳'][e]*(b-a)+(C.act('卡西米尔')?L['卡西米尔']||0:0)*Math.max(0,Math.min(b,100)-a));rd=b;t0=0}return tot*k/120})();
  const born=bornAt(C.boss),pend=[],cals=[];
  units.forEach((u,i)=>{const r0=R[i],t=T[i];if(t.zero){cals.push({i,r:r0,z:1});return}
    let cv,e0,A0,S0;const tlOf=(A,S)=>t.tl(A,Math.max(-100,Math.min(500,S)),r0.re,isp[i],lan&&u.n!=='空弦'&&(BASE[u.n]||[])[2]===1),slowSp=(c,e)=>{const e2=t.tl(A0,Math.max(-100,Math.min(500,S0)),r0.re+.5,isp[i]),n1=e.T-e.dur,n2=e2?e2.T-e2.dur:0,rg=n1>n2&&n2>0?.5*n2/(n1-n2):0,f=rg/(1+r0.re);if(!(f>1)||!c.p.length)return c;
      const s=Math.max(e.t0*f,born,open[i]),T=e.dur+n1*f,p=[];for(let x=s;x<120;x+=T)p.push([x,Math.min(120,x+e.dur),...c.p[0].slice(2)]);return{...c,p,s,T}},   // 精锐逻各斯普攻打中精英、首领才多回技力；平时够不着，就只按每秒回的算
    curve=(A,S)=>{S0=S;if(cv===undefined){A0=A;const e=e0=opt&&opt.flat?null:tlOf(A,S);const g=open[i]===null?trig(u.n,u.el):0;cv=e&&g!=='M'&&g!=='P'?skLine(e,born,open[i]):null;if(cv&&open[i]!==null&&u.n==='逻各斯'&&u.el&&e.dur===30&&(wk?wr[i][wk.length-1]:rch[i])===1)cv=slowSp(cv,e);if(cv&&cart1[i]&&cv.T>0){const x=cv.s+cv.T-1e-6,p1=cv.p.filter(q=>q[0]<x),p=p1.slice(),st=[cv.s];for(let t=cv.s+cv.T;t<120;t+=cv.T){const g=wk.find((g,j)=>g.t0+g.dt>t+1e-9&&canOpen(dq(u,i),wr[i][j],C.boss,g.p));if(!g)break;t=Math.max(t,g.t0);if(t>=120)break;const d=t-cv.s;st.push(t);for(const q of p1)if(q[0]+d<120)p.push([q[0]+d,Math.min(120,q[1]+d),...q.slice(2)])}cv={...cv,p,T:1e9,st}}}return cv};
    const spw=walk?pointReach(u,[2,8]).t:0,calc=(dA,wu,zs)=>{const burn=zs&&zs.b>=0?zs.b:burnA,tmpV=zs?zs.v:tmpVA,tmpL=zs?zs.l:tmpLA,r=wu||zs&&zs.a>=0?RF(u,i,wu||up,zs?zs.a:-1):r0;let ling=cov[i].includes(LING)?C.ling:0;if(!ling&&C.ling)for(let j=0;j<n;j++)if(j!==i&&cov[j].includes(LING)&&(C.lingR===2?cheb(u.cell,units[j].cell)<=1:manh(u.cell,units[j].cell)<=1)){ling=C.ling;break}
    if(ling)ling+=tmpL;
    let A=r.A+(C.j2&&u.el?.3:0)+(noLuo&&C.share&&isV[i]?u.eq.reduce((a,e)=>a+(e[1]&&EQ[e[0]][1]||ADV6[e[0]]?.8:.4),0):0),S=r.S+ling;const z3=aura(u,i);A+=z3[0]+dA;S+=z3[1];let xm=vm(u.n)*z3[2]*(cold<1&&(cov[i].includes('谢拉格')||cov[i].includes('调和'))?cold:1);
    if(r.dag&&zs&&zs.d>=0)A+=r.dag*zs.d;else if(r.dag&&t.cyc.T>0&&open[i]!==null){let ac=0;for(let k=0;k<10;k++)ac+=Math.max(0,120-first(i)-k*t.cyc.T);A+=r.dag*ac/120}   // 每开一次技能加一层，按开技能的时间算
    const ti=opt&&opt.noTile?null:tileOf(u.cell,C.map);if(ti){A+=ti.A||0;S+=ti.S||0}
    let tm=1;for(const k in EQX){const w=r.tq.reduce((a,x)=>a+(x[0]===k?x[1]:0),0);if(!w)continue;const o={};for(const z in EQX[k])o[z]=Math.round(EQX[k][z]*w*50)/50;const q=t.xr(A,Math.max(-100,Math.min(500,S)),0,o);if(o.tr)tm*=q;else xm*=q}   // 几件同名的先加起来再算一次；真伤是另外一段，单独判 30 万，不放进主伤害的上限里
    const at0=(s)=>{let v=look(t.base,A,s),b=r.bone?look(t.bone,A,s)*r.bone:0;
      if(burn&&t.burn){v=v*(1-burn)+burn*look(t.burn,A,s);if(b){const q=look(t.bone,A,s);if(q>0)b*=1-burn+burn*look(t.bburn,A,s)/q}}
      v+=b;for(const x of r.bot)v*=1+x[0]*x[1]*burn;return v}   // 几瓶共享到同一人是相乘：模拟带瓶/去瓶对照 1 瓶 ×1.5、2 瓶 ×2.25;
    const at=ti&&ti.mire?s=>.04*at0(s)+.96*at0(Math.max(-80,(100+s)/2-100)):at0;   // 沼泽约 10 秒叠满，之后攻速减半
    let v=at(S);const bx=r.bone?look(t.bone,A,S)*r.bone/Math.max(1,at0(S)/r.bot.reduce((p,x)=>p*(1+x[0]*x[1]*burn),1)):0;if(mly&&KAZ.includes(u.n))v+=mly*t.ratio('g',A,Math.min(500,S),0,0)/(r.M*xm);
    const col=u.cell%7+1,row=4-(u.cell/7|0),slow=slowW.length&&(C.boss==='茧'||row>1)&&v>0?at(Math.max(-100,S-(C.boss==='茧'?50:100)))/v:1;   // 茧的酸雨攻速 −50；械除了最下面一排攻速 −100
    const only=p=>u.sk!==-1&&(cartO[i]||canOpen(u,1,C.boss,p))?t.ratio('n',A,Math.min(500,S),0,0):0;   // 平时够不着、技能范围够得着：开得出技能的人只算技能期的伤害
    const tr=burn&&t.burn?t.tr*(1-burn)+t.trb*burn:t.tr||0,onlyM={},onl=(x,p)=>x===2?1:x!==1?0:onlyM[p]===undefined?onlyM[p]=only(p):onlyM[p];
    const cu=curve(A,S),MS=p=>u.sk!==-1&&(cartO[i]||open[i]!==null&&cu||canOpen(u,1,C.boss,p))?3:0;let kd=2,km=null;if(zs&&zs.a>=0&&cu&&!cu.ll&&cu.p.length){const e=tlOf(A0,S),c=e&&e.dur===e0.dur&&!e.atk===!e0.atk?skLine(e,born,Math.min(open[i],born)):null,a=cu.p[0],b=c&&c.p&&c.p[0];if(b&&cu.r>0)km=[c.r/cu.r,b[2]/a[2],a[3]?b[3]/a[3]:1]}   // km：叠到这几层时，不开技能、开技能的倍率各是平均攻速时的几倍
    // kd：2 平时就够得着，3 只算技能期，0 打不到，1 没排时间、按平均算
    if(!walk&&rch[i]<2){if(!rch[i])v=0;else if(cu&&!cu.ll)kd=MS();else v*=only()}
    // 首领在这个状态下，这个人的伤害是平时的几倍。铳有小车连着只吃 2 成；鳍放好护盾以后没被挡住时有护盾，只吃 3 成；真实伤害不减
    const fac=st=>{if(!walk)return[st==='h'&&col<=ARM.col?.5:st==='s'?slow:1,kd];const g=st<0?null:wk[st],c=C.boss==='铳'?.2:!g||(g.sh===undefined?g.b:!g.sh)?1:.3;const x=!g?spw:g.s&&g.s.has(i)||g.air&&NOAIR.has(u.n)?0:wr[i][st],p=g?g.p:[2,8],w=c+(1-c)*tr;return x===1&&cu&&!cu.ll?[w,MS(p)]:[w*onl(x,p),2]};
    v*=r.M;if(r.re&&t.cyc.T>0)v*=t.ratio('r',A,Math.min(500,S),Math.round(r.re*20)/20,0);
    if(tmpV&&isV[i]&&E[i].n&&C.vicOn)v*=(1.25+.008*L9(Lv+tmpV))/(1.25+.008*Lv);
    if(lan&&u.n!=='空弦'&&(BASE[u.n]||[])[2]===1)v*=t.ratio('l',A,Math.min(500,S),0,0);
    v*=xm*tm;{const s1=Math.max(-100,Math.min(500,S));v*=burn&&t.burn?(1-burn)*xsM(u,i,A,s1,0)+burn*xsM(u,i,A,s1,1):xsM(u,i,A,s1,0)}
    if(opt&&opt.reach){const x=u.cell%7;if(!walk)v*=1-.005*(4-Math.min(x,4))}   // 只在找最优时用：同样好就站得离首领近一点
    const cm=xm*r.M*(isV[i]&&E[i].n&&C.vicOn&&tmpV?(1.25+.008*L9(Lv+tmpV))/(1.25+.008*Lv):1)*(C.boss==='铳'?.2:1),cb=burn&&t.burn?1:0,cs=Math.min(500,S),bm=r.bot.reduce((p,x)=>p*(1+x[0]*x[1]),1);
    const s2=Math.max(-100,cs),x0=xsM(u,i,A,s2,0,1),x1=cb?xsM(u,i,A,s2,1,1):x0,cq=q=>burn*capLeft(t,A,cs,cm*q*bm*x1,r.bone,cb)+(1-burn)*capLeft(t,A,cs,cm*q*x0,r.bone,0),bk={};   // bm：瓶子只在灼燃爆发时加伤；x0、x1：减防减抗、弱点伤害让单段大几倍
    const cl=cq(1),ch=C.boss==='械'&&col<=ARM.col||C.boss==='胄'?cq(.5):cl,F={},ex=Math.min(1-tr,(t.ex||0)*(1-bx)+bx);   // 减半的时候，单段也只有一半，30 万按减半后判
    const at1=st=>{let f=F[st];if(!f){f=fac(st);f=F[st]=[v*f[0]*(st==='h'?ch:cl),f[1]]}return f};
    return{A,S,ling,at:at1,raw:v,cl,ch,tr,ex,km,bk:(m,q)=>{m=Math.round(m*50)/50;const k=m+'/'+q;if(bk[k]===undefined){const c=q===1?cl:cq(q);bk[k]=c>0?cq(q*m)/c:1}return bk[k]}}};   // bk：贝洛内天赋把单段放大到 m 倍时，30 万以内的比平时剩几成
    cals.push({i,r:r0,by:new Map(),calc,lp:curve})});
  for(const c of cals)if(!c.z){c.by.set('0',c.calc(0));c.cv=c.lp()}   // 曲线按不带鼓舞时的攻击、攻速取
  // 谁在什么时候共享
  const shw=up.map((x,j)=>{if(!x||opt&&opt.flat||!units.some((z,i)=>i!==j&&cheb(z.cell,units[j].cell)<=1))return null;const c=cals[j].cv,a=c&&c.s!==undefined?c.s:first(j),T0=c&&c.T||T[j].cyc.T;if(c&&c.st)return c.st.map(t=>[t,Math.min(120,t+dur)]);return spans(a,T0>0?T0:120,dur)});
  // 边打边变的加成。tv：每人某一刻的技能倍率（打不到首领是 0）；shAt：某一刻谁在共享
  const flat=!!(opt&&opt.flat),tv=(i,t)=>{const c=cals[i].cv;if(walk){const g=wk.findIndex(g=>g.t0<=t&&t<g.t0+g.dt);if(g<0||!wr[i][g])return 0}if(!c)return 1;const q=c.p.find(x=>x[0]<=t&&t<x[1]);return q?q[2]:c.r},near8=(i,j)=>j!==i&&!!shw[j]&&cheb(units[i].cell,units[j].cell)<=1;
  // 第 i 个人从什么时候起吃到某件装备：自己带的从首领出现起，别人共享的从那人开技能起
  const got=(i,f)=>{let t=f(E[i])?born:120;units.forEach((z,j)=>{if(near8(i,j)&&f(E[j]))t=Math.min(t,Math.max(born,shw[j].length?shw[j][0][0]:120))});return t};
  // 多功能补剂：每次造成伤害加一层。一个人攒满要的时间取一半，过了这一刻按攒满算，前后总量一样
  const tmpT=flat||!(tmpVA||tmpLA)?[]:units.map((u,i)=>{const r=R[i];if(!r.tmp||T[i].zero||!rch[i])return null;const m=T[i].ratio('g',r.A,Math.min(500,r.S+(cov[i].includes(LING)?C.ling:0)),0,0),full=units.reduce((a,z,j)=>a+(j===i||near8(i,j)?E[j].tmp:0),0),s0=got(i,e=>e.tmp);return s0<120?[s0+(m>0?6/m:120),isV[i]?full:0,cov[i].includes(LING)?full:0]:null}).filter(x=>x);
  // 炎国短刀：吃到以后每开一次技能加一层，最多 10 层；动能加速器：吃到以后按出手数往上叠
  const dagT=units.map((u,i)=>{if(flat||!R[i].dag||T[i].zero||open[i]===null)return null;const c=cals[i].cv,P=c&&c.T||T[i].cyc.T,o=[];if(!(P>0))return null;const g=got(i,e=>e.dag);if(c&&c.st)return c.st.filter(t=>t>=g-1e-9).slice(0,10);for(let t=c&&c.s!==undefined?c.s:first(i);t<120&&o.length<10;t+=P)if(t>=g-1e-9)o.push(t);return o});
  const accA=units.map((u,i)=>{if(flat||!R[i].acc||T[i].zero)return null;const g=got(i,e=>e.acc);return accT(u.n,R[i].S0).map(x=>g+x)});
  // 时间轴：[起, 止, 首领状态, 哪几个鼓舞开着]。状态：n 平时、h 械减半、s 降攻速，铳、鳍是走到第几段（−1 = 还没动）
  const bw=!flat&&burnA>0&&!(opt&&opt.burn!==undefined)?[]:null;
  const segs=(()=>{const cut=new Set([born,120]),add=l=>l.forEach(x=>{for(const y of[x[0],x[1]])if(y>born&&y<120)cut.add(y)}),half=C.boss==='械'?ARM.half:[];add(half);add(slowW);insp.forEach(x=>add(x[2]));if(walk)add(wk.map(g=>[g.t0,g.t0+g.dt]));for(const c of cals)if(c.cv)add(c.cv.p);shw.forEach(w=>w&&add(w));for(const x of tmpT)add([[x[0],x[0]]]);for(const l of dagT)if(l)add(l.map(x=>[x,x]));for(const l of accA)if(l)add(l.map(x=>[x,x]));
    if(bw){const c=[...cut].sort((a,b)=>a-b);let e=0,end=-1;for(let k=1;k<c.length;k++){const m=(c[k]+c[k-1])/2;let t=Math.max(c[k-1],end);if(t>=c[k])continue;let v=0;units.forEach((u,i)=>{if(!epi[i]&&u.n!=='塔露拉')return;let f=0;if(MAG[u.n]&&(E[i].fire||units.some((z,j)=>near8(i,j)&&E[j].fire&&shw[j].some(x=>x[0]<=m&&m<x[1]))))f=.1;if(u.n==='塔露拉')f+=.13;if(f)v+=f*epi[i]*tv(i,m)});
      while(v>0&&t<c[k]-1e-9){const d=(2000-e)/v;if(t+d>=c[k]){e+=v*(c[k]-t);break}t+=d;e=0;end=t+10+LAG;bw.push([t,end]);t=end}}add(bw)}
    const c=[...cut].sort((a,b)=>a-b),o=[],on=(l,m)=>l.some(x=>x[0]<=m&&m<x[1]);let j=0;
    for(let k=1;k<c.length;k++){if(c[k]-c[k-1]<1e-6)continue;const m=(c[k]+c[k-1])/2;let st=on(half,m)?'h':on(slowW,m)?'s':'n';if(walk){while(j<wk.length&&wk[j].t0+wk[j].dt<=m)j++;st=j<wk.length&&wk[j].t0<=m?j:-1}
      let q=0;insp.forEach((x,z)=>{if(on(x[2],m))q|=1<<z});o.push([c[k-1],c[k],st,q])}return o})();
  // 鼓舞：两格内的队友，同一时刻只取加得最多的一个；浊心斯卡蒂自己不吃
  const inA=(u,i,q)=>{let v=0;if(q&&BASE[u.n]&&u.n!=='浊心斯卡蒂')insp.forEach(([j,a],z)=>{if(q>>z&1&&j!==i&&units[j].n!==u.n&&manh(u.cell,units[j].cell)<=2)v=Math.max(v,a)});return v?v/BASE[u.n][u.el?1:0]:0};
  const sg=[],sgOf=shw.some(x=>x)?k=>{let v=sg[k];if(v===undefined){const m=(segs[k][0]+segs[k][1])/2;v=0;for(let j=0;j<n;j++)if(shw[j])for(const x of shw[j])if(x[0]<=m&&m<x[1]){v|=1<<j;break}sg[k]=v}return v}:null;
  for(const{i,r,z,by,calc,cv}of cals){const u=units[i];if(z){if(detail)out.push({v:0,r,up:up[i],reach:rch[i]});continue}
    let nb=0;if(sgOf)units.forEach((w,j)=>{if(j!==i&&shw[j]&&cheb(u.cell,w.cell)<=1)nb|=1<<j});
    const dg=dagT[i],ac=accA[i],zd=!!(bw||tmpT.length||dg||ac);const ev=zd?[...(bw||[]).flat(),...tmpT.map(x=>x[0]),...dg||[],...ac||[]].sort((a,b)=>a-b):[];let ei=0,ne=-1,zk='',lz='',zs=null,j=0,lq=-1,ls=-1,ld=0,lc=null,lst,f;const m=[],R1=[],pc=[],P=cv&&cv.p;
    const step=k=>{const g=segs[k],ms=nb?sgOf(k)&nb:-1;const t=(g[0]+g[1])/2;if(zd&&t>=ne){while(ei<ev.length&&ev[ei]<=t)ei++;ne=ei<ev.length?ev[ei]:1e9;zs={b:bw?+bw.some(x=>x[0]<=t&&t<x[1]):-1,d:-1,a:-1,v:tmpT.length?0:tmpVA,l:tmpT.length?0:tmpLA};for(const x of tmpT)if(x[0]<=t){zs.v+=x[1];zs.l+=x[2]}if(dg){zs.d=0;for(const x of dg)if(x<=t)zs.d++}if(ac){zs.a=0;for(const x of ac)if(x<=t)zs.a++}zk='|'+zs.b+','+zs.d+','+zs.a+','+zs.v+','+zs.l}
      if(g[3]!==lq||ms!==ls||zk!==lz){lz=zk;lq=g[3];ls=ms;ld=inA(u,i,lq);const ky=(ms<0?''+ld:ld+'/'+ms)+zk;lc=by.get(ky);if(!lc)by.set(ky,lc=calc(ld,ms<0?null:units.map((x,j)=>ms>>j&1),zs));lst=NaN}
      if(g[2]!==lst){lst=g[2];f=lc.at(lst)}let x=1;
      if(cv){while(j<P.length&&P[j][1]<=t)j++;const q=j<P.length&&P[j][0]<=t?P[j]:null;const w=lc.km;x=f[1]===3?q?q[3]===undefined?q[2]*(w?w[1]:1):q[3]*(w?w[2]:1):0:f[1]===0?0:q?q[2]*(w?w[1]:1):cv.r*(w?w[0]:1)}
      m[k]=x;R1[k]=f[0]*x;pc[k]=lc};
    pend.push({i,o:out.length,bel:u.n==='贝洛内',c:pc,m,r:R1,step});if(detail)out.push({r,burn,up:up[i],reach:rch[i]})}
  // 沿时间轴走到首领被打死。跟着血量变的：胄剩 20% 以下物理法术减半；管剩一半以下闪避 10%；茧掉到 75%、50%、25% 时各闪避 80% 15 秒（还在闪避时又掉一条线，从那一刻起再满 15 秒，闪避率不变：本地战斗模拟 6 局逐帧记录都这样）；贝洛内的天赋。附加伤害跟着主伤害一起被闪，自己还要再闪一次
  const noHp=!!(opt&&opt.noHp),full=noHp||LOCK||!!(opt&&opt.lock),H=HP[C.boss]*(opt&&opt.hpx||1),fine=!noHp&&('胄管茧'.includes(C.boss)||pend.some(p=>p.bel)),ac=[];let W=0,dead=false;
  {let h=1,q=1,end=-1,ln=[.75,.5,.25];
    for(let k=0;k<segs.length&&!dead;k++){const[x0,x1]=segs[k],a=[0,0,0],z=[0,0,0],a5=[0,0,0],z5=[0,0,0],w=ac[k]=[0,0,0,0,0,0,0,0];
      const bl=[];for(const p of pend){p.step(k);const c=p.c[k],v=p.r[k];if(p.bel&&v>0)bl.push([v,c,segs[k][2]==='h'&&units[p.i].cell%7+1<=ARM.col?.5:1]);const V=p.bel?z:a,V5=p.bel?z5:a5,vh=C.boss==='胄'?c.raw*c.ch*p.m[k]:0;V[0]+=v*c.tr;V[1]+=v*(1-c.tr-c.ex);V[2]+=v*c.ex;V5[0]+=v*c.tr;V5[1]+=vh*(1-c.tr-c.ex);V5[2]+=vh*c.ex}   // 5：胄残血时，每段先减半再判 30 万
      for(let t=x0;t<x1-1e-9&&!dead;){let dt=fine?Math.min(.25,x1-t):x1-t;
        if(!noHp){if(C.boss==='胄')q=h<=.2?.5:1;else if(C.boss==='管')q=h<=.5?.9:1;else if(C.boss==='茧'){if(t>=end)q=1;while(ln.length&&h<=ln[0]){ln.shift();q=.2;end=t+15}}}
        const hv=C.boss==='胄'&&q<1,q2=C.boss==='胄'?q:q*q,m0=noHp?1:1+.36*Math.min(1,(1-Math.max(0,h))/.8),m=m0===1||!bl.length?m0:m0*bl.reduce((x,y)=>x+y[0]*y[1].bk(m0,hv?.5:y[2]),0)/bl.reduce((x,y)=>x+y[0],0),A=hv?a5:a,Z=hv?z5:z,D=A[0]+A[1]*q+A[2]*q2+m*(Z[0]+Z[1]*q+Z[2]*q2);
        if(!full&&D*dt>=h*H){dt=h*H/D;dead=true}
        w[0]+=dt;w[4]+=m*dt;if(hv){w[3]+=q*dt;w[7]+=m*q*dt}else{w[1]+=q*dt;w[2]+=q2*dt;w[5]+=m*q*dt;w[6]+=m*q2*dt}h-=D*dt/H;W+=dt;t+=dt}}}
  let v0=0;tot=0;for(const p of pend){let v=0,n0=0,c0=0,c1=0,A=0;const b=p.bel;ac.forEach((w,k)=>{const c=p.c[k],x=p.r[k];v+=x*(c.tr*(b?w[4]:w[0])+(1-c.tr-c.ex)*(b?w[5]:w[1])+c.ex*(b?w[6]:w[2]));if(C.boss==='胄')v+=(1-c.tr)*c.raw*c.ch*p.m[k]*(b?w[7]:w[3]);
      if(detail){const y=c.raw*p.m[k];n0+=y*c.cl*(b?w[4]:w[0]);c0+=y*w[0];c1+=y*(segs[k][2]==='h'?c.ch:c.cl)*w[0];A+=c.A*w[0]}});p.v=v/=W;tot+=v;v0+=n0/W;
    if(detail){const c=p.c[0];A/=W;Object.assign(out[p.o],{v,A,S:c.S,ling:!!c.ling,cl:c0>0?c1/c0:1,sk:(k=>k===-1?-1:skNo(units[p.i].n,k))(T[p.i].base.h(near(GA,A),near(GS,c.S)))})}}
  if(bw){burn=bw.reduce((a,x)=>a+Math.max(0,Math.min(x[1],born+W)-Math.max(x[0],born)),0)/W}
  EI.v=[];for(const p of pend)EI.v[p.i]=p.v;
  return detail?{tot,mech:v0>0&&!walk?1-tot/v0:0,sec:W,dead,out,burn,core,gs,crash,sp,drag,cyc:T.map(t=>t.cyc||{}),open,sks:units.map(u=>skOf(u.n,u.el)),face:faces(units,C.boss,C.map,sp,mq).map((q,i)=>fd[i]!==undefined?fd[i]:q),...(mm?{cf:units.map(u=>u.n==='莫菲丝'?cf(u):0)}:{})}:tot}
