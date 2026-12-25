// 伤害引擎，由构建脚本生成；干员面板和技能数据来自游戏，归上海鹰角网络所有。
const DPS=(function(){const __dirname='';const process={env:{"WS_VER": "311", "WS_HWEB": "3", "WS_MPOST": "1", "WS_TRAITN": "1", "WS_AYA": "1", "WS_LAPP": "1", "WS_BEL": "1", "WS_R12": "1", "WS_STEP2": "1"}};const require=()=>({readFileSync:()=>GEN_TXT});const GEN_TXT="拜松|重装|p|0|100|1|350|1.2|397|1.2|a1:c40i5t40:c35i10t40;a1:c57i13t40s1:c54i16t40s1\n矩|狙击|p|0|100|1|969|2.4|1117|2.4|a0:c9I210x1:c8I225x1;a1:c47i21t30A62:c44i22t30A75\n风絮|医疗|p|1|100|1|454|2.85|530|2.85|a1:c63i30t43M0.2m0.45:c60i30t45M0.2m0.5;a1:c45i20t22A80:c40i20t25A105\n乌有|特种|p|0|100|1|705|1|807|1|a0:c9t5s1:c8t5s1;a1:c7A30S20p1:c5A40S25p1\n余|重装|p|0|100|1|636|1.6|736|1.6|h1:c22t30m0.3:c19t30m0.4;a1:c32i12t20A170y1:c29i14t20A200y1;a1:c55i24t41A50y1:c55i33t42A80y1\n黍|重装|p|1|100|1|486|1.2|550|1.2|a0:c5I130x1:c5I150x1;a1:c35i15t25A60s1:c30i20t25A90s1;a1:c55i25t30A22S15:c50i30t30A34S20\n老鲤|特种|p|0|100|1|780|1|878|1|a0:c11A25p1:c10A40p1;a1:c11S15:c10S20;a0:c11y1p1:c10y1p1\n夕|术师|a|0|100|1|969|2.9|1076|2.9|a0:c7y1I180x1:c6y1I210x1;a1:c47i15t17A29S29y1:c44i15t18A40S40y1;a1:c107i50t60A70:c104i55t60A100\n艾丝黛尔|近卫|p|0|100|1|576|1.2|733|1.2|a1:c37t25A35:c37i5t25A50;h1:c24i10t15A100:c23i10t15A115\n泡泡|重装|p|0|100|1|345|1.2|398|1.2|a1:c40i5t35:c38i5t35;a1:c50t25s1:c49t25s1\n莎草|医疗|p|1|100|1|453|2.85|526|2.85|a0:c9:c9;a1:c37i15t15A20v-1.1:c34i15t15A35v-1.1\n卡涅利安|术师|a|0|100|1|888|2|975|2|a1:c18t16A25:c18i1t17A40;a1:c25i4t25A10v-0.6:c25i7t25A15v-0.8;a1:c28t21:c28i1t21\n至简|术师|a|0|100|1|339|1.3|382|1.3|a1:c42i5t35A27S25:c39i10t35A34S35;a0:c7i1y1I130k2x1:c6i2y1I160k2x1\n森蚺|重装|p|0|100|1|996|1.6|1121|1.6|p0:A14:A18;a1:c35i11t16A100V0.4:c32i12t17A130V0.4;a1:c52i21t31A140:c49i22t32A170\n异客|术师|a|0|100|1|722|2.3|807|2.3|a0:c6I180x1:c6I210x1;a1:c47i13t28A15:c44i16t31A20;a1:c35:c34\n慕斯|近卫|a|0|100|1|605|1.25|726|1.25|t0:c5A45:c5A60;a1:c80i25t40:c80i30t40\nMiss.Christine|术师|a|0|100|1|603|1.6|679|1.6|a1:c43i5t25A15y1:c37i10t25A20y1;a1:c42i5t20m0.6y1s1:c39i10t20m0.75y1s1\n哈洛德|医疗|p|1|100|1|377|2.85|441|2.85|a1:c35i20t30A55:c32i20t30A70;a1:c37i13t25S55:c35i15t25S80\n水灯心|狙击|p|0|100|1|652|1|752|1|t0:c4I110x1:c3I115x1;t1:c31i10t25A20:c28i15t25A35\n凯瑟琳|辅助|p|0|100|1|546|1.5|623|1.5|p0:A8:A11;a1:c35i15t30s1:c32i15t30s1\n涤火杰西卡|重装|p|0|100|1|542|1.2|607|1.2|a0:c100A40p1:c90A55p1;a1:c35i15t15A45v-0.9:c35i20t15A60v-0.9;a1:c50i20A240V0.6I250:c45i25A270V0.6I250\n白铁|辅助|p|0|100|1|585|1.5|659|1.5|a1:c50i15t16A12:c45i20t17A12;a1:c60i20t30A25:c55i20t30A40;a1:c45i15t30A25S25:c40i20t30A40S40\n酒神|辅助|a|0|100|1|496|1.6|553|1.6|t0:c3y1I105x1:c3y1I120x1;a0:c33S20y1p1:c30S25y1p1;a1:c40i9t30A75:c40i18t30A95\n角峰|重装|p|0|100|1|350|1.2|404|1.2|a1:c42i5t27:c39i5t27;a1:c47t27:c44i5t27\n极光|重装|p|0|100|1|882|1.6|1009|1.6|a1:c26i10t30:c22i10t30;a1:c24i9A45:c20i10A60\n耶拉|术师|a|0|100|1|337|1.3|376|1.3|a1:c37i5t30A45:c35i10t30A60;a1:c47i15t25A29:c44i20t25A40\n初雪|辅助|a|0|100|1|463|1.6|524|1.6|a1:c40i15t13:c40i20t16;a1:c40i13t14:c40i16t18\n灵知|辅助|a|0|100|1|503|1.6|560|1.6|a0:c5y1I135k2x1:c4y1I150k2x1;a1:c8y1I130:c7y1I160;a1:c47i25t9S120y1:c44i25t10S122y1\n凛御银灰|先锋|p|0|100|1|596|1.2|678|1.2|a0:c35i14:c32i15;a1:c17i7I260:c17i8I320;a1:c55i39t48m1.4:c55i42t48m1.7\n锏|近卫|p|0|100|2|600|1.3|702|1.3|t0:c6I175x1:c5I190x1;t1:c15i2I250:c12i5I280;a1:c35i10I180:c33i15I200\n幽灵鲨|近卫|p|0|100|1|694|1.2|837|1.2|a1:c37i5t30A45:c35i10t30A60;a1:c45i25t11A70:c43i30t12A100\n安哲拉|狙击|p|0|100|1|1009|2.7|1167|2.7|a1:c37i5t30A45:c35i10t30A60;a1:c37i11t30A160:c34i12t30A190\n深巡|重装|p|0|100|1|450|1.2|512|1.2|a1:c37i5t30A32:c35i10t30A39;a1:c39i21t15A30S25:c36i22t15A40S30\n斯卡蒂|近卫|p|0|100|1|1014|1.5|1141|1.5|a1:c42i5t35A27S25:c39i10t35A34S35;p0:A100:A120;a1:c90i55t38:c90i60t41\n归溟幽灵鲨|特种|p|0|100|1|752|1.2|849|1.2|a1:c40i10t25A90:c40i15t25A120;a1:c40i20t15A70S22:c35i25t17A100S34;a1:c45i20t25A170V1m0.5e50E3:c40i20t25A200V1m0.6e60E3\n水月|特种|p|0|100|1|882|3.5|1009|3.5|a0:c9I200x1:c8I230x1;a1:c22i5t17A15v-0.7:c19i5t19A20v-1.2;a1:c75i25t30A90:c70i30t30A105\n歌蕾蒂娅|特种|p|0|100|1|759|1.8|877|1.8|a0:c6I150x1:c5I180x1;a1:c32i15t20m1.35:c29i20t20m1.5;a1:c42i22t8y1:c39i24t8y1\n乌尔比安|近卫|p|0|100|1|1537|2.5|1720|2.5|a0:c6I185:c5I210;a0:c84A115p1:c78A130p1;a1:c29i10t25A200:c28i15t25A230\n浊心斯卡蒂|辅助|p|0|100|1|391|1.3|437|1.3|a1:c57i30t30:c54i30t30;a0:c66p1:c64p1;a1:c39i15t20:c38i15t20\n克莱门莎|近卫|p|0|100|1|960|1.2|1075|1.2|t0:c3:c3;a1:c22i9t16S100m2.2:c20i12t16S100m2.3;a1:c58i27I180:c45i28I200\n拉普兰德|近卫|p|0|100|1|692|1.3|800|1.3|t0:c37A43p1:c33A55p1;t0:c27t15A75y1:c24t17A90y1\n复奏|术师|a|0|100|1|824|2.9|927|2.9|a0:c9y1I150x1:c8y1I180x1;a1:c15h3y1I130k3:c13h3y1I160k3\n奥斯塔|狙击|p|0|100|1|710|2.3|801|2.3|a1:c42i5t35A27S25:c39i10t35A34S35;a1:c57i15t21A35:c54i19t22A50\n忍冬|先锋|p|0|100|1|572|1.05|647|1.05|a0:c6i4y1e215E1I215x1:c5i4y1e245E1I245x1;a1:c22i16y1I200:c21i17y1I245;a1:c21i6t10A65:c20i7t10A80\n伺夜|先锋|p|0|100|1|504|1|565|1|a0:c27i1:c24i2;a0:c7I155x1:c6i1I170x1;a1:c42i6t15h3e20E1:c39i7t15h3e30E1\n斥罪|重装|p|0|100|1|795|1.6|936|1.6|a0:c5y1e160E1I160x1:c4y1e180E1I180x1;a1:c37i12t20y1s1:c34i14t20y1s1;h1:c27t30A260v0.9:c24t30A320v0.9\n安洁莉娜|辅助|a|0|100|1|576|1.9|645|1.9|t0:c10t25A60:c10t30A80;a1:c20i3t23M0.15m0.35y1n1:c20i6t26M0.15m0.4y1n1;a1:c25i3t14A90n1:c25i6t18A105n1\n铃兰|辅助|a|0|100|1|558|1.9|623|1.9|a0:c20t23A45S10:c20t26A60S15;a0:c101A20p1:c92A30p1;a1:c70i43t27s1:c70i46t29s1\n野鬃|先锋|p|0|100|1|592|1|666|1|p0:t20S80:t25S100;a1:c40i20t20A45:c40i25t20A60\n砾|特种|p|0|100|1|387|0.93|482|0.93|p0::;p0::\n瑕光|重装|p|1|100|1|541|1.2|606|1.2|a0:c5I200x1:c5I220x1;h1:c18t10A55:c16t10A70;h1:c29i15t23A65m0.6e60E1:c28i15t26A80m0.7e70E1\n历阵锐枪芬|先锋|p|0|100|1|603|1|679|1|a0:c6h2I135k2x1:c5h2I150k2x1;p0:t14A85:t18A95\n远牙|狙击|p|0|100|1|1188|2.7|1345|2.7|a1:c42i5t35A27S25:c39i10t35A34S35;a1:c40i18t28S75:c40i21t31S90;a1:c27i6t16A80:c24i7t17A100\n薇薇安娜|近卫|a|0|100|1|685|1.25|776|1.25|a0:c5:c4;a1:c32i9t28A20h2:c30i12t30A30h2;a1:c32i9t15A55v0.5h2:c30i12t15A75v0.5h2\n焰尾|先锋|p|0|100|1|568|1.05|637|1.05|a0:c21i3:c19i6;a1:c40i23I180:c40i26I210;a1:c21i2t8A45:c19i3t8A60\n耀骑士临光|近卫|p|0|100|1|1065|1.5|1197|1.5|a0:c65A40S26p1:c60A55S38p1;p0:t22A90:t25A120;a1:c55i15t25A70y2:c50i20t25A100y2\n折桠|重装|p|0|100|1|741|1.6|899|1.6|h1:c20i4t12:c20i6t12;a1:c24t15A100:c22i3t15A120\n烈夏|近卫|p|0|100|1|649|1.3|756|1.3|a1:c42i5t35A27S25:c39i10t35A34S35;a1:c43i9t25A50:c35i12t25A80\n真理|辅助|a|0|100|1|543|1.9|616|1.9|a1:c47i20t23v-0.9:c44i20t26v-1;a1:c50i10t22A25:c50i20t25A30\n乌啾|医疗|p|1|100|1|448|2.85|520|2.85|a1:c35i20t25S40:c32i20t25S55;a1:c42i30:c39i30\n赫拉格|近卫|p|0|100|1|772|1.2|867|1.2|t0:c3I125k2x1:c3I145k2x1;a1:c32i5t11A35h2:c29i10t12A50h2;a1:c43i15t13A55:c41i15t14A70\n怒潮凛冬|近卫|p|0|100|1|1221|1.8|1368|1.8|a1:c37i5t30A32S35:c34i10t30A39S40;a0:c57i20t16A60p1:c53i24t16A75p1;a1:c34i12A65I190:c32i15A80I210\n冻河|辅助|p|0|100|1|785|2.1|886|2.1|a0:c18i6:c15i8;a0:c8S25:c6S35;a1:c27i10t20A70S60m1.75:c25i10t20A90S70m1.9\n深靛|术师|a|0|100|1|1103|3|1304|3|a1:c22i5t4m0.35y1:c19i5t4m0.4y1;a1:c47i10t20M0.7m0.12y1:c44i15t20M0.65m0.15y1\n瑰盐|医疗|p|0|100|1|323|2.85|377|2.85|a0:c10I150:c10I165;a1:c43i19t27v-1.05y1:c40i21t27v-1.35y1\n海沫|近卫|p|0|100|1|670|1.3|752|1.3|t0:c3I120k2x1:c3I135k2x1;a1:c37i12t20A40:c34i14t20A50\n旅骨|特种|p|0|100|1|443|1.5|516|1.5|a1:c19i4y1I40:c18i5y1I60;a1:c57i26y1I14:c54i29y1I17\n温蒂|特种|p|0|100|1|652|1.2|747|1.2|a0:c6I120x1:c6I135x1;a0:c84A140p1:c78A170p1;a1:c40i13y1I290:c37i16y1I320\n流明|医疗|p|1|100|1|525|2.85|604|2.85|a0:c12:c11;a1:c19i5I160:c16i5I200;a1:c61A30S20:c57A40S20\n艾丽妮|近卫|p|0|100|2|620|1.3|721|1.3|t0:c6I130k2x1:c5I160k2x1;t1:c11I310:c10I340;t1:c32i8I250k10.8:c30i16I250k10.92\n棘刺|近卫|p|0|100|1|666|1.3|765|1.3|a1:c37i5t30A45:c35i10t30A60;a1:c32i10t33A30s1:c29i10t36A40s1;t1:c15t30A33S14p1:c15t30A40S16p1\n引星棘刺|特种|p|0|100|1|490|1.5|560|1.5|a0:c7i1I11:c6i2I14;a1:c27i12y1I120:c24i13y1I140;a1:c67i36y1I120:c64i40y1I150\n地灵|辅助|a|0|100|1|493|1.9|570|1.9|a1:c37t25A35:c37i5t25A50;a1:c54i5t25s1:c48i10t25s1\n折光|术师|a|0|100|1|605|1.6|681|1.6|a1:c36i5t20A60y1:c33i15t20A80y1;a1:c40i10t30S55m0.5:c37i15t35S75m0.6\n车尔尼|重装|p|0|100|1|594|1.6|696|1.6|a1:c46i6t27A35:c42i12t29A50;a1:c37i3t20y1:c34i6t20y1\n纯烬艾雅法拉|医疗|p|1|100|1|422|2.85|484|2.85|a0:c74A20p1:c68A30p1;a1:c27I500:c24I650;a1:c75i30t50h5:c70i40t50h5\n灰喉|狙击|p|0|100|1|545|1|620|1|a0:c5I110x1:c5I125x1;t1:c37i11t16A15:c34i12t17A20\n承曦格雷伊|狙击|p|0|100|1|652|2.1|730|2.1|a1:c42i5t35A27S25:c39i10t35A34S35;a1:c30y1I95:c29y1I110\n霍尔海雅|术师|a|0|100|1|677|1.6|756|1.6|a0:c8y1I200x1:c8y1I240x1;a1:c36i21t16m0.27h9:c32i22t16m0.35h9;a1:c67i41t45v1.4y1:c64i42t45v1.4y1\n迷迭香|狙击|p|0|100|1|708|2.1|784|2.1|t0:c4y1e100E1I100x1:c3y1e120E1I120x1;a1:c37i20t33A20:c34i20t36A30;a1:c77i35t26A25:c74i35t27A40\n蕾缪安|狙击|p|0|100|1|1192|2.7|1351|2.7|t0:c11I165:c10I180;a1:c37i8A40S50:c34i12A50S65;a1:c45i26s1I240:c42i29s1I270\n陨星|狙击|p|0|100|1|835|2.8|992|2.8|t0:c4I150x1:c4I170x1;a1:c24I210:c23I240\n波登可|辅助|a|0|100|1|504|1.9|583|1.9|a1:c32i3t21A20:c29i6t22A30;a1:c32i10y1I50:c29i10y1I60\n青枳|先锋|p|0|100|1|422|1.05|497|1.05|a0:c41i12:c38i14;a1:c47i25t15A10p1:c44i25t15A20p1\nW|狙击|p|0|100|1|892|2.8|1038|2.8|a1:c22I270:c19I310;a0:c11I220x1:c10I250x1;a1:c42i14I250:c39i17I280\n妮芙|术师|a|0|100|1|704|1.6|781|1.6|a1:c36i5t20A60y1:c33i15t20A80y1;a1:c17i3y1I270:c14i6y1I300;a1:c55i19t27A140S30:c55i27t29A170S45\n霜叶|近卫|p|0|100|1|587|1.3|706|1.3|a0:c4I120x1:c4I135x1;a1:c57t25S20:c54t25S35\n云迹|特种|p|0|100|1|639|1.5|777|1.5|p0:t30A45:t35A60;a1:c19i5t30A45:c17i5t30A60\n华法琳|医疗|p|1|100|1|527|2.85|609|2.85|t0:c4:c4;a1:c60i40A45:c60i45A60\n隐德来希|近卫|p|0|100|1|694|1.3|781|1.3|t0:c3I125k2x1:c3I145k2x1;a1:c25i8t12s1:c20i12t12s1;a1:c36i20t20A80S100:c35i20t20A110S100\n帕拉斯|近卫|p|0|100|1|690|1.05|770|1.05|t0:c3I125k2x1:c3I145k2x1;a1:c32i5t20A35:c29i10t22A50;a1:c55i25t30A55:c50i30t30A70\n摆渡人|近卫|p|0|100|1|690|1.2|840|1.2|t0:c5I110k3x1:c4I120k3x1;a1:c52i25t30m1.55:c48i25t30m1.75\n蛇屠箱|重装|p|0|100|1|341|1.2|393|1.2|a1:c40i5t35:c38i5t35;a1:c40t30s1:c40t30s1\n罗比菈塔|辅助|p|0|100|1|527|1.5|613|1.5|a1:c35i10t30A22:c30i15t30A35;a1:c40i5t25s1:c35i10t25s1\n塞雷娅|重装|p|1|100|1|482|1.2|552|1.2|a0:c5I130x1:c5I150x1;a0:c9I95:c8I110;a1:c80i50t16y1:c80i55t22y1\n机械师|重装|p|0|100|1|534|1.2|597|1.2|t0:c11v1.3h5I95k5:c9v1.3h5I110k5;a1:c60i30A90y1I200:c55i33A120y1I200;a1:c43i20t40A160v2.3m2.2y1:c41i22t40A220v2.3m2.4y1\n夏栎|辅助|a|0|100|1|422|1.6|487|1.6|a1:c50A20p1:c46A30p1;a1:c32i11t13S36:c28i13t15S45\n星源|术师|a|0|100|1|657|2.3|746|2.3|a0:c8I107x1:c8I110x1;a1:c50i13t25A18:c40i16t25A25\n淬羽赫默|辅助|a|0|100|1|486|1.6|545|1.6|a1:c35i10t25A35:c30i10t25A50;a1:c33i4t12S20:c30i8t12S30;a1:c46i20t60A20:c42i20t60A30\n渡桥|先锋|p|0|100|1|512|1|585|1|a1:c26i5I320:c23i6I355;a1:c47i15t15A45s1:c44i17t15A60s1\n寒檀|术师|a|0|100|1|810|2.9|912|2.9|a1:c42i5t35A27S25:c39i10t35A34S35;a1:c47i20t15v-2.4y1:c44i20t15v-2.4y1\n星极|近卫|a|0|100|1|620|1.25|724|1.25|a1:c37i3t30A30:c34i6t30A40;a1:c27i3t11A45:c24i6t12A60\n吉星|狙击|p|0|100|1|743|2.3|838|2.3|a1:c55i30t33A15v0.5:c50i30t36A20v0.5;a1:c47i19t27A45v0.7:c44i22t30A60v0.7\n阿米娅|术师|a|0|100|1|642|1.6|723|1.6|a1:c35i5t30S45:c32i10t30S60;a0:c100t25m0.39h7:c100t25m0.45h7;a1:c120t30A130y2:c120t30A160y2\n遥|辅助|a|0|100|1|498|1.6|558|1.6|a1:c25i7t19S30:c25i10t20S45;a1:c21t22A20y1p1:c20t23A25y1p1;a1:c60i43t40A25v-0.4y1:c60i46t40A40v-0.6y1\n锡人|特种|p|0|100|1|450|1.5|524|1.5|t0:c7y1I45:c6y1I60;a1:c30i12y1I65:c25i14y1I80\n山|近卫|p|0|100|1|572|0.78|653|0.78|t0:c4I170x1:c4I200x1;a1:c9A35:c8A50;a1:c47i25t26A55h2:c44i25t27A70h2\n可露希尔|先锋|p|0|100|1|498|1|562|1|a0:c14t8:c11t8;a1:c47i28t30A40:c44i31t30A55;a1:c39i15t30v-0.5:c36i18t30v-0.5\n杰克|近卫|p|0|100|1|537|0.78|631|0.78|t0:c4:c3;a1:c38i10t10s1:c35i15t15s1\n铸铁|近卫|a|0|100|1|552|1.25|649|1.25|a1:c27i8:c24i9;a1:c37i10t26A60:c34i10t27A80\n伊桑|特种|p|0|100|1|661|3.5|794|3.5|p0::;a1:c25t22A35:c25t24A50\n赫德雷|近卫|p|0|100|1|1543|2.5|1728|2.5|t0:c3I180x1:c3I200x1;a1:c9A16v0.5:c8A28v0.5;a1:c70i40t70A60:c60i40t70A90\n史尔特尔|近卫|a|0|100|1|708|1.25|802|1.25|t0:c3I220x1:c3I240x1;a1:c25i8t16A65m1.4:c22i9t17A80m1.5;a1:c9A210p1:c8A240p1\n宴|近卫|p|0|100|1|666|1.2|777|1.2|a1:c15i3t8s1:c15i6t8s1;p0:A65y1:A80y1\n风丸|特种|p|0|100|1|712|1.2|814|1.2|t0:c3:c3;a1:c25i5t20A70:c20i10t20A90\n魔王|辅助|p|0|100|1|370|1.3|416|1.3|a0:c80p1:c75p1;a1:c35i5t35:c35i10t35;a1:c80i35t30:c70i35t30\n夜莺|医疗|p|0|100|1|385|2.85|436|2.85|a1:c35i20t30A55:c32i20t30A70;a0:c10y1I50:c10y1I60;a1:c120i105t60A40:c120i110t60A50\nMon3tr|医疗|p|1|100|1|497|2.85|574|2.85|t0:c5I135:c3I170;t1:c15i7t30:c15i8t30;t1:c15i5t25A250v-1.5m0.5y2:c15i7t25A280v-1.5m0.5y2\n缪尔赛思|先锋|p|0|100|1|492|1|558|1|a1:c35i4t15A22S22:c32i8t15A35S35;a1:c42i10t15A22h2:c39i15t15A35h2;a1:c42i10t15A22:c39i15t15A35\n褐果|医疗|p|1|100|1|381|2.85|454|2.85|a1:c17i4:c14i6;a1:c82i25t30S90:c74i30t35S100\n卡达|术师|a|0|100|1|356|1.3|405|1.3|a1:c37t25A35:c37i5t25A50;a1:c45i5t23A49:c45i10t26A58\n溯光星源|辅助|a|0|100|1|569|1.9|635|1.9|a1:c40i13t15A45:c36i15t18A60;t0:c4y1I115x1:c4y1I130x1;a1:c45i18t25A35v-0.7y1:c40i21t25A50v-0.7y1\n截云|狙击|p|0|100|1|664|2.8|842|2.8|a1:c30i5t30A40S20:c30i10t30A55S20;t1:c15t15V1m1:c12t15V1m1.2\n诗怀雅|近卫|p|0|100|1|579|1.05|678|1.05|a1:c55i20t21s1:c50i20t27s1;t1:c55i20t18A40:c50i20t21A50\n镜匠|重装|p|0|100|1|522|1.6|660|1.6|h0:c7I220x1:c6I250x1;a1:c58i33t35A70:c55i35t35A90\n";

const _els = {};
const document = { getElementById: (id) => (_els[id] = _els[id] || { value: 0, checked: false }) };
const window = { _ver: 0 };

const byId = (id) => document.getElementById(id);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0));
const SV = (init, elite) => (window._ver ? elite : init);

