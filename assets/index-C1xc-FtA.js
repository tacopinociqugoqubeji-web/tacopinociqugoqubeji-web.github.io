(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const w=[{id:"math",name:"数学",glyph:"∑",book:"选择性必修二",edition:"人教A版 · 示例章节",color:"#2458d8",soft:"#e9efff",progress:64,exam:"约 32 分",summary:"把数列与导数串成一条线：先看规律，再理解变化率，最后落到函数性质与综合题。",chapters:[{id:"math-c1",number:"01",title:"数列的概念与表示",subtitle:"通项公式与前 n 项和",progress:76,points:["数列的项与通项公式","由前 n 项和求通项","递推关系初步","数列的单调性与最值"],formula:"aₙ = Sₙ − Sₙ₋₁（n ≥ 2）",caution:"使用 aₙ = Sₙ − Sₙ₋₁ 时，别漏掉对 n = 1 的单独检验。"},{id:"math-c2",number:"02",title:"等差数列",subtitle:"通项、求和与性质",progress:68,points:["等差数列的通项公式","等差中项","前 n 项和公式","片段和的性质"],formula:"Sₙ = n(a₁ + aₙ) ÷ 2",caution:"已知 Sₙ 求最值时，先判断公差正负，再看二次函数对称轴。"},{id:"math-c3",number:"03",title:"等比数列",subtitle:"公比、求和与分类讨论",progress:58,points:["等比数列的通项","等比中项","等比数列的前 n 项和","q = 1 的特殊情况"],formula:"Sₙ = a₁(1 − qⁿ) ÷ (1 − q)，q ≠ 1",caution:"求和前先看公比 q 是否等于 1，这是最高频的分类讨论点。"},{id:"math-c4",number:"04",title:"导数的概念与运算",subtitle:"平均变化率到瞬时变化率",progress:54,points:["导数的几何意义","基本初等函数的导数","四则运算求导法则","复合函数求导"],formula:"f′(x₀) = 曲线在 x = x₀ 处的切线斜率",caution:"“在点 P 处的切线”与“过点 P 的切线”不是同一个问题。"},{id:"math-c5",number:"05",title:"导数在研究函数中的应用",subtitle:"单调性、极值与最值",progress:49,points:["导数与函数单调性","极值点与极值","闭区间上的最值","恒成立与参数问题"],formula:"f′(x) > 0 ⇒ f(x) 在该区间单调递增",caution:"导数为零不一定是极值点，要结合导数变号判断。"}],questions:[{id:"math-q1",chapterId:"math-c2",chapter:"等差数列",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 数列",prompt:"已知等差数列 {aₙ} 中，a₁ = 2，a₄ = 11，则该数列的第 6 项 a₆ 为多少？",options:["14","16","17","20"],correct:2,analysis:"设公差为 d。由 a₄ = a₁ + 3d，得 11 = 2 + 3d，所以 d = 3。于是 a₆ = a₁ + 5d = 2 + 5 × 3 = 17。",trap:"先由已知项求公差，再求目标项；不要直接把项数差当成 4。"},{id:"math-q2",chapterId:"math-c4",chapter:"导数及其应用",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修二 · 导数",prompt:"已知函数 f(x) = x³ − 3x，则曲线 y = f(x) 在 x = 2 处的切线斜率为多少？",options:["6","9","12","15"],correct:1,analysis:"求导得 f′(x) = 3x² − 3。代入 x = 2，得到 f′(2) = 3 × 2² − 3 = 9。导数在 x = 2 处的值就是该点切线的斜率。",trap:"切线斜率是导数值，不需要再代入原函数求纵坐标。"},{id:"math-q3",chapterId:"math-c3",chapter:"等比数列",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 数列",prompt:"在各项均为正数的等比数列 {aₙ} 中，a₁ = 1，a₃ = 4，则 a₅ 等于多少？",options:["8","12","16","32"],correct:2,analysis:"设公比为 q，则 a₃ = a₁q²，即 4 = q²。因为各项均为正数，所以 q = 2。因此 a₅ = a₁q⁴ = 1 × 2⁴ = 16。",trap:"也可以用等比中项：a₃² = a₂a₄，或直接利用 a₅ = a₃q²。"}]},{id:"physics",name:"物理",glyph:"φ",book:"选择性必修二",edition:"人教版 · 示例章节",color:"#e05e42",soft:"#fff0eb",progress:51,exam:"约 30 分",summary:"围绕“场与电路”建立模型：先判断受力与方向，再用定律定量计算，最后回到能量与周期。",chapters:[{id:"physics-c1",number:"01",title:"安培力与洛伦兹力",subtitle:"磁场对电流与运动电荷的作用",progress:62,points:["安培力的方向与大小","左手定则","洛伦兹力","带电粒子在匀强磁场中的运动"],formula:"F = BIL sin θ；f = qvB sin θ",caution:"左手定则判断安培力、右手定则判断感应电流，方向题先写清“谁的手”。"},{id:"physics-c2",number:"02",title:"电磁感应",subtitle:"磁通量变化与感应电流",progress:56,points:["磁通量及其变化","法拉第电磁感应定律","楞次定律","导体棒切割磁感线"],formula:"E = nΔΦ/Δt；E = BLv（垂直切割）",caution:"用楞次定律时按“原磁场方向—磁通量增减—感应磁场方向—感应电流方向”逐步判断。"},{id:"physics-c3",number:"03",title:"交变电流",subtitle:"峰值、有效值与周期频率",progress:48,points:["正弦式交变电流","峰值与有效值","周期与频率","理想变压器"],formula:"U有效 = U峰值 ÷ √2；f = 1/T",caution:"电表示数、额定值和计算电功通常使用有效值，只有电容器耐压看峰值。"},{id:"physics-c4",number:"04",title:"电磁振荡与电磁波",subtitle:"LC 振荡与电磁波谱",progress:42,points:["LC 振荡电路","振荡周期与频率","麦克斯韦电磁场理论","电磁波谱"],formula:"T = 2π√(LC)",caution:"区分电磁振荡的能量转化与电磁波的传播条件。"},{id:"physics-c5",number:"05",title:"传感器",subtitle:"把物理量转成电信号",progress:39,points:["光敏电阻","热敏电阻","电阻式传感器","传感器电路分析"],formula:"敏感元件 → 转换元件 → 转换电路",caution:"先找敏感元件的阻值随哪个物理量变化，再看它在电路中的分压关系。"}],questions:[{id:"physics-q1",chapterId:"physics-c1",chapter:"安培力与洛伦兹力",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 磁场",prompt:"一根长为 0.2 m 的直导线垂直放入匀强磁场中，导线中的电流为 2 A，磁感应强度为 0.5 T，则导线所受安培力大小为多少？",options:["0.1 N","0.2 N","0.4 N","0 N"],correct:1,analysis:"导线与磁场垂直，安培力 F = BIL = 0.5 × 2 × 0.2 = 0.2 N，方向由左手定则判断。",trap:"公式 F = BIL 只在导线与磁场垂直时直接成立；若平行则安培力为零。"},{id:"physics-q2",chapterId:"physics-c2",chapter:"电磁感应",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修二 · 电磁感应",prompt:"一个 100 匝的线圈处于磁场中，若穿过每匝线圈的磁通量均匀变化，且磁通量的变化率为 0.02 Wb/s，不考虑其他损耗，线圈中产生的感应电动势为多少？",options:["0.2 V","2 V","20 V","200 V"],correct:1,analysis:"由法拉第电磁感应定律，E = nΔΦ/Δt = 100 × 0.02 V = 2 V。注意磁通量的变化率已经给出了单匝的变化情况。",trap:"匝数 n 要乘在磁通量变化率上；单位 Wb/s 等价于 V。"},{id:"physics-q3",chapterId:"physics-c3",chapter:"交变电流",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 交变电流",prompt:"某正弦式交变电压的瞬时值表达式为 u = 220√2 sin(100πt) V，则该电压的有效值和频率分别是多少？",options:["220 V，50 Hz","220√2 V，50 Hz","220 V，100 Hz","311 V，100π Hz"],correct:0,analysis:"正弦式交变电流的有效值 U = U峰值 ÷ √2 = 220√2 ÷ √2 = 220 V。角频率 ω = 100π rad/s，所以 f = ω/(2π) = 50 Hz。",trap:"表达式中的 √2 是峰值系数，角频率 ω 还要除以 2π 才是频率。"}]},{id:"chemistry",name:"化学",glyph:"H",book:"必修三",edition:"按学校进度 · 示例单元",color:"#25836d",soft:"#e6f4ef",progress:43,exam:"约 24 分",summary:"用“结构决定性质、性质决定用途”的线索连接元素、能量与有机基础，并强化实验表达。",chapters:[{id:"chemistry-c1",number:"01",title:"物质结构与元素周期律",subtitle:"位置、结构、性质三者联动",progress:58,points:["原子结构与核外电子排布","元素周期表的结构","元素周期律","化学键与分子结构"],formula:"同周期从左到右：金属性减弱，非金属性增强",caution:"比较微粒半径先看电子层数，再看核电荷数，最后看最外层电子数。"},{id:"chemistry-c2",number:"02",title:"化学反应与能量",subtitle:"化学键、热量与电能",progress:47,points:["吸热反应与放热反应","反应热与键能","原电池工作原理","电极反应式"],formula:"ΔH = 反应物键能总和 − 生成物键能总和",caution:"原电池中电子只走外电路，溶液中靠离子定向移动导电。"},{id:"chemistry-c3",number:"03",title:"化学反应速率与限度",subtitle:"快慢、催化剂与平衡",progress:39,points:["反应速率的表示","影响速率的因素","催化剂与活化能","可逆反应与化学平衡"],formula:"v = Δc ÷ Δt",caution:"催化剂降低正、逆反应活化能，但不改变反应的 ΔH。"},{id:"chemistry-c4",number:"04",title:"有机化合物基础",subtitle:"官能团决定性质",progress:32,points:["烃的分类与结构","官能团与性质","取代、加成与聚合","有机实验基础"],formula:"结构决定性质，官能团是反应发生时的主要“部位”",caution:"做题时先圈出官能团，再判断可能发生的反应类型。"}],questions:[{id:"chemistry-q1",chapterId:"chemistry-c1",chapter:"元素周期律",type:"单项选择题",level:"基础巩固",difficulty:1,source:"必修三 · 物质结构",prompt:"下列关于元素周期律的递变规律中，正确的是哪一项？",options:["同周期从左到右，原子半径逐渐增大","同主族从上到下，金属性逐渐减弱","同周期从左到右，非金属性逐渐增强","同主族从上到下，电负性逐渐增强"],correct:2,analysis:"同一周期从左到右，核电荷数增大、电子层数不变，原子半径逐渐减小，非金属性逐渐增强；同一主族从上到下，电子层数增多，金属性增强、电负性减弱。",trap:"把“周期律”拆成横向和纵向两张表来记，比死记整句更稳。"},{id:"chemistry-q2",chapterId:"chemistry-c2",chapter:"化学反应与能量",type:"单项选择题",level:"能力提升",difficulty:2,source:"必修三 · 原电池",prompt:"将锌片和铜片用导线连接后，同时插入稀硫酸中构成原电池。下列说法正确的是哪一项？",options:["铜片是负极","电子由铜片经导线流向锌片","锌电极发生氧化反应","溶液中 H⁺ 向锌电极移动"],correct:2,analysis:"锌比铜活泼，锌作负极，失电子发生氧化反应：Zn − 2e⁻ = Zn²⁺。电子由锌片经外电路流向铜片；铜片上 H⁺ 得电子生成氢气，所以 H⁺ 向铜电极移动。",trap:"先判断活动性，再确定正负极、电子流向和离子移动方向。"},{id:"chemistry-q3",chapterId:"chemistry-c3",chapter:"化学反应速率",type:"单项选择题",level:"基础巩固",difficulty:1,source:"必修三 · 反应速率",prompt:"向过氧化氢分解反应中加入少量二氧化锰，反应速率明显加快。其主要原因是什么？",options:["提高了反应的活化能","降低了反应的活化能","增大了反应的 ΔH","使过氧化氢的浓度增大"],correct:1,analysis:"二氧化锰在此反应中作催化剂，能改变反应路径、降低反应所需活化能，使更多分子成为活化分子，从而加快反应速率；它不改变反应的 ΔH。",trap:"催化剂参与反应但反应前后质量和化学性质不变，宏观上不改变反应热。"}]},{id:"biology",name:"生物",glyph:"DNA",book:"选择性必修一",edition:"人教版 · 稳态与调节",color:"#8a6a25",soft:"#f8efd7",progress:57,exam:"约 22 分",summary:"用“结构—信号—调节—稳态”的主线理解人体与植物，把零散名词放回调节过程。",chapters:[{id:"biology-c1",number:"01",title:"人体的内环境与稳态",subtitle:"细胞生活的液体环境",progress:72,points:["体液的组成","内环境的成分与理化性质","内环境是细胞与外界交换的媒介","稳态及其调节机制"],formula:"血浆 ⇄ 组织液 → 淋巴液 → 血浆",caution:"消化道、呼吸道、膀胱等与外界相通的腔道不属于内环境。"},{id:"biology-c2",number:"02",title:"神经调节",subtitle:"兴奋的产生、传导与传递",progress:63,points:["神经元与反射弧","静息电位与动作电位","兴奋在神经纤维上的传导","突触传递"],formula:"静息电位：K⁺ 外流；动作电位：Na⁺ 内流",caution:"兴奋在突触处只能单向传递，因为神经递质只由突触前膜释放。"},{id:"biology-c3",number:"03",title:"体液调节",subtitle:"激素、分级调节与反馈",progress:55,points:["激素调节的特点","血糖平衡调节","甲状腺激素的分级调节","体温与水盐平衡"],formula:"下丘脑 → 垂体 → 甲状腺 → 甲状腺激素（负反馈）",caution:"分级调节和负反馈要一起画成闭环，否则容易记反“促进”和“抑制”。"},{id:"biology-c4",number:"04",title:"免疫调节",subtitle:"三道防线与特异性免疫",progress:49,points:["免疫系统的组成","非特异性免疫","体液免疫与细胞免疫","免疫失调与疫苗"],formula:"B 细胞 → 浆细胞 → 抗体；细胞毒性 T 细胞 → 靶细胞裂解",caution:"浆细胞不能识别抗原，但能分泌抗体；抗体本身不直接消灭抗原。"},{id:"biology-c5",number:"05",title:"植物生命活动的调节",subtitle:"生长素及其他植物激素",progress:44,points:["生长素的发现与运输","生长素的生理作用","其他植物激素","环境因素参与调节"],formula:"低浓度促进、高浓度抑制（具体还要看器官与敏感度）",caution:"生长素“两重性”要同时写浓度、器官和促进/抑制，不能只背四个字。"}],questions:[{id:"biology-q1",chapterId:"biology-c1",chapter:"内环境与稳态",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修一 · 稳态",prompt:"下列物质中，属于人体内环境组成成分的是哪一项？",options:["血浆蛋白","胃蛋白酶","尿液","细胞呼吸酶"],correct:0,analysis:"血浆蛋白存在于血浆中，血浆属于内环境。胃蛋白酶在消化道中，尿液在膀胱中，细胞呼吸酶在细胞内，它们都不属于内环境的组成成分。",trap:"判断内环境成分时，先看它是否位于血浆、组织液或淋巴液中。"},{id:"biology-q2",chapterId:"biology-c2",chapter:"神经调节",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修一 · 神经调节",prompt:"关于神经纤维上静息电位和动作电位的形成，下列说法正确的是哪一项？",options:["静息电位主要与 Na⁺ 内流有关","动作电位主要与 K⁺ 外流有关","静息电位主要由 K⁺ 外流形成","动作电位峰值只由细胞外 Na⁺ 浓度决定，与 K⁺ 无关"],correct:2,analysis:"神经细胞静息时膜主要对 K⁺ 有通透性，K⁺ 外流使膜外正电位高于膜内，形成静息电位；受到刺激时 Na⁺ 通道开放，Na⁺ 内流形成动作电位。",trap:"记住“静息靠钾出，动作靠钠进”，再结合浓度梯度理解。"},{id:"biology-q3",chapterId:"biology-c4",chapter:"免疫调节",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修一 · 免疫调节",prompt:"在体液免疫过程中，能够大量合成并分泌抗体的是哪种细胞？",options:["辅助性 T 细胞","B 细胞","浆细胞","记忆 B 细胞"],correct:2,analysis:"B 细胞受到抗原刺激后，在辅助性 T 细胞等的作用下增殖分化为浆细胞和记忆 B 细胞；浆细胞负责合成并分泌抗体。",trap:"注意区分“识别抗原的 B 细胞”和“分泌抗体的浆细胞”，两者功能不同。"}]},{id:"english",name:"英语",glyph:"Aa",book:"高考高频题",edition:"教材未定 · 按题型组织",color:"#7153b8",soft:"#f0ebfb",progress:38,exam:"按题型积累",summary:"不依赖单一教材，以高考高频题型为骨架：先拆句子，再找证据，最后把错因收进可复用的方法卡。",chapters:[{id:"english-c1",number:"01",title:"阅读理解 · 细节题",subtitle:"回文定位与同义转换",progress:52,points:["题干关键词定位","原文同义替换","干扰项常见设错","段落作用题"],formula:"题干定位 → 原文证据 → 同义匹配 → 排除绝对项",caution:"原文出现过某个词，不代表含该词的选项就是答案，要看逻辑关系是否一致。"},{id:"english-c2",number:"02",title:"语法填空 · 动词",subtitle:"谓语还是非谓语，先看句子结构",progress:46,points:["主谓一致","时态与语态","非谓语动词","情态动词与虚拟语气"],formula:"先找谓语，再判成分，最后看时态、语态和主谓一致",caution:"空格所在句已有谓语时，先考虑非谓语形式，不要见动词就填谓语。"},{id:"english-c3",number:"03",title:"七选五 · 衔接",subtitle:"代词、复现与逻辑关系",progress:41,points:["代词指代","词汇复现","转折与因果","段首与段尾句"],formula:"先读选项抓线索，再回原文看空前空后的逻辑桥",caution:"只凭“读起来顺”很容易误选，必须找到明确的指代或复现证据。"},{id:"english-c4",number:"04",title:"完形填空 · 语境",subtitle:"建立人物、情节与情感线",progress:34,points:["上下文复现","人物情感变化","动作与因果链","熟词生义"],formula:"先通读抓主线，再回填看搭配，最后通读验逻辑",caution:"第一遍不要停在生词上，先抓故事主线和情感走向。"},{id:"english-c5",number:"05",title:"读后续写 · 情节",subtitle:"从原文伏笔到两段衔接",progress:29,points:["人物与冲突梳理","首句衔接","动作—心理—对话描写","结尾主题回扣"],formula:"读懂冲突 → 接住首句 → 设计转折 → 回扣主题",caution:"续写不是另起一个故事，每段都要回应原文人物、线索和所给首句。"}],questions:[{id:"english-q1",chapterId:"english-c2",chapter:"语法填空",type:"单项选择 · 语法填空",level:"基础巩固",difficulty:1,source:"高考高频题 · 主谓一致",prompt:"The number of students who chose chemistry as their elective ___ increasing year by year. 请选择最恰当的选项。",options:["is","are","were","have"],correct:0,analysis:"句子的主语是 The number（……的数量），表示单数含义，谓语用单数；who chose chemistry as their elective 是修饰 students 的定语从句。因此填 is。",trap:"The number of + 复数名词作主语，谓语用单数；A number of + 复数名词作主语，谓语用复数。"},{id:"english-q2",chapterId:"english-c1",chapter:"阅读理解",type:"阅读理解 · 细节题",level:"能力提升",difficulty:2,source:"高考高频题 · 细节理解",prompt:"阅读短文：Every Saturday, volunteers at the Maple Street Repair Café help neighbors fix broken lamps, chairs and small machines. Instead of throwing things away, visitors learn how to give them a second life. What do volunteers mainly help visitors do?",options:["Buy new household machines.","Repair broken items instead of throwing them away.","Sell old furniture at low prices.","Collect rubbish from the neighborhood."],correct:1,analysis:"原文明确说 volunteers help neighbors fix broken lamps, chairs and small machines，并强调 Instead of throwing things away。选项 B 的 repair broken items 与 fix broken... 同义，instead of throwing them away 与原文对应。",trap:"先锁定 volunteers、help、fix 等关键词，再找同义替换；不要被原文零散词汇带偏。"},{id:"english-q3",chapterId:"english-c3",chapter:"七选五",type:"单项选择 · 七选五",level:"能力提升",difficulty:2,source:"高考高频题 · 语篇衔接",prompt:"阅读句子：Every year, millions of useful items are thrown away. ___ At a repair café, volunteers help visitors mend them and share practical skills. Which sentence best fits the blank?",options:["This is where repair cafés can help.","However, new products are often expensive.","Volunteers also prefer to work outdoors.","As a result, people should shop more carefully."],correct:0,analysis:"空前说大量仍有用的物品被丢弃，空后立刻介绍 At a repair café 中志愿者帮助修补。A 项“这正是维修咖啡馆能够发挥作用的地方”用 This 指代前一句的问题，并自然引出后一句的 repair café，衔接最紧密。",trap:"七选五要找“指代 + 复现 + 逻辑”三重证据；A 项同时回应了前文问题并复现 repair café。"}]}],G=Object.fromEntries(w.flatMap(e=>e.questions.map(t=>[t.id,{...t,subjectId:e.id}]))),S=[{id:"speak-1",tag:"主谓一致",title:"The number of…",sentence:"The number of students who join the reading club has increased steadily.",translation:"参加阅读社团的学生人数稳步增加。",tip:"the number of + 复数名词，中心词是 number，谓语动词用单数。"},{id:"speak-2",tag:"倒装句",title:"Not until…",sentence:"Not until the rain stopped did we realize how long we had been waiting.",translation:"直到雨停了，我们才意识到已经等了多久。",tip:"Not until 置于句首时，主句要用部分倒装：did we realize。"},{id:"speak-3",tag:"主语从句",title:"What matters most…",sentence:"What matters most is not how fast you read, but how well you understand.",translation:"最重要的不是你读得多快，而是你理解得多好。",tip:"What 引导主语从句，is 前是主语，not…but… 连接两个并列表语。"},{id:"speak-4",tag:"高频搭配",title:"Instead of…",sentence:"Instead of throwing useful items away, volunteers help neighbors repair them.",translation:"志愿者没有把有用的物品扔掉，而是帮助邻居修补它们。",tip:"instead of 后接动名词；help sb. do sth. 用动词原形。"},{id:"speak-5",tag:"虚拟语气",title:"If I had…",sentence:"If I had set aside ten minutes every day, I would have finished the review earlier.",translation:"如果我每天留出十分钟，我本可以更早完成复习。",tip:"与过去事实相反：从句用 had done，主句用 would have done。"}];function wt(){const t=Date.now();return[["math-q1",0,0,"第一天代公式时把 a₄ 当成了 a₅，项数差多数了一项。","2026-12-19T19:24:00.000Z",!1],["physics-q2",1,0,"只算了 ΔΦ/Δt，忘记乘线圈匝数 n。","2026-12-18T20:10:00.000Z",!1],["biology-q2",2,0,"把静息电位和动作电位的离子流动记反了。","2026-12-17T18:42:00.000Z",!1],["english-q1",3,1,"被 of 后面的复数名词干扰，主语其实是 The number。","2026-12-16T19:05:00.000Z",!1],["chemistry-q2",4,0,"没有先判断锌、铜的活动性，正负极判断错误。","2026-12-15T18:30:00.000Z",!1],["physics-q3",5,0,"把角频率 ω = 100π 直接当成了频率。","2026-12-12T17:52:00.000Z",!0],["math-q3",6,1,"漏掉了“各项均为正数”对公比符号的限制。","2026-12-10T19:18:00.000Z",!0]].map(([a,n,o,r,l,p],m)=>({id:`seed-${m+1}`,questionId:a,subjectId:G[a].subjectId,userAnswer:o,note:r,mastered:p,createdAt:n<=1?new Date(t-n*864e5).toISOString():l,updatedAt:n<=1?new Date(t-n*864e5).toISOString():l}))}function yt(){const t=Date.now();return[{daysAgo:1,subjectId:"math",questionId:"math-q2",seconds:1062},{daysAgo:1,subjectId:"english",questionId:"english-q2",seconds:728},{daysAgo:2,subjectId:"physics",questionId:"physics-q2",seconds:1284},{daysAgo:2,subjectId:"biology",questionId:"biology-q2",seconds:911},{daysAgo:3,subjectId:"math",questionId:"math-q1",seconds:1175},{daysAgo:4,subjectId:"chemistry",questionId:"chemistry-q2",seconds:1456},{daysAgo:4,subjectId:"english",questionId:"english-q1",seconds:708},{daysAgo:5,subjectId:"physics",questionId:"physics-q1",seconds:988},{daysAgo:6,subjectId:"biology",questionId:"biology-q1",seconds:832},{daysAgo:6,subjectId:"math",questionId:"math-q3",seconds:1084}].map((s,a)=>({id:`seed-session-${a+1}`,subjectId:s.subjectId,questionId:s.questionId,elapsedMs:s.seconds*1e3,finishedAt:new Date(t-s.daysAgo*864e5).toISOString()}))}const $t="modulepreload",kt=function(e){return"/"+e},Le={},St=function(t,s,a){let n=Promise.resolve();if(s&&s.length>0){let m=function(h){return Promise.all(h.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};var r=m;document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),p=l?.nonce||l?.getAttribute("nonce");n=m(s.map(h=>{if(h=kt(h),h in Le)return;Le[h]=!0;const g=h.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${v}`))return;const b=document.createElement("link");if(b.rel=g?"stylesheet":$t,g||(b.as="script"),b.crossOrigin="",b.href=h,p&&b.setAttribute("nonce",p),document.head.appendChild(b),g)return new Promise((P,O)=>{b.addEventListener("load",P),b.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(l){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=l,window.dispatchEvent(p),!p.defaultPrevented)throw l}return n.then(l=>{for(const p of l||[])p.status==="rejected"&&o(p.reason);return t().catch(o)})};function It(e={}){const{immediate:t=!1,onNeedReload:s,onNeedRefresh:a,onOfflineReady:n,onRegistered:o,onRegisteredSW:r,onRegisterError:l}=e;let p,m,h;const g=async(b=!0)=>{await m,h?.()};async function v(){if("serviceWorker"in navigator){if(p=await St(async()=>{const{Workbox:b}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:b}},[]).then(({Workbox:b})=>new b("/sw.js",{scope:"/",type:"classic"})).catch(b=>{l?.(b)}),!p)return;h=()=>{p?.messageSkipWaiting()};{let b=!1;const P=()=>{b=!0,p?.addEventListener("controlling",O=>{O.isUpdate&&(s?s():window.location.reload())}),a?.()};p.addEventListener("installed",O=>{typeof O.isUpdate>"u"?typeof O.isExternal<"u"&&O.isExternal?P():!b&&n?.():O.isUpdate||n?.()}),p.addEventListener("waiting",P)}p.register({immediate:t}).then(b=>{r?r("/sw.js",b):o?.(b)}).catch(b=>{l?.(b)})}}return m=v(),g}const Ie="changchang-study-v1",Ge=["shijie-ipad-v1"],de="changchang-install-dismissed",Ke="changchang-study-hub",Qe="changchang-state-backup",jt=2,xt="changchang-study-db",At=2,K="kv",x="photos",M="recordings",V=4,Be=1600,je=["overview","knowledge","practice","english","mistakes"],H=[.9,1,1.1,1.2],Q=["A","B","C","D","E","F"],Ce=document.querySelector("#app"),fe=document.querySelector("#toast");let re=null,Ue=null,Ye=!1,Je=!1,E=!1,W=null,B=!1,q=!1,y=null,pe=null,C=[],we=!0,ge=0,Y=[],ie=!1,ve=0,Ze=[],$=null,ue=null,xe=null,ae=0,R=null,ce=!1,se=0,L=null,U=null,me=Ut(),Et=null,ye=null,Ae=!1,Ee=navigator.onLine;const c=(e,t="")=>`<svg class="icon ${t}" aria-hidden="true"><use href="#i-${e}"></use></svg>`,k=(e="")=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");function qt(){return Object.fromEntries(w.map(e=>[e.id,e.chapters[0].id]))}function Xe(){return{view:F(),subjectId:"math",progress:Object.fromEntries(w.map(e=>[e.id,0])),answers:{},scratches:{},expanded:qt(),knowledgeQuery:"",filterSubject:"all",filterStatus:"all",timer:{running:!1,finished:!1,elapsedMs:0,startedAt:null,boundSubjectId:"math",boundQuestionId:"math-q1"},sessions:yt(),mistakes:wt(),zoomIndex:1,speakingPromptId:S[0].id,lastBackupAt:null}}function T(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function qe(e){const t=Xe();if(!T(e))return t;const s=w.map(g=>g.id),a=s.includes(e.subjectId)?e.subjectId:t.subjectId,n={...t.progress};for(const g of w){const v=Number(e.progress?.[g.id]??n[g.id]);n[g.id]=Number.isFinite(v)?Math.max(0,Math.min(g.questions.length-1,Math.floor(v))):0}const o=T(e.timer)?e.timer:{},r=s.includes(o.boundSubjectId)?o.boundSubjectId:a,l=G[o.boundQuestionId]?o.boundQuestionId:Tt(r),p=Number(o.elapsedMs),m=Number(o.startedAt),h={running:!!o.running&&Number.isFinite(m)&&m>0,finished:!!o.finished,elapsedMs:Number.isFinite(p)?Math.max(0,p):0,startedAt:Number.isFinite(m)&&m>0?m:null,boundSubjectId:r,boundQuestionId:l};return{...t,...e,view:je.includes(e.view)?e.view:t.view,subjectId:a,progress:n,answers:T(e.answers)?e.answers:t.answers,scratches:T(e.scratches)?e.scratches:t.scratches,expanded:{...t.expanded,...T(e.expanded)?e.expanded:{}},knowledgeQuery:typeof e.knowledgeQuery=="string"?e.knowledgeQuery:"",filterSubject:e.filterSubject==="all"||s.includes(e.filterSubject)?e.filterSubject:"all",filterStatus:["all","pending","mastered"].includes(e.filterStatus)?e.filterStatus:"all",timer:h,sessions:Array.isArray(e.sessions)?e.sessions.filter(T):t.sessions,mistakes:Array.isArray(e.mistakes)?e.mistakes.filter(T):t.mistakes,zoomIndex:Math.max(0,Math.min(H.length-1,Number.isFinite(Number(e.zoomIndex))?Math.round(Number(e.zoomIndex)):1)),speakingPromptId:S.some(g=>g.id===e.speakingPromptId)?e.speakingPromptId:t.speakingPromptId,lastBackupAt:typeof e.lastBackupAt=="string"?e.lastBackupAt:null}}function Tt(e){return(w.find(s=>s.id===e)||w[0]).questions[0].id}function Mt(){try{return!!(localStorage.getItem(Ie)||Ge.some(e=>localStorage.getItem(e)))}catch{return!1}}function Dt(){try{let e=localStorage.getItem(Ie);for(const t of Ge){if(e)break;e=localStorage.getItem(t)}return qe(JSON.parse(e))}catch{return Xe()}}function F(){const e=window.location.hash.replace("#","");return je.includes(e)?e:"practice"}Je=Mt();let i=Dt();f();let ze=null;function f(){try{localStorage.setItem(Ie,JSON.stringify(i))}catch{}Ye&&et()}function D(){return"indexedDB"in window?(re||(re=new Promise((e,t)=>{const s=indexedDB.open(xt,At);s.onupgradeneeded=()=>{const a=s.result;a.objectStoreNames.contains(K)||a.createObjectStore(K),a.objectStoreNames.contains(x)||a.createObjectStore(x,{keyPath:"id"}).createIndex("questionId","questionId",{unique:!1}),a.objectStoreNames.contains(M)||a.createObjectStore(M,{keyPath:"id"})},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error||new Error("Could not open IndexedDB")),s.onblocked=()=>t(new Error("IndexedDB blocked"))}).catch(e=>{throw re=null,e})),re):Promise.reject(new Error("IndexedDB unavailable"))}function he(e){return new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error||new Error("IndexedDB request failed"))})}function Z(e){return new Promise((t,s)=>{e.oncomplete=()=>t(),e.onerror=()=>s(e.error||new Error("IndexedDB transaction failed")),e.onabort=()=>s(e.error||new Error("IndexedDB transaction aborted"))})}async function Pt(){const e=await D();return(await he(e.transaction(K,"readonly").objectStore(K).get("state")))?.value||null}function et(){window.clearTimeout(Ue),Ue=window.setTimeout(async()=>{try{const t=(await D()).transaction(K,"readwrite");t.objectStore(K).put({value:i,savedAt:Date.now()},"state"),await Z(t)}catch{}},90)}async function tt(){const e=await D();return he(e.transaction(x,"readonly").objectStore(x).getAll())}async function st(e){const s=(await D()).transaction(x,"readonly").objectStore(x);return he(s.index("questionId").getAll(e))}async function Nt(e){const s=(await D()).transaction(x,"readwrite");s.objectStore(x).put(e),await Z(s)}async function Rt(e){const s=(await D()).transaction(x,"readwrite");s.objectStore(x).delete(e),await Z(s)}async function at(){const e=await D();return he(e.transaction(M,"readonly").objectStore(M).getAll())}async function Ot(e){const s=(await D()).transaction(M,"readwrite");s.objectStore(M).put(e),await Z(s)}async function Lt(e){const s=(await D()).transaction(M,"readwrite");s.objectStore(M).delete(e),await Z(s)}async function Bt(e,t){const a=(await D()).transaction([x,M],"readwrite"),n=a.objectStore(x),o=a.objectStore(M);n.clear(),o.clear();for(const r of e)n.put(r);for(const r of t)o.put(r);await Z(a)}function j(){return w.find(e=>e.id===i.subjectId)||w[0]}function I(){const e=j(),t=Math.min(i.progress[e.id]||0,e.questions.length-1);return e.questions[t]}function J(e,t=i.subjectId){const s=G[e],a=s?.subjectId||t,n=w.find(o=>o.id===a)||w[0];return{subject:n,question:s,chapter:s?.chapter||n.chapters[0].title}}function z(e){return`--subj-color:${e.color};--subj-soft:${e.soft};`}function N(e){const t=Math.max(0,Math.floor(e/1e3)),s=Math.floor(t/3600),a=Math.floor(t%3600/60),n=t%60;return s>0?`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function _(){const e=i.timer;return e.running&&e.startedAt?e.elapsedMs+(Date.now()-e.startedAt):e.elapsedMs}function X(){return i.timer.running?"running":i.timer.finished?"finished":_()>0?"paused":"idle"}function Te(){return{idle:"未开始",running:"计时中",paused:"已暂停",finished:"已记录"}[X()]}function nt(){const e=i.timer,t=e.running||_()>0,s=t?e.boundQuestionId:I().id,a=t?e.boundSubjectId:i.subjectId;return J(s,a)}function it(){return i.mistakes.filter(e=>!e.mastered).length}function $e(){const e=new Date().toDateString();return i.sessions.filter(t=>new Date(t.finishedAt).toDateString()===e)}function _e(){const e=new Date;e.setHours(0,0,0,0),e.setDate(e.getDate()-6);const t=i.sessions.filter(s=>new Date(s.finishedAt)>=e).reduce((s,a)=>s+a.elapsedMs,0);return Math.round(t/6e4)}function Ct(){const e=new Date;e.setHours(0,0,0,0);const t=["日","一","二","三","四","五","六"];return Array.from({length:7},(s,a)=>{const n=new Date(e);n.setDate(e.getDate()-(6-a));const o=new Date(n);o.setDate(n.getDate()+1);const r=i.sessions.filter(l=>{const p=new Date(l.finishedAt);return p>=n&&p<o}).reduce((l,p)=>l+p.elapsedMs,0);return{day:t[n.getDay()],minutes:Math.round(r/6e4),isToday:n.toDateString()===e.toDateString()}})}function ot(e){const t=new Date(e),s=new Date;s.setHours(0,0,0,0);const a=new Date(t);a.setHours(0,0,0,0);const n=Math.round((s-a)/864e5);return n<=0?"今天":n===1?"昨天":n<7?`${n} 天前`:`${t.getMonth()+1} 月 ${t.getDate()} 日`}function Me(){const e=new Date,t=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][e.getDay()];return`${e.getMonth()+1} 月 ${e.getDate()} 日 · ${t}`}function rt(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return"尚未记录";const s=a=>String(a).padStart(2,"0");return`${t.getMonth()+1} 月 ${t.getDate()} 日 ${s(t.getHours())}:${s(t.getMinutes())}`}function Ut(){try{return localStorage.getItem(de)==="1"}catch{return!1}}function De(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function Pe(){const e=navigator.userAgent||"";return/iPad|iPhone|iPod/.test(e)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function zt(){return/Android/i.test(navigator.userAgent||"")}function ct(){return/MicroMessenger|DingTalk|Weibo|AlipayClient|baiduboxapp|QQ\/[A-Za-z0-9.]/i.test(navigator.userAgent||"")}function _t(){return Pe()&&/CriOS|FxiOS|EdgiOS|OPiOS/i.test(navigator.userAgent||"")}function Ht(){return ct()?"in-app":Pe()?"ios":zt()?"android":"desktop"}function Ft(){return Object.values(i.scratches).filter(e=>typeof e=="string"&&e.trim()).length}function Wt(){const e=[];if(Ee||e.push(`
      <section class="status-banner offline-banner" role="status">
        <span class="status-banner-icon">${c("cloud-off")}</span>
        <div><strong>当前处于离线状态</strong><span>已缓存的题目和本机学习记录仍可正常使用。</span></div>
      </section>`),Ae&&e.push(`
      <section class="status-banner update-banner" role="status">
        <span class="status-banner-icon">${c("refresh")}</span>
        <div><strong>学习台有新版本</strong><span>更新不会清除错题、草稿或专注记录。</span></div>
        <button class="btn btn-dark btn-small" data-action="apply-update">更新并刷新</button>
      </section>`),!De()&&!me){const s=U?"点“立即安装”，再在系统弹出的确认框里点“安装”，桌面上就会出现图标。":ct()?"当前应用内不能直接安装，点一下查看怎样转到浏览器再添加。":Pe()?"点右侧“查看步骤”，跟着 3 幅图解操作，一分钟内就能放到主屏幕。":"点右侧“查看步骤”，从浏览器菜单把它放到桌面。";e.push(`
      <section class="status-banner install-banner" role="status">
        <span class="status-banner-icon">${c("download")}</span>
        <div>
          <strong>把畅畅学习台添加到桌面</strong>
          <span>${s}</span>
        </div>
        <div class="status-banner-actions">
          <button class="btn btn-primary btn-small" data-action="install-app">${U?"立即安装":"查看步骤"}</button>
          <button class="btn btn-ghost btn-small" data-action="dismiss-install">暂时收起</button>
        </div>
      </section>`)}return e.length?`<div class="status-banners">${e.join("")}</div>`:""}function Vt(){const e=new Date().getHours();return e<6?"夜深了，稳稳收尾":e<11?"早上好，先把第一步走稳":e<14?"中午好，留一点时间给思考":e<18?"下午好，继续把知识连起来":"晚上好，今天也向前一点"}function d(e){fe.textContent=e,fe.classList.add("show"),window.clearTimeout(d.timer),d.timer=window.setTimeout(()=>fe.classList.remove("show"),2400)}function te(e){je.includes(e)&&(i.view==="english"&&e!=="english"&&ee(!1),F()===e?(i.view=e,u()):window.location.hash=e)}function Gt(){return`
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 24h7v-6h6v-6h6V6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 22v4M22 24h4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`}function ke(){for(const e of C)e.url&&URL.revokeObjectURL(e.url)}async function Ne(){const e=I(),t=++ge;pe=e.id;try{const s=await st(e.id);if(t!==ge||i.view!=="practice"||I().id!==e.id)return;ke(),C=s.sort((a,n)=>new Date(a.createdAt)-new Date(n.createdAt)).map(a=>({...a,url:URL.createObjectURL(a.blob)})),y&&!C.some(a=>a.id===y)&&(y=null),u()}catch{if(t!==ge)return;ke(),C=[],u()}}function Kt(e){return new Promise((t,s)=>{const a=URL.createObjectURL(e),n=new Image;n.onload=()=>{URL.revokeObjectURL(a),t(n)},n.onerror=()=>{URL.revokeObjectURL(a),s(new Error("image decode failed"))},n.src=a})}async function Qt(e){if(!e||!e.type.startsWith("image/"))throw new Error("请选择图片文件");const t=await Kt(e),s=Math.max(t.naturalWidth||t.width,t.naturalHeight||t.height),a=s>Be?Be/s:1,n=Math.max(1,Math.round((t.naturalWidth||t.width)*a)),o=Math.max(1,Math.round((t.naturalHeight||t.height)*a)),r=document.createElement("canvas");r.width=n,r.height=o;const l=r.getContext("2d");return l.fillStyle="#ffffff",l.fillRect(0,0,n,o),l.drawImage(t,0,0,n,o),new Promise((p,m)=>{r.toBlob(h=>{h?p(h):m(new Error("图片压缩失败"))},"image/jpeg",.82)})}async function Yt(e){const t=[...e].filter(a=>a&&a.type.startsWith("image/"));if(!t.length){d("请选择 JPG、PNG 或 HEIC 图片。");return}const s=I();try{const a=await st(s.id),n=V-a.length;if(n<=0){d(`每道题最多保留 ${V} 张过程图，可先删除不用的照片。`);return}const o=t.slice(0,n);let r=0;for(const l of o)try{const p=await Qt(l),m=new Date().toISOString();await Nt({id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,questionId:s.id,subjectId:i.subjectId,name:l.name||`过程照片-${r+1}.jpg`,type:"image/jpeg",size:p.size,createdAt:m,blob:p}),r+=1}catch{}r>0?(await Ne(),d(t.length>o.length?`已保存 ${r} 张，每道题最多 ${V} 张。`:`已把 ${r} 张过程图保存在本题草稿中。`)):d("图片读取失败，请换一张 JPG 或 PNG 再试。")}catch{d("这台设备暂时无法保存过程照片。")}}async function Jt(e){try{await Rt(e),y===e&&(y=null),await Ne(),d("已删除这张过程图。")}catch{d("删除失败，请稍后再试。")}}function Zt(){if(!y)return"";const e=C.find(s=>s.id===y);if(!e)return"";const t=J(I().id);return`
    <div class="modal-backdrop photo-viewer-backdrop">
      <section class="photo-viewer" role="dialog" aria-modal="true" aria-label="过程照片预览">
        <header class="photo-viewer-head">
          <div>
            <span class="mini-kicker">${k(t.subject.name)} · ${k(t.chapter)}</span>
            <h2>过程照片</h2>
          </div>
          <button class="icon-btn" data-action="close-photo-viewer" aria-label="关闭照片预览">${c("x")}</button>
        </header>
        <div class="photo-viewer-canvas">
          <img src="${e.url}" alt="${k(e.name)}" />
        </div>
        <footer class="photo-viewer-foot">
          <span>${c("shield")} 仅保存在这台 iPad，可用双指继续放大</span>
          <button class="btn btn-ghost btn-small danger" data-action="delete-process-photo" data-photo-id="${e.id}">删除这张</button>
        </footer>
      </section>
    </div>`}function oe(){return S.find(e=>e.id===i.speakingPromptId)||S[0]}function Se(){for(const e of Y)e.url&&URL.revokeObjectURL(e.url);Ze=[]}async function Re(){const e=++ve;try{const t=await at();if(e!==ve)return;Se(),Y=t.sort((s,a)=>new Date(a.createdAt)-new Date(s.createdAt)).map(s=>{const a=URL.createObjectURL(s.blob);return Ze.push(a),{...s,url:a}})}catch{if(e!==ve)return;Se(),Y=[]}ie=!0,i.view==="english"&&u()}function lt(e=oe().id){return Y.find(t=>t.promptId===e)||null}function le(e){const t=Math.max(0,Math.floor((Number(e)||0)/1e3)),s=Math.floor(t/60),a=t%60;return`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Xt(){const t=(window.speechSynthesis?.getVoices?.()||[]).filter(s=>/^en(?:-|_|$)/i.test(s.lang||""));return t.find(s=>s.localService&&/en[-_]US/i.test(s.lang))||t.find(s=>s.localService)||t.find(s=>/en[-_]US/i.test(s.lang))||t[0]||null}function ee(e=!0){se+=1,"speechSynthesis"in window&&window.speechSynthesis.cancel();const t=!!L;L=null,t&&e&&i.view==="english"&&u()}function es(e){if(!("speechSynthesis"in window)||typeof window.SpeechSynthesisUtterance!="function"){d("当前浏览器不支持系统朗读，请换用 Safari 或 Chrome 打开。");return}const t=oe(),s=`${t.id}:${e}`;if(L===s){ee();return}se+=1;const a=se;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(t.sentence);n.lang="en-US",n.rate=e==="slow"?.72:.92,n.pitch=1;const o=Xt();o&&(n.voice=o);const r=()=>{a===se&&(L=null,i.view==="english"&&u())};n.onend=r,n.onerror=r,L=s,u();try{window.speechSynthesis.speak(n)}catch{a===se&&(L=null,u()),d("系统朗读暂时无法播放，请检查 iPad 音量后再试。")}}function dt(e){S.some(t=>t.id===e)&&(ee(!1),i.speakingPromptId=e,f(),u())}function He(e){const t=S.findIndex(a=>a.id===i.speakingPromptId),s=(Math.max(0,t)+e+S.length)%S.length;dt(S[s].id)}function ts(){return typeof window.MediaRecorder>"u"?"":["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(t=>window.MediaRecorder.isTypeSupported?.(t))||""}function ss(){if(!ae)return;const e=Date.now()-ae,t=le(e);document.querySelectorAll("[data-recording-time]").forEach(s=>{s.textContent=t}),e>=6e4&&!ce&&(ce=!0,be(),d("已录满 60 秒，录音正在保存。"))}function pt(){R&&window.clearInterval(R),R=null,$=null,ue=null,xe=null,ae=0,ce=!1}async function as(e,t,s,a,n){const o=Math.max(0,Date.now()-s),r=ue;$===e?pt():R&&(window.clearInterval(R),R=null),r?.getTracks?.().forEach(p=>p.stop());const l=new Blob(a,{type:e.mimeType||n||"audio/webm"});if(o<500||!l.size){i.view==="english"&&u(),d("录音太短了，请完整读一句后再点击结束。");return}try{await Ot({id:t,promptId:t,mimeType:l.type||n||"audio/webm",size:l.size,durationMs:o,createdAt:new Date().toISOString(),blob:l}),ie=!1,await Re(),d(`这句跟读已保存（${le(o)}），只保存在本机。`)}catch{i.view==="english"&&u(),d("录音已停止，但暂时无法保存到本机。")}}async function ns(){if(!window.isSecureContext){d("麦克风需要 HTTPS 安全连接，请从已部署的 HTTPS 地址打开学习台。");return}if(!navigator.mediaDevices?.getUserMedia||typeof window.MediaRecorder>"u"){d("当前浏览器不支持录音，请使用较新版本的 iPadOS Safari 或 Chrome。");return}ee(!1);const e=oe();let t;try{t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch(r){r?.name==="NotAllowedError"||r?.name==="SecurityError"?d("麦克风权限未开启。请在 Safari 网站设置中允许麦克风后再试。"):r?.name==="NotFoundError"?d("没有检测到可用的麦克风。"):d("暂时无法打开麦克风，请稍后再试。");return}const s=ts();let a;try{a=s?new MediaRecorder(t,{mimeType:s}):new MediaRecorder(t)}catch{t.getTracks().forEach(l=>l.stop()),d("当前浏览器无法创建录音，请更新 iPadOS 后再试。");return}const n=[],o=Date.now();$=a,ue=t,xe=e.id,ae=o,ce=!1,a.addEventListener("dataavailable",r=>{r.data?.size&&n.push(r.data)}),a.addEventListener("stop",()=>{as(a,e.id,o,n,s)},{once:!0}),a.addEventListener("error",()=>{$===a&&a.state!=="inactive"&&a.stop()});try{a.start(250)}catch{pt(),t.getTracks().forEach(l=>l.stop()),d("录音没有成功开始，请再试一次。");return}R=window.setInterval(ss,250),u(),d("开始跟读录音，读完点击“结束录音”。")}function be(){$&&$.state!=="inactive"&&$.stop()}function is(){$?be():ns()}async function os(){const e=oe();if(lt(e.id)&&window.confirm("确定删除这句的最新跟读录音吗？"))try{await Lt(e.id),ie=!1,await Re(),d("已删除这句录音。")}catch{d("删除录音失败，请稍后再试。")}}function rs(){const e=oe(),t=S.findIndex(l=>l.id===e.id),s=lt(e.id),a=!!($&&xe===e.id),n=a?Date.now()-ae:s?.durationMs||0,o=L===`${e.id}:normal`,r=L===`${e.id}:slow`;return`
    <main class="page-wrap english-page" data-zoom-scope>
      <div class="page-head english-head">
        <div>
          <span class="eyebrow">ENGLISH LISTENING &amp; SPEAKING · 高考高频句</span>
          <h1 class="page-title">英语听说</h1>
          <p class="page-subtitle">先听示范，再跟读并回听自己的声音。录音只留在本机，可以随学习数据一起备份。</p>
        </div>
        <div class="english-head-note">
          <span>${c("headphones")}</span>
          <div><strong>听 · 跟 · 回听</strong><small>每天 5 句，比一次练很多句更有效</small></div>
        </div>
      </div>

      <div class="english-grid">
        <aside class="prompt-queue surface">
          <div class="prompt-queue-head">
            <div><span class="mini-kicker">今日口语单</span><h2>高频句型</h2></div>
            <span class="prompt-count">${S.length} 句</span>
          </div>
          <div class="prompt-list">
            ${S.map((l,p)=>{const m=Y.some(h=>h.promptId===l.id);return`
                <button class="prompt-list-item ${l.id===e.id?"active":""}" data-action="select-speaking-prompt" data-prompt-id="${l.id}">
                  <span class="prompt-number">${String(p+1).padStart(2,"0")}</span>
                  <span class="prompt-list-copy"><strong>${k(l.tag)}</strong><small>${k(l.title)}</small></span>
                  ${m?`<span class="prompt-recorded" title="已有跟读录音">${c("mic")}</span>`:`<span class="prompt-arrow">${c("chevron")}</span>`}
                </button>`}).join("")}
          </div>
          <div class="prompt-queue-tip">${c("shield")} 示范朗读调用系统英文语音；录音不会上传。</div>
        </aside>

        <div class="speaking-column">
          <section class="speaking-stage surface">
            <div class="speaking-stage-top">
              <span class="speaking-tag">${k(e.tag)}</span>
              <span class="speaking-index">${String(t+1).padStart(2,"0")} / ${String(S.length).padStart(2,"0")}</span>
            </div>
            <div class="speaking-sentence-wrap">
              <span class="quote-mark" aria-hidden="true">“</span>
              <h2 class="speaking-sentence">${k(e.sentence)}</h2>
              <p class="speaking-translation">${k(e.translation)}</p>
            </div>
            <div class="speech-controls">
              <button class="speech-btn primary ${o?"is-speaking":""}" data-action="speak-prompt" data-mode="normal" aria-pressed="${o}">
                ${c(o?"pause":"play")} <span><strong>${o?"正在朗读…":"常速示范"}</strong><small>约 0.9 倍语速</small></span>
              </button>
              <button class="speech-btn ${r?"is-speaking":""}" data-action="speak-prompt" data-mode="slow" aria-pressed="${r}">
                ${c(r?"pause":"headphones")} <span><strong>${r?"慢速朗读中…":"慢速示范"}</strong><small>约 0.7 倍语速</small></span>
              </button>
            </div>
            <div class="grammar-tip">
              <span>${c("spark")} 语法与表达提示</span>
              <p>${k(e.tip)}</p>
            </div>
            <div class="speaking-stage-nav">
              <button class="btn btn-light btn-small" data-action="prev-speaking-prompt">${c("arrow")} 上一句</button>
              <span>可以先听两遍，再按住节奏读完整句</span>
              <button class="btn btn-dark btn-small" data-action="next-speaking-prompt">下一句 ${c("arrow")}</button>
            </div>
          </section>

          <section class="recording-card surface ${a?"is-recording":""} ${s?"has-recording":""}">
            <div class="recording-copy">
              <span class="mini-kicker">SHADOWING · 跟读练习</span>
              <h3>${a?"正在听你读…":s?"回听刚才的跟读":"轮到你读这一句"}</h3>
              <p>${a?"尽量读完整句，注意连读和句尾语气。最长录音 60 秒，点击右侧按钮结束。":s?"先听自己的发音，再和上面的示范对比；每句话只保留最新一条录音。":"点击麦克风开始录音。建议先慢速跟读，熟悉后再用正常语速读一遍。"}</p>
              <div class="recording-notice">${c("shield")} 录音仅保存在这台 iPad，可在顶部“数据备份”中导出。</div>
            </div>
            <div class="recording-console">
              <button class="record-button ${a?"recording":""}" data-action="toggle-prompt-recording" aria-label="${a?"结束录音":"开始录音"}">
                ${c(a?"stop":"mic")}
              </button>
              <div class="recording-readout">
                <span class="recording-state" data-recording-state>${a?"录音中":s?"已保存":"准备录音"}</span>
                <strong data-recording-time>${le(n)}</strong>
                <span class="recording-action-label">${a?"点击结束并保存":s?"点击麦克风重新录制":"点击麦克风开始跟读"}</span>
              </div>
              <div class="recording-wave ${a?"active":""}" aria-hidden="true">
                ${Array.from({length:9}).map((l,p)=>`<i style="--wave-delay:${p*70}ms;--wave-height:${30+p*23%55}%"></i>`).join("")}
              </div>
            </div>
            ${s&&!a?`
              <div class="recording-playback">
                <div class="recording-playback-head">
                  <span>${c("headphones")} 我的最新录音</span>
                  <small>${le(s.durationMs)} · ${rt(s.createdAt)}</small>
                </div>
                <audio controls preload="metadata" src="${s.url}"></audio>
                <div class="recording-playback-actions">
                  <button class="btn btn-light btn-small" data-action="toggle-prompt-recording">${c("refresh")} 重录这一句</button>
                  <button class="btn btn-ghost btn-small danger" data-action="delete-recording">${c("trash")} 删除录音</button>
                </div>
              </div>`:""}
          </section>
        </div>
      </div>
    </main>`}function cs(e){return new Promise((t,s)=>{const a=new FileReader;a.onload=()=>{const n=String(a.result||"");t(n.includes(",")?n.slice(n.indexOf(",")+1):n)},a.onerror=()=>s(a.error||new Error("文件读取失败")),a.readAsDataURL(e)})}function Fe(e,t){if(typeof e!="string"||!e)throw new Error("备份中包含无效的媒体数据");const s=atob(e),a=new Uint8Array(s.length);for(let n=0;n<s.length;n+=1)a[n]=s.charCodeAt(n);return new Blob([a],{type:t||"application/octet-stream"})}async function We(e,t){return Promise.all(e.map(async s=>({...s,kind:t,blob:void 0,dataBase64:await cs(s.blob)})))}async function ut(){const[e,t]=await Promise.all([tt(),at()]);return{app:Ke,kind:Qe,version:jt,exportedAt:new Date().toISOString(),state:i,photos:await We(e,"photo"),recordings:await We(t,"recording")}}function ls(e){let t;try{t=JSON.parse(e)}catch{throw new Error("文件内容不是有效的 JSON")}if(!T(t)||t.app!==Ke||t.kind!==Qe)throw new Error("这不是畅畅学习台的备份文件");if(![1,2].includes(Number(t.version))||!T(t.state))throw new Error("备份版本不受支持或内容不完整");const s=Array.isArray(t.photos)?t.photos:[],a=Array.isArray(t.recordings)?t.recordings:[];if(s.length+a.length>500)throw new Error("备份中的媒体文件过多");return{...t,photos:s,recordings:a}}function Ve(e,t){let s=0;return e.map(a=>{if(!T(a)||typeof a.dataBase64!="string"||!a.dataBase64)throw new Error("备份中的媒体内容损坏");if(s+=a.dataBase64.length,s>80*1024*1024)throw new Error("备份中的图片或录音总大小过大");if(t==="photo"){if(typeof a.id!="string"||!G[a.questionId])throw new Error("备份中的过程图关联题目无效");return{id:a.id,questionId:a.questionId,subjectId:G[a.questionId].subjectId,name:typeof a.name=="string"?a.name:"过程照片.jpg",type:typeof a.type=="string"?a.type:"image/jpeg",size:Number(a.size)||0,createdAt:typeof a.createdAt=="string"?a.createdAt:new Date().toISOString(),blob:Fe(a.dataBase64,a.type||"image/jpeg")}}const n=typeof a.promptId=="string"?a.promptId:a.id;if(!S.some(o=>o.id===n))throw new Error("备份中的录音关联句无效");return{id:n,promptId:n,mimeType:typeof a.mimeType=="string"?a.mimeType:"audio/mp4",size:Number(a.size)||0,durationMs:Number(a.durationMs)||0,createdAt:typeof a.createdAt=="string"?a.createdAt:new Date().toISOString(),blob:Fe(a.dataBase64,a.mimeType||"audio/mp4")}})}async function ds(e){const t=qe(e.state);t.view=F();const s=Ve(e.photos,"photo"),a=Ve(e.recordings,"recording");let n=!0;try{await Bt(s,a)}catch{n=!1}i=t,E=!1,y=null,ke(),C=[],pe=null,we=!0,Se(),Y=[],ie=!1,f(),u(),d(n?"备份已恢复，错题、草稿、过程图和录音均已载入。":"学习记录已恢复；当前浏览器无法写入图片或录音。")}async function mt(e){if($){d("请先结束当前录音，再恢复备份。");return}let t;try{t=ls(e)}catch(s){d(`无法恢复：${s.message}`);return}if(window.confirm("恢复备份会覆盖这台 iPad 当前的学习记录和过程媒体，确定继续吗？"))try{await ds(t)}catch(s){d(`恢复失败：${s.message||"备份内容无法读取"}`)}}function ps(e=new Date){const t=s=>String(s).padStart(2,"0");return`changchang-backup-${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}.json`}async function us(){if(!B){B=!0;try{const e=await ut(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download=ps(),document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1500),i.lastBackupAt=new Date().toISOString(),f(),u(),d("备份文件已生成，请妥善保存到“文件”或 iCloud。")}catch{d("备份生成失败，请稍后再试。")}finally{B=!1}}}function ms(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const s=document.execCommand("copy");if(t.remove(),!s)throw new Error("copy failed")}async function hs(){if(!B){B=!0;try{const e=await ut(),t=JSON.stringify(e);navigator.clipboard?.writeText?await navigator.clipboard.writeText(t):ms(t),i.lastBackupAt=new Date().toISOString(),f(),u(),d("备份文本已复制，可粘贴到备忘录中保存。")}catch{d("复制失败，请改用“下载备份文件”。")}finally{B=!1}}}async function bs(){E=!0,q=!1,y=null,W=null,u();try{W=(await tt()).length}catch{W=0}const e=document.querySelector("[data-backup-photo-count]");E&&e&&(e.textContent=String(W))}function fs(){if(!E)return"";const e=W===null?"…":W;return`
    <div class="modal-backdrop backup-backdrop">
      <section class="backup-modal surface" role="dialog" aria-modal="true" aria-labelledby="backup-title" tabindex="-1">
        <header class="backup-modal-head">
          <div class="backup-title-wrap">
            <span class="backup-title-icon">${c("shield")}</span>
            <div>
              <span class="mini-kicker">LOCAL-FIRST · SAFE BACKUP</span>
              <h2 id="backup-title">数据备份与恢复</h2>
              <p>错题、作答、草稿、专注记录、过程照片和英语录音都保存在本机，也可以导出留档。</p>
            </div>
          </div>
          <button class="icon-btn" data-action="close-backup" aria-label="关闭数据备份">${c("x")}</button>
        </header>
        <div class="backup-overview">
          <div><strong>${i.mistakes.length}</strong><span>错题记录</span></div>
          <div><strong>${i.sessions.length}</strong><span>专注轮次</span></div>
          <div><strong>${Ft()}</strong><span>文字草稿</span></div>
          <div><strong data-backup-photo-count>${e}</strong><span>过程照片</span></div>
        </div>
        <div class="backup-last ${i.lastBackupAt?"has-backup":""}">
          ${c(i.lastBackupAt?"check":"clock")}
          <span>${i.lastBackupAt?`上次导出：${rt(i.lastBackupAt)}`:"尚未主动导出备份，建议完成一组学习后备份一次。"}</span>
        </div>
        <div class="backup-grid">
          <section class="backup-card">
            <span class="backup-card-icon download">${c("download")}</span>
            <div>
              <h3>导出备份</h3>
              <p>生成一个 JSON 文件，包含学习记录、过程照片和英语录音；可保存到 iPad“文件”或 iCloud。</p>
            </div>
            <div class="backup-card-actions">
              <button class="btn btn-primary" data-action="download-backup" ${B?"disabled":""}>${c("download")} 下载备份文件</button>
              <button class="btn btn-light" data-action="copy-backup" ${B?"disabled":""}>${c("copy")} 复制备份文本</button>
            </div>
          </section>
          <section class="backup-card">
            <span class="backup-card-icon upload">${c("upload")}</span>
            <div>
              <h3>从备份恢复</h3>
              <p>选择此前导出的文件，或把备份文本粘贴到下方。恢复会覆盖这台 iPad 当前的数据。</p>
            </div>
            <input id="backup-file-input" type="file" accept="application/json,.json" hidden />
            <div class="backup-card-actions">
              <button class="btn btn-dark" data-action="choose-backup-file">${c("upload")} 选择备份文件</button>
            </div>
            <textarea id="backup-import-text" rows="3" placeholder="也可以在这里粘贴备份文本……" aria-label="粘贴备份文本"></textarea>
            <button class="btn btn-light backup-text-restore" data-action="restore-backup-text">${c("refresh")} 用粘贴文本恢复</button>
          </section>
        </div>
        <footer class="backup-footnote">
          ${c("shield")} <span>备份只保存在你选择的位置，不会上传到任何服务器。正式部署并启用云端 AI 分析前，我们会单独说明数据范围并征得同意。</span>
        </footer>
      </section>
    </div>`}function gs(e){return{"ios-share":`
      <div class="install-demo install-demo-toolbar" aria-hidden="true">
        <span class="demo-toolbar-nav"><span>‹</span><span>›</span></span>
        <span class="demo-toolbar-address">当前学习页面</span>
        <span class="demo-share-target">${c("share")}<em>点这里</em></span>
      </div>`,"ios-add-home":`
      <div class="install-demo install-demo-menu" aria-hidden="true">
        <span class="demo-menu-row">添加到书签</span>
        <span class="demo-menu-row active">${c("plus")}<span>添加到主屏幕</span><b>选这个</b></span>
        <span class="demo-menu-row">收藏</span>
      </div>`,"ios-confirm":`
      <div class="install-demo install-demo-dialog" aria-hidden="true">
        <div class="demo-dialog-top"><span>取消</span><strong>添加到主屏幕</strong><b>添加</b></div>
        <div class="demo-dialog-field">畅畅学习台</div>
      </div>`,"browser-menu":`
      <div class="install-demo install-demo-browser" aria-hidden="true">
        <div class="demo-browserbar">
          <span class="demo-browser-url">当前学习页面</span>
          <span class="demo-menu-trigger">${c("more")}</span>
        </div>
      </div>`,"browser-install-item":`
      <div class="install-demo install-demo-menu" aria-hidden="true">
        <span class="demo-menu-row">分享</span>
        <span class="demo-menu-row active">${c("download")}<span>安装应用 / 添加到主屏幕</span><b>选这个</b></span>
        <span class="demo-menu-row">设置</span>
      </div>`,"browser-confirm":`
      <div class="install-demo install-demo-dialog" aria-hidden="true">
        <div class="demo-dialog-copy"><strong>安装畅畅学习台？</strong><small>安装后可离线打开</small></div>
        <span class="demo-dialog-action">安装 / 添加</span>
      </div>`,"inapp-open":`
      <div class="install-demo install-demo-menu" aria-hidden="true">
        <span class="demo-menu-row">刷新</span>
        <span class="demo-menu-row active">${c("arrow")}<span>在浏览器打开</span><b>选这个</b></span>
        <span class="demo-menu-row">复制链接</span>
      </div>`,"browser-action":`
      <div class="install-demo install-demo-action" aria-hidden="true">
        <span class="demo-install-button">${c("download")} 添加到桌面</span>
      </div>`}[e]||""}function vs(){const e=Ht();return e==="in-app"?{mode:e,platform:"应用内浏览器",title:"先在浏览器里打开，再添加到桌面",intro:"微信等应用内页面不能直接安装。先转到 Safari 或手机浏览器，就能一键添加到桌面。",notice:"",steps:[{title:"点右上角的菜单",body:"在微信等应用内页面，点右上角的“···”菜单图标。",demo:"browser-menu"},{title:"选“在浏览器打开”",body:"在弹出的菜单里选“在浏览器打开”；如果没看到，可以先复制链接。",demo:"inapp-open"},{title:"再点“添加到桌面”",body:"在 Safari 或手机浏览器打开同一页面后，点页面顶部的“添加到桌面”，按提示确认。",demo:"browser-action"}],note:"在系统浏览器里打开后，英语录音等权限也会更稳定。",footer:"知道了，去浏览器打开"}:e==="ios"?{mode:e,platform:"iPad / iPhone 浏览器",title:"把畅畅学习台添加到主屏幕",intro:"只需 3 步，完成后桌面会出现专属图标，以后不用再输入或寻找网址。",notice:_t()?"当前似乎不是 Safari。如果找不到分享按钮，请先复制本页网址并在 Safari 中打开，再按下面步骤操作。":"",steps:[{title:"点工具栏里的“分享”",body:"找到方框里有一支向上箭头的分享按钮，它通常在浏览器右上角，点一下。",demo:"ios-share"},{title:"选“添加到主屏幕”",body:"在弹出的菜单里向下滑，点带加号的“添加到主屏幕”。",demo:"ios-add-home"},{title:"点右上角的“添加”",body:"确认名称是“畅畅学习台”，再点右上角“添加”，回桌面就能看到图标。",demo:"ios-confirm"}],note:"苹果系统规定：网页不能替你直接点“添加”，必须由 Safari 的分享菜单确认。完成这一次后，以后直接点桌面图标即可。",footer:"我知道了，去添加"}:e==="android"?{mode:e,platform:"安卓浏览器",title:"把畅畅学习台放到桌面",intro:"如果点击“添加到桌面”没有直接弹出系统确认，跟着下面 3 步从浏览器菜单添加。",notice:"",steps:[{title:"打开浏览器菜单",body:"点地址栏旁或右上角的“⋮ / 三个点”菜单。",demo:"browser-menu"},{title:"选“安装应用”",body:"不同浏览器也可能写作“添加到主屏幕”或“添加到桌面”。",demo:"browser-install-item"},{title:"点“安装 / 添加”",body:"确认后桌面会出现“畅畅学习台”图标，以后直接点开。",demo:"browser-confirm"}],note:"添加一次就够。以后从桌面图标打开，已缓存的内容断网时也能继续使用。",footer:"我知道了，去添加"}:{mode:e,platform:"电脑浏览器",title:"把畅畅学习台安装到桌面",intro:"Chrome 或 Edge 没有弹出系统确认时，可以按下面步骤手动添加。",notice:"",steps:[{title:"找到浏览器安装入口",body:"看地址栏右侧是否有安装图标；也可以点浏览器右上角的菜单。",demo:"browser-menu"},{title:"选“安装畅畅学习台”",body:"菜单里也可能写作“安装应用”或“在应用中打开”。",demo:"browser-install-item"},{title:"确认安装",body:"点“安装 / 添加”后，桌面或应用列表里会出现“畅畅学习台”。",demo:"browser-confirm"}],note:"安装入口只保存应用外壳，不包含学习记录；错题、照片和录音仍只保存在当前设备。",footer:"我知道了，去添加"}}function ws(){if(!q)return"";const e=vs();return`
    <div class="modal-backdrop install-backdrop">
      <section class="install-guide-modal" role="dialog" aria-modal="true" aria-labelledby="install-guide-title" tabindex="-1">
        <header class="install-guide-head">
          <div class="install-title-wrap">
            <span class="install-title-icon">${c("download")}</span>
            <div>
              <span class="mini-kicker">ADD TO HOME SCREEN · 添加到桌面</span>
              <h2 id="install-guide-title">${e.title}</h2>
              <p>${e.intro}</p>
            </div>
          </div>
          <button class="icon-btn" data-action="close-install-guide" aria-label="关闭添加到桌面指引">${c("x")}</button>
        </header>
        <div class="install-platform-row">
          <span class="install-platform-pill">${e.platform}</span>
          <span>添加后从桌面直接打开，断网也能继续学习</span>
        </div>
        ${e.notice?`<div class="install-platform-note">${e.notice}</div>`:""}
        <div class="install-steps">
          ${e.steps.map((t,s)=>`
            <section class="install-step-card">
              <div class="install-step-head">
                <span class="install-step-num">${s+1}</span>
                <div>
                  <h3>${t.title}</h3>
                  <p>${t.body}</p>
                </div>
              </div>
              ${gs(t.demo)}
            </section>`).join("")}
        </div>
        <div class="install-after-tip">
          ${c("check")}
          <span>添加成功后，桌面图标名称是“畅畅学习台”；以后直接点图标，不需要再找这个网址。</span>
        </div>
        <div class="install-system-note">
          ${c("shield")}
          <span>${e.note}</span>
        </div>
        <footer class="install-modal-foot">
          <button class="btn btn-primary" data-action="close-install-guide">${e.footer}</button>
        </footer>
      </section>
    </div>`}function ys(){const e=i.subjectId,t=X(),s=nt(),a=[["overview","grid","学习总览"],["knowledge","book","知识库"],["practice","pen","在线练习"],["english","headphones","英语听说"],["mistakes","note","错题本",it()]];return`
    <aside class="sidebar">
      <a class="brand" href="#overview" data-action="navigate" data-view="overview" aria-label="畅畅学习台学习总览">
        <span class="brand-mark">${Gt()}</span>
        <span>
          <span class="brand-name">畅畅学习台</span>
          <span class="brand-sub">CHANGCHANG · STUDY</span>
        </span>
      </a>

      <div class="nav-label">学习空间</div>
      <nav class="side-nav" aria-label="主导航">
        ${a.map(([n,o,r,l])=>`
          <button class="nav-item ${i.view===n?"active":""}" data-action="navigate" data-view="${n}">
            <span class="nav-icon">${c(o)}</span>
            <span>${r}</span>
            ${l!==void 0?`<span class="nav-count">${l}</span>`:""}
          </button>`).join("")}
      </nav>

      <div class="side-subjects">
        <div class="nav-label">我的科目</div>
        <div class="side-subject-list">
          ${w.map(n=>`
            <button class="side-subject ${e===n.id?"active":""}" data-action="choose-subject" data-subject="${n.id}">
              <span class="subject-dot" style="--subject-color:${n.color}"></span>
              <span>${n.name}</span>
              <small>${n.book.replace("选择性必修","选必").replace("高考高频题","高频题")}</small>
            </button>`).join("")}
        </div>
      </div>

      <div class="side-spacer"></div>

      <button class="side-timer ${t==="running"?"running":""}" data-action="navigate" data-view="practice">
        <div class="side-timer-head">
          <span>MANUAL TIMER</span>
          <span class="side-timer-state">${Te()}</span>
        </div>
        <div class="side-timer-digits" data-timer-digits>${N(_())}</div>
        <div class="side-timer-note">${s.subject.name} · ${s.chapter}</div>
      </button>

      <div class="profile-chip">
        <span class="avatar">畅</span>
        <span>
          <span class="profile-name">畅畅的学习档案</span>
          <span class="profile-desc">iPad 9 · 专属学习空间</span>
        </span>
        ${c("more")}
      </div>
    </aside>`}function $s(){const e=Math.round(H[i.zoomIndex]*100),t={overview:"学习总览",knowledge:"知识库",practice:"在线练习",english:"英语听说",mistakes:"错题本"}[i.view],s=!De();return`
    <header class="topbar">
      <div class="topbar-name">畅畅学习台 <span>/</span> ${t}</div>
      <div class="topbar-meta">
        <span class="streak-chip">${c("flame")} 连续学习 6 天</span>
        <span class="date-chip">${Me()}</span>
        ${s?`
          <button class="topbar-action install-primary" data-action="install-app" aria-label="${U?"立即把畅畅学习台添加到桌面":"查看把畅畅学习台添加到桌面的步骤"}">
            ${c("download")} <span>添加到桌面</span>
          </button>`:""}
        <button class="topbar-action" data-action="open-backup" aria-label="打开数据备份">
          ${c("shield")} <span>数据备份</span>
        </button>
        <div class="zoom-control" aria-label="页面缩放">
          <button data-action="zoom-out" aria-label="缩小页面" ${i.zoomIndex===0?"disabled":""}>A−</button>
          <button class="zoom-value" data-action="zoom-reset" aria-label="恢复默认大小">${e}%</button>
          <button data-action="zoom-in" aria-label="放大页面" ${i.zoomIndex===H.length-1?"disabled":""}>A+</button>
        </div>
      </div>
    </header>`}function ht(e,t="select-subject-pill"){return`
    <div class="subject-pills tablet-scroll" aria-label="选择科目">
      ${w.map(s=>`
        <button class="subject-pill ${e===s.id?"active":""}" style="${z(s)}" data-action="${t}" data-subject="${s.id}">
          <span class="subject-glyph">${s.glyph}</span>
          <span>${s.name}</span>
        </button>`).join("")}
    </div>`}function ks(){const e=X(),t=_(),s=nt(),a=$e(),n=a.reduce((m,h)=>m+h.elapsedMs,0),o=e==="idle"?"开始计时":e==="running"?"暂停计时":e==="paused"?"继续计时":"开始新一轮",r=e==="running"?"pause":e==="finished"?"refresh":"play",l=e==="idle"||e==="finished",p=[...i.sessions].sort((m,h)=>new Date(h.finishedAt)-new Date(m.finishedAt)).slice(0,2);return`
    <div class="timer-panel">
      <section class="timer-card ${e}">
        <div class="timer-topline">
          <span>${c("clock")} 手动计时</span>
          <span class="timer-status">${Te()}</span>
        </div>
        <div class="timer-context">
          <span class="timer-context-glyph" style="color:${s.subject.soft};background:color-mix(in srgb,${s.subject.color} 28%, transparent)">${s.subject.glyph}</span>
          <span>
            <strong>${s.subject.name} · ${s.chapter}</strong>
            <small>计时只在你点击按钮后开始</small>
          </span>
        </div>
        <div class="timer-digits" data-timer-digits aria-live="off">${N(t)}</div>
        <div class="timer-ruler" aria-hidden="true"></div>
        <div class="timer-actions">
          <button class="timer-primary" data-action="timer-toggle">
            ${c(r)} ${o}
          </button>
          <button class="timer-stop" data-action="timer-finish" ${l?"disabled":""}>
            ${c("stop")} 结束并记录
          </button>
        </div>
        <div class="timer-summary">
          <span><strong>${N(n)}</strong> 今日累计</span>
          <span><strong>${a.length}</strong> 轮记录</span>
          <span><strong>${N(t)}</strong> 本轮</span>
        </div>
      </section>

      <section class="side-card question-map-card">
        <div class="mini-card-head">
          <div>
            <span class="mini-kicker">本题信息</span>
            <h3>${j().name} · 第 ${(i.progress[i.subjectId]||0)+1} 题</h3>
          </div>
          <span class="difficulty-badge">${I().level}</span>
        </div>
        <div class="question-palette" aria-label="题目切换">
          ${j().questions.map((m,h)=>{const g=i.answers[m.id];return`<button class="${g?.submitted?g.selected===m.correct?"done-correct":"done-wrong":h===(i.progress[i.subjectId]||0)?"current":""}" data-action="question-select" data-index="${h}" aria-label="第 ${h+1} 题">${h+1}</button>`}).join("")}
        </div>
        <dl class="meta-list">
          <div><dt>知识定位</dt><dd>${I().chapter}</dd></div>
          <div><dt>题目来源</dt><dd>${I().source}</dd></div>
          <div><dt>教材册次</dt><dd>${j().book}</dd></div>
        </dl>
      </section>

      <section class="side-card recent-focus-card">
        <div class="mini-card-head">
          <div>
            <span class="mini-kicker">最近计时</span>
            <h3>专注记录</h3>
          </div>
          ${c("more")}
        </div>
        <div class="recent-focus-list">
          ${p.map(m=>{const h=J(m.questionId,m.subjectId);return`
              <div class="recent-focus-item">
                <span class="subject-dot" style="--subject-color:${h.subject.color}"></span>
                <span class="recent-focus-name"><strong>${h.subject.name} · ${h.chapter}</strong><small>${ot(m.finishedAt)}</small></span>
                <span class="recent-focus-time">${N(m.elapsedMs)}</span>
              </div>`}).join("")}
        </div>
      </section>
    </div>`}function Ss(){const e=j(),t=I(),s=i.progress[e.id]||0,a=i.answers[t.id]||{selected:null,submitted:!1},n=!!a.submitted,o=n&&a.selected===t.correct,r=a.selected,l=pe===t.id?C:[],p=l.length>=V,m=t.options.map((g,v)=>{let b="",P="";return n?v===t.correct?(b="is-correct",P=c("check")):v===r?(b="is-wrong",P=c("x")):b="is-muted":v===r&&(b="is-selected",P=c("check")),`
      <button class="option-item ${b}" data-action="select-option" data-option="${v}" ${n?"disabled":""}>
        <span class="option-key">${Q[v]}</span>
        <span class="option-text">${g}</span>
        <span class="option-mark">${P}</span>
      </button>`}).join(""),h=n?`
    <div class="answer-feedback ${o?"correct":"wrong"}">
      <div class="feedback-title">
        <span class="feedback-icon">${c(o?"check":"x")}</span>
        <div>
          <strong>${o?"答对了，思路很稳。":"这一步先记下来，下次就会了。"}</strong>
          <p>${o?"答案与解析完全匹配。可以继续下一题，也可以留在本轮计时里整理草稿。":`正确选项是 ${Q[t.correct]}。这道题已自动收入错题本，并保留你的作答。`}</p>
        </div>
      </div>
      <div class="analysis-block">
        <span class="analysis-label">解析</span>
        <p>${t.analysis}</p>
      </div>
      <div class="trap-block">
        <span>${c("spark")} 易错提醒</span>
        <p>${t.trap}</p>
      </div>
    </div>`:"";return`
    <div class="question-shell">
      <div class="question-progress-line">
        <span>第 <strong>${s+1}</strong> / ${e.questions.length} 题</span>
        <span class="swipe-hint">${c("arrow")} 左右滑动切题</span>
      </div>
      <article class="question-card surface" data-swipe-zone>
        <div class="question-meta">
          <span class="question-type">${t.type}</span>
          <span class="question-level"><i style="--dot-color:${e.color}"></i>${t.level}</span>
          <span class="question-difficulty" aria-label="难度 ${t.difficulty} 星">${"●".repeat(t.difficulty)}${"○".repeat(3-t.difficulty)}</span>
        </div>
        <div class="question-heading">
          <span class="question-index" style="${z(e)}">${String(s+1).padStart(2,"0")}</span>
          <h2>${t.prompt}</h2>
        </div>
        <div class="options-list" role="group" aria-label="答案选项">
          ${m}
        </div>
        ${h}
        <div class="question-actions">
          ${n?`
              <button class="btn btn-primary" data-action="next-question">${s===e.questions.length-1?"回到第 1 题":"下一题"} ${c("arrow")}</button>
              <button class="btn btn-light" data-action="retry-question">${c("refresh")} 重做本题</button>`:`
              <button class="btn btn-primary" data-action="submit-answer">${c("check")} 提交答案</button>
              <button class="btn btn-light" data-action="next-question">先看下一题 ${c("arrow")}</button>`}
        </div>
      </article>
      <section class="scratch-card surface">
        <div class="scratch-head">
          <div>
            <span class="mini-kicker">草稿区</span>
            <h3>把关键步骤写下来</h3>
          </div>
          <span class="autosave-note">${c("check")} 自动保存</span>
        </div>
        <textarea id="scratch-input" data-scratch-id="${t.id}" rows="3" placeholder="在这里写公式、画思路，或记下自己为什么选这个答案……" aria-label="本题草稿">${k(i.scratches[t.id]||"")}</textarea>
        <div class="process-photo-block">
          <div class="process-photo-head">
            <div>
              <span class="process-photo-title">${c("camera")} 纸上过程</span>
              <p>过程较长的题，可以先写在草稿纸上，再拍照或从相册选图，原图会压缩后保存在这道题下面。</p>
            </div>
            <input id="process-photo-input" type="file" accept="image/*" multiple hidden />
            <button class="btn btn-light btn-small process-photo-add" data-action="choose-process-photo" ${p?"disabled":""}>
              ${c("camera")} ${l.length?`继续添加 ${l.length}/${V}`:"拍照 / 选图"}
            </button>
          </div>
          ${l.length?`
            <div class="process-photo-grid" aria-label="本题过程照片">
              ${l.map((g,v)=>`
                <button class="process-photo-thumb" data-action="view-process-photo" data-photo-id="${g.id}" aria-label="查看过程图 ${v+1}">
                  <img src="${g.url}" alt="${k(g.name||`过程图 ${v+1}`)}" />
                  <span>${v+1}</span>
                </button>`).join("")}
              ${Array.from({length:Math.max(0,V-l.length)}).map(()=>`<span class="process-photo-placeholder" aria-hidden="true">${c("camera")}</span>`).join("")}
            </div>`:`
            <div class="process-photo-empty">
              <span>${c("camera")}</span>
              <div><strong>还没有过程图</strong><small>最多 4 张 · 只保存在这台 iPad，可用双指放大查看</small></div>
            </div>`}
        </div>
      </section>
    </div>`}function Is(){return`
    <main class="page-wrap practice-page" data-zoom-scope>
      <div class="page-head practice-head">
        <div>
          <span class="eyebrow">ONLINE PRACTICE · iPAD 9</span>
          <h1 class="page-title">在线练习</h1>
          <p class="page-subtitle">手动开始、暂停、结束计时。切题或翻页都不会替你自动计时，节奏由孩子自己掌握。</p>
        </div>
        <div class="page-date-block">
          <strong>${Me()}</strong>
          <span>横竖屏均可 · 支持双指缩放</span>
        </div>
      </div>
      <div class="practice-toolbar">
        ${ht(i.subjectId)}
        <div class="book-chip" style="${z(j())}">
          ${c("book")} <span><strong>${j().book}</strong><small>${j().edition}</small></span>
        </div>
      </div>
      <div class="practice-grid">
        ${Ss()}
        ${ks()}
      </div>
    </main>`}function js(){const e=Ct(),t=Math.max(...e.map(r=>r.minutes),30),s=X(),a=i.mistakes.filter(r=>!r.mastered).slice(0,3),n=[...i.sessions].sort((r,l)=>new Date(l.finishedAt)-new Date(r.finishedAt)).slice(0,1)[0],o=n?J(n.questionId,n.subjectId):null;return`
    <main class="page-wrap overview-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">TODAY'S STUDY DESK</span>
          <h1 class="page-title">${Vt()}</h1>
          <p class="page-subtitle">把知识库、在线练习和错题复习放进同一张学习台，每次只专注眼前的一小步。</p>
        </div>
        <div class="page-date-block"><strong>${Me()}</strong><span>知识库共 ${w.reduce((r,l)=>r+l.chapters.length,0)} 个学习单元</span></div>
      </div>

      <section class="hero-card">
        <div class="hero-copy">
          <span class="hero-kicker">${c("spark")} 今日学习建议</span>
          <h2>先完成一题，<br>再把知识连成线。</h2>
          <p>${o?`上次停在「${o.subject.name} · ${o.chapter}」。现在回到练习，手动开始新一轮专注。`:"从数学数列或英语语法填空开始，手动点击后才会计时。"}</p>
          <button class="btn btn-lime hero-btn" data-action="start-practice">进入在线练习 ${c("arrow")}</button>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <span class="orbit orbit-one"></span>
          <span class="orbit orbit-two"></span>
          <span class="hero-symbol">畅</span>
          <span class="hero-note note-one">知识库 × 5 科</span>
          <span class="hero-note note-two">手动计时</span>
          <span class="hero-note note-three">错题回看</span>
        </div>
        <button class="hero-timer ${s==="running"?"running":""}" data-action="start-practice">
          <span class="hero-timer-label">${c("clock")} 当前计时 · ${Te()}</span>
          <strong data-timer-digits>${N(_())}</strong>
          <small>${s==="running"?"正在专注，点击回到练习":"点击进入练习页手动开始"}</small>
        </button>
      </section>

      <section class="stats-grid" aria-label="学习统计">
        <article class="stat-card">
          <span class="stat-icon blue">${c("book")}</span>
          <div><small>知识单元</small><strong>${w.reduce((r,l)=>r+l.chapters.length,0)}</strong><span>覆盖 5 门科目</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon coral">${c("note")}</span>
          <div><small>待巩固错题</small><strong>${it()}</strong><span>${i.mistakes.filter(r=>r.mastered).length} 道已掌握</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon green">${c("clock")}</span>
          <div><small>本周专注</small><strong>${_e()}<em>分</em></strong><span>近 7 天手动计时</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon amber">${c("target")}</span>
          <div><small>今日练习</small><strong>${$e().length}<em>轮</em></strong><span>${N($e().reduce((r,l)=>r+l.elapsedMs,0))} 累计</span></div>
        </article>
      </section>

      <div class="overview-grid">
        <section class="overview-subjects">
          <div class="section-heading">
            <div><span class="mini-kicker">SUBJECT MAP</span><h2>五科学习地图</h2></div>
            <button class="btn btn-ghost" data-action="navigate" data-view="knowledge">打开知识库 ${c("arrow")}</button>
          </div>
          <div class="subject-card-grid">
            ${w.map(r=>`
              <button class="subject-card" style="${z(r)}" data-action="open-subject-practice" data-subject="${r.id}">
                <span class="subject-card-top">
                  <span class="subject-card-glyph">${r.glyph}</span>
                  <span class="subject-card-arrow">${c("arrow")}</span>
                </span>
                <strong>${r.name}</strong>
                <span class="subject-card-book">${r.book}</span>
                <span class="subject-progress"><i style="width:${r.progress}%"></i></span>
                <small>${r.progress}% · ${r.chapters.length} 个单元</small>
              </button>`).join("")}
          </div>
        </section>

        <aside class="overview-side">
          <section class="week-card surface">
            <div class="section-heading compact">
              <div><span class="mini-kicker">FOCUS RHYTHM</span><h2>本周专注</h2></div>
              <span class="week-total">${_e()} 分钟</span>
            </div>
            <div class="week-chart" aria-label="近 7 天专注时长柱状图">
              ${e.map(r=>`
                <div class="week-bar ${r.isToday?"today":""}">
                  <span class="week-minutes">${r.minutes||""}</span>
                  <span class="week-track"><i style="height:${Math.max(8,r.minutes/t*100)}%"></i></span>
                  <small>${r.isToday?"今":r.day}</small>
                </div>`).join("")}
            </div>
          </section>

          <section class="recent-mistakes surface">
            <div class="section-heading compact">
              <div><span class="mini-kicker">REVIEW NEXT</span><h2>优先回看</h2></div>
              <button class="text-link" data-action="navigate" data-view="mistakes">全部错题 ${c("arrow")}</button>
            </div>
            <div class="compact-mistake-list">
              ${a.map(r=>{const l=J(r.questionId,r.subjectId);return`
                  <button class="compact-mistake" data-action="mistake-redo" data-question="${r.questionId}">
                    <span class="compact-subject" style="${z(l.subject)}">${l.subject.glyph}</span>
                    <span><strong>${l.question.chapter}</strong><small>${l.question.prompt.slice(0,35)}…</small></span>
                    ${c("chevron")}
                  </button>`}).join("")}
            </div>
          </section>
        </aside>
      </div>
    </main>`}function xs(e,t){return t?[e.title,e.subtitle,e.formula,e.caution,...e.points].join(" ").toLowerCase().includes(t.toLowerCase()):!0}function As(){const e=j(),t=i.knowledgeQuery.trim(),s=e.chapters.filter(r=>xs(r,t)),a=i.expanded[e.id],n=s[0]||e.chapters[0],o=r=>e.questions.filter(l=>l.chapterId===r).length;return`
    <main class="page-wrap knowledge-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">KNOWLEDGE BASE · 5 SUBJECTS</span>
          <h1 class="page-title">知识库</h1>
          <p class="page-subtitle">按教材册次与高频考点整理。先看知识骨架，再抓住公式与易错点，最后跳转到对应题目练习。</p>
        </div>
        <label class="search-box">
          ${c("search")}
          <input type="search" data-knowledge-search value="${k(i.knowledgeQuery)}" placeholder="搜索章节、公式或易错点" aria-label="搜索知识库" />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      <div class="knowledge-toolbar">
        ${ht(i.subjectId)}
        <span class="result-count" data-result-count>${s.length} / ${e.chapters.length} 个单元</span>
      </div>

      <div class="knowledge-grid">
        <section class="chapter-column" aria-live="polite">
          <div class="subject-intro-card" style="${z(e)}">
            <div class="subject-intro-main">
              <span class="subject-intro-glyph">${e.glyph}</span>
              <div>
                <span class="subject-intro-kicker">${e.edition}</span>
                <h2>${e.name} · ${e.book}</h2>
                <p>${e.summary}</p>
              </div>
            </div>
            <div class="subject-intro-progress">
              <strong>${e.progress}%</strong>
              <span>本册掌握度</span>
            </div>
          </div>

          <div class="chapter-list" data-chapter-list>
            ${s.map((r,l)=>{const p=!!t||a===r.id;return`
                <article class="chapter-card ${p?"open":""}" data-chapter-search="${k([r.title,r.subtitle,r.formula,r.caution,...r.points].join(" "))}">
                  <button class="chapter-trigger" data-action="toggle-chapter" data-chapter="${r.id}" aria-expanded="${p}">
                    <span class="chapter-number">${r.number}</span>
                    <span class="chapter-summary">
                      <span class="chapter-title-line"><strong>${r.title}</strong><small>${r.subtitle}</small></span>
                      <span class="chapter-progress-row">
                        <span class="chapter-progress-bar"><i style="width:${r.progress}%;background:${e.color}"></i></span>
                        <small>${r.progress}%</small>
                      </span>
                    </span>
                    <span class="chapter-toggle">${c("chevron")}</span>
                  </button>
                  <div class="chapter-content">
                    <div class="chapter-content-inner">
                      <div class="chapter-points">
                        <span class="content-label">本单元知识骨架</span>
                        <div class="point-grid">
                          ${r.points.map((m,h)=>`<span><i>${String(h+1).padStart(2,"0")}</i>${m}</span>`).join("")}
                        </div>
                      </div>
                      <div class="formula-card">
                        <span class="content-label">${c("spark")} 必记结论</span>
                        <strong>${r.formula}</strong>
                      </div>
                      <div class="caution-line">
                        <span>易错提醒</span>
                        <p>${r.caution}</p>
                      </div>
                      <div class="chapter-footer">
                        <span>${o(r.id)?`已有 ${o(r.id)} 道配套原型题`:"配套题目将在后续题库中补充"}</span>
                        <button class="btn btn-primary btn-small" data-action="practice-chapter" data-subject="${e.id}" data-chapter="${r.id}">去练本章 ${c("arrow")}</button>
                      </div>
                    </div>
                  </div>
                </article>`}).join("")}
          </div>
          <div class="knowledge-empty" data-knowledge-empty ${s.length?"hidden":""}>
            ${c("search")}
            <strong>没有找到匹配的知识点</strong>
            <p>换一个关键词，或切换到其他科目看看。</p>
          </div>
        </section>

        <aside class="knowledge-aside">
          <section class="knowledge-overview-card surface" style="${z(e)}">
            <div class="mini-card-head">
              <div><span class="mini-kicker">SUBJECT SNAPSHOT</span><h3>${e.name}学习概览</h3></div>
              ${c("more")}
            </div>
            <div class="progress-orbit" style="background:conic-gradient(${e.color} ${e.progress}%, #ece8de 0)">
              <span><strong>${e.progress}%</strong><small>掌握度</small></span>
            </div>
            <dl class="meta-list spacious">
              <div><dt>教材册次</dt><dd>${e.book}</dd></div>
              <div><dt>编排方式</dt><dd>${e.edition}</dd></div>
              <div><dt>知识单元</dt><dd>${e.chapters.length} 个</dd></div>
              <div><dt>考查权重</dt><dd>${e.exam}</dd></div>
            </dl>
          </section>

          <section class="key-note-card surface">
            <div class="mini-card-head">
              <div><span class="mini-kicker">KEY IDEA</span><h3>一张方法卡</h3></div>
              ${c("spark")}
            </div>
            <span class="key-note-unit">${n.number} · ${n.title}</span>
            <div class="formula-card warm"><strong>${n.formula}</strong></div>
            <div class="caution-line"><span>最容易丢分</span><p>${n.caution}</p></div>
          </section>

          <section class="catalog-note">
            <span>${c("book")}</span>
            <div><strong>章节目录为原型示例</strong><p>后续可按学校实际教材版本、教学进度和老师讲义继续补充与调整。</p></div>
          </section>
        </aside>
      </div>
    </main>`}function Es(){return i.mistakes.filter(e=>i.filterSubject==="all"||e.subjectId===i.filterSubject).filter(e=>i.filterStatus==="pending"?!e.mastered:i.filterStatus==="mastered"?e.mastered:!0).sort((e,t)=>Number(e.mastered)-Number(t.mastered)||new Date(t.updatedAt)-new Date(e.updatedAt))}function qs(){const e=i.mistakes.filter(o=>!o.mastered).length,t=i.mistakes.filter(o=>o.mastered).length,s=new Set(i.mistakes.map(o=>o.subjectId)).size,a=i.mistakes.length?Math.round(t/i.mistakes.length*100):0,n=Es();return`
    <main class="page-wrap mistakes-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">MISTAKE NOTEBOOK · REVIEW LOOP</span>
          <h1 class="page-title">错题本</h1>
          <p class="page-subtitle">错题不是失败，是下一次得分的线索。每道题都保留“我的答案、正确答案、错因和重做入口”。</p>
        </div>
        <button class="btn btn-primary" data-action="navigate" data-view="practice">去在线练习 ${c("arrow")}</button>
      </div>

      <section class="mistake-hero">
        <div class="mistake-hero-copy">
          <span class="hero-kicker">${c("target")} 复习闭环</span>
          <h2>把“错过一次”<br>变成“讲得出来”。</h2>
          <p>优先处理未掌握错题；重做后仍不确定，就回到知识库看对应章节的方法卡。</p>
        </div>
        <div class="mistake-metrics">
          <div><strong>${e}</strong><span>待巩固</span></div>
          <div><strong>${t}</strong><span>已掌握</span></div>
          <div><strong>${s}</strong><span>涉及科目</span></div>
          <div class="mastery-donut" style="background:conic-gradient(var(--lime) ${a}%, rgba(255,255,255,.13) 0)"><span>${a}%</span></div>
        </div>
      </section>

      <div class="mistake-filter-bar">
        <div class="filter-group">
          <button class="filter-chip ${i.filterSubject==="all"?"active":""}" data-action="mistake-filter-subject" data-filter="all">全部科目</button>
          ${w.map(o=>`<button class="filter-chip ${i.filterSubject===o.id?"active":""}" data-action="mistake-filter-subject" data-filter="${o.id}">${o.name}</button>`).join("")}
        </div>
        <div class="mistake-filter-controls">
          <div class="segmented-control" aria-label="按掌握状态筛选">
            ${[["all","全部"],["pending","待巩固"],["mastered","已掌握"]].map(([o,r])=>`
              <button class="${i.filterStatus===o?"active":""}" data-action="mistake-filter-status" data-filter="${o}">${r}</button>`).join("")}
          </div>
          ${i.filterSubject!=="all"||i.filterStatus!=="all"?`
            <button class="filter-reset" data-action="clear-mistake-filter">${c("refresh")} 重置筛选</button>`:""}
        </div>
      </div>

      <div class="mistake-list">
        ${n.length?n.map(o=>{const r=J(o.questionId,o.subjectId),l=r.question,p=l.options[o.userAnswer]??"未作答",m=l.options[l.correct];return`
            <article class="mistake-card surface ${o.mastered?"mastered":""}" style="${z(r.subject)}">
              <div class="mistake-card-head">
                <div class="mistake-tags">
                  <span class="mistake-subject"><i>${r.subject.glyph}</i>${r.subject.name}</span>
                  <span class="mistake-chapter">${r.chapter}</span>
                  <span class="mistake-date">${ot(o.updatedAt)}收录</span>
                </div>
                <span class="mastery-status ${o.mastered?"done":""}">${c(o.mastered?"check":"clock")} ${o.mastered?"已掌握":"待巩固"}</span>
              </div>
              <h2 class="mistake-prompt">${l.prompt}</h2>
              <div class="answer-compare">
                <div class="answer-box wrong">
                  <span>我的答案</span>
                  <strong>${Q[o.userAnswer]??"—"} · ${p}</strong>
                </div>
                <div class="answer-box correct">
                  <span>正确答案</span>
                  <strong>${Q[l.correct]} · ${m}</strong>
                </div>
              </div>
              <div class="mistake-note">
                <span>${c("pen")} 错因记录</span>
                <p>${k(o.note)}</p>
              </div>
              <details class="mistake-analysis">
                <summary>展开解析与易错提醒 ${c("chevron")}</summary>
                <p>${l.analysis}</p>
                <div class="trap-inline">${c("spark")} ${l.trap}</div>
              </details>
              <div class="mistake-card-footer">
                <span class="mistake-source">${c("book")} ${l.source}</span>
                <div class="mistake-actions">
                  <button class="btn btn-ghost btn-small danger" data-action="mistake-delete" data-id="${o.id}">移出错题本</button>
                  <button class="btn btn-light btn-small" data-action="mistake-master" data-id="${o.id}">${c(o.mastered?"refresh":"check")} ${o.mastered?"重新巩固":"标记已掌握"}</button>
                  <button class="btn btn-dark btn-small" data-action="mistake-redo" data-question="${o.questionId}">${c("pen")} 重做这道题</button>
                </div>
              </div>
            </article>`}).join(""):`
          <div class="mistake-empty surface">
            <span>${c("spark")}</span>
            <h2>这里暂时很清爽</h2>
            <p>当前筛选条件下还没有错题。可以切回“全部”，或去在线练习做一题。</p>
            <button class="btn btn-primary" data-action="clear-mistake-filter">查看全部错题</button>
          </div>`}
      </div>
    </main>`}function u(){const e={overview:"学习总览",knowledge:"知识库",practice:"在线练习",english:"英语听说",mistakes:"错题本"},t=i.view!==ze,s={overview:js,knowledge:As,practice:Is,english:rs,mistakes:qs}[i.view]();Ce.innerHTML=`
    <div class="app-shell">
      ${ys()}
      <div class="main-shell">
        ${$s()}
        ${Wt()}
        ${s}
      </div>
    </div>
    ${Zt()}
    ${fs()}
    ${ws()}`,t&&Ce.querySelector("main")?.classList.add("view-enter"),ze=i.view,document.title=`${e[i.view]} · 畅畅学习台`,document.body.classList.toggle("modal-open",E||!!y||q),Ts(),i.view==="practice"&&(we||pe!==I().id)&&(we=!1,Ne()),i.view==="english"&&!ie&&Re()}function Ts(){const e=H[i.zoomIndex]??1;document.documentElement.style.setProperty("--ui-scale",e)}function ne(e,t=null){const s=j(),a=s.questions.length,n=i.progress[s.id]||0,o=t===null?(n+e+a)%a:t;i.progress[s.id]=Math.max(0,Math.min(a-1,o)),f(),u()}function Ms(e,t){const s=new Date().toISOString(),a=i.mistakes.find(o=>o.questionId===e.id),n=`你选择了 ${Q[t]}，正确选项是 ${Q[e.correct]}。${e.trap}`;a?(a.userAnswer=t,a.mastered=!1,a.note=n,a.updatedAt=s):i.mistakes.unshift({id:`mistake-${Date.now()}`,questionId:e.id,subjectId:j().id,userAnswer:t,note:n,mastered:!1,createdAt:s,updatedAt:s})}function Ds(){const e=i.timer,t=X();if(t==="running"){e.elapsedMs=_(),e.startedAt=null,e.running=!1,f(),u(),d("计时已暂停，确认好后可继续。");return}if(t==="finished"||t==="idle"){const s=I();e.elapsedMs=0,e.finished=!1,e.boundSubjectId=i.subjectId,e.boundQuestionId=s.id}e.startedAt=Date.now(),e.running=!0,e.finished=!1,f(),u(),d(t==="paused"?"继续计时。":"计时已开始，由你决定何时停下。")}function Ps(){const e=X();if(e==="idle"||e==="finished")return;const t=_();if(t<1e3){d("计时不足 1 秒，再专注一会儿吧。");return}const s=i.timer;s.elapsedMs=t,s.startedAt=null,s.running=!1,s.finished=!0,i.sessions.push({id:`session-${Date.now()}`,subjectId:s.boundSubjectId,questionId:s.boundQuestionId,elapsedMs:t,finishedAt:new Date().toISOString()}),f(),u(),d(`本轮 ${N(t)} 已记录到专注历史。`)}const Ns=new Set(["navigate","choose-subject","open-subject-practice","select-subject-pill","practice-chapter","mistake-redo","start-practice","open-backup","select-speaking-prompt","prev-speaking-prompt","next-speaking-prompt","speak-prompt","delete-recording","apply-update","install-app","choose-backup-file","download-backup","copy-backup","restore-backup-text"]);function Rs(){q=!0,E=!1,y=null,u(),requestAnimationFrame(()=>document.querySelector(".install-guide-modal")?.focus())}async function Os(){if(De()){d("已经作为桌面应用打开，无需重复安装。");return}if(!U){Rs();return}const e=U;U=null;let t=!1;try{if(await e.prompt(),(await e.userChoice)?.outcome==="accepted"){me=!0;try{localStorage.setItem(de,"1")}catch{}d("正在安装到桌面。")}else d("已取消安装；再点“添加到桌面”可查看手动添加步骤。")}catch{t=!0}t&&(q=!0),u(),t&&requestAnimationFrame(()=>document.querySelector(".install-guide-modal")?.focus())}function Ls(){Ae=!1,u(),typeof ye=="function"?ye(!0):window.location.reload()}function Bs(e,t){const s=t.dataset;if($&&Ns.has(e)){d("正在录音，请先点击停止按钮保存，再切换页面或题目。");return}switch(e){case"navigate":te(s.view);break;case"choose-subject":case"open-subject-practice":i.subjectId=s.subject,f(),te("practice");break;case"select-subject-pill":i.subjectId=s.subject,f(),u();break;case"select-option":{const a=I();if((i.answers[a.id]||{submitted:!1}).submitted)return;i.answers[a.id]={selected:Number(s.option),submitted:!1},f(),u();break}case"submit-answer":{const a=I(),n=i.answers[a.id];if(!n||n.selected===null||n.selected===void 0){d("请先选择一个答案，再提交。");return}n.submitted=!0;const o=n.selected===a.correct;o||Ms(a,n.selected),f(),u(),d(o?"回答正确。":"已把这道题加入错题本。");break}case"retry-question":{const a=I();i.answers[a.id]={selected:null,submitted:!1},f(),u(),d("已清空本题作答，可以重新选择。");break}case"next-question":ne(1);break;case"question-select":ne(0,Number(s.index));break;case"timer-toggle":Ds();break;case"timer-finish":Ps();break;case"choose-process-photo":document.querySelector("#process-photo-input")?.click();break;case"view-process-photo":C.some(a=>a.id===s.photoId)&&(y=s.photoId,u());break;case"close-photo-viewer":y=null,u();break;case"delete-process-photo":window.confirm("确定删除这张过程图吗？")&&Jt(s.photoId);break;case"toggle-chapter":{const a=j();i.expanded[a.id]=i.expanded[a.id]===s.chapter?null:s.chapter,f(),u();break}case"practice-chapter":{i.subjectId=s.subject;const a=j(),n=a.questions.findIndex(o=>o.chapterId===s.chapter);n>=0&&(i.progress[a.id]=n),f(),te("practice");break}case"mistake-filter-subject":i.filterSubject=s.filter,f(),u();break;case"mistake-filter-status":i.filterStatus=s.filter,f(),u();break;case"clear-mistake-filter":i.filterSubject="all",i.filterStatus="all",f(),u();break;case"mistake-redo":{const a=G[s.question];if(!a)return;const n=w.find(o=>o.id===a.subjectId);i.subjectId=n.id,i.progress[n.id]=n.questions.findIndex(o=>o.id===a.id),i.answers[a.id]={selected:null,submitted:!1},f(),te("practice"),d(`已定位到${n.name} · ${a.chapter}。`);break}case"mistake-master":{const a=i.mistakes.find(n=>n.id===s.id);if(!a)return;a.mastered=!a.mastered,a.updatedAt=new Date().toISOString(),f(),u(),d(a.mastered?"已标记为掌握，继续保持。":"已移回待巩固列表。");break}case"mistake-delete":{if(!i.mistakes.find(n=>n.id===s.id)||!window.confirm("确定把这道题移出错题本吗？"))return;i.mistakes=i.mistakes.filter(n=>n.id!==s.id),f(),u(),d("已移出错题本。");break}case"speak-prompt":es(s.mode==="slow"?"slow":"normal");break;case"select-speaking-prompt":dt(s.promptId);break;case"prev-speaking-prompt":He(-1);break;case"next-speaking-prompt":He(1);break;case"toggle-prompt-recording":is();break;case"delete-recording":os();break;case"open-backup":bs();break;case"close-backup":E=!1,u();break;case"download-backup":us();break;case"copy-backup":hs();break;case"choose-backup-file":document.querySelector("#backup-file-input")?.click();break;case"restore-backup-text":{const a=document.querySelector("#backup-import-text");if(!a?.value.trim()){d("请先选择备份文件，或把备份文本粘贴到输入框。");return}mt(a.value);break}case"install-app":Os();break;case"close-install-guide":q=!1,u();break;case"dismiss-install":me=!0;try{localStorage.setItem(de,"1")}catch{}u();break;case"apply-update":Ls();break;case"start-practice":te("practice");break;case"zoom-out":i.zoomIndex=Math.max(0,i.zoomIndex-1),f(),u();break;case"zoom-in":i.zoomIndex=Math.min(H.length-1,i.zoomIndex+1),f(),u();break;case"zoom-reset":i.zoomIndex=1,f(),u();break}}document.addEventListener("click",e=>{const t=e.target.closest("[data-action]");if(!t){e.target.matches?.(".modal-backdrop")&&(q?(q=!1,u()):y?(y=null,u()):E&&(E=!1,u()));return}t.tagName==="A"&&e.preventDefault(),Bs(t.dataset.action,t)});document.addEventListener("change",async e=>{const t=e.target;if(t.id==="process-photo-input"){const s=[...t.files||[]];t.value="",s.length&&await Yt(s);return}if(t.id==="backup-file-input"){const s=t.files?.[0];if(t.value="",!s)return;if(s.size>95*1024*1024){d("备份文件太大，无法在这台设备上安全恢复。");return}try{const a=await s.text();await mt(a)}catch{d("读取备份文件失败，请确认文件完整后重试。")}}});document.addEventListener("input",e=>{const t=e.target.closest("[data-knowledge-search]");if(t){const a=t.value.trim();i.knowledgeQuery=t.value;const n=[...document.querySelectorAll("[data-chapter-search]")];let o=0;n.forEach(p=>{const m=!a||p.dataset.chapterSearch.toLowerCase().includes(a.toLowerCase());p.hidden=!m,p.classList.toggle("open",m&&!!a),m&&(o+=1)});const r=document.querySelector("[data-knowledge-empty]");r&&(r.hidden=o>0);const l=document.querySelector("[data-result-count]");l&&(l.textContent=`${o} / ${n.length} 个单元`);return}const s=e.target.closest("[data-scratch-id]");s&&(i.scratches[s.dataset.scratchId]=s.value,f())});let A=null,bt=0;function Oe(e){const t=e.changedTouches?.[0]||e.touches?.[0];return t?{x:t.clientX,y:t.clientY}:{x:e.clientX,y:e.clientY}}function ft(e){if(!(e.type==="touchstart"||e.pointerType==="touch")||i.view!=="practice"||Date.now()-bt<420||A&&Date.now()-A.time<100)return;const s=e.target.closest("button, a, input, textarea, summary, [role='button']");if(s&&!s.matches(".option-item:disabled")||!e.target.closest("[data-swipe-zone]"))return;const a=Oe(e);A={x:a.x,y:a.y,lastX:a.x,lastY:a.y,time:Date.now()}}function gt(e){if(!A)return;const t=Oe(e);A.lastX=t.x,A.lastY=t.y}function vt(e){if(!A)return;const t=A;if(A=null,i.view!=="practice")return;const s=Oe(e),a=s.x-t.x,n=s.y-t.y;Date.now()-t.time>800||Math.abs(a)<64||Math.abs(a)<Math.abs(n)*1.35||(bt=Date.now(),ne(a<0?1:-1))}document.addEventListener("pointerdown",ft);document.addEventListener("pointermove",gt,{passive:!0});document.addEventListener("pointerup",vt);document.addEventListener("pointercancel",()=>{A=null});document.addEventListener("touchstart",ft,{passive:!0});document.addEventListener("touchmove",gt,{passive:!0});document.addEventListener("touchend",vt,{passive:!0});document.addEventListener("touchcancel",()=>{A=null},{passive:!0});document.addEventListener("keydown",e=>{const t=e.target.tagName;if(e.key==="Escape"){if($){be(),d("已结束录音并保存。");return}ee(!1),q?(q=!1,u()):y?(y=null,u()):E&&(E=!1,u());return}["INPUT","TEXTAREA"].includes(t)||i.view==="practice"&&(e.key==="ArrowRight"&&ne(1),e.key==="ArrowLeft"&&ne(-1))});window.addEventListener("hashchange",()=>{$&&be(),i.view==="english"&&F()!=="english"&&ee(!1),i.view=F(),f(),u(),window.scrollTo(0,0)});window.addEventListener("online",()=>{Ee=!0,u(),d("网络已恢复，继续学习吧。")});window.addEventListener("offline",()=>{Ee=!1,u(),d("已进入离线状态，本机题目和记录仍可使用。")});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),U=e,u()});window.addEventListener("appinstalled",()=>{U=null,me=!0,q=!1;try{localStorage.setItem(de,"1")}catch{}u(),d("已添加到桌面，可以从桌面图标直接打开。")});window.addEventListener("beforeunload",e=>{$&&(e.preventDefault(),e.returnValue="")});window.addEventListener("pagehide",()=>{if($)try{$.stop()}catch{}ue?.getTracks?.().forEach(e=>e.stop()),R&&window.clearInterval(R)});window.setInterval(()=>{if(!i.timer.running)return;const e=N(_());document.querySelectorAll("[data-timer-digits]").forEach(t=>{t.textContent=e})},250);function Cs(){if("serviceWorker"in navigator)try{ye=It({immediate:!0,onNeedRefresh(){Ae=!0,u(),d("发现新版本，准备好后点击“更新并刷新”。")},onOfflineReady(){d("离线缓存已完成，之后断网也能打开已加载内容。")},onRegisteredSW(e,t){Et=t||null,t&&window.setInterval(()=>t.update().catch(()=>{}),3600*1e3)}})}catch{}}async function Us(){if(window.location.hash||window.history.replaceState(null,"","#practice"),i.view=F(),i.zoomIndex=Math.max(0,Math.min(H.length-1,Number(i.zoomIndex)||1)),!Je)try{const e=await Pt();e&&(i=qe(e),i.view=F(),i.zoomIndex=Math.max(0,Math.min(H.length-1,Number(i.zoomIndex)||1)),f())}catch{}Ye=!0,et(),u(),Cs()}Us();