let RESCUT = 0, BONE_X = 0;
const MPOST = (typeof process !== 'undefined') && process.env && process.env.WS_MPOST === '1';
const CAP = ((typeof process !== 'undefined') && process.env && process.env.WS_CAP === '1') ? (Number(process.env.WS_CAPV) || 300000) : 0;
const STEP2 = (typeof process !== 'undefined') && process.env && process.env.WS_STEP2 === '1';
const R12 = (typeof process !== 'undefined') && process.env && process.env.WS_R12 === '1';
function capHit(v) { return CAP && Math.round(v) >= CAP ? 0 : v; }
function applyDef(dmg) { return capHit(applyDef0(dmg)); }
function applyRes(dmg) { return capHit(applyRes0(dmg)); }
function applyDef0(dmg) {
  let def = Math.max(Number(byId('enemy-def').value) || 0, 0);
  if (byId('p3').checked) def *= 0.7;
  if (MPOST && _dmgM > 0 && _dmgM !== 1) { const raw = dmg / _dmgM; return Math.max(raw - def, raw * 0.05) * _dmgM; }
  return Math.max(dmg - def, dmg * 0.05);
}
function applyRes0(dmg) {
  let res = Math.max(Number(byId('enemy-res').value) || 0, 0);
  if (byId('p3').checked) res *= 0.7;
  if (byId('a3').checked) res -= 30 + 0.05 * _arcL;
  res -= _resCut + RESCUT;
  res = Math.min(Math.max(res, 0), 100);
  return Math.max(dmg * (1 - res / 100), dmg * 0.05);
}

const V311 = (typeof process !== 'undefined') && process.env && process.env.WS_VER === '311';
const KAZ6 = V311 ? 0.55 : 0.65;

function SIRA6(L, iv) { return V311 ? 0.03 * (5000 + 50 * L) / (iv || 1) * Math.min(1, (42 + 0.4 * L) / 90) : 800 + 10 * L; }

function TRAIT311(name, s, el) {
  if (!V311) return 0;
  if (name === '艾丽妮') return 0.01 * Math.floor((s.iberia || 0) / (el ? 1 : 2));
  if (name === '蕾缪安') return (el ? 0.02 : 0.01) * Math.floor(((s.precise || 0) + (s.swift || 0)) / 5);
  if (name === '杰克') return el ? 0.50 : 0.25;
  if (typeof process !== 'undefined' && process.env && process.env.GEN_TRAIT === '0') return 0;
  if (name === '斥罪') return (el ? 0.02 : 0.01) * Math.floor((s.sira || 0) / 3);
  if (name === '哈洛德') return (el ? 0.02 : 0.01) * Math.floor(((s.vic || 0) + (s.she || 0)) / 5);
  if (name === '怒潮凛冬') return (el ? 0.02 : 0.01) * Math.floor((s.us || 0) / 10);
  if (name === '瑰盐') return (el ? 0.02 : 0.01) * Math.floor((s.iberia || 0) / 3);
  return 0;
}

const TRN = (typeof process !== 'undefined') && process.env && process.env.WS_TRAITN === '1';
const HWEB3 = (typeof process !== 'undefined') && process.env && process.env.WS_HWEB === '3';
const HWEB2 = HWEB3 || ((typeof process !== 'undefined') && process.env && process.env.WS_HWEB === '2');
const HWEB = HWEB2 || ((typeof process !== 'undefined') && process.env && process.env.WS_HWEB === '1');
let _boneM = 0;
const _ign = 0, _physZero = false;
let _resCut = 0;
let _dmgM = 1;
let _arcR = 0;
let _arcL = 0;
function setArcR(st) { _arcR = st.on.arc ? (0.20 + 0.004 * st.L.arc) : 0; _arcL = st.L.arc; }
function arcOnly(segs, atk) { if (CAP) return _arcR > 0 && segs > 0 ? segs * capHit(applyRes0(atk * _arcR * _dmgM)) : 0; return _arcR > 0 && segs > 0 ? applyRes(atk * segs * _arcR * _dmgM) : 0; }
function arcExtra(segs, atk) {
  if (!HWEB) return _arcR > 0 && segs > 0 ? applyRes(atk * segs * _arcR * _dmgM) : 0;
  if (!(segs > 0)) return 0;
  if (CAP) return (_arcR > 0 ? segs * capHit(applyRes0(atk * _arcR * _dmgM)) : 0) + (_boneM > 0 ? segs * capHit(applyRes0(atk * _boneM * _dmgM)) : 0);
  let v = 0;
  if (_arcR > 0) v += applyRes(atk * segs * _arcR * _dmgM);
  if (_boneM > 0) v += applyRes(atk * segs * _boneM * _dmgM);
  return v;
}
function interval20(baseSec, aspd, minF) {
  const s = Math.min(600, 100 + aspd) / 100;
  if (STEP2) {
    const x = baseSec * 20 / s, n = Math.floor(x + 1e-9), q = x - n;
    return Math.max(minF || 3, q < 1 / 3 - 1e-9 ? n : q <= 0.5 + 1e-9 ? n + 2 : n + 1) / 20;
  }
  if (HWEB3) {
    const cap = 100 + aspd >= 600;
    const fl = !cap ? (minF || 3) : Math.abs(baseSec - 1.0) < 1e-9 ? 5 : Math.abs(baseSec - 1.6) < 1e-9 ? 7 : (R12 && Math.abs(baseSec - 1.05) < 1e-9) ? 5 : (minF || 3);
    return Math.max(fl, Math.ceil(baseSec * 20 / s - 1e-9)) / 20;
  }
  return Math.max(minF || 3, Math.round(baseSec * 20 / s)) / 20;
}
const MIN_CYCLE = 2.2;
function cycle120(nDPS, sDPS, initSP, costSP, dur, regen, refund, extra, overlap, minCyc) {
  const r = regen > 0 ? regen : 1;
  if (!(costSP > 0)) return sDPS;

  const need = Math.max(Math.max(0, costSP - (refund || 0)) / r, (minCyc || 0) - (overlap ? 0 : dur));
  if (overlap) {
    const c = Math.max(need, dur);
    if (!(c > 0)) return sDPS;
    return (nDPS * Math.max(0, c - dur) + sDPS * dur + (extra || 0)) / c;
  }
  const cyc = need + dur;
  if (!(cyc > 0)) return sDPS;
  return (nDPS * need + sDPS * dur + (extra || 0)) / cyc;
}

const COV = {
  kaz:    { label: '卡西米尔', atk: l => 0.50 + 0.01 * l },
  iberia: { label: '伊比利亚' },
  ley:    { label: '莱塔尼亚', atk: l => 0.30 + 0.01 * l },
  arc:    { label: '奥术' },
  us:     { label: '乌萨斯', atk: l => 0.35 + 0.0075 * l },
  vis:    { label: '远见' },
  sira:   { label: '叙拉古', aspd: l => 25 + 0.8 * l },
  assault:{ label: '突袭', atk: l => 0.25 + 0.01 * l },
  precise:{ label: '精准', atk: l => 0.10 + 0.012 * l },
  yan:    { label: '炎', atk: l => 0.23 + 0.009 * l },
  ling:   { label: '灵巧', aspd: l => 10 + l },
  vic:    { label: '维多利亚', mult: l => 1.25 + 0.008 * l },
  she:    { label: '谢拉格', mult: l => 1.35 + 0.01 * l },
  swift:  { label: '迅捷' },
  fang:   { label: '协防干员' },
  sargon: { label: '萨尔贡（勾选自动+300攻速）', aspd: () => 300, flat: true },
};
const KEYS = Object.keys(COV);
const GEN = ['assault', 'precise', 'yan', 'ling', 'vic', 'she'];

const SEGS = { b: [1, 2], c: [1, 3], kx: [1, 3], ws: [1, 3], ll: [1, 4] };
const MELEE_OPS = ['玛恩纳','火陈','赤刃明霄陈','仇白','佩佩','贝洛内','维娜·维多利亚','塔露拉','暴躁铁皮'];
const EQUIPS = [{"name":"维式重锤","tier":"Ⅰ","base":{"atk":0.15},"adv":{"atk":0.25},"desc":"【基础】攻击力+15%【进阶】攻击力+25%"},{"name":"源石溶剂","tier":"Ⅰ","base":{"atk":0.4},"adv":{"atk":0.6},"desc":"【基础】携带者每秒流失60点生命值，攻击力+40%【进阶】携带者每秒流失60点生命值，攻击力+60%"},{"name":"雪祀之衣","tier":"Ⅰ","base":{},"adv":{},"desc":"【基础】生命上限+15%，使携带者更不容易受到攻击且阻挡数-1【进阶】生命上限+25%，使携带者更不容易受到攻击且阻挡数-1"},{"name":"战栗维式重锤","tier":"Ⅱ","base":{"atk":0.2},"adv":{"atk":0.35},"desc":"【基础】攻击力+20%；若携带者是地面干员则攻击时有10%概率使目标战栗2秒【进阶】攻击力+35%；若携带者是地面干员则攻击时有10%概率使目标战栗2秒"},{"name":"萨尔贡浓茶","tier":"Ⅱ","base":{"regen":0.15},"adv":{"regen":0.25},"desc":"【基础】技力自然回复速度+0.15/秒【进阶】技力自然回复速度+0.25/秒"},{"name":"聚合急救箱","tier":"Ⅱ","base":{},"adv":{},"desc":"【基础】攻击范围内每个友方干员首次生命值低于50%时，立刻治疗其35%最大生命值【进阶】攻击范围内每个友方干员首次生命值低于50%时，立刻治疗其50%最大生命值"},{"name":"灵巧涡轮手套","tier":"Ⅱ","base":{"aspd":2},"adv":{"aspd":3},"desc":"【基础】部署后每秒攻击速度+2（最多叠加20次），受到伤害时失去该效果【进阶】部署后每秒攻击速度+3（最多叠加20次），受到伤害时失去该效果"},{"name":"叙拉古正装","tier":"Ⅲ","base":{"aspd":15},"adv":{"aspd":25},"desc":"【基础】攻击速度+15，携带者部署方向左右两侧的我方干员攻击速度+10【进阶】攻击速度+25，携带者部署方向左右两侧的我方干员攻击速度+15"},{"name":"精准狙击镜","tier":"Ⅲ","base":{"far":{"dist":3,"mult":0.3}},"adv":{"far":{"dist":3,"mult":0.5}},"desc":"【基础】攻击距离自身3格及以上的目标时，伤害提高30%【进阶】攻击距离自身3格及以上的目标时，伤害提高50%"},{"name":"炎国短刀","tier":"Ⅲ","base":{},"adv":{},"desc":"【基础】每开启一次技能，获得5%的攻击力加成（最多叠加10次）【进阶】每开启一次技能，获得8%的攻击力加成（最多叠加10次）"},{"name":"迅捷作战粮","tier":"Ⅲ","base":{},"adv":{},"desc":"【基础】部署时，获得3点技力；每有一个同盟约的其他干员，额外获得3点技力【进阶】部署时，获得6点技力；每有一个同盟约的其他干员，额外获得6点技力"},{"name":"阿戈尔重刃","tier":"Ⅲ","base":{"atk":0.4},"adv":{"atk":0.6},"desc":"【基础】攻击力+40%，攻击速度-10【进阶】攻击力+60%，攻击速度-10"},{"name":"奥术法阵","tier":"Ⅲ","base":{},"adv":{},"desc":"【基础】法术抗性+20，攻击使目标失去特殊能力5秒【进阶】法术抗性+30，攻击使目标失去特殊能力5秒"},{"name":"坚固维式重锤","tier":"Ⅲ","base":{"atk":0.25},"adv":{"atk":0.45},"desc":"【基础】攻击力+25%；首次受到致命伤害时生命值不低于1，持续8秒【进阶】攻击力+45%；首次受到致命伤害时生命值不低于1，持续8秒"},{"name":"加速维式重锤","tier":"Ⅲ","base":{"atk":0.25,"aspd":30},"adv":{"atk":0.45,"aspd":30},"desc":"【基础】攻击力+25%；攻击速度+30【进阶】攻击力+45%；攻击速度+30"},{"name":"突袭手雷","tier":"Ⅲ","base":{},"adv":{},"desc":"【基础】每次部署后的10秒内，攻击时使目标晕眩2秒【进阶】每次部署后的15秒内，攻击时使目标晕眩2秒"},{"name":"乌萨斯呼吸器","tier":"Ⅲ","base":{"atk":0.2},"adv":{"atk":0.3},"desc":"【基础】阻挡数+1，攻击力+20%，每次再部署时上述加成效果叠加（最多叠加2次）【进阶】阻挡数+1，攻击力+30%，每次再部署时上述加成效果叠加（最多叠加3次）"},{"name":"多功能补剂","tier":"Ⅲ","base":{},"adv":{},"desc":"【基础】携带者每次造成伤害时，自身所属已激活盟约临时层数+1（每场战斗最多叠加12层）【进阶】携带者每次造成伤害时，自身所属已激活盟约临时层数+2（每场战斗最多叠加24层）"},{"name":"伊比利亚骨刺刀","tier":"Ⅲ","base":{"bone":{"times":1,"mult":0.25}},"adv":{"bone":{"times":2,"mult":0.25}},"desc":"【基础】携带者每次造成伤害时，额外造成1次相当于自身攻击力25%的法术伤害【进阶】携带者每次造成伤害时，额外造成2次相当于自身攻击力25%的法术伤害"},{"name":"蜂鸣器","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】更容易受到攻击，生命上限+40%【进阶】更容易受到攻击，生命上限+60%"},{"name":"伪装服","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】首次受到伤害后获得隐匿，持续15秒【进阶】首次受到伤害后获得隐匿，持续25秒"},{"name":"卡西米尔竞技旗","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】部署后15秒内造成的伤害提升至135%，随后逐渐衰减【进阶】部署后15秒内造成的伤害提升至160%，随后逐渐衰减"},{"name":"灼燃维式重锤","tier":"Ⅳ","base":{"atk":0.3},"adv":{"atk":0.5},"desc":"【基础】攻击力+30%；造成法术伤害时附带相当于10%伤害的灼燃损伤【进阶】攻击力+50%；造成法术伤害时附带相当于10%伤害的灼燃损伤"},{"name":"护盾无人机","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】治疗时有10%概率使目标获得1层护盾（最多1层）【进阶】治疗时有15%概率使目标获得1层护盾（最多1层）"},{"name":"莱塔尼亚小鼓","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】携带者攻击范围内每次有单位被击倒时回复2技力【进阶】携带者攻击范围内每次有单位被击倒时回复4技力"},{"name":"谢拉格不融冰","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】造成伤害时有12%概率对目标施加1.5秒的寒冷【进阶】造成伤害时有20%概率对目标施加1.5秒的寒冷"},{"name":"可靠怀表","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础】携带者技能开启所需技力-20%，但技能期间攻击速度-25%【进阶】携带者技能开启所需技力-40%，但技能期间攻击速度-25%"},{"name":"驱逐者警棍","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础&进阶】携带者对受到晕眩、冻结、恐惧等异常效果影响的敌人造成的伤害提升30%，若与“驱逐者瓦斯”同时持有则组合为“驱逐者防暴装备”"},{"name":"动能单手弩","tier":"Ⅳ","base":{"roll":{"p":0.3,"mult":1.3}},"adv":{"roll":{"p":0.3,"mult":1.3}},"desc":"【基础&进阶】造成伤害时有30%概率使该次攻击力提升至130%；若与“动能加速器”同时持有则组合为“动能轰击弩”"},{"name":"汲取者之喙","tier":"Ⅳ","base":{},"adv":{},"desc":"【基础&进阶】每次造成伤害时回复相当于造成伤害5%的生命值；若与“汲取者之心”同时持有则组合为“汲取者之镰”"},{"name":"双模机械臂","tier":"Ⅴ","base":{"atk":0.3},"adv":{"atk":0.5},"desc":"【基础】攻击力+30%，自身造成物理和法术伤害时，伤害类型转化为弱点伤害【进阶】攻击力+50%，自身造成物理和法术伤害时，伤害类型转化为弱点伤害"},{"name":"电流维式重锤","tier":"Ⅴ","base":{"atk":0.3},"adv":{"atk":0.5},"desc":"【基础】攻击力+30%；造成伤害时有5%概率使目标获得1层麻痹，且对麻痹的敌人造成伤害时无视其30%防御和法术抗性【进阶】攻击力+50%；造成伤害时有5%概率使目标获得1层麻痹，且对麻痹的敌人造成伤害时无视其30%防御和法术抗性"},{"name":"佣兵名牌","tier":"Ⅴ","base":{"atk":0.06},"adv":{"atk":0.12},"desc":"【基础】每有一种激活的盟约，使携带者攻击力+6%、生命上限+6%（最多叠加8次）【进阶】每有一种激活的盟约，使携带者攻击力+12%、生命上限+12%（最多叠加8次）"},{"name":"瓶装烈性反应","tier":"Ⅴ","base":{},"adv":{},"desc":"【基础】携带者对处于元素爆发状态的敌人造成的伤害额外增加30%【进阶】携带者对处于元素爆发状态的敌人造成的伤害额外增加50%"},{"name":"驱逐者瓦斯","tier":"Ⅴ","base":{},"adv":{},"desc":"【基础&进阶】携带者攻击范围内的敌人受到的晕眩、冻结、恐惧等异常状态影响时间提高100%，若与“驱逐者警棍”同时持有则组合为“驱逐者防暴装备”"},{"name":"天马之枪","tier":"Ⅵ","base":{"atk":0.5},"adv":{"atk":0.5},"desc":"【基础&进阶】攻击力+50%，若与“天马之盔”同时持有则组合为“天马之耀”"},{"name":"动能加速器","tier":"Ⅵ","base":{"stack":{"per":2,"max":60}},"adv":{"stack":{"per":2,"max":60}},"desc":"【基础&进阶】每次攻击或治疗时攻击速度+2（最高60层）；若与“动能单手弩”同时持有则组合为“动能轰击弩”"},{"name":"汲取者之心","tier":"Ⅵ","base":{"atk":0.3,"aspd":30},"adv":{"atk":0.3,"aspd":30},"desc":"【基础&进阶】攻击力+30%，攻击速度+30，每秒流失1%最大生命值（不会降至0）；若与“汲取者之喙”同时持有则组合为“汲取者之镰”"},{"name":"终极维式重锤","tier":"Ⅵ","base":{},"adv":{},"desc":"【基础&进阶】携带者获得当前场上所有维式重锤特殊效果，且每有一种带有特殊效果的维式重锤自身攻击力额外+20%"},{"name":"动能轰击弩","tier":"Ⅵ","base":{"stack":{"per":2,"max":60},"roll":{"p":0.3,"mult":1.3},"proc":{"p":0.3,"mult":1.0}},"adv":{"stack":{"per":2,"max":60},"roll":{"p":0.3,"mult":1.3},"proc":{"p":0.3,"mult":1.0}},"desc":"【基础&进阶】造成伤害时有30%概率使攻击力提升至130%；每次攻击后攻击速度+2（最高60层），攻击速度叠加达到上限后每次攻击时有30%概率对攻击范围内随机敌人造成自身攻击力100%的范围物理伤害"},{"name":"汲取者之镰","tier":"Ⅵ","base":{"atk":0.3,"aspd":30},"adv":{"atk":0.3,"aspd":30},"desc":"【基础&进阶】攻击力+30%，攻击速度+30，每秒流失1%最大生命值（不会降至0），每次造成伤害时回复相当于造成伤害5%的生命值；携带者处于技能期间时上述效果翻倍且自身无法被治疗"},{"name":"驱逐者防暴装备","tier":"Ⅵ","base":{},"adv":{},"desc":"【基础&进阶】携带者攻击范围内的敌人受到的晕眩、冻结、恐惧等异常状态影响时间提高100%，且对受这类异常状态影响的敌人造成伤害提升30%；携带者处于技能期间时，每次施加这类异常状态时有50%概率将其传递给附近另一名敌人"},{"name":"天马之耀","tier":"Ⅵ","base":{"atk":0.5},"adv":{"atk":0.5},"desc":"【基础&进阶】生命上限+60%，每秒恢复8%最大生命值；攻击力+50%，造成伤害时额外造成攻击力30%真实伤害"}];
const EQUIPS_HWEB = ({"灵巧涡轮手套":{"base":{"aspd":36.8},"adv":{"aspd":55.2}},"阿戈尔重刃":{"base":{"atk":0.4,"aspd":-10},"adv":{"atk":0.6,"aspd":-10}},"卡西米尔竞技旗":{"base":{"mult":1.049},"adv":{"mult":1.084}}});
if (HWEB) EQUIPS.forEach(e => { const o = EQUIPS_HWEB[e.name]; if (o) { e.base = o.base; e.adv = o.adv; } });

const VER = {"仇白":{"init":{"atk":639,"iv":1.3},"elite":{"atk":778,"iv":1.3}},"烛煌":{"init":{"atk":612,"iv":1.6},"elite":{"atk":779,"iv":1.6}},"佩佩":{"init":{"atk":1083,"iv":1.8},"elite":{"atk":1307,"iv":1.8}},"真言":{"init":{"atk":641,"iv":1.6},"elite":{"atk":818,"iv":1.6}},"雪猎":{"init":{"atk":831,"iv":1.6},"elite":{"atk":1013,"iv":1.6}},"圣聆初雪":{"init":{"atk":790,"iv":2.0},"elite":{"atk":931,"iv":2.0}},"浊心斯卡蒂":{"init":{"atk":441,"iv":1.3},"elite":{"atk":522,"iv":1.3}},"贝洛内":{"init":{"atk":490,"iv":0.78},"elite":{"atk":616,"iv":0.78}},"荒芜拉普兰德":{"init":{"atk":316,"iv":1.3},"elite":{"atk":392,"iv":1.3}},"玛恩纳":{"init":{"atk":331,"iv":1.2},"elite":{"atk":390,"iv":1.2}},"维伊":{"init":{"atk":1142,"iv":3},"elite":{"atk":1405,"iv":3}},"塔露拉":{"init":{"atk":817,"iv":1.2},"elite":{"atk":914,"iv":1.2}},"蓝毒":{"init":{"atk":460,"iv":1},"elite":{"atk":576,"iv":1}},"艾雅法拉":{"init":{"atk":588,"iv":1.6},"elite":{"atk":713,"iv":1.6}},"空弦":{"init":{"atk":470,"iv":1.0},"elite":{"atk":562,"iv":1.0}},"逻各斯":{"init":{"atk":641,"iv":1.6},"elite":{"atk":791,"iv":1.6}},"维什戴尔":{"init":{"atk":641,"iv":2.1},"elite":{"atk":767,"iv":2.1}},"维娜·维多利亚":{"init":{"atk":601,"iv":1.25},"elite":{"atk":726,"iv":1.25}},"奥尔佳":{"init":{"atk":563,"iv":1.05},"elite":{"atk":660,"iv":1.05}},"黑键":{"init":{"atk":1247,"iv":3.0},"elite":{"atk":1525,"iv":3.0}},"鸿雪":{"init":{"atk":741,"iv":1.6},"elite":{"atk":977,"iv":1.6}},"暴躁铁皮":{"init":{"atk":760,"iv":1.6},"elite":{"atk":903,"iv":1.6}},"赤刃明霄陈":{"init":{"atk":596,"iv":1.25},"elite":{"atk":723,"iv":1.25}},"莫菲丝":{"init":{"atk":624,"iv":1.6},"elite":{"atk":747,"iv":1.6}}};
if ((typeof process !== 'undefined') && process.env && process.env.WS_BEL === '1') VER['贝洛内'] = { init: { atk: 565, iv: 0.78 }, elite: { atk: 704, iv: 0.78 } };

const OPS = [
  { id: 'm', name: '玛恩纳', color: '#77dcc6', use: ['kaz', ...GEN, 'sira', 'arc'],
    defaultOn: ['kaz'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const tri = true;
      const kz = (s._on && s._on.kaz) ? s.kaz : 0;
      const base = (VER['玛恩纳'] ? VER['玛恩纳'][s._ver ? 'elite' : 'init'].atk : (tri ? 390 : 331)) + Math.floor(kz / 5) * (tri ? 20 : 10);
      const atk = base * (1 + d.atkBonus + 2.0) * 1.1;
      const si = interval20(1.2, d.aspd, 3);
      const hits = Math.floor(26 / si);
      const tr = (atk * SV(0.10, 0.11) + (s._x.kaz6 ? atk * KAZ6 : 0)) * d.dmgMult;

      return { normalDPS: 0, skillDPS: ((applyDef(atk * SV(1.25, 1.50) * d.dmgMult)) + tr + arcExtra(2, atk)) * hits / 26,
        initSP: tri ? 20 : 15, costSP: tri ? 45 : 50, dur: 26, atk };
    },
    formula: ['面板 = (390 + 20×floor(卡西米尔/5)) × (1 + 解放者200% + 攻击类盟约%) × 1.1',
      '解放者：技能未开启不攻击（真空期 0）；攻速上限 600%；突袭 50 层的 +50 攻速已独立成顶部全局按钮（全队生效）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；本干员每次技能攻击 2 段（物理 + 真伤）'] },
  { id: 'b', name: '蓝毒', color: '#b48cff', use: ['iberia', ...GEN, 'arc'],
    defaultOn: ['iberia'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const ib = (s._on && s._on.iberia) ? s.iberia : 0;

      const atk = (VER['蓝毒'] ? VER['蓝毒'][s._ver ? 'elite' : 'init'].atk : 576) * (1 + d.atkBonus + 0.01 * (TRN && !s._ver ? Math.floor(ib / 2) : ib));
      const dot = 75;
      const ni = interval20(1.0, d.aspd, 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni + dot + arcExtra(1, atk);

      const extra = applyDef(atk * SV(1.40, 1.55) * d.dmgMult);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 3, dur: 0, atk, regen: 1 / ni };
    },
    formula: ['面板 = 576 × (1 + 攻击类盟约% + 作战能力：伊比利亚每层 +1%)',
      '直伤：每 3 次攻击附加 155%；伊比利亚（需勾选，任意干员通用）：每秒受 层数×(11%+0.06%/层)×攻击力 的持续法术伤害（最多 10 层，按攻击间隔折算；6伊 ×2）+ 神经毒素 75/s（默认常开）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；直伤 1 段 + 毒 DoT 每秒 1 段（不随层数增加）'] },
  { id: 'x', name: '艾雅法拉', color: '#ffb079', use: ['ley', 'arc', ...GEN],
    defaultOn: ['ley'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const arcL = (s._on && s._on.arc) ? s.arc : 0;
      const leyL = (s._on && s._on.ley) ? s.ley : 0;

      const atk = (VER['艾雅法拉'] ? VER['艾雅法拉'][s._ver ? 'elite' : 'init'].atk : 713) * (1 + d.atkBonus + (TRN && !s._ver ? 0.07 + 0.01 * Math.floor((leyL + arcL) / 2) : 0.14 + 0.01 * (leyL + arcL)));
      const sk = atk + (VER['艾雅法拉'] ? VER['艾雅法拉'][s._ver ? 'elite' : 'init'].atk : 713) * SV(0.70, 0.85);
      const si = ((typeof process !== 'undefined') && process.env && process.env.WS_AYA === '1') ? Math.max(3, Math.ceil(12.5 / (Math.min(600, 100 + d.aspd) / 100) - 1e-9)) / 20 : interval20(0.5, d.aspd, 3), ni = interval20(1.6, d.aspd, 3);
      const hits = Math.floor(15 / si);

      return { normalDPS: (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni,
        skillDPS: (applyRes(sk * d.dmgMult) + arcExtra(1, sk)) * hits / 15,
        initSP: 51, costSP: 80, dur: 15, atk, regen: 1 + 0.02 * (TRN && !s._ver ? Math.floor((leyL + arcL) / 2) : leyL + arcL) };
    },
    formula: ['面板 = 713 × (1 + 攻击类盟约% + 炎息14% + 作战能力：莱塔尼亚/奥术每层 +1%)；火山技能 +85% 攻（加算）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，普攻 1 段、火山 1 段；技力回复 1 + 0.02×(莱塔尼亚+奥术)/秒'] },
  { id: 'v', name: '维伊', color: '#ff7b9c', use: ['us', ...GEN, 'sira', 'arc'],
    defaultOn: ['us'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atkBase = (VER['维伊'] ? VER['维伊'][s._ver ? 'elite' : 'init'].atk : 1405) * (1 + d.atkBonus + 0.10);
      const usL = ((s._on && s._on.us) ? s.us : 0) * (TRN && !s._ver ? 0.5 : 1);
      const dot = 540;

      const arcDot = arcExtra(1, atkBase);
      let st = 0, t = 0, dmg = 0, n = 0;
      while (t < 28 && n++ < 300) {
        const a = atkBase * (1 + SV(0.09, 0.11) * st);
        dmg += applyRes(a * d.dmgMult) + arcExtra(1, a); st = Math.min(st + 1, SV(8, 9));
        t += interval20(2.5, d.aspd + 30 + SV(6, 7) * st + usL, 3);
      }
      const ni = interval20(3.0, d.aspd + 30 + usL, 3);
      return { normalDPS: (applyRes(atkBase * d.dmgMult) + arcExtra(1, atkBase)) / ni + dot + arcDot, skillDPS: dmg / 28 + dot + arcDot, initSP: 6, costSP: 34, dur: 28, atk: atkBase };
    },
    formula: ['面板 = 1405 × (1 + 攻击类盟约% + 转置10%)',
      '技能 Lv7：间隔 2.5s，每次攻击 +11% 攻 / +7 攻速（最多 9 层），28s；战争技艺 DoT 90/s×6 层（默认常开）；作战能力：乌萨斯每层 +1 攻速',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；直伤 1 段/次 + DoT 每秒 1 段（不随层数增加）'] },
  { id: 'c', name: '火陈', color: '#ff6b6b', use: ['yan', ...GEN, 'arc'],
    defaultOn: ['yan'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['赤刃明霄陈'] ? VER['赤刃明霄陈'][s._ver ? 'elite' : 'init'].atk : 596) * (1 + d.atkBonus + 0.13);
      const si = interval20(1.25, d.aspd + 13 + 8 + 60, 4);
      const ni = interval20(1.25, d.aspd + 13 + 8, 4);
      const weak = (x) => Math.max(applyDef(x), applyRes(x));
      const hits = Math.floor(20 / si);

      const perAttack = weak(atk * SV(1.65, 1.80) * 3 * d.dmgMult);

      return { normalDPS: (weak(atk * d.dmgMult) + arcExtra(1, atk)) / ni,
        skillDPS: (perAttack + arcExtra(3, atk)) * hits / 20,
        initSP: 15, costSP: 28, dur: 20, atk };
    },
    formula: ['面板 = 723 × (1 + 攻击类盟约% + 形意洞照13%)',
      '弱点伤害：自动取物理/法术较高者；军师的手段 18s、攻速+60、3 段×170%；剑气 5.5×攻击',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能每次攻击 3 段'] },
  { id: 'l', name: '逻各斯', color: '#71aaff', use: ['vis', 'arc', ...GEN],
    defaultOn: ['vis', 'arc'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const arcL = (s._on && s._on.arc) ? s.arc : 0;
      const visL = (s._on && s._on.vis) ? s.vis : 0;
      const atk = (VER['逻各斯'] ? VER['逻各斯'][s._ver ? 'elite' : 'init'].atk : 791) * (1 + d.atkBonus);
      const trait = (TRN && !s._ver ? 1 : 2) * Math.floor((visL + arcL) / 3);
      const si = interval20(1.6, d.aspd + trait, 3);
      const evo = 0.4 * 0.7 * 2;
      const hits = Math.floor(30 / si);

      return { normalDPS: (applyRes((atk + 165 + evo * atk) * d.dmgMult) + arcExtra(1, atk)) / si,
        skillDPS: (applyRes(((atk * SV(2.6, 3.2)) + 165 + evo * atk * SV(2.6, 3.2)) * d.dmgMult) + arcExtra(1, atk)) * hits / 30,
        initSP: 18, costSP: 45, dur: 30, atk, regen: 1 + 1 / si };
    },
    formula: ['面板 = 791 × (1 + 攻击类盟约%)；延异视阈 技能伤害 +220%',
      '攻速 = 2×floor((远见+奥术)/3) + 灵巧（远见的攻速只有逻各斯吃，其他人只吃给钱）；殂魂具辞 +165；语汇演化 40%×70%×2',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，普攻 1 段、技能 1 段'] },
  { id: 'e', name: '贝洛内', color: '#ffd166', use: ['sira', 'assault', ...GEN, 'arc'],
    defaultOn: ['sira'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['贝洛内'] ? VER['贝洛内'][s._ver ? 'elite' : 'init'].atk : 616) * (1 + (TRN && !s._ver ? 0.01 : 0.02) * Math.floor((s.sira + s.assault) / (V311 ? 2 : 3)) + d.atkBonus);
      const aspd = 10 + (25 + 0.8 * s.sira);
      const si = interval20(0.78, d.aspd + aspd + SV(40, 60), 3);
      const ni = interval20(0.78, d.aspd + aspd, 3);
      const hits = Math.floor(18 / si);
      const s6 = (!HWEB && s._x.sira6 && s._on.sira) ? SIRA6(s.sira, ni) : 0;

      const nHit = applyDef(atk * d.dmgMult) + arcExtra(1, atk);

      const s1 = { normalDPS: nHit / ni + s6, skillDPS: 2 * (applyDef(atk * SV(1.80, 2.10) * d.dmgMult) + arcExtra(1, atk)) / ni + s6, initSP: 0, costSP: 4, dur: ni, atk, regen: 1 / ni, auto: true, full: true, tag: 's1' };
      const s2 = { normalDPS: nHit / ni + s6, skillDPS: (applyDef(atk * SV(1.55, 1.70) * d.dmgMult) + arcExtra(1, atk)) * hits / 18 + s6, initSP: 14, costSP: 26, dur: 18, atk, tag: 's2' };
      const fk = (typeof process !== 'undefined' && process.env && process.env.BEL_SK) || '';
      return ((V311 && fk !== '2') || fk === '1') ? s1 : s2;
    },
    formula: ['面板 = 616 × (1 + 攻击类盟约% + 2%×floor((叙拉古+突袭)/3))',
      '叙拉古攻速 25+0.8/层；斗士 +10；军师的手段 18s、攻速+60、170%',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，1 段/次攻击'] },
  { id: 'zh', name: '烛煌', color: '#ff9f43',
    use: ['yan', 'vic', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['yan', 'vic'],
    swift: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const on = !!s._x.burst;
      const atk = (VER['烛煌'] ? VER['烛煌'][s._ver ? 'elite' : 'init'].atk : 779) * (1 + d.atkBonus + (on ? 0.10 : 0));
      const ni = interval20(1.6, d.aspd, 3);
      const burstDPS = on ? (atk * 4.20 + 7000) / 10 : 0;
      const skAtk = atk * (1 + SV(0.70, 0.85));
      const ssi = interval20(0.3, d.aspd, 3);

      const arcSegs = on ? 2 : 1;

      const perShot = applyRes(skAtk * (on ? 1.10 : 1) * d.dmgMult) + (on ? skAtk * SV(0.60, 0.70) : 0);
      return { normalDPS: (applyRes(atk * (on ? 1.10 : 1) * d.dmgMult) + arcExtra(arcSegs, atk)) / ni + burstDPS,
        skillDPS: (perShot + arcExtra(arcSegs, skAtk)) / ssi + burstDPS, initSP: 16, costSP: 34, dur: Math.ceil(ssi * 21), atk };
    },
    formula: ['面板 = 779 × (1 + 攻击类盟约% + 熔点引爆10%)；技能3 +85% 攻',
      '技能3：+85% 攻、间隔 -1.3（1.6→0.3s）、21 发；爆条时 +10% 攻、伤害 ×1.1、额外 70% 元素（真实伤害）、每 10s 一次 420%攻+7000 元素',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；主攻 1 段，爆条时元素 70% 再 1 段（共 2 段）',
      '天生迅捷干员：技能结束概率回技力默认生效（页面不显示迅捷勾选框）'] },
  { id: 'qb', name: '仇白', color: '#9be15d',
    use: ['yan', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['yan'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['仇白'] ? VER['仇白'][s._ver ? 'elite' : 'init'].atk : 778) * (1 + d.atkBonus);
      const ni = interval20(1.3, d.aspd, 3);
      const bound = !!s._x.bound;
      const phys = applyDef(atk * d.dmgMult);
      const arts = applyRes(atk * (0.10 + (bound ? 0.40 : 0)) * d.dmgMult);
      const normalDPS = (phys + arts) / ni;

      const arcHits = 4 * 1 + 2;
      const extra = applyRes(atk * SV(2.10, 2.40) * d.dmgMult) + arcExtra(arcHits, atk);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 5, dur: 0, atk, regen: 1 / ni };
    },
    formula: ['面板 = 778 × (1 + 攻击类盟约%)',
      '普攻：物理 100% + 模组附加 10%（预计算，不触发奥术）+ 入隙 40%（束缚/停顿）；留羽：每 5 次攻击触发 240% 法伤（攻击回复）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；一轮 6 段（4 次普攻×1 段 + 留羽 2 段；模组 10% 附加不触发）'] },
  { id: 'pp', name: '佩佩', color: '#ff8fab',
    use: ['yan', 'sargon', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['sargon'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['佩佩'] ? VER['佩佩'][s._ver ? 'elite' : 'init'].atk : 1307) * (1 + d.atkBonus + 0.16);
      const ni = interval20(1.8, d.aspd, 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const si = interval20(2.0, d.aspd, 3);
      let t = 0, dmg = 0, n = 0;
      while (t < 40 && n++ < 200) {
        const stacks = Math.min(4, n);
        const atkNow = atk * (1 + SV(1.50, 1.80) + SV(0.13, 0.16) * stacks);
        const a = atkNow * (s._x.splash ? 1.15 : 1);
        dmg += applyDef(a * d.dmgMult) + arcExtra(1, atkNow);
        t += si;
      }
      return { normalDPS, skillDPS: dmg / 40, initSP: 32, costSP: 51, dur: 40, atk };
    },
    formula: ['面板 = 1307 × (1 + 攻击类盟约% + 弥漫莲香16%)',
      '技能：40s、+180% 攻、每次攻击 +16%（最多 4 层）；萨尔贡按钮给 +300 攻速',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，1 段/次攻击'] },
  { id: 'zy', name: '真言', color: '#a0e7e5',
    use: ['sargon', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['sargon'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['真言'] ? VER['真言'][s._ver ? 'elite' : 'init'].atk : 818) * (1 + (TRN && !s._ver ? 0.01 : 0.02) * Math.floor(s.sargon / 5) + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);

      const perCast = SV(2.30, 2.75) * atk;
      const neuroPerCast = 0.20 * perCast;
      const castsToBurst = 2000 / neuroPerCast;
      const castSec = 3 * ni;
      const burstSec = Math.max(10, castsToBurst * castSec);

      const burstDPS = (6000 + atk * SV(1.50, 1.60)) / burstSec + arcExtra(1, atk) / burstSec;
      const normalDPS = (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni + burstDPS;
      const extra = applyRes(atk * SV(2.30, 2.75) * d.dmgMult) + arcExtra(1, atk);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 3, dur: 0, atk, regen: 1 / ni };
    },
    formula: ['面板 = 818 × (1 + 攻击类盟约% + 2%×floor(萨尔贡/5))',
      '共鸣溃缩：每 3 次攻击 275% 法伤；神经损伤 = 技能伤害 20%，累计 2000 爆条 → 6000 元素 + 160% 元素（真实）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能 275% 1 段 + 160% 元素 1 段'] },
  { id: 'sn', name: '圣聆初雪', color: '#c8b6ff',
    use: ['she', 'assault', 'precise', 'ling', 'arc'],
    defaultOn: ['she'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['圣聆初雪'] ? VER['圣聆初雪'][s._ver ? 'elite' : 'init'].atk : 931) * (1 + d.atkBonus + SV(0.35, 0.70));
      const si = interval20(2.0, d.aspd + 30, 3);
      const hits = Math.floor(35 / si);
      const mult = s._x.crowd ? 1.15 : 1.0;
      const hit = applyRes(atk * SV(1.80, 2.10) * mult * d.dmgMult);

      return { normalDPS: 0, skillDPS: (hit + arcExtra(1, atk)) * hits / 35, initSP: 35, costSP: 53, dur: 35, atk };
    },
    formula: ['面板 = 931 × (1 + 攻击类盟约% + 技能70%)；技能伤害 × 谢拉格增伤',
      '阵术士：非技能期不攻击（真空期 0）；技能 35s、+30 攻速、每次 210% 法伤、无视 10 法抗；敌人越多最高 +15%',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，1 段/次攻击'] },
  { id: 'kx', name: '空弦', color: '#8ecae6',
    use: ['precise', 'assault', 'ling', 'she', 'yan', 'us', 'arc'],
    defaultOn: ['precise'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['空弦'] ? VER['空弦'][s._ver ? 'elite' : 'init'].atk : 569) * (1 + d.atkBonus);
      const ni = interval20(1.0, d.aspd + 8, 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk * (1 + SV(0.10, 0.15));
      const hit = applyDef(sAtk * d.dmgMult) * 3;
      const hits = Math.floor(20 / ni);

      const kfk = (typeof process !== 'undefined' && process.env && process.env.KX_SK) || '1';

      const ld = (typeof process !== 'undefined' && process.env && process.env.KX_LD === '0') ? 0 : (s._ver ? 1 / 2.5 : 1 / 3);
      if (kfk !== '3') {
        SEGS.kx = [1, 1];
        const s1hit = applyDef(atk * SV(1.85, 2.00) * d.dmgMult) + arcExtra(1, atk);
        return { normalDPS, skillDPS: s1hit / ni, initSP: 0, costSP: 4, dur: ni, atk, regen: 1 / ni + ld, auto: true, full: true, tag: 's1' };
      }
      SEGS.kx = [1, 3];
      return { normalDPS, skillDPS: (hit + arcExtra(3, sAtk)) * hits / 20, initSP: 15, costSP: 34, dur: 20, atk, regen: 1 / ni + ld };
    },
    formula: ['面板 = 562 × (1 + 攻击类盟约%)',
      '固定 1 技能「箭矢·散逸」：攻击回复、自动触发、消耗 4，下次攻击 185%/200%（只算单体）；KX_SK=3 换回旧 3 技能',
      '旧 3 技能：速射手：地面敌人 +8 攻速；技能（攻击回复）20s、+15% 攻、3 连击、2 目标；兰登战术 每 3s（普通）/ 2.5s（精锐）+1 技力（12-17 起算进去，KX_LD=0 不算）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能 3 连击 3 段'] },
  { id: 'tl', name: '塔露拉', color: '#ff6b35',
    use: ['us', 'precise', 'ling', 'she', 'yan', 'arc'],
    defaultOn: ['us'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['塔露拉'] ? VER['塔露拉'][s._ver ? 'elite' : 'init'].atk : 914) * (1 + d.atkBonus + 1.20);

      let rage = 0;
      for (let t = 0; t < 36; t += 0.5) rage += 1 + 0.15 * Math.min(6, Math.floor(t / 0.5)) / 6;
      rage /= 72;

      const waves = Math.floor(18 / 2.67) + Math.floor(18 / 2.0);
      const _pw = SV(1.30, 1.75);
      const perWave = atk * (_pw + 2 * _pw * 0.15) * rage;

      const arcPerWave = arcExtra(3, atk);

      const waveArts = applyRes(perWave * d.dmgMult) + arcPerWave;
      const waveTrue = perWave * d.dmgMult + arcPerWave;

      const tick = applyRes(atk * 0.12 * d.dmgMult) * rage + arcExtra(1, atk);

      let coverage = 0, total = 0, tickDPS = 0;
      for (let i = 0; i < 6; i++) {
        total = waves * (waveArts * (1 - coverage) + waveTrue * coverage);
        tickDPS = (tick / 0.3) * coverage;
        const accum = 0.11 * (total / 36 + tickDPS);
        const burstInterval = Math.max(10, accum > 0 ? 2000 / accum : Infinity);
        coverage = Math.min(1, 8 / burstInterval);
      }

      return { normalDPS: 0, skillDPS: total / 36 + tickDPS, initSP: 38, costSP: 45, dur: 36, atk };
    },
    formula: ['面板 = 914 × (1 + 攻击类盟约% + 技能120%)',
      '技能 36s：停手引导，每 2.67s 一波簇火；前 18s 普通、后 18s 过载（间隔缩短至 2s）',
      '同一波 3 个火球同时命中：1 个按 175% 结算，另外 2 个各 15%（175%×15%），每波独立；目标处于灼燃损伤爆发期间时改为元素伤害（真伤）',
      '怒火：停手后每 0.5s +1 层（上限 6 层），法术/元素伤害 ×(1 + 15%×层数/6)；S3 全程停手，36s 平均 ×1.143，簇火与足迹都吃',
      '⚠️ 默认按「打巨型 Boss：同一波 3 个火球全中、足迹 1 格持续受击（爆发后 5s 铺设 + 3s 持续，共 8s）」计算，非技能期不计伤害',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；每波簇火 3 段、足迹每 tick 1 段'] },
  { id: 'll', name: '荒芜拉普兰德', color: '#c77dff',
    use: ['sira', 'precise', 'ling', 'she', 'yan', 'arc'],
    defaultOn: ['sira'],
    extras: [{ id: 'lls3', label: '技能3 · 终幕·浩劫（默认技能2 · 逐猎狂飙）' }, { id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['荒芜拉普兰德'] ? VER['荒芜拉普兰德'][s._ver ? 'elite' : 'init'].atk : 392) * (1 + d.atkBonus);
      const ni = interval20(1.3, d.aspd, 3);
      const cap = 1.21;
      const s3 = !!s._x.lls3;

      const normalDPS = (applyRes(atk * 1.10 * d.dmgMult) + arcExtra(1, atk)) / ni;

      const drones = (s3 ? 3 : 4) + 1;
      const bonus = s3 ? SV(0.45, 0.60) : SV(0.60, 0.80);
      const sAtk = atk * (1 + bonus);
      let skillDPS = (applyRes(sAtk * cap * drones * d.dmgMult) + arcExtra(drones, sAtk)) / ni;
      if (s3) skillDPS += applyRes(atk * 1.00 * d.dmgMult);
      const s6 = (!HWEB && s._x.sira6 && s._on.sira) ? SIRA6(s.sira, ni) : 0;
      return { normalDPS: normalDPS + s6, skillDPS: skillDPS + s6,
        initSP: s3 ? 38 : SV(6, 12), costSP: s3 ? SV(69, 63) : 28, dur: s3 ? 40 : SV(15, 18), atk };
    },
    formula: ['面板 = 392 × (1 + 攻击类盟约%)',
      '驭械术师：操作浮游单元造成法术伤害，**攻击同一敌人时伤害提升，最高 110% 攻击力**；每次攻击按 1.3s 间隔结算',
      '天赋「头狼」：每 20s 依次获得 伤害上限+10%（110%→121%）/ 沉默 / 数量+1；此处**上限 +10% 与数量 +1 均默认计入**',
      '技能2「逐猎狂飙」（默认）：单元 +3（总 4）、+60%（4级）/+80%（7级）攻、持续 15/18s',
      '技能3「终幕·浩劫」（勾选）：单元 +2（总 3）、+45%/+60% 攻、持续 40s，且单元周围每秒 100% 攻击力法伤（不叠加）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能每个单元 1 段'] },
  { id: 'ws', name: '\u7ef4\u4ec0\u6234\u5c14', color: '#d0bfff',
    use: ['fang', 'precise', 'ling', 'she', 'yan', 'us', 'arc'],
    defaultOn: ['precise'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['维什戴尔'] ? VER['维什戴尔'][s._ver ? 'elite' : 'init'].atk : 767) * 1.15 * (1 + d.atkBonus);
      const ni = interval20(2.1, d.aspd, 3);
      const si = interval20(SV(1.6, 1.4), d.aspd, 3);

      const atkOf = (a, main, segs) => {

        const mainDmg = applyDef(a * main * d.dmgMult);
        const aft = applyDef(a * main / 2 * d.dmgMult) * (segs - 1);

        const boom = applyDef(a * 1.50 * d.dmgMult) * 0.15 * (segs - 1);
        return mainDmg + aft + boom + arcExtra(segs, a) + arcExtra((segs - 1) * 0.15, a);
      };
      const normalDPS = atkOf(atk, 1.0, 3) / ni;
      const sAtk = atk * (1 + SV(0.16, 0.25));
      const half = Math.floor(12.5 / si);
      const hits = Math.floor(25 / si);
      const total = atkOf(sAtk, 1.0, 3) * half
        + atkOf(sAtk, SV(0.65, 0.70), 3) * 4 * Math.max(0, hits - half);
      return { normalDPS, skillDPS: total / 25, initSP: 15, costSP: 29, dur: 25, atk };
    },
    formula: ['面板 = 767 × 1.15（好礼）× (1 + 攻击类盟约%)',
      '\u6295\u63b7\u624b\uff1a3 \u6bb5\uff08100%+50%+50%\uff09\uff1b\u6280\u80fd 25s\uff1a+25% \u653b\u3001\u95f4\u9694\u7f29\u77ed\uff08\u6682\u6309 1.4s\uff09\uff0c\u8fc7\u8f7d\u540e\u6539\u4e3a 70% x 4 \u8fde\u53d1',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 3 段、过载每击 3 段、残影爆炸同样吃奥术'] },

  { id: 'xh', name: '雪猎', color: '#9ad0ff', use: ['she', 'precise', ...GEN],
    defaultOn: ['she'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['雪猎'] ? VER['雪猎'][s._ver ? 'elite' : 'init'].atk : 912) * (1 + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const cast = applyDef(atk * SV(1.60, 1.80) * d.dmgMult) * 2 + applyDef(atk * 1.80 * d.dmgMult);
      const extra = cast - applyDef(atk * d.dmgMult);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 7, costSP: 14, dur: 0, atk, regen: 1 };
    },
    formula: ['面板 = 912 × (1 + 攻击类盟约%)（精锐 1101，可把层数当量自行折算）',
      '平A：1 段；技能「风雪连弩」：180% × 2 连击（对非移动 210%）+ 裂云兽 180% 物理（开技能时触发），消耗 14 / 初始 7',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；平A 1 段、技能 2 段'] },
  { id: 'vn', name: '维娜·维多利亚', color: '#ffd166', use: ['vic', ...GEN],
    defaultOn: ['vic'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const allies = 3;
      let atk = 772 * (1 + d.atkBonus) * (1 + 0.05 * allies);

      const ni = interval20(1.25, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk * (1 + SV(1.45, 1.60));
      const si = interval20(1.00, d.aspd, 3);
      const hits = Math.floor(25 / si);
      const skillDPS = (sAtk * hits) / 25;
      return { normalDPS, skillDPS, initSP: 30, costSP: 60, dur: 25, atk };
    },
    formula: ['面板 = 772 × (1 + 攻击类盟约%) × (1 + 5%×范围内友方数，默认 3 人)',
      'S3「俱以我之名」：25s、+160% 攻、间隔 -0.25、伤害变真实（直接结算，不吃护甲/法抗）',
      '天赋「诸王的叹息」：范围内每名友方 +5% 攻（精锐 2）；6 维多利亚需勾选并携带装备',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)'] },
  { id: 'oj', name: '奥尔佳', color: '#d4a017', use: ['us', 'ling', ...GEN, 'arc'],
    defaultOn: ['us'],
    overlap: true,
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['奥尔佳'] ? VER['奥尔佳'][s._ver ? 'elite' : 'init'].atk : 563) * (1 + d.atkBonus);
      const ni = interval20(1.05, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const per = atk * SV(1.25, 1.45) * 2;
      const skillDPS = (applyDef(per * d.dmgMult) + arcExtra(2, atk)) / ni;
      return { normalDPS, skillDPS, initSP: 0, costSP: 4, dur: ni, atk };
    },
    formula: ['面板 = 563（初始）/ 660（精锐）× (1 + 攻击类盟约%)',
      'S1「交叉施压」（攻击回复）：每 4 次攻击强化一次，造成 2 段 125%（4级）/145%（7级）物理伤害',
      '（攻击回复：4 次攻击触发一次强化；迅捷满层时充能 1 次攻击即可再触发 → 连续强化击）',
      '天赋（获得时）给两件乌萨斯呼吸器，不参与 DPS 计算'] },

  { id: 'hj', name: '黑键', color: '#7b68ee', use: ['let', 'precise', ...GEN, 'arc'],
    defaultOn: ['let'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['黑键'] ? VER['黑键'][s._ver ? 'elite' : 'init'].atk : 1247) * (1 + d.atkBonus);
      const ni = interval20(3.0, d.aspd, 3);
      const normalDPS = (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const per = atk * SV(0.35, 0.40);
      const si = interval20(0.6, d.aspd, 3);
      const hits = Math.floor(5 / si);
      return { normalDPS, skillDPS: (applyRes(per * d.dmgMult) + arcExtra(1, atk)) * hits / 5,
        initSP: 5, costSP: SV(22, 19), dur: 5, atk };
    },
    formula: ['面板 = 1247（初始）/ 1525（精锐）× (1 + 攻击类盟约%)',
      'S1「渐快急板」：攻击间隔 ×0.2（3.0→0.6 秒），每次攻击 35%（4级）/40%（7级）法术伤害，持续 5 秒',
      '天赋：攻击范围内每击倒 1 名敌人，莱塔尼亚/精准 +2 层（每回合至多 16 层）'] },

  { id: 'hx', name: '鸿雪', color: '#ff9ea8', use: ['sargon', 'precise', ...GEN, 'arc'],
    defaultOn: ['sargon'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['鸿雪'] ? VER['鸿雪'][s._ver ? 'elite' : 'init'].atk : 818) * (1 + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk * SV(1.55, 1.70);
      const si = interval20(1.0, d.aspd, 3);
      const hits = Math.floor(SV(26, 27) / si);
      return { normalDPS, skillDPS: (applyDef(sAtk * d.dmgMult) + arcExtra(1, sAtk)) * hits / SV(26, 27),
        initSP: SV(17, 19), costSP: SV(42, 39), dur: SV(26, 27), atk };
    },
    formula: ['面板 = 818（初始）/ 966（精锐）× (1 + 攻击类盟约%)',
      'S3「锐笔速写」：攻击间隔 −0.6（1.6→1.0s），每次攻击 155%（4级）/170%（7级），持续 26/27 秒',
      '天赋：每次开启技能使萨尔贡/精准 +8 层（每回合至多 32 层）'] },

  { id: 'bp', name: '暴躁铁皮', color: '#9aa5b1', use: ['fang', ...GEN, 'arc'],
    defaultOn: ['fang'],
    slots: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 65% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 800+10×层）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const trait = s._ver ? 1.20 : 0.60;
      const atk = (VER['暴躁铁皮'] ? VER['暴躁铁皮'][s._ver ? 'elite' : 'init'].atk : 760) * (1 + trait + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk * (1 + SV(1.60, 1.90));
      const si = interval20(1.0, d.aspd, 3);
      const hits = Math.floor(20 / si);
      return { normalDPS, skillDPS: (applyDef(sAtk * d.dmgMult) + arcExtra(1, sAtk)) * hits / 20,
        initSP: SV(5, 10), costSP: SV(20, 17), dur: 20, atk };
    },
    formula: ['面板 = 760（初始）/ 903（精锐）× (1 + 天赋 60%/120% + 攻击类盟约%)',
      'S1「大丑的愤怒」：攻击间隔 −0.6（1.6→1.0s）、攻击力 +160%（4级）/+190%（7级），持续 20 秒',
      '协防干员：普通 120% 伤害，精锐 140%（上方勾选框控制）',
      '装备栏：普通 4 个、精锐 6 个'] },

  { id: 'mf', name: '莫菲丝', color: '#a3c4f3', use: ['vic', 'assault', 'precise', 'yan', 'ling', 'she', 'arc'],
    defaultOn: ['vic'],
    extras: [{ id: 'mfblk', label: '特质：目标被卡尔顿阻挡（攻击力 ×1.15，仅精锐）' }, { id: 'mfres', label: '天赋：卡尔顿满 15 层（无视 12 法抗）' },
      { id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    defaultX: ['mfblk', 'mfres'],
    compute(s, d) {
      const b0 = VER['莫菲丝'] ? VER['莫菲丝'][s._ver ? 'elite' : 'init'].atk : 747;
      const trait = (s._ver && s._x.mfblk) ? 1.15 : 1;
      if (s._x.mfres) _resCut += 0.8 * 15;
      const atkP = b0 * trait * (1 + d.atkBonus);
      const atkS = b0 * trait * (1 + d.atkBonus + SV(1.15, 1.30));
      const ni = interval20(1.6, d.aspd, 3);
      const up = (s._m && s._m.crash === 1) ? 1 : 0.5;
      const crash = (a) => 10 * up * (applyRes(a * 0.10 * d.dmgMult) + arcExtra(1, a));
      const normalDPS = (applyRes(atkP * d.dmgMult) + arcExtra(1, atkP)) / ni + crash(atkP);
      const dur = SV(31, 32);
      const hits = Math.floor(dur / ni);
      const skillDPS = (applyRes(atkS * SV(1.90, 2.00) * d.dmgMult) + arcExtra(1, atkS)) * hits / dur + crash(atkS);
      return { normalDPS, skillDPS, initSP: 30, costSP: 37, dur, atk: atkP };
    } },

];

const WEB_OPS = [
  { id: 'm', name: '玛恩纳', color: '#77dcc6', use: ['kaz', ...GEN, 'sira', 'arc'],
    defaultOn: ['kaz'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const tri = !!s._ver;
      const kz = (s._on && s._on.kaz) ? s.kaz : 0;
      const base = (VER['玛恩纳'] ? VER['玛恩纳'][s._ver ? 'elite' : 'init'].atk : (tri ? 390 : 331)) + Math.floor(kz / 5) * (tri ? 20 : 10);
      const atk = base * (1 + d.atkBonus + 2.0) * 1.1;
      const si = interval20(1.2, d.aspd, 3);
      const hits = Math.floor(26 / si);
      const tr = atk * SV(0.10, 0.11) * d.dmgMult;

      const _r = { normalDPS: 0, skillDPS: ((applyDef(atk * SV(1.25, 1.50) * d.dmgMult)) + tr + arcExtra(2, atk)) * hits / 26,
        initSP: tri ? 20 : 15, costSP: tri ? 45 : 50, dur: 26, atk, nh: hits };
      if (R12 && kz > 0) {
        const _cm = byId('j5').checked ? 0.7 : 1, _c = _r.costSP * _cm, _t0 = Math.max(0, _c - _r.initSP), _T = 26 + _c; let _tot = 0, _late = 0;
        for (let t = _t0; t < 120; t += _T) { _tot += Math.min(26, 120 - t); _late += Math.max(0, Math.min(t + 26, 120) - Math.max(t, 100)); }
        if (_tot > 0 && _late > 0) _r.skillDPS *= 1 - _late / _tot * (1 - (base - Math.floor(kz / 5) * (tri ? 20 : 10)) / base);
      }
      return _r;
    },
    formula: ['面板 = (390 + 20×floor(卡西米尔/5)) × (1 + 解放者200% + 攻击类盟约%) × 1.1',
      '解放者：技能未开启不攻击（真空期 0）；攻速上限 600%；突袭 50 层的 +50 攻速已独立成顶部全局按钮（全队生效）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；本干员每次技能攻击 2 段（物理 + 真伤）'] },
  { id: 'b', name: '蓝毒', color: '#b48cff', use: ['iberia', ...GEN, 'arc'],
    defaultOn: ['iberia'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const ib = (s._on && s._on.iberia) ? s.iberia : 0;

      const atk = (VER['蓝毒'] ? VER['蓝毒'][s._ver ? 'elite' : 'init'].atk : 576) * (1 + d.atkBonus + 0.01 * (TRN && !s._ver ? Math.floor(ib / 2) : ib));
      const dot = SV(30, 75);
      const ni = interval20(1.0, d.aspd + (s._ver ? 8 : 0), 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni + dot + arcOnly(1, atk);

      const extra = applyDef(atk * SV(1.40, 1.55) * d.dmgMult);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 3, dur: 0, atk, regen: 1 / ni, ni, dphN: applyDef(atk * d.dmgMult) + arcExtra(1, atk) };
    },
    formula: ['面板 = 576 × (1 + 攻击类盟约% + 作战能力：伊比利亚每层 +1%)',
      '直伤：每 3 次攻击附加 155%；伊比利亚（需勾选，任意干员通用）：每秒受 层数×(11%+0.06%/层)×攻击力 的持续法术伤害（最多 10 层，按攻击间隔折算；6伊 ×2）+ 神经毒素 75/s（默认常开）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；直伤 1 段 + 毒 DoT 每秒 1 段（不随层数增加）'] },
  { id: 'x', name: '艾雅法拉', color: '#ffb079', use: ['ley', 'arc', ...GEN],
    defaultOn: ['ley'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const arcL = (s._on && s._on.arc) ? s.arc : 0;
      const leyL = (s._on && s._on.ley) ? s.ley : 0;

      const atk = (VER['艾雅法拉'] ? VER['艾雅法拉'][s._ver ? 'elite' : 'init'].atk : 713) * (1 + d.atkBonus + (TRN && !s._ver ? 0.07 + 0.01 * Math.floor((leyL + arcL) / 2) : 0.14 + 0.01 * (leyL + arcL)));
      const sk = atk + (VER['艾雅法拉'] ? VER['艾雅法拉'][s._ver ? 'elite' : 'init'].atk : 713) * SV(0.70, 0.85);
      if (s._ver) _resCut += 10;
      const si = ((typeof process !== 'undefined') && process.env && process.env.WS_AYA === '1') ? Math.max(3, Math.ceil(12.5 / (Math.min(600, 100 + d.aspd) / 100) - 1e-9)) / 20 : interval20(0.5, d.aspd, 3), ni = interval20(1.6, d.aspd, 3);
      const hits = Math.floor(15 / si);

      return { normalDPS: (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni,
        skillDPS: (applyRes(sk * d.dmgMult) + arcExtra(1, sk)) * hits / 15, ni, nh: hits,
        initSP: SV(33, 40) + 11, costSP: 80, dur: 15, atk, regen: 1 + 0.02 * (TRN && !s._ver ? Math.floor((leyL + arcL) / 2) : leyL + arcL) };
    },
    formula: ['面板 = 713 × (1 + 攻击类盟约% + 炎息14% + 作战能力：莱塔尼亚/奥术每层 +1%)；火山技能 +85% 攻（加算）',
      '火山技力：4 级 33/80、7 级 40/80，初始技力另加天赋「乱火」部署随机 7~15（按均值 11）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，普攻 1 段、火山 1 段；技力回复 1 + 0.02×(莱塔尼亚+奥术)/秒'] },
  { id: 'v', name: '维伊', color: '#ff7b9c', use: ['us', ...GEN, 'sira', 'arc'],
    defaultOn: ['us'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atkBase = (VER['维伊'] ? VER['维伊'][s._ver ? 'elite' : 'init'].atk : 1405) * (1 + d.atkBonus + 0.10);
      const usL = ((s._on && s._on.us) ? s.us : 0) * (TRN && !s._ver ? 0.5 : 1);
      const dot = 540;

      const arcDot = arcOnly(1, atkBase);
      let st = 0, t = 0, dmg = 0, n = 0, k = 0;
      while (t < 28 && n++ < 300) {
        k++;
        const a = atkBase * (1 + SV(0.09, 0.11) * st);
        dmg += applyRes(a * d.dmgMult) + arcExtra(1, a); st = Math.min(st + 1, SV(8, 9));
        t += interval20(2.5, d.aspd + (s._ver ? 30 : 0) + SV(6, 7) * st + usL, 3);
      }
      const ni = interval20(3.0, d.aspd + (s._ver ? 30 : 0) + usL, 3);
      return { normalDPS: (applyRes(atkBase * d.dmgMult) + arcExtra(1, atkBase)) / ni + dot + arcDot, skillDPS: dmg / 28 + dot + arcDot, initSP: SV(4, 6), costSP: SV(36, 34), dur: 28, atk: atkBase,
        ni, dphN: applyRes(atkBase * d.dmgMult) + arcExtra(1, atkBase), dphS: dmg / Math.max(1, k) };
    },
    formula: ['面板 = 1405 × (1 + 攻击类盟约% + 转置10%)',
      '技能 Lv7：间隔 2.5s，每次攻击 +11% 攻 / +7 攻速（最多 9 层），28s；战争技艺 DoT 90/s×6 层（默认常开）；作战能力：乌萨斯每层 +1 攻速',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；直伤 1 段/次 + DoT 每秒 1 段（不随层数增加）'] },
  { id: 'c', name: '火陈', color: '#ff6b6b', use: ['yan', ...GEN, 'arc'],
    defaultOn: ['yan'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['赤刃明霄陈'] ? VER['赤刃明霄陈'][s._ver ? 'elite' : 'init'].atk : 596) * (1 + d.atkBonus + 0.13);
      const si = interval20(1.25, d.aspd + 13 + 8 + 60, 4);
      const ni = interval20(1.25, d.aspd + 13 + 8, 4);
      const weak = (x) => Math.max(applyDef(x), applyRes(x));
      const hits = Math.floor(20 / si);

      const perAttack = weak(atk * SV(1.65, 1.80) * 3 * d.dmgMult);

      return { normalDPS: (weak(atk * d.dmgMult) + arcExtra(1, atk)) / ni,
        skillDPS: (perAttack + arcExtra(3, atk)) * hits / 20,
        initSP: 15, costSP: 28, dur: 20, atk, ni, nh: hits };
    },
    formula: ['面板 = 723 × (1 + 攻击类盟约% + 形意洞照13%)',
      '弱点伤害：自动取物理/法术较高者；军师的手段 18s、攻速+60、3 段×170%；剑气 5.5×攻击',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能每次攻击 3 段'] },
  { id: 'l', name: '逻各斯', color: '#71aaff', use: ['vis', 'arc', ...GEN],
    defaultOn: ['vis', 'arc'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const arcL = (s._on && s._on.arc) ? s.arc : 0;
      const visL = (s._on && s._on.vis) ? s.vis : 0;
      const atk = (VER['逻各斯'] ? VER['逻各斯'][s._ver ? 'elite' : 'init'].atk : 791) * (1 + d.atkBonus);
      const trait = (TRN && !s._ver ? 1 : 2) * Math.floor((visL + arcL) / 3);
      const si = interval20(1.6, d.aspd + trait, 3);
      const evo = s._ver ? 0.4 * 0.65 * 2 : 0.4 * 0.60 * 1;
      const hits = Math.floor(30 / si);
      if (HWEB3 && s._ver) {
        const P = 0.68, sAtk = atk + (VER['逻各斯'] ? VER['逻各斯'].elite.atk : 791) * 2.2;
        const one = a => applyRes((a + 165) * d.dmgMult) + P * applyRes(0.65 * a * d.dmgMult) + arcExtra(1, a) * (1 + P);
        return { normalDPS: one(atk) / si, skillDPS: one(sAtk) * hits / 30,
          initSP: SV(9, 18), costSP: 45, dur: 30, atk, regen: 1 + 1 / si, ni: si, nh: hits };
      }

      return { normalDPS: (applyRes((atk + 165 + evo * atk) * d.dmgMult) + arcExtra(1, atk)) / si,
        skillDPS: (applyRes(((atk + (VER['逻各斯'] ? VER['逻各斯'][s._ver ? 'elite' : 'init'].atk : 791) * SV(1.6, 2.2)) * (1 + evo) + 165) * d.dmgMult) + arcExtra(1, atk)) * hits / 30,
        initSP: SV(9, 18), costSP: 45, dur: 30, atk, regen: 1 + (s._ver ? 1 / si : 0), ni: si, nh: hits };
    },
    formula: ['面板 = 791 × (1 + 攻击类盟约%)；延异视阈 攻击力 +160%（4级）/+220%（7级），与攻击类盟约同括号',
      '攻速 = 2×floor((远见+奥术)/3) + 灵巧（远见的攻速只有逻各斯吃，其他人只吃给钱）；殂魂具辞 +165；天赋额外法伤：初始 40%×60%×1 个目标、精锐（Y 模组 3 级）40%×65%×2 个目标；Y 模组每次攻击 +1 技力（精锐）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，普攻 1 段、技能 1 段'] },
  { id: 'zh', name: '烛煌', color: '#ff9f43', ownBreak: s => !!s._x.burst,
    use: ['yan', 'vic', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['yan', 'vic'],
    swift: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const on = !!s._x.burst;
      _resCut = on ? 20 : 0;
      const atk = (VER['烛煌'] ? VER['烛煌'][s._ver ? 'elite' : 'init'].atk : 779) * (1 + d.atkBonus + (on && s._ver ? 0.10 : 0));
      const brk = (on && s._ver) ? 1.10 : 1;
      const ni = interval20(1.6, d.aspd, 3);
      const burstDPS = on ? (atk * SV(3.50, 4.20) + 7000) / 10 : 0;
      const skAtk = atk + (VER['烛煌'] ? VER['烛煌'][s._ver ? 'elite' : 'init'].atk : 779) * SV(0.70, 0.85);
      const ssi = interval20(0.3, d.aspd, 3);

      const arcSegs = on ? 2 : 1;

      const perShot = applyRes(skAtk * brk * d.dmgMult) + (on ? skAtk * SV(0.60, 0.70) : 0);
      return { normalDPS: (applyRes(atk * brk * d.dmgMult) + arcExtra(arcSegs, atk)) / ni + burstDPS,
        skillDPS: (perShot + arcExtra(arcSegs, skAtk)) / ssi + burstDPS, initSP: SV(13, 16), costSP: SV(37, 34), dur: Math.ceil(ssi * SV(18, 21)), atk,
        dphN: applyRes(atk * brk * d.dmgMult) + arcExtra(arcSegs, atk), dphS: perShot + arcExtra(arcSegs, skAtk) };
    },
    formula: ['面板 = 779 × (1 + 攻击类盟约% + 熔点引爆10%)；技能3 攻击力 +70%（4级）/+85%（7级），同一括号相加',
      '技能3：间隔 -1.3（1.6→0.3s）、18/21 发；爆条时额外 60%/70% 元素、每 10s 一次天赋 350%（初始）/420%（精锐）攻 + 7000 元素；精锐 X 模组：爆条后 +10% 攻、对爆发中敌人伤害 ×1.1',
      '灼燃爆条：10 秒内敌方法抗 -20（直接加算）、立即 7000 元素伤害；爆条期间烛煌法伤部分吃这 -20',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；主攻 1 段，爆条时元素 70% 再 1 段（共 2 段）',
      '天生迅捷干员：技能结束概率回技力默认生效（页面不显示迅捷勾选框）'] },
  { id: 'qb', name: '仇白', color: '#9be15d',
    use: ['yan', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['yan'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['仇白'] ? VER['仇白'][s._ver ? 'elite' : 'init'].atk : 778) * (1 + d.atkBonus);
      const ni = interval20(1.3, d.aspd, 3);
      const bound = !!s._x.bound;
      const phys = applyDef(atk * d.dmgMult);
      const arts = applyRes(atk * ((s._ver ? 0.10 : 0) + (bound ? 0.40 : 0)) * d.dmgMult);
      const normalDPS = (phys + arts) / ni;

      const arcHits = 4 * 1 + 2;
      const extra = applyRes(atk * SV(2.10, 2.40) * d.dmgMult) + arcExtra(arcHits, atk);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 5, dur: 0, atk, regen: 1 / ni, ni };
    },
    formula: ['面板 = 778 × (1 + 攻击类盟约%)',
      '普攻：物理 100% + 模组附加 10%（预计算，不触发奥术）+ 入隙 40%（束缚/停顿）；留羽：每 5 次攻击触发 240% 法伤（攻击回复）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；一轮 6 段（4 次普攻×1 段 + 留羽 2 段；模组 10% 附加不触发）'] },
  { id: 'pp', name: '佩佩', color: '#ff8fab',
    use: ['yan', 'sargon', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['sargon'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['佩佩'] ? VER['佩佩'][s._ver ? 'elite' : 'init'].atk : 1307) * (1 + d.atkBonus + 0.16);
      const ni = interval20(1.8, d.aspd, 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const si = interval20(2.0, d.aspd, 3);
      let t = 0, dmg = 0, n = 0, k = 0;
      while (t < 40 && n++ < 200) {
        k++;
        const stacks = Math.min(4, n);
        const atkNow = atk + (VER['佩佩'] ? VER['佩佩'][s._ver ? 'elite' : 'init'].atk : 1307) * (SV(1.50, 1.80) + SV(0.13, 0.16) * stacks);
        const a = atkNow * (s._ver && s._x.splash ? 1.15 : 1);
        dmg += applyDef(a * d.dmgMult) + arcExtra(1, atkNow);
        t += si;
      }
      return { normalDPS, skillDPS: dmg / 40, initSP: SV(30, 32), costSP: SV(57, 51), dur: 40, atk, ni, dphS: dmg / Math.max(1, k) };
    },
    formula: ['面板 = 1307 × (1 + 攻击类盟约% + 弥漫莲香16%)',
      '技能：40s、攻击力 +150%/+180%、每次攻击再 +13%/+16%（最多 4 层），都与攻击类盟约同括号相加；萨尔贡按钮给 +300 攻速',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，1 段/次攻击'] },
  { id: 'zy', name: '真言', color: '#a0e7e5', ownBreak: () => true,
    use: ['sargon', 'assault', 'precise', 'ling', 'she', 'arc'],
    defaultOn: ['sargon'],
    auto: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['真言'] ? VER['真言'][s._ver ? 'elite' : 'init'].atk : 818) * (1 + (TRN && !s._ver ? 0.01 : 0.02) * Math.floor(s.sargon / 5) + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);

      const perCast = SV(2.30, 2.75) * atk;
      const neuroPerCast = SV(0.15, 0.20) * perCast;
      const castsToBurst = 2000 / neuroPerCast;
      const castSec = 3 * ni;
      const burstSec = Math.max(10, castsToBurst * castSec);

      const burstDPS = (6000 + atk * SV(1.50, 1.60)) / burstSec + arcExtra(1, atk) / burstSec;
      const normalDPS = (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni + burstDPS;
      const extra = applyRes(atk * SV(2.30, 2.75) * d.dmgMult) + arcExtra(1, atk);
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 0, costSP: 3, dur: 0, atk, regen: 1 / ni, ni, dphN: applyRes(atk * d.dmgMult) + arcExtra(1, atk) };
    },
    formula: ['面板 = 818 × (1 + 攻击类盟约% + 2%×floor(萨尔贡/5))',
      '共鸣溃缩：每 3 次攻击 275% 法伤；神经损伤 = 技能伤害 20%，累计 2000 爆条 → 6000 元素 + 160% 元素（真实）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能 275% 1 段 + 160% 元素 1 段'] },
  { id: 'sn', name: '圣聆初雪', color: '#c8b6ff',
    use: ['she', 'assault', 'precise', 'ling', 'arc'],
    defaultOn: ['she'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['圣聆初雪'] ? VER['圣聆初雪'][s._ver ? 'elite' : 'init'].atk : 931) * (1 + d.atkBonus + SV(0.35, 0.70));
      const si = interval20(2.0, d.aspd + 30, 3);
      const hits = Math.floor(35 / si);
      const mult = (s._ver && s._x.crowd) ? 1.15 : 1.0;
      const hit = applyRes(atk * SV(1.80, 2.10) * mult * d.dmgMult);

      return { normalDPS: 0, skillDPS: (hit + arcExtra(1, atk)) * hits / 35, initSP: SV(30, 35), costSP: SV(56, 53), dur: 35, atk, nh: hits };
    },
    formula: ['面板 = 931 × (1 + 攻击类盟约% + 技能70%)；技能伤害 × 谢拉格增伤',
      '阵术士：非技能期不攻击（真空期 0）；技能 35s、+30 攻速、每次 210% 法伤、无视 10 法抗；敌人越多最高 +15%',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)，1 段/次攻击'] },
  { id: 'kx', name: '空弦', color: '#8ecae6',
    use: ['precise', 'assault', 'ling', 'she', 'yan', 'us', 'arc'],
    defaultOn: ['precise'],
    skills: [{ id: 1, label: 'S1 箭矢·散逸' }, { id: 3, label: 'S3 箭矢·暴风' }], skillDef: 1,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['空弦'] ? VER['空弦'][s._ver ? 'elite' : 'init'].atk : 569) * (1 + d.atkBonus);
      const ni = interval20(1.0, d.aspd + 8, 3);

      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const ld = s._ver ? 1 / 2.5 : 1 / 3;
      if (s._sk !== 3) {

        const per = applyDef(atk * SV(1.85, 2.00) * d.dmgMult) + arcExtra(1, atk);
        return { normalDPS, skillDPS: per / ni, initSP: 0, costSP: 4, dur: ni, atk, regen: 1 / ni + ld, auto: true, full: true, tag: 's1', ni, nh: 1 };
      }
      const sAtk = atk + (VER['空弦'] ? VER['空弦'][s._ver ? 'elite' : 'init'].atk : 569) * SV(0.10, 0.15);
      const hit = applyDef(sAtk * d.dmgMult) * 3;
      const hits = Math.floor(20 / ni);
      return { normalDPS, skillDPS: (hit + arcExtra(3, sAtk)) * hits / 20, initSP: 15, costSP: SV(37, 34), dur: 20, atk, regen: 1 / ni + ld, ni, nh: hits };
    },
    formula: ['面板 = 562 × (1 + 攻击类盟约%)',
      '默认 S1「箭矢·散逸」：攻击回复/自动、消耗 4，下次攻击 185%/200%（只算主目标）',
      '速射手：地面敌人 +8 攻速；S3（攻击回复）20s、+15% 攻、3 连击、2 目标；兰登战术 每 3s（普通）/ 2.5s（精锐）+1 技力（两个技能都算）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能 3 连击 3 段'] },
  { id: 'tl', name: '塔露拉', color: '#ff6b35',
    use: ['us', 'precise', 'ling', 'she', 'yan', 'arc'],
    defaultOn: ['us'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atkP = (VER['塔露拉'] ? VER['塔露拉'][s._ver ? 'elite' : 'init'].atk : 914) * (1 + d.atkBonus);
      const atk = (VER['塔露拉'] ? VER['塔露拉'][s._ver ? 'elite' : 'init'].atk : 914) * (1 + d.atkBonus + SV(1.08, 1.20));

      let rage = 0;
      for (let t = 0; t < 36; t += 0.5) rage += 1 + 0.15 * Math.min(6, Math.floor(t / 0.5)) / 6;
      rage /= 72;

      const waves = Math.floor(18 / 2.67) + Math.floor(18 / 2.0);
      const _pw = SV(1.30, 1.75);
      const perWave = atk * (_pw + 2 * _pw * 0.15) * rage;

      const arcPerWave = arcExtra(3, atk);

      const _w1 = atk * _pw * rage * d.dmgMult, _w2 = _w1 * 0.15;
      const waveArts = CAP ? capHit(applyRes0(_w1)) + 2 * capHit(applyRes0(_w2)) + arcPerWave : applyRes(perWave * d.dmgMult) + arcPerWave;
      const waveTrue = CAP ? capHit(_w1) + 2 * capHit(_w2) + arcPerWave : perWave * d.dmgMult + arcPerWave;

      const tick = applyRes(atk * 0.12 * d.dmgMult) * rage + arcExtra(1, atk);

      let coverage = 0, total = 0, tickDPS = 0;
      for (let i = 0; i < 6; i++) {
        total = waves * (waveArts * (1 - coverage) + waveTrue * coverage);
        tickDPS = (tick / 0.3) * coverage;
        const accum = 0.11 * (total / 36 + tickDPS);
        const burstInterval = Math.max(10, accum > 0 ? 2000 / accum : Infinity);
        coverage = Math.min(1, 8 / burstInterval);
      }

      return { normalDPS: 0, skillDPS: total / 36 + tickDPS, initSP: 38, costSP: 45, dur: 36, atk: atkP };
    },
    formula: ['面板 = 914 × (1 + 攻击类盟约% + 技能 108%（4级）/120%（7级）)',
      '技能 36s：停手引导，每 2.67s 一波簇火；前 18s 普通、后 18s 过载（间隔缩短至 2s）',
      '同一波 3 个火球同时命中：1 个按 175% 结算，另外 2 个各 15%（175%×15%），每波独立；目标处于灼燃损伤爆发期间时改为元素伤害（真伤）',
      '怒火：停手后每 0.5s +1 层（上限 6 层），法术/元素伤害 ×(1 + 15%×层数/6)；S3 全程停手，36s 平均 ×1.143，簇火与足迹都吃',
      '⚠️ 默认按「打巨型 Boss：同一波 3 个火球全中、足迹 1 格持续受击（爆发后 5s 铺设 + 3s 持续，共 8s）」计算，非技能期不计伤害',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；每波簇火 3 段、足迹每 tick 1 段'] },
  { id: 'll', name: '荒芜拉普兰德', color: '#c77dff',
    use: ['sira', 'precise', 'ling', 'she', 'yan', 'arc'],
    defaultOn: ['sira'],
    skills: [{ id: 2, label: 'S2 逐猎狂飙' }, { id: 3, label: 'S3 终幕·浩劫' }], skillDef: 2,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['荒芜拉普兰德'] ? VER['荒芜拉普兰德'][s._ver ? 'elite' : 'init'].atk : 392) * (1 + d.atkBonus);
      const ni = interval20(1.3, d.aspd, 3);
      const cap = 1.21;
      const s3 = s._sk === 3;

      const normalDPS = (applyRes(atk * 1.10 * d.dmgMult) + arcExtra(1, atk)) / ni;

      const drones = (s3 ? 3 : 4) + 1;
      const bonus = s3 ? SV(0.45, 0.60) : SV(0.60, 0.80);
      const sAtk = atk + (VER['荒芜拉普兰德'] ? VER['荒芜拉普兰德'][s._ver ? 'elite' : 'init'].atk : 392) * bonus;
      const dphS = (CAP ? drones * capHit(applyRes0(sAtk * cap * d.dmgMult)) : applyRes(sAtk * cap * drones * d.dmgMult)) + arcExtra(drones, sAtk);
      let skillDPS = dphS / ni;
      if (s3) skillDPS += applyRes(atk * 1.00 * d.dmgMult);
      const s6 = 0;
      if (!s3 && (typeof process !== 'undefined') && process.env && process.env.WS_LAPP === '1') {
        const LB = s._ver ? 419 : 343, atkL = LB * (1 + d.atkBonus), sAtkL = atkL + LB * bonus;
        const sp = Math.min(600, 100 + d.aspd + (s._ver ? 10 : 0)) / 100, OT = [2.1, 4.0, 4.1, 4.7, 6.4, 6.3];
        const ox = Math.min(5, Math.max(0, sp - 1)), oi = Math.min(4, Math.floor(ox)), hOff = OT[oi] + (OT[oi + 1] - OT[oi]) * (ox - oi), hIn = 4.4 * sp;
        const nL = hOff * (applyRes(atkL * 1.09 * d.dmgMult) + arcExtra(1, atkL));
        const kL = hIn * ((CAP ? capHit(applyRes0(sAtkL * 1.18 * d.dmgMult)) : applyRes(sAtkL * 1.18 * d.dmgMult)) + arcExtra(1, sAtkL));
        return { normalDPS: nL, skillDPS: kL, initSP: SV(6, 12) + 5, costSP: 28, dur: SV(15, 18), atk: atkL, ni, dphS };
      }
      return { normalDPS: normalDPS + s6, skillDPS: skillDPS + s6,
        initSP: s3 ? 38 : SV(6, 12), costSP: s3 ? SV(69, 63) : 28, dur: s3 ? 40 : SV(15, 18), atk, ni, dphS };
    },
    formula: ['面板 = 392 × (1 + 攻击类盟约%)',
      '驭械术师：操作浮游单元造成法术伤害，**攻击同一敌人时伤害提升，最高 110% 攻击力**；每次攻击按 1.3s 间隔结算',
      '天赋「头狼」：每 20s 依次获得 伤害上限+10%（110%→121%）/ 沉默 / 数量+1；此处**上限 +10% 与数量 +1 均默认计入**',
      '技能2「逐猎狂飙」（默认）：单元 +3（总 4）、+60%（4级）/+80%（7级）攻、持续 15/18s',
      '技能3「终幕·浩劫」（勾选）：单元 +2（总 3）、+45%/+60% 攻、持续 40s，且单元周围每秒 100% 攻击力法伤（不叠加）',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 1 段、技能每个单元 1 段'] },
  { id: 'ws', name: '\u7ef4\u4ec0\u6234\u5c14', color: '#d0bfff',
    use: ['fang', 'precise', 'ling', 'she', 'yan', 'us', 'arc'],
    defaultOn: ['precise'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const WM = HWEB2 && s._ver;
      const WB0 = (VER['维什戴尔'] ? VER['维什戴尔'][s._ver ? 'elite' : 'init'].atk : 767) + (WM ? 52 : 0), WG = 1.15, WA = WM ? 5 : 0;
      const atk = WB0 * WG * (1 + d.atkBonus);
      const SG = HWEB2 ? (s._ver ? 3 : 2) : 3, BM = HWEB2 ? 1.60 / WG : 1.50;
      const ni = interval20(2.1, d.aspd + WA, 3);
      const si = interval20(SV(1.6, 1.4), d.aspd + WA, 3);

      const atkOf = (a, main, segs) => {

        const mainDmg = applyDef(a * main * d.dmgMult);
        const aft = applyDef(a * main / 2 * d.dmgMult) * (segs - 1);

        const boom = applyDef(a * BM * d.dmgMult) * 0.15 * (segs - 1);
        return mainDmg + aft + boom + arcExtra(segs, a) + arcExtra((segs - 1) * 0.15, a);
      };
      const normalDPS = atkOf(atk, 1.0, SG) / ni;
      const sAtk = atk + WB0 * WG * SV(0.16, 0.25);
      const half = Math.floor(12.5 / si);
      const hits = Math.floor(25 / si);
      const total = atkOf(sAtk, 1.0, SG) * half
        + atkOf(sAtk, SV(0.65, 0.70), SG) * 4 * Math.max(0, hits - half);
      return { normalDPS, skillDPS: total / 25, initSP: 15, costSP: 29, dur: 25, atk, ni, dphS: total / Math.max(1, hits) };
    },
    formula: ['面板 = 767 × 1.15（好礼）× (1 + 攻击类盟约%)',
      '\u6295\u63b7\u624b\uff1a3 \u6bb5\uff08100%+50%+50%\uff09\uff1b\u6280\u80fd 25s\uff1a+25% \u653b\u3001\u95f4\u9694\u7f29\u77ed\uff08\u6682\u6309 1.4s\uff09\uff0c\u8fc7\u8f7d\u540e\u6539\u4e3a 70% x 4 \u8fde\u53d1',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；普攻 3 段、过载每击 3 段、残影爆炸同样吃奥术'] },
  { id: 'xh', name: '雪猎', color: '#9ad0ff', use: ['she', 'precise', ...GEN],
    defaultOn: ['she'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['雪猎'] ? VER['雪猎'][s._ver ? 'elite' : 'init'].atk : 912) * (1 + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / (ni + (HWEB3 ? 1.65 : 0));

      const cast = applyDef(atk * SV(1.60, 1.80) * d.dmgMult) * 2 + applyDef(atk * SV(1.50, 1.80) * d.dmgMult) + arcExtra(2, atk);
      const extra = cast;
      return { normalDPS, skillDPS: normalDPS, extra, initSP: 7, costSP: SV(20, 14), dur: 0, atk, regen: 1, ni };
    },
    formula: ['面板 = 912 × (1 + 攻击类盟约%)（精锐 1101，可把层数当量自行折算）',
      '平A：1 段；技能「风雪连弩」：180% × 2 连击（对非移动 210%）+ 裂云兽 180% 物理（开技能时触发），技力 7/20（4级）、7/14（7级）；手动技能两次释放至少隔 2.2 秒；立即打出、不占攻击时间，伤害直接叠加在普攻之上',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)；平A 1 段、技能 2 段'] },
  { id: 'vn', name: '维娜·维多利亚', color: '#ffd166', use: ['vic', ...GEN],
    defaultOn: ['vic'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const allies = 3;
      const b0 = VER['维娜·维多利亚'] ? VER['维娜·维多利亚'][s._ver ? 'elite' : 'init'].atk : 726;
      let atk = b0 * (1 + d.atkBonus + 0.05 * allies);

      const ni = interval20(1.25, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk + b0 * SV(1.45, 1.60);
      const si = interval20(1.00, d.aspd, 3);
      const hits = Math.floor(25 / si);
      const skillDPS = (sAtk * d.dmgMult + arcExtra(1, sAtk)) * hits / 25;
      return { normalDPS, skillDPS, initSP: SV(25, 30), costSP: SV(65, 60), dur: 25, atk, ni, nh: hits };
    },
    formula: ['面板 = 601（初始）/ 726（精锐）× (1 + 攻击类盟约% + 5%×范围内友方数，默认 3 人)',
      'S3「俱以我之名」：25s、+145%（4级）/+160%（7级）攻、间隔 -0.25、伤害变真实（不吃护甲/法抗，吃增伤区）；技力 25/65（4级）、30/60（7级）',
      '天赋「诸王的叹息」：范围内每名友方 +5% 攻（精锐 2）；6 维多利亚需勾选并携带装备',
      '奥术：每段独立附加 攻击力×(20%+0.4%/层)'] },
  { id: 'oj', name: '奥尔佳', color: '#d4a017', use: ['us', 'ling', ...GEN, 'arc'],
    defaultOn: ['us'],
    overlap: true,
    auto: true,
    extras: [{ id: 'ojfar', label: 'X 模组：Boss 不由奥尔佳阻挡（攻击力 ×1.3，仅精锐）' }, { id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    defaultX: ['ojfar'],
    compute(s, d) {
      const atk = (VER['奥尔佳'] ? VER['奥尔佳'][s._ver ? 'elite' : 'init'].atk : 563) * (1 + d.atkBonus) * (s._ver && s._x.ojfar ? 1.30 : 1);
      const ni = interval20(1.05, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const per = atk * SV(1.25, 1.45) * 2;
      const skillDPS = (applyDef(per * d.dmgMult) + arcExtra(2, atk)) / ni;
      return { normalDPS, skillDPS, initSP: 0, costSP: 4, dur: ni, atk, ni, nh: 1 };
    },
    formula: ['面板 = 563（初始）/ 660（精锐）× (1 + 攻击类盟约%) × X 模组 1.3（精锐，攻击未被自己阻挡的敌人）',
      'S1「交叉施压」（攻击回复）：每 4 次攻击强化一次，造成 2 段 125%（4级）/145%（7级）物理伤害',
      '（攻击回复：4 次攻击触发一次强化；迅捷满层时充能 1 次攻击即可再触发 → 连续强化击）',
      '天赋（获得时）给两件乌萨斯呼吸器，不参与 DPS 计算'] },
  { id: 'hj', name: '黑键', color: '#7b68ee', use: ['ley', 'precise', ...GEN, 'arc'],
    defaultOn: ['ley'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['黑键'] ? VER['黑键'][s._ver ? 'elite' : 'init'].atk : 1247) * (1 + d.atkBonus);
      const ni = interval20(3.0, d.aspd, 3);
      const normalDPS = (applyRes(atk * d.dmgMult) + arcExtra(1, atk)) / ni;

      const per = atk * SV(0.35, 0.40);
      const si = interval20(0.6, d.aspd, 3);
      const hits = Math.floor(5 / si);
      return { normalDPS, skillDPS: (applyRes(per * d.dmgMult) + arcExtra(1, atk)) * hits / 5,
        initSP: 5, costSP: SV(22, 19), dur: 5, atk, ni, nh: hits };
    },
    formula: ['面板 = 1247（初始）/ 1525（精锐）× (1 + 攻击类盟约%)',
      'S1「渐快急板」：攻击间隔 ×0.2（3.0→0.6 秒），每次攻击 35%（4级）/40%（7级）法术伤害，持续 5 秒',
      '天赋：攻击范围内每击倒 1 名敌人，莱塔尼亚/精准 +2 层（每回合至多 16 层）'] },
  { id: 'hx', name: '鸿雪', color: '#ff9ea8', use: ['sargon', 'precise', ...GEN, 'arc'],
    defaultOn: ['sargon'],
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const atk = (VER['鸿雪'] ? VER['鸿雪'][s._ver ? 'elite' : 'init'].atk : 818) * (1 + d.atkBonus);
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atk * d.dmgMult) + arcExtra(1, atk)) / ni;
      const sAtk = atk * SV(1.55, 1.70);
      const si = interval20(1.0, d.aspd, 3);
      const hits = Math.floor(SV(26, 27) / si);
      return { normalDPS, skillDPS: (applyDef(sAtk * d.dmgMult) + arcExtra(1, sAtk)) * hits / SV(26, 27),
        initSP: SV(17, 19), costSP: SV(42, 39), dur: SV(26, 27), atk, ni, nh: hits };
    },
    formula: ['面板 = 818（初始）/ 966（精锐）× (1 + 攻击类盟约%)',
      'S3「锐笔速写」：攻击间隔 −0.6（1.6→1.0s），每次攻击 155%（4级）/170%（7级），持续 26/27 秒',
      '天赋：每次开启技能使萨尔贡/精准 +8 层（每回合至多 32 层）'] },
  { id: 'bp', name: '暴躁铁皮', color: '#9aa5b1', use: ['fang', ...GEN, 'arc'],
    defaultOn: ['fang'],
    slots: true,
    extras: [{ id: 'kaz6', label: '6 卡西米尔（攻击附带 55% 真伤）' }, { id: 'sira6', label: '6 叙拉古（异常每秒真伤 1400+12×层；隐匿期攻击 3% 概率 5000+50×层 真伤）' }, { id: 'vic6', label: '6 维多利亚（每件装备 +40% 攻）' }],
    compute(s, d) {
      const trait = s._ver ? 1.20 : 0.60;
      const b0 = (VER['暴躁铁皮'] ? VER['暴躁铁皮'][s._ver ? 'elite' : 'init'].atk : 760);

      const atkP = b0 * (1 + trait) * (1 + d.atkBonus);
      const atk = b0 * (1 + trait) * (1 + d.atkBonus + SV(1.60, 1.90));
      const ni = interval20(1.6, d.aspd, 3);
      const normalDPS = (applyDef(atkP * d.dmgMult) + arcExtra(1, atkP)) / ni;
      const sAtk = atk;
      const si = interval20(1.0, d.aspd, 3);
      const hits = Math.floor(20 / si);

      return { normalDPS, skillDPS: (applyDef(sAtk * d.dmgMult) + arcExtra(1, sAtk)) * hits / 20,
        initSP: SV(5, 10), costSP: SV(21, 18), dur: 20, atk: atkP, regen: 1 / ni, ni, nh: hits };
    },
    formula: ['面板 = 760（初始）/ 903（精锐）× (1 + 天赋 60%/120% + 攻击类盟约%)',
      'S1「大丑的愤怒」（攻击回复，技力 5/21（4级）、10/18（7级），1 次攻击 1 点）：攻击间隔 −0.6（1.6→1.0s）、攻击力 +160%（4级）/+190%（7级），持续 20 秒',
      '协防干员：普通 120% 伤害，精锐 140%（上方勾选框控制）',
      '装备栏：普通 4 个、精锐 6 个'] }
];
if (HWEB) WEB_OPS.forEach(w => { const o = OPS.find(x => x.id === w.id); if (o) Object.assign(o, w); });
if (HWEB) { const _ll = OPS.find(x => x.id === 'll'); _ll.extras = (_ll.extras || []).concat([{ id: 'lls3', label: '3 技能（兼容旧调用）' }]); }

const BOSSES = [
  { name: '第14轮 · 假想敌：胄', hp: 15760000, def: 1000, res: 25 },
  { name: '第14轮 · 假想敌：铳', hp: 9000000, def: 1100, res: 60 },
  { name: '第14轮 · 假想敌：管', hp: 16800000, def: 700, res: 50 },
  { name: '第14轮 · 盐风主教昆图斯', hp: 17480000, def: 500, res: 40 },
  { name: '第14轮 · 阿利斯泰尔，帝国余晖', hp: 14800000, def: 1030, res: 20 },
  { name: '第14轮 · “萨米的意志”', hp: 16160000, def: 500, res: 35 },
  { name: '第14轮 · 假想敌：械', hp: 13300000, def: 600, res: 30 },
  { name: '第14轮 · 假想敌：茧', hp: 16600000, def: 800, res: 30 },
  { name: '第14轮 · 假想敌：鳍', hp: 8400000, def: 600, res: 30 },
  { name: '第14轮 · 矩兽', hp: 7800000, def: 1000, res: 10 },
  { name: '第15轮 · 假想敌：胄', hp: 27360000, def: 1200, res: 30 },
  { name: '第15轮 · 假想敌：铳', hp: 23920000, def: 1100, res: 60 },
  { name: '第15轮 · 假想敌：管', hp: 28880000, def: 700, res: 50 },
  { name: '第15轮 · 假想敌：械', hp: 20900000, def: 600, res: 30 },
  { name: '第15轮 · 假想敌：茧', hp: 31540000, def: 800, res: 30 },
  { name: '第15轮 · 假想敌：鳍', hp: 24700000, def: 600, res: 30 }
];
function initBossSelect() {
  const sel = byId('boss');
  sel.innerHTML = '<option value="-1">自定义</option>' +
    BOSSES.map((b, i) => '<option value="' + i + '">' + b.name + '</option>').join('');
  sel.value = '-1';
  sel.onchange = () => {
    const i = Number(sel.value);
    if (!(i >= 0) || !BOSSES[i]) return;
    byId('enemy-hp').value = BOSSES[i].hp;
    byId('enemy-def').value = BOSSES[i].def;
    byId('enemy-res').value = BOSSES[i].res;
    refreshAll();
  };
}

function orderedKeys(op) {
  const out = [];
  const push = k => { if (k && COV[k] && out.indexOf(k) < 0) out.push(k); };
  (op.defaultOn || []).forEach(push);
  ['precise', 'ling', 'arc', 'swift'].forEach(push);
  KEYS.forEach(push);
  return out;
}

const state = {};
OPS.forEach(op => { const st = state[op.id] = { x: {}, on: {}, swift: !!op.swift, L: {} }; KEYS.forEach(k => { st.on[k] = false; st.L[k] = 0; }); (op.extras || []).forEach(e => st.x[e.id] = false); });
var runCase = function (c) {
  const op = OPS.find(o => o.name === c.name || o.id === c.id); if (!op) return null;
  const st = state[op.id];
  KEYS.forEach(k => { st.on[k] = !!(c.on && c.on[k]); st.L[k] = (c.L && c.L[k]) || 0; });
  (op.extras || []).forEach(e => st.x[e.id] = !!(c.x && c.x[e.id]));
  (op.defaultX || []).forEach(id => { if (!(c.x && id in c.x)) st.x[id] = true; });
  st.ver = c.elite ? 1 : 0;
  st.swift = !!op.swift || !!c.sw;
  ['eq','eq2','eq3','eq4','eq5','eq6'].forEach(k => { st[k] = 0; st[k+'Adv'] = false; });
  (c.eq || []).forEach((q, i) => { const k = ['eq','eq2','eq3','eq4','eq5','eq6'][i]; if (k) { st[k] = q[0]; st[k+'Adv'] = !!q[1]; } });
  const g = c.g || {};
  derive.sx = c.sx || null;
  ['p3','a3','j2','j5','a50','cmode'].forEach(k => { document.getElementById(k).checked = !!g[k]; });
  let tot = 0;
  for (const b of c.bosses) { document.getElementById('enemy-def').value = b.def; document.getElementById('enemy-res').value = b.res; tot += calc(op).cyc; }
  return tot / c.bosses.length;
}
function derive(op) {
  derive.eqProc = null; derive.eqBone = null;
  const st = state[op.id];
  let atkBonus = 0, dmgMult = 1, aspd = 0;
  KEYS.forEach(k => {
    const c = COV[k]; if (!c) return;
    const l = st.L[k];
    if (!st.on[k]) return;

    if (c.atk) atkBonus += c.atk(l);
    if (c.mult) dmgMult *= c.mult(l);
    if (c.aspd) aspd += c.aspd(l);
  });
  if (st.on.fang) dmgMult *= (st.ver ? 1.40 : 1.20);
  if (st.x.vic6 && st.on.vic) {
    const vk = ['eq', 'eq2', 'eq3', 'eq4', 'eq5', 'eq6'];
    const vn = op.slots ? (st.ver ? 6 : 4) : 2;
    vk.slice(0, vn).forEach(k => { if (st[k] > 0) atkBonus += st[k + 'Adv'] ? 0.80 : 0.40; });
  }
  if (byId('j2').checked) atkBonus += 0.30;
  if (derive.sx) { atkBonus += derive.sx.atk || 0; aspd += derive.sx.aspd || 0; }
  if (byId('a50').checked) aspd += 50;

  const EQK = ['eq', 'eq2', 'eq3', 'eq4', 'eq5', 'eq6'];
  const eqN = op.slots ? (st.ver ? 6 : 4) : 2;
  EQK.slice(0, eqN).map(k => [st[k], st[k + 'Adv']]).forEach(([idx, adv]) => {
    const eq = EQUIPS[idx - 1];
    if (!eq) return;
    const e = adv ? eq.adv : eq.base;
    if (e.atk) atkBonus += e.atk;
    if (e.aspd) aspd += e.aspd;
    if (e.mult) dmgMult *= e.mult;
    if (e.stack) aspd += e.stack.per * e.stack.max;
    if (e.roll) dmgMult *= 1 + e.roll.p * (e.roll.mult - 1);
    if (e.far) dmgMult *= 1 + e.far.mult;
    if (e.bone) { derive.eqBone = e.bone; }
    if (e.proc) {
      derive.eqProc = derive.eqProc || { p: 0, mult: 0 };
      derive.eqProc = { p: e.proc.p, mult: e.proc.mult };
    }
    if (e.regen) aspd += 0;
  });
  derive.eqRegen = EQK.slice(0, eqN).map(k => [st[k], st[k + 'Adv']]).reduce((sum, [idx, adv]) => {
    const eq = EQUIPS[idx - 1]; if (!eq) return sum;
    const e = adv ? eq.adv : eq.base;
    return sum + (e.regen || 0);
  }, 0);
  return { atkBonus, dmgMult, aspd };
}

function cycleOf(op, r) {
  const st = state[op.id];

  const swL = st.L.swift, swP = Math.min(1, 0.20 + 0.0035 * swL);
  const costMul = byId('j5').checked ? 0.7 : 1;
  const costNow = r.costSP * costMul;
  const Rmax = (st.swift ? 12 : 0) + (swL >= 40 ? 15 : 0);

  const quick = st.swift || st.on.swift;
  const refund = quick ? swP * Math.min(Math.max(0, costNow - (r.full ? 0 : 1)), Rmax) : 0;
  let cyc = cycle120(r.normalDPS, r.skillDPS, r.initSP, costNow, r.dur, r.regen || 1, refund, r.extra, op.overlap, HWEB ? ((op.auto || r.auto) ? 0 : MIN_CYCLE) : 0);
  if (r.minCyc > 0 && costNow > 0 && !r.dur) {
    const need = Math.max(0, costNow - refund) / (r.regen || 1);
    cyc = r.normalDPS + (r.extra || 0) / Math.max(need, r.minCyc);
    if (r.extraE !== undefined && need <= r.minCyc) cyc = (r.normalDPS * r.minCyc + r.extraE) / (r.niChain || r.minCyc);
  }

  if (!op.auto && !r.auto && (costNow > 0) && cyc < MIN_CYCLE) {
    const need = Math.max(MIN_CYCLE - r.dur, 0);
    cyc = (r.normalDPS * need + r.skillDPS * Math.min(r.dur, MIN_CYCLE)) / MIN_CYCLE;
  }
  if (r.alt) {
    const a = r.alt, ca = a.costSP * costMul, rf = quick ? swP * Math.min(Math.max(0, ca - 1), Rmax) : 0;
    const c2 = cycle120(a.normalDPS, a.skillDPS, a.initSP, ca, a.dur, a.regen || 1, rf, a.extra, false);
    if (c2 > cyc) cyc = c2;
  }
  if (HWEB) {
    const rg = r.regen || 1, nd = Math.max(0, costNow - refund) / rg; let T = 0;
    if (costNow > 0) T = (r.minCyc > 0 && !r.dur) ? Math.max(nd, r.minCyc) : op.overlap ? Math.max(nd, r.dur || 0) : Math.max(nd + (r.dur || 0), (op.auto || r.auto) ? 0 : MIN_CYCLE);
    cycleOf.last = { T: T, t0: costNow > 0 ? Math.max(0, costNow - (r.initSP || 0)) / rg : 0 };
  }
  return { cyc: cyc, swP: swP, costMul: costMul };
}

if (HWEB) VER['暴躁铁皮'] = {"init":{"atk":716,"iv":1.6},"elite":{"atk":851,"iv":1.6}};
const BASE_IV = { m: 1.2, b: 1.0, x: 1.6, v: 3.0, c: 1.25, l: 1.6, e: 0.78, zh: 1.6, qb: 1.3, pp: 1.8, zy: 1.6, sn: 2.0, kx: 1.0, tl: 1.2, ll: 1.3, ws: 2.1, mf: 1.6 };
function iberiaDot(op, d, r) {
  if (typeof process !== 'undefined' && process.env && process.env.WS_NODOT === '1') return 0;
  const st = state[op.id];
  if (!st.on.iberia) return 0;
  const iv = (HWEB && r.ni) ? r.ni : interval20(BASE_IV[op.id] || 1, d.aspd, 3);
  const stacks = Math.max(1, Math.min(10, Math.floor(10 / iv + 1e-9)));
  const i6 = (st.x && st.x.i6) ? 2 : 1;
  return applyRes(stacks * (0.11 + 0.0006 * st.L.iberia) * r.atk * i6);
}

function calcW(op) {
  const st = state[op.id];
  const d = derive(op);
  const env = (typeof process !== 'undefined' && process.env) || {};
  const sk = op.id === 'kx' ? (env.KX_SK === '3' ? 3 : 1) : op.id === 'll' ? (st.x.lls3 ? 3 : 2) : (op.skillDef || 0);
  const s = Object.assign({}, st.L, { _x: st.x, _on: st.on, _ver: st.ver ? 1 : 0, _sk: sk, _m: {} });
  window._ver = s._ver ? 1 : 0;
  _resCut = 0;
  setArcR(st);
  _dmgM = d.dmgMult;
  _boneM = derive.eqBone ? derive.eqBone.times * derive.eqBone.mult : 0 + BONE_X;
  const r = op.compute(s, d);
  const dot = iberiaDot(op, d, r);
  if (dot > 0) {
    if (r.normalDPS > 0) r.normalDPS += dot;
    r.skillDPS += dot;
  }

  const _vName = op.name === '火陈' ? '赤刃明霄陈' : op.name;
  const _iv = r.ni || interval20((VER[_vName] && VER[_vName].elite.iv) || BASE_IV[op.id] || 1.2, d.aspd, 3);
  const _ivS = (r.dur > 0 && r.nh > 0) ? r.dur / r.nh : _iv;
  const _hasN = r.normalDPS > 0;
  if (st.x.sira6 && st.on.sira) {
    if (V311) { if (_hasN) r.normalDPS += SIRA6(st.L.sira, _iv); r.skillDPS += SIRA6(st.L.sira, _ivS); }
    else { const v = SIRA6(st.L.sira, _iv); r.normalDPS += v; r.skillDPS += v; }
  }
  if (st.x.kaz6 && st.on.kaz && r.atk) {
    const add = KAZ6 * r.atk * d.dmgMult;
    if (_hasN) r.normalDPS += add / _iv; r.skillDPS += add / _ivS;
  }
  if (derive.eqProc && r.atk) {
    const add = derive.eqProc.p * derive.eqProc.mult * r.atk * d.dmgMult;
    if (_hasN) r.normalDPS += add / _iv; r.skillDPS += add / _ivS;
  }

  const atkRec = op.gen ? (op._sk >= 0 && op.gen.sk[op._sk] && op.gen.sk[op._sk].rec !== 'a')
    : (['b', 'qb', 'zy', 'kx', 'oj', 'bp'].indexOf(op.id) >= 0 || r.tag === 's1');
  if (derive.eqRegen && !atkRec) { r.regen = (r.regen || 1) + derive.eqRegen; }
  _boneM = 0;
  return Object.assign({ r: r }, cycleOf(op, r));
}

function calc(op) {
  if (HWEB) return calcW(op);
  const st = state[op.id];
  const d = derive(op);
  const s = Object.assign({}, st.L, { _x: st.x, _on: st.on, _ver: st.ver ? 1 : 0 });
  window._ver = s._ver ? 1 : 0;
  _resCut = 0;
  setArcR(st);
  _dmgM = d.dmgMult;
  const r = op.compute(s, d);
  const dot = iberiaDot(op, d, r);
  if (dot > 0) {
    if (r.normalDPS > 0) r.normalDPS += dot;
    r.skillDPS += dot;
  }

  const _iv = interval20(BASE_IV[op.id] || 1.2, d.aspd, 3);
  if (st.x.sira6 && st.on.sira) {
    const v = SIRA6(st.L.sira, _iv);
    r.normalDPS += v; r.skillDPS += v;
  }
  if (st.x.kaz6 && st.on.kaz && r.atk) {
    const add = KAZ6 * r.atk * d.dmgMult / _iv;
    r.normalDPS += add; r.skillDPS += add;
  }

  if (derive.eqBone && r.atk) {
    const seg = (SEGS[op.id] || [1, 1])[r.dur > 0 ? 1 : 0];
    const add = applyRes(seg * derive.eqBone.times * derive.eqBone.mult * r.atk * d.dmgMult) / _iv;
    r.normalDPS += add; r.skillDPS += add;
  }

  if (derive.eqProc && r.atk) {
    const add = derive.eqProc.p * derive.eqProc.mult * r.atk * d.dmgMult / _iv;
    r.normalDPS += add; r.skillDPS += add;
  }

  if (derive.eqRegen) { r.regen = (r.regen || 1) + derive.eqRegen; }
  return Object.assign({ r: r }, cycleOf(op, r));
}

const GEN_K = {c:'c',i:'i',t:'t',A:'A',S:'S',v:'v',M:'M',V:'V',m:'m',h:'h',y:'y',e:'e',E:'E',n:'n',s:'s',p:'p',I:'I',k:'k',x:'x'};
const GEN_D = {c:0,i:0,t:0,A:0,S:0,v:0,M:1,V:0,m:1,h:1,y:0,e:0,E:0,n:0,s:0,p:0,I:0,k:1,x:0};
function genDec(str) { if (!str) return null; const o = Object.assign({}, GEN_D); const re = /([A-Za-z])(-?[\d.]+)/g; let m; while ((m = re.exec(str))) o[m[1]] = Number(m[2]); return o; }
const GEN_TY = { 1: 'a', 2: 't', 3: 'p' };
function genDmg(atk, typ) { return typ === 'a' ? applyRes(atk * _dmgM) : typ === 't' ? capHit(atk * _dmgM) : applyDef(atk * _dmgM); }
const GEN_OPS = [];
require('fs').readFileSync(__dirname + '/gen_ops.txt', 'utf8').split('\n').filter(Boolean).forEach((line, k) => {
  if (HWEB3 && line.startsWith('阿米娅|')) line = '阿米娅|医疗|a|0|100|1|425|1.6|530|1.6|a1:c70i25t50S45:c70i30t50S60;a1:c28i5t32:c25i10t32';
  if (HWEB3 && line.startsWith('缪尔赛思|')) line = line.replace(/h2/g, '');
  const a = line.split('|');
  const g = { j: a[1], typ: a[2], heal: a[3] === '1' && a[1] === '医疗', tm: Number(a[4]) / 100, th: Number(a[5]), An: +a[6], ivn: +a[7], Ae: +a[8], ive: +a[9],
    sk: a[10].split(';').map(x => { const [h, p4, p7] = x.split(':'); return { rec: h[0], man: h[1] === '1', l4: genDec(p4), l7: genDec(p7) }; }) };
  const id = 'g' + k;
  const op = { id, name: a[0], gen: g, use: KEYS.slice(), extras: [{ id: 'kaz6' }, { id: 'sira6' }, { id: 'vic6' }], _sk: -1,
    compute(s, d) {
      const el = s._ver; const A = el ? g.Ae : g.An; const iv0 = el ? g.ive : g.ivn;
      const _tr = TRAIT311(a[0], s, el);
      const atk = A * (1 + d.atkBonus + _tr); const AMF = (HWEB3 && a[0] === '阿米娅') ? 0.35 : 0;
      let ni = Math.max(AMF, interval20(iv0, d.aspd, 3));
      if (R12 && a[0] === '锏' && 100 + d.aspd >= 600) ni = Math.max(ni, 0.30);
      const normal = g.heal ? 0 : (genDmg(atk * g.tm, g.typ) * g.th + arcExtra(g.th, atk)) / ni;
      const sk = g.sk[op._sk]; const L = sk ? (el ? (sk.l7 || sk.l4) : (sk.l4 || sk.l7)) : null;
      if (HWEB3 && a[0] === '阿米娅' && op._sk === 1) {
        const t0 = Math.max(0, L.c - L.i), T = 120, up = el ? 0.25 : 0.20, sc = el ? 1.70 : 1.55;
        const atk2 = A * (1 + d.atkBonus + _tr + up);
        const pre = (genDmg(atk, 'a') + arcExtra(1, atk)) / ni, mid = (genDmg(atk2, 't') + arcExtra(1, atk2)) / ni, post = (genDmg(atk, 't') + arcExtra(1, atk)) / ni;
        const tm = Math.max(0, Math.min(L.t, T - t0)), tp = Math.max(0, T - t0 - L.t);
        const avg = (pre * Math.min(t0, T) + (t0 < T ? genDmg(atk * sc, 'a') + arcExtra(1, atk) : 0) + mid * tm + post * tp) / T;
        return { normalDPS: avg, skillDPS: avg, initSP: 0, costSP: 0, dur: 0, atk };
      }
      if (HWEB3 && a[0] === '遥') { const z = normal * 0.001; return { normalDPS: z, skillDPS: z, initSP: 0, costSP: 0, dur: 0, atk }; }
      if (HWEB3 && a[0] === '魔王') {
        const T = 120, t0 = el ? 15 : 25; let on = 0; for (let t = t0; t < T; t += 70) on += Math.min(35, T - t);
        const avg = (genDmg(atk * 2.6, 't') + arcExtra(1, atk)) / 1.1 * on / T;
        return { normalDPS: avg, skillDPS: avg, initSP: 0, costSP: 0, dur: 0, atk };
      }
      const flat = { normalDPS: normal, skillDPS: normal, initSP: 0, costSP: 0, dur: 0, atk };
      if (!L) return flat;
      const regen = sk.rec === 'a' ? 1 : sk.rec === 't' ? 1 / ni : sk.rec === 'h' ? 0.4 : 0;
      const satk = A * (1 + d.atkBonus + _tr + L.A / 100);
      if (L.I > 0 && !L.t && !L.p) {
        if (!regen || !L.c) return flat;
        const ity = GEN_TY[L.y] || g.typ; if (g.heal && !L.y) return flat;
        const LI = L.I;
        let ext = genDmg(satk * LI / 100 * g.tm, ity) * L.k + arcExtra(Math.ceil(L.k), satk);
        if (L.e) ext += genDmg(satk * L.e / 100, GEN_TY[L.E] || 'p');
        if (L.x) ext -= genDmg(atk * g.tm, g.typ) * g.th;

        const gf = !(typeof process !== 'undefined' && process.env && process.env.GEN_FULL === '0');
        if (R12 && a[0] === '斥罪' && op._sk === 0) {

          const extN = genDmg(satk * LI / 100, 'a') + arcExtra(1, satk);
          const extE = genDmg(satk * 2 * LI / 100, 'a') + genDmg(satk * LI / 100, 'p') - genDmg(atk * g.tm, g.typ) * g.th + arcExtra(1, satk);
          return { normalDPS: normal, skillDPS: normal, extra: Math.max(0, extN), extraE: Math.max(0, extE), niChain: (100 + d.aspd >= 600) ? 0.275 : ni, initSP: L.i, costSP: L.c, dur: 0, atk, regen, full: gf, minCyc: gf ? ni : 0 };
        }
        return { normalDPS: normal, skillDPS: normal, extra: Math.max(0, ext), initSP: L.i, costSP: L.c, dur: 0, atk, regen, full: gf, minCyc: gf ? ni : 0 };
      }
      const siv = Math.max(AMF, L.V ? interval20(L.V, d.aspd + L.S, 3) : interval20(Math.max(0.1, (iv0 + L.v) * L.M), d.aspd + L.S, 3));
      const sty = GEN_TY[L.y] || g.typ;
      let sd = 0;
      if (!L.s && !(g.heal && !L.y)) sd = (genDmg(satk * g.tm * L.m, sty) * L.h * g.th + (L.e ? genDmg(satk * L.e / 100, GEN_TY[L.E] || 'p') : 0) + arcExtra(L.h * g.th + (L.e ? 1 : 0), satk)) / siv;
      if (L.p || (sk.rec === 'p' && !L.c)) return { normalDPS: sd, skillDPS: sd, initSP: 0, costSP: 0, dur: 0, atk: satk };
      if (!regen || !L.c || !L.t) return flat;
      return { normalDPS: L.n ? 0 : normal, skillDPS: sd, initSP: L.i, costSP: L.c, dur: L.t, atk: satk, regen };
    } };
  BASE_IV[id] = g.ive;
  OPS.push(op); GEN_OPS.push(op);
  state[id] = { x: { kaz6: false, sira6: false, vic6: false }, on: {}, swift: false, L: {} }; KEYS.forEach(kk => { state[id].on[kk] = false; state[id].L[kk] = 0; });
});
const GEN_FORCE = { '霍尔海雅': 0 };
const _runCase0 = runCase;
runCase = function (c) {
  const op = OPS.find(o => o.name === c.name || o.id === c.id); if (!op || !op.gen) { const v0 = _runCase0(c); runCase.lastCyc = cycleOf.last; return v0; }
  let best = 0, bi = -1;
  const fk = GEN_FORCE[op.name];
  for (let i = -1; i < op.gen.sk.length; i++) { if (fk !== undefined && i !== fk) continue; if (HWEB3 && op.name === '遥' && i === 2) continue;    op._sk = i; op.auto = i >= 0 ? !op.gen.sk[i].man : true; const v = _runCase0(c); if (v > best) { best = v; bi = i; runCase.lastCyc = cycleOf.last; } }
  op._sk = -1; runCase.lastSkill = bi; return best;
};

OPS.find(o=>o.id==="zh").extras.push({id:"burst"});
return{run:c=>runCase(c),last:()=>runCase.lastCyc,resCut:v=>{RESCUT=v},bone:n=>{BONE_X=n*.25},names:()=>OPS.map(o=>o.name)};})();
