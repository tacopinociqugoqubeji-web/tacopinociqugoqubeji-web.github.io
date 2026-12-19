(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const w=[{id:"math",name:"数学",glyph:"∑",book:"选择性必修二",edition:"人教A版 · 示例章节",color:"#2458d8",soft:"#e9efff",progress:64,exam:"约 32 分",summary:"把数列与导数串成一条线：先看规律，再理解变化率，最后落到函数性质与综合题。",chapters:[{id:"math-c1",number:"01",title:"数列的概念与表示",subtitle:"通项公式与前 n 项和",progress:76,points:["数列的项与通项公式","由前 n 项和求通项","递推关系初步","数列的单调性与最值"],formula:"aₙ = Sₙ − Sₙ₋₁（n ≥ 2）",caution:"使用 aₙ = Sₙ − Sₙ₋₁ 时，别漏掉对 n = 1 的单独检验。"},{id:"math-c2",number:"02",title:"等差数列",subtitle:"通项、求和与性质",progress:68,points:["等差数列的通项公式","等差中项","前 n 项和公式","片段和的性质"],formula:"Sₙ = n(a₁ + aₙ) ÷ 2",caution:"已知 Sₙ 求最值时，先判断公差正负，再看二次函数对称轴。"},{id:"math-c3",number:"03",title:"等比数列",subtitle:"公比、求和与分类讨论",progress:58,points:["等比数列的通项","等比中项","等比数列的前 n 项和","q = 1 的特殊情况"],formula:"Sₙ = a₁(1 − qⁿ) ÷ (1 − q)，q ≠ 1",caution:"求和前先看公比 q 是否等于 1，这是最高频的分类讨论点。"},{id:"math-c4",number:"04",title:"导数的概念与运算",subtitle:"平均变化率到瞬时变化率",progress:54,points:["导数的几何意义","基本初等函数的导数","四则运算求导法则","复合函数求导"],formula:"f′(x₀) = 曲线在 x = x₀ 处的切线斜率",caution:"“在点 P 处的切线”与“过点 P 的切线”不是同一个问题。"},{id:"math-c5",number:"05",title:"导数在研究函数中的应用",subtitle:"单调性、极值与最值",progress:49,points:["导数与函数单调性","极值点与极值","闭区间上的最值","恒成立与参数问题"],formula:"f′(x) > 0 ⇒ f(x) 在该区间单调递增",caution:"导数为零不一定是极值点，要结合导数变号判断。"}],questions:[{id:"math-q1",chapterId:"math-c2",chapter:"等差数列",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 数列",prompt:"已知等差数列 {aₙ} 中，a₁ = 2，a₄ = 11，则该数列的第 6 项 a₆ 为多少？",options:["14","16","17","20"],correct:2,analysis:"设公差为 d。由 a₄ = a₁ + 3d，得 11 = 2 + 3d，所以 d = 3。于是 a₆ = a₁ + 5d = 2 + 5 × 3 = 17。",trap:"先由已知项求公差，再求目标项；不要直接把项数差当成 4。"},{id:"math-q2",chapterId:"math-c4",chapter:"导数及其应用",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修二 · 导数",prompt:"已知函数 f(x) = x³ − 3x，则曲线 y = f(x) 在 x = 2 处的切线斜率为多少？",options:["6","9","12","15"],correct:1,analysis:"求导得 f′(x) = 3x² − 3。代入 x = 2，得到 f′(2) = 3 × 2² − 3 = 9。导数在 x = 2 处的值就是该点切线的斜率。",trap:"切线斜率是导数值，不需要再代入原函数求纵坐标。"},{id:"math-q3",chapterId:"math-c3",chapter:"等比数列",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 数列",prompt:"在各项均为正数的等比数列 {aₙ} 中，a₁ = 1，a₃ = 4，则 a₅ 等于多少？",options:["8","12","16","32"],correct:2,analysis:"设公比为 q，则 a₃ = a₁q²，即 4 = q²。因为各项均为正数，所以 q = 2。因此 a₅ = a₁q⁴ = 1 × 2⁴ = 16。",trap:"也可以用等比中项：a₃² = a₂a₄，或直接利用 a₅ = a₃q²。"}]},{id:"physics",name:"物理",glyph:"φ",book:"选择性必修二",edition:"人教版 · 示例章节",color:"#e05e42",soft:"#fff0eb",progress:51,exam:"约 30 分",summary:"围绕“场与电路”建立模型：先判断受力与方向，再用定律定量计算，最后回到能量与周期。",chapters:[{id:"physics-c1",number:"01",title:"安培力与洛伦兹力",subtitle:"磁场对电流与运动电荷的作用",progress:62,points:["安培力的方向与大小","左手定则","洛伦兹力","带电粒子在匀强磁场中的运动"],formula:"F = BIL sin θ；f = qvB sin θ",caution:"左手定则判断安培力、右手定则判断感应电流，方向题先写清“谁的手”。"},{id:"physics-c2",number:"02",title:"电磁感应",subtitle:"磁通量变化与感应电流",progress:56,points:["磁通量及其变化","法拉第电磁感应定律","楞次定律","导体棒切割磁感线"],formula:"E = nΔΦ/Δt；E = BLv（垂直切割）",caution:"用楞次定律时按“原磁场方向—磁通量增减—感应磁场方向—感应电流方向”逐步判断。"},{id:"physics-c3",number:"03",title:"交变电流",subtitle:"峰值、有效值与周期频率",progress:48,points:["正弦式交变电流","峰值与有效值","周期与频率","理想变压器"],formula:"U有效 = U峰值 ÷ √2；f = 1/T",caution:"电表示数、额定值和计算电功通常使用有效值，只有电容器耐压看峰值。"},{id:"physics-c4",number:"04",title:"电磁振荡与电磁波",subtitle:"LC 振荡与电磁波谱",progress:42,points:["LC 振荡电路","振荡周期与频率","麦克斯韦电磁场理论","电磁波谱"],formula:"T = 2π√(LC)",caution:"区分电磁振荡的能量转化与电磁波的传播条件。"},{id:"physics-c5",number:"05",title:"传感器",subtitle:"把物理量转成电信号",progress:39,points:["光敏电阻","热敏电阻","电阻式传感器","传感器电路分析"],formula:"敏感元件 → 转换元件 → 转换电路",caution:"先找敏感元件的阻值随哪个物理量变化，再看它在电路中的分压关系。"}],questions:[{id:"physics-q1",chapterId:"physics-c1",chapter:"安培力与洛伦兹力",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 磁场",prompt:"一根长为 0.2 m 的直导线垂直放入匀强磁场中，导线中的电流为 2 A，磁感应强度为 0.5 T，则导线所受安培力大小为多少？",options:["0.1 N","0.2 N","0.4 N","0 N"],correct:1,analysis:"导线与磁场垂直，安培力 F = BIL = 0.5 × 2 × 0.2 = 0.2 N，方向由左手定则判断。",trap:"公式 F = BIL 只在导线与磁场垂直时直接成立；若平行则安培力为零。"},{id:"physics-q2",chapterId:"physics-c2",chapter:"电磁感应",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修二 · 电磁感应",prompt:"一个 100 匝的线圈处于磁场中，若穿过每匝线圈的磁通量均匀变化，且磁通量的变化率为 0.02 Wb/s，不考虑其他损耗，线圈中产生的感应电动势为多少？",options:["0.2 V","2 V","20 V","200 V"],correct:1,analysis:"由法拉第电磁感应定律，E = nΔΦ/Δt = 100 × 0.02 V = 2 V。注意磁通量的变化率已经给出了单匝的变化情况。",trap:"匝数 n 要乘在磁通量变化率上；单位 Wb/s 等价于 V。"},{id:"physics-q3",chapterId:"physics-c3",chapter:"交变电流",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修二 · 交变电流",prompt:"某正弦式交变电压的瞬时值表达式为 u = 220√2 sin(100πt) V，则该电压的有效值和频率分别是多少？",options:["220 V，50 Hz","220√2 V，50 Hz","220 V，100 Hz","311 V，100π Hz"],correct:0,analysis:"正弦式交变电流的有效值 U = U峰值 ÷ √2 = 220√2 ÷ √2 = 220 V。角频率 ω = 100π rad/s，所以 f = ω/(2π) = 50 Hz。",trap:"表达式中的 √2 是峰值系数，角频率 ω 还要除以 2π 才是频率。"}]},{id:"chemistry",name:"化学",glyph:"H",book:"必修三",edition:"按学校进度 · 示例单元",color:"#25836d",soft:"#e6f4ef",progress:43,exam:"约 24 分",summary:"用“结构决定性质、性质决定用途”的线索连接元素、能量与有机基础，并强化实验表达。",chapters:[{id:"chemistry-c1",number:"01",title:"物质结构与元素周期律",subtitle:"位置、结构、性质三者联动",progress:58,points:["原子结构与核外电子排布","元素周期表的结构","元素周期律","化学键与分子结构"],formula:"同周期从左到右：金属性减弱，非金属性增强",caution:"比较微粒半径先看电子层数，再看核电荷数，最后看最外层电子数。"},{id:"chemistry-c2",number:"02",title:"化学反应与能量",subtitle:"化学键、热量与电能",progress:47,points:["吸热反应与放热反应","反应热与键能","原电池工作原理","电极反应式"],formula:"ΔH = 反应物键能总和 − 生成物键能总和",caution:"原电池中电子只走外电路，溶液中靠离子定向移动导电。"},{id:"chemistry-c3",number:"03",title:"化学反应速率与限度",subtitle:"快慢、催化剂与平衡",progress:39,points:["反应速率的表示","影响速率的因素","催化剂与活化能","可逆反应与化学平衡"],formula:"v = Δc ÷ Δt",caution:"催化剂降低正、逆反应活化能，但不改变反应的 ΔH。"},{id:"chemistry-c4",number:"04",title:"有机化合物基础",subtitle:"官能团决定性质",progress:32,points:["烃的分类与结构","官能团与性质","取代、加成与聚合","有机实验基础"],formula:"结构决定性质，官能团是反应发生时的主要“部位”",caution:"做题时先圈出官能团，再判断可能发生的反应类型。"}],questions:[{id:"chemistry-q1",chapterId:"chemistry-c1",chapter:"元素周期律",type:"单项选择题",level:"基础巩固",difficulty:1,source:"必修三 · 物质结构",prompt:"下列关于元素周期律的递变规律中，正确的是哪一项？",options:["同周期从左到右，原子半径逐渐增大","同主族从上到下，金属性逐渐减弱","同周期从左到右，非金属性逐渐增强","同主族从上到下，电负性逐渐增强"],correct:2,analysis:"同一周期从左到右，核电荷数增大、电子层数不变，原子半径逐渐减小，非金属性逐渐增强；同一主族从上到下，电子层数增多，金属性增强、电负性减弱。",trap:"把“周期律”拆成横向和纵向两张表来记，比死记整句更稳。"},{id:"chemistry-q2",chapterId:"chemistry-c2",chapter:"化学反应与能量",type:"单项选择题",level:"能力提升",difficulty:2,source:"必修三 · 原电池",prompt:"将锌片和铜片用导线连接后，同时插入稀硫酸中构成原电池。下列说法正确的是哪一项？",options:["铜片是负极","电子由铜片经导线流向锌片","锌电极发生氧化反应","溶液中 H⁺ 向锌电极移动"],correct:2,analysis:"锌比铜活泼，锌作负极，失电子发生氧化反应：Zn − 2e⁻ = Zn²⁺。电子由锌片经外电路流向铜片；铜片上 H⁺ 得电子生成氢气，所以 H⁺ 向铜电极移动。",trap:"先判断活动性，再确定正负极、电子流向和离子移动方向。"},{id:"chemistry-q3",chapterId:"chemistry-c3",chapter:"化学反应速率",type:"单项选择题",level:"基础巩固",difficulty:1,source:"必修三 · 反应速率",prompt:"向过氧化氢分解反应中加入少量二氧化锰，反应速率明显加快。其主要原因是什么？",options:["提高了反应的活化能","降低了反应的活化能","增大了反应的 ΔH","使过氧化氢的浓度增大"],correct:1,analysis:"二氧化锰在此反应中作催化剂，能改变反应路径、降低反应所需活化能，使更多分子成为活化分子，从而加快反应速率；它不改变反应的 ΔH。",trap:"催化剂参与反应但反应前后质量和化学性质不变，宏观上不改变反应热。"}]},{id:"biology",name:"生物",glyph:"DNA",book:"选择性必修一",edition:"人教版 · 稳态与调节",color:"#8a6a25",soft:"#f8efd7",progress:57,exam:"约 22 分",summary:"用“结构—信号—调节—稳态”的主线理解人体与植物，把零散名词放回调节过程。",chapters:[{id:"biology-c1",number:"01",title:"人体的内环境与稳态",subtitle:"细胞生活的液体环境",progress:72,points:["体液的组成","内环境的成分与理化性质","内环境是细胞与外界交换的媒介","稳态及其调节机制"],formula:"血浆 ⇄ 组织液 → 淋巴液 → 血浆",caution:"消化道、呼吸道、膀胱等与外界相通的腔道不属于内环境。"},{id:"biology-c2",number:"02",title:"神经调节",subtitle:"兴奋的产生、传导与传递",progress:63,points:["神经元与反射弧","静息电位与动作电位","兴奋在神经纤维上的传导","突触传递"],formula:"静息电位：K⁺ 外流；动作电位：Na⁺ 内流",caution:"兴奋在突触处只能单向传递，因为神经递质只由突触前膜释放。"},{id:"biology-c3",number:"03",title:"体液调节",subtitle:"激素、分级调节与反馈",progress:55,points:["激素调节的特点","血糖平衡调节","甲状腺激素的分级调节","体温与水盐平衡"],formula:"下丘脑 → 垂体 → 甲状腺 → 甲状腺激素（负反馈）",caution:"分级调节和负反馈要一起画成闭环，否则容易记反“促进”和“抑制”。"},{id:"biology-c4",number:"04",title:"免疫调节",subtitle:"三道防线与特异性免疫",progress:49,points:["免疫系统的组成","非特异性免疫","体液免疫与细胞免疫","免疫失调与疫苗"],formula:"B 细胞 → 浆细胞 → 抗体；细胞毒性 T 细胞 → 靶细胞裂解",caution:"浆细胞不能识别抗原，但能分泌抗体；抗体本身不直接消灭抗原。"},{id:"biology-c5",number:"05",title:"植物生命活动的调节",subtitle:"生长素及其他植物激素",progress:44,points:["生长素的发现与运输","生长素的生理作用","其他植物激素","环境因素参与调节"],formula:"低浓度促进、高浓度抑制（具体还要看器官与敏感度）",caution:"生长素“两重性”要同时写浓度、器官和促进/抑制，不能只背四个字。"}],questions:[{id:"biology-q1",chapterId:"biology-c1",chapter:"内环境与稳态",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修一 · 稳态",prompt:"下列物质中，属于人体内环境组成成分的是哪一项？",options:["血浆蛋白","胃蛋白酶","尿液","细胞呼吸酶"],correct:0,analysis:"血浆蛋白存在于血浆中，血浆属于内环境。胃蛋白酶在消化道中，尿液在膀胱中，细胞呼吸酶在细胞内，它们都不属于内环境的组成成分。",trap:"判断内环境成分时，先看它是否位于血浆、组织液或淋巴液中。"},{id:"biology-q2",chapterId:"biology-c2",chapter:"神经调节",type:"单项选择题",level:"能力提升",difficulty:2,source:"选择性必修一 · 神经调节",prompt:"关于神经纤维上静息电位和动作电位的形成，下列说法正确的是哪一项？",options:["静息电位主要与 Na⁺ 内流有关","动作电位主要与 K⁺ 外流有关","静息电位主要由 K⁺ 外流形成","动作电位峰值只由细胞外 Na⁺ 浓度决定，与 K⁺ 无关"],correct:2,analysis:"神经细胞静息时膜主要对 K⁺ 有通透性，K⁺ 外流使膜外正电位高于膜内，形成静息电位；受到刺激时 Na⁺ 通道开放，Na⁺ 内流形成动作电位。",trap:"记住“静息靠钾出，动作靠钠进”，再结合浓度梯度理解。"},{id:"biology-q3",chapterId:"biology-c4",chapter:"免疫调节",type:"单项选择题",level:"基础巩固",difficulty:1,source:"选择性必修一 · 免疫调节",prompt:"在体液免疫过程中，能够大量合成并分泌抗体的是哪种细胞？",options:["辅助性 T 细胞","B 细胞","浆细胞","记忆 B 细胞"],correct:2,analysis:"B 细胞受到抗原刺激后，在辅助性 T 细胞等的作用下增殖分化为浆细胞和记忆 B 细胞；浆细胞负责合成并分泌抗体。",trap:"注意区分“识别抗原的 B 细胞”和“分泌抗体的浆细胞”，两者功能不同。"}]},{id:"english",name:"英语",glyph:"Aa",book:"高考高频题",edition:"教材未定 · 按题型组织",color:"#7153b8",soft:"#f0ebfb",progress:38,exam:"按题型积累",summary:"不依赖单一教材，以高考高频题型为骨架：先拆句子，再找证据，最后把错因收进可复用的方法卡。",chapters:[{id:"english-c1",number:"01",title:"阅读理解 · 细节题",subtitle:"回文定位与同义转换",progress:52,points:["题干关键词定位","原文同义替换","干扰项常见设错","段落作用题"],formula:"题干定位 → 原文证据 → 同义匹配 → 排除绝对项",caution:"原文出现过某个词，不代表含该词的选项就是答案，要看逻辑关系是否一致。"},{id:"english-c2",number:"02",title:"语法填空 · 动词",subtitle:"谓语还是非谓语，先看句子结构",progress:46,points:["主谓一致","时态与语态","非谓语动词","情态动词与虚拟语气"],formula:"先找谓语，再判成分，最后看时态、语态和主谓一致",caution:"空格所在句已有谓语时，先考虑非谓语形式，不要见动词就填谓语。"},{id:"english-c3",number:"03",title:"七选五 · 衔接",subtitle:"代词、复现与逻辑关系",progress:41,points:["代词指代","词汇复现","转折与因果","段首与段尾句"],formula:"先读选项抓线索，再回原文看空前空后的逻辑桥",caution:"只凭“读起来顺”很容易误选，必须找到明确的指代或复现证据。"},{id:"english-c4",number:"04",title:"完形填空 · 语境",subtitle:"建立人物、情节与情感线",progress:34,points:["上下文复现","人物情感变化","动作与因果链","熟词生义"],formula:"先通读抓主线，再回填看搭配，最后通读验逻辑",caution:"第一遍不要停在生词上，先抓故事主线和情感走向。"},{id:"english-c5",number:"05",title:"读后续写 · 情节",subtitle:"从原文伏笔到两段衔接",progress:29,points:["人物与冲突梳理","首句衔接","动作—心理—对话描写","结尾主题回扣"],formula:"读懂冲突 → 接住首句 → 设计转折 → 回扣主题",caution:"续写不是另起一个故事，每段都要回应原文人物、线索和所给首句。"}],questions:[{id:"english-q1",chapterId:"english-c2",chapter:"语法填空",type:"单项选择 · 语法填空",level:"基础巩固",difficulty:1,source:"高考高频题 · 主谓一致",prompt:"The number of students who chose chemistry as their elective ___ increasing year by year. 请选择最恰当的选项。",options:["is","are","were","have"],correct:0,analysis:"句子的主语是 The number（……的数量），表示单数含义，谓语用单数；who chose chemistry as their elective 是修饰 students 的定语从句。因此填 is。",trap:"The number of + 复数名词作主语，谓语用单数；A number of + 复数名词作主语，谓语用复数。"},{id:"english-q2",chapterId:"english-c1",chapter:"阅读理解",type:"阅读理解 · 细节题",level:"能力提升",difficulty:2,source:"高考高频题 · 细节理解",prompt:"阅读短文：Every Saturday, volunteers at the Maple Street Repair Café help neighbors fix broken lamps, chairs and small machines. Instead of throwing things away, visitors learn how to give them a second life. What do volunteers mainly help visitors do?",options:["Buy new household machines.","Repair broken items instead of throwing them away.","Sell old furniture at low prices.","Collect rubbish from the neighborhood."],correct:1,analysis:"原文明确说 volunteers help neighbors fix broken lamps, chairs and small machines，并强调 Instead of throwing things away。选项 B 的 repair broken items 与 fix broken... 同义，instead of throwing them away 与原文对应。",trap:"先锁定 volunteers、help、fix 等关键词，再找同义替换；不要被原文零散词汇带偏。"},{id:"english-q3",chapterId:"english-c3",chapter:"七选五",type:"单项选择 · 七选五",level:"能力提升",difficulty:2,source:"高考高频题 · 语篇衔接",prompt:"阅读句子：Every year, millions of useful items are thrown away. ___ At a repair café, volunteers help visitors mend them and share practical skills. Which sentence best fits the blank?",options:["This is where repair cafés can help.","However, new products are often expensive.","Volunteers also prefer to work outdoors.","As a result, people should shop more carefully."],correct:0,analysis:"空前说大量仍有用的物品被丢弃，空后立刻介绍 At a repair café 中志愿者帮助修补。A 项“这正是维修咖啡馆能够发挥作用的地方”用 This 指代前一句的问题，并自然引出后一句的 repair café，衔接最紧密。",trap:"七选五要找“指代 + 复现 + 逻辑”三重证据；A 项同时回应了前文问题并复现 repair café。"}]}],V=Object.fromEntries(w.flatMap(e=>e.questions.map(t=>[t.id,{...t,subjectId:e.id}]))),S=[{id:"speak-1",tag:"主谓一致",title:"The number of…",sentence:"The number of students who join the reading club has increased steadily.",translation:"参加阅读社团的学生人数稳步增加。",tip:"the number of + 复数名词，中心词是 number，谓语动词用单数。"},{id:"speak-2",tag:"倒装句",title:"Not until…",sentence:"Not until the rain stopped did we realize how long we had been waiting.",translation:"直到雨停了，我们才意识到已经等了多久。",tip:"Not until 置于句首时，主句要用部分倒装：did we realize。"},{id:"speak-3",tag:"主语从句",title:"What matters most…",sentence:"What matters most is not how fast you read, but how well you understand.",translation:"最重要的不是你读得多快，而是你理解得多好。",tip:"What 引导主语从句，is 前是主语，not…but… 连接两个并列表语。"},{id:"speak-4",tag:"高频搭配",title:"Instead of…",sentence:"Instead of throwing useful items away, volunteers help neighbors repair them.",translation:"志愿者没有把有用的物品扔掉，而是帮助邻居修补它们。",tip:"instead of 后接动名词；help sb. do sth. 用动词原形。"},{id:"speak-5",tag:"虚拟语气",title:"If I had…",sentence:"If I had set aside ten minutes every day, I would have finished the review earlier.",translation:"如果我每天留出十分钟，我本可以更早完成复习。",tip:"与过去事实相反：从句用 had done，主句用 would have done。"}];function ft(){const t=Date.now();return[["math-q1",0,0,"第一天代公式时把 a₄ 当成了 a₅，项数差多数了一项。","2026-12-19T19:24:00.000Z",!1],["physics-q2",1,0,"只算了 ΔΦ/Δt，忘记乘线圈匝数 n。","2026-12-18T20:10:00.000Z",!1],["biology-q2",2,0,"把静息电位和动作电位的离子流动记反了。","2026-12-17T18:42:00.000Z",!1],["english-q1",3,1,"被 of 后面的复数名词干扰，主语其实是 The number。","2026-12-16T19:05:00.000Z",!1],["chemistry-q2",4,0,"没有先判断锌、铜的活动性，正负极判断错误。","2026-12-15T18:30:00.000Z",!1],["physics-q3",5,0,"把角频率 ω = 100π 直接当成了频率。","2026-12-12T17:52:00.000Z",!0],["math-q3",6,1,"漏掉了“各项均为正数”对公比符号的限制。","2026-12-10T19:18:00.000Z",!0]].map(([a,n,o,r,c,p],m)=>({id:`seed-${m+1}`,questionId:a,subjectId:V[a].subjectId,userAnswer:o,note:r,mastered:p,createdAt:n<=1?new Date(t-n*864e5).toISOString():c,updatedAt:n<=1?new Date(t-n*864e5).toISOString():c}))}function gt(){const t=Date.now();return[{daysAgo:1,subjectId:"math",questionId:"math-q2",seconds:1062},{daysAgo:1,subjectId:"english",questionId:"english-q2",seconds:728},{daysAgo:2,subjectId:"physics",questionId:"physics-q2",seconds:1284},{daysAgo:2,subjectId:"biology",questionId:"biology-q2",seconds:911},{daysAgo:3,subjectId:"math",questionId:"math-q1",seconds:1175},{daysAgo:4,subjectId:"chemistry",questionId:"chemistry-q2",seconds:1456},{daysAgo:4,subjectId:"english",questionId:"english-q1",seconds:708},{daysAgo:5,subjectId:"physics",questionId:"physics-q1",seconds:988},{daysAgo:6,subjectId:"biology",questionId:"biology-q1",seconds:832},{daysAgo:6,subjectId:"math",questionId:"math-q3",seconds:1084}].map((s,a)=>({id:`seed-session-${a+1}`,subjectId:s.subjectId,questionId:s.questionId,elapsedMs:s.seconds*1e3,finishedAt:new Date(t-s.daysAgo*864e5).toISOString()}))}const vt="modulepreload",wt=function(e){return"/"+e},Ne={},yt=function(t,s,a){let n=Promise.resolve();if(s&&s.length>0){let m=function(h){return Promise.all(h.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};var r=m;document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),p=c?.nonce||c?.getAttribute("nonce");n=m(s.map(h=>{if(h=wt(h),h in Ne)return;Ne[h]=!0;const g=h.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${v}`))return;const b=document.createElement("link");if(b.rel=g?"stylesheet":vt,g||(b.as="script"),b.crossOrigin="",b.href=h,p&&b.setAttribute("nonce",p),document.head.appendChild(b),g)return new Promise((D,R)=>{b.addEventListener("load",D),b.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(c){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=c,window.dispatchEvent(p),!p.defaultPrevented)throw c}return n.then(c=>{for(const p of c||[])p.status==="rejected"&&o(p.reason);return t().catch(o)})};function $t(e={}){const{immediate:t=!1,onNeedReload:s,onNeedRefresh:a,onOfflineReady:n,onRegistered:o,onRegisteredSW:r,onRegisterError:c}=e;let p,m,h;const g=async(b=!0)=>{await m,h?.()};async function v(){if("serviceWorker"in navigator){if(p=await yt(async()=>{const{Workbox:b}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:b}},[]).then(({Workbox:b})=>new b("/sw.js",{scope:"/",type:"classic"})).catch(b=>{c?.(b)}),!p)return;h=()=>{p?.messageSkipWaiting()};{let b=!1;const D=()=>{b=!0,p?.addEventListener("controlling",R=>{R.isUpdate&&(s?s():window.location.reload())}),a?.()};p.addEventListener("installed",R=>{typeof R.isUpdate>"u"?typeof R.isExternal<"u"&&R.isExternal?D():!b&&n?.():R.isUpdate||n?.()}),p.addEventListener("waiting",D)}p.register({immediate:t}).then(b=>{r?r("/sw.js",b):o?.(b)}).catch(b=>{c?.(b)})}}return m=v(),g}const Se="changchang-study-v1",Fe=["shijie-ipad-v1"],le="changchang-install-dismissed",Ve="changchang-study-hub",Ke="changchang-state-backup",kt=2,St="changchang-study-db",It=2,K="kv",x="photos",E="recordings",F=4,Re=1600,Ie=["overview","knowledge","practice","english","mistakes"],_=[.9,1,1.1,1.2],Q=["A","B","C","D","E","F"],Le=document.querySelector("#app"),be=document.querySelector("#toast");let oe=null,Oe=null,Qe=!1,Ge=!1,T=!1,W=null,O=!1,y=null,de=null,B=[],ve=!0,fe=0,G=[],ne=!1,ge=0,Ye=[],$=null,pe=null,je=null,se=0,N=null,re=!1,te=0,L=null,C=null,ue=Ot(),jt=null,we=null,xe=!1,Ae=navigator.onLine;const l=(e,t="")=>`<svg class="icon ${t}" aria-hidden="true"><use href="#i-${e}"></use></svg>`,k=(e="")=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");function xt(){return Object.fromEntries(w.map(e=>[e.id,e.chapters[0].id]))}function Je(){return{view:H(),subjectId:"math",progress:Object.fromEntries(w.map(e=>[e.id,0])),answers:{},scratches:{},expanded:xt(),knowledgeQuery:"",filterSubject:"all",filterStatus:"all",timer:{running:!1,finished:!1,elapsedMs:0,startedAt:null,boundSubjectId:"math",boundQuestionId:"math-q1"},sessions:gt(),mistakes:ft(),zoomIndex:1,speakingPromptId:S[0].id,lastBackupAt:null}}function q(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function qe(e){const t=Je();if(!q(e))return t;const s=w.map(g=>g.id),a=s.includes(e.subjectId)?e.subjectId:t.subjectId,n={...t.progress};for(const g of w){const v=Number(e.progress?.[g.id]??n[g.id]);n[g.id]=Number.isFinite(v)?Math.max(0,Math.min(g.questions.length-1,Math.floor(v))):0}const o=q(e.timer)?e.timer:{},r=s.includes(o.boundSubjectId)?o.boundSubjectId:a,c=V[o.boundQuestionId]?o.boundQuestionId:At(r),p=Number(o.elapsedMs),m=Number(o.startedAt),h={running:!!o.running&&Number.isFinite(m)&&m>0,finished:!!o.finished,elapsedMs:Number.isFinite(p)?Math.max(0,p):0,startedAt:Number.isFinite(m)&&m>0?m:null,boundSubjectId:r,boundQuestionId:c};return{...t,...e,view:Ie.includes(e.view)?e.view:t.view,subjectId:a,progress:n,answers:q(e.answers)?e.answers:t.answers,scratches:q(e.scratches)?e.scratches:t.scratches,expanded:{...t.expanded,...q(e.expanded)?e.expanded:{}},knowledgeQuery:typeof e.knowledgeQuery=="string"?e.knowledgeQuery:"",filterSubject:e.filterSubject==="all"||s.includes(e.filterSubject)?e.filterSubject:"all",filterStatus:["all","pending","mastered"].includes(e.filterStatus)?e.filterStatus:"all",timer:h,sessions:Array.isArray(e.sessions)?e.sessions.filter(q):t.sessions,mistakes:Array.isArray(e.mistakes)?e.mistakes.filter(q):t.mistakes,zoomIndex:Math.max(0,Math.min(_.length-1,Number.isFinite(Number(e.zoomIndex))?Math.round(Number(e.zoomIndex)):1)),speakingPromptId:S.some(g=>g.id===e.speakingPromptId)?e.speakingPromptId:t.speakingPromptId,lastBackupAt:typeof e.lastBackupAt=="string"?e.lastBackupAt:null}}function At(e){return(w.find(s=>s.id===e)||w[0]).questions[0].id}function qt(){try{return!!(localStorage.getItem(Se)||Fe.some(e=>localStorage.getItem(e)))}catch{return!1}}function Et(){try{let e=localStorage.getItem(Se);for(const t of Fe){if(e)break;e=localStorage.getItem(t)}return qe(JSON.parse(e))}catch{return Je()}}function H(){const e=window.location.hash.replace("#","");return Ie.includes(e)?e:"practice"}Ge=qt();let i=Et();f();let Be=null;function f(){try{localStorage.setItem(Se,JSON.stringify(i))}catch{}Qe&&Ze()}function M(){return"indexedDB"in window?(oe||(oe=new Promise((e,t)=>{const s=indexedDB.open(St,It);s.onupgradeneeded=()=>{const a=s.result;a.objectStoreNames.contains(K)||a.createObjectStore(K),a.objectStoreNames.contains(x)||a.createObjectStore(x,{keyPath:"id"}).createIndex("questionId","questionId",{unique:!1}),a.objectStoreNames.contains(E)||a.createObjectStore(E,{keyPath:"id"})},s.onsuccess=()=>e(s.result),s.onerror=()=>t(s.error||new Error("Could not open IndexedDB")),s.onblocked=()=>t(new Error("IndexedDB blocked"))}).catch(e=>{throw oe=null,e})),oe):Promise.reject(new Error("IndexedDB unavailable"))}function me(e){return new Promise((t,s)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>s(e.error||new Error("IndexedDB request failed"))})}function J(e){return new Promise((t,s)=>{e.oncomplete=()=>t(),e.onerror=()=>s(e.error||new Error("IndexedDB transaction failed")),e.onabort=()=>s(e.error||new Error("IndexedDB transaction aborted"))})}async function Tt(){const e=await M();return(await me(e.transaction(K,"readonly").objectStore(K).get("state")))?.value||null}function Ze(){window.clearTimeout(Oe),Oe=window.setTimeout(async()=>{try{const t=(await M()).transaction(K,"readwrite");t.objectStore(K).put({value:i,savedAt:Date.now()},"state"),await J(t)}catch{}},90)}async function Xe(){const e=await M();return me(e.transaction(x,"readonly").objectStore(x).getAll())}async function et(e){const s=(await M()).transaction(x,"readonly").objectStore(x);return me(s.index("questionId").getAll(e))}async function Mt(e){const s=(await M()).transaction(x,"readwrite");s.objectStore(x).put(e),await J(s)}async function Dt(e){const s=(await M()).transaction(x,"readwrite");s.objectStore(x).delete(e),await J(s)}async function tt(){const e=await M();return me(e.transaction(E,"readonly").objectStore(E).getAll())}async function Pt(e){const s=(await M()).transaction(E,"readwrite");s.objectStore(E).put(e),await J(s)}async function Nt(e){const s=(await M()).transaction(E,"readwrite");s.objectStore(E).delete(e),await J(s)}async function Rt(e,t){const a=(await M()).transaction([x,E],"readwrite"),n=a.objectStore(x),o=a.objectStore(E);n.clear(),o.clear();for(const r of e)n.put(r);for(const r of t)o.put(r);await J(a)}function j(){return w.find(e=>e.id===i.subjectId)||w[0]}function I(){const e=j(),t=Math.min(i.progress[e.id]||0,e.questions.length-1);return e.questions[t]}function Y(e,t=i.subjectId){const s=V[e],a=s?.subjectId||t,n=w.find(o=>o.id===a)||w[0];return{subject:n,question:s,chapter:s?.chapter||n.chapters[0].title}}function U(e){return`--subj-color:${e.color};--subj-soft:${e.soft};`}function P(e){const t=Math.max(0,Math.floor(e/1e3)),s=Math.floor(t/3600),a=Math.floor(t%3600/60),n=t%60;return s>0?`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`${String(a).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function z(){const e=i.timer;return e.running&&e.startedAt?e.elapsedMs+(Date.now()-e.startedAt):e.elapsedMs}function Z(){return i.timer.running?"running":i.timer.finished?"finished":z()>0?"paused":"idle"}function Ee(){return{idle:"未开始",running:"计时中",paused:"已暂停",finished:"已记录"}[Z()]}function st(){const e=i.timer,t=e.running||z()>0,s=t?e.boundQuestionId:I().id,a=t?e.boundSubjectId:i.subjectId;return Y(s,a)}function at(){return i.mistakes.filter(e=>!e.mastered).length}function ye(){const e=new Date().toDateString();return i.sessions.filter(t=>new Date(t.finishedAt).toDateString()===e)}function Ce(){const e=new Date;e.setHours(0,0,0,0),e.setDate(e.getDate()-6);const t=i.sessions.filter(s=>new Date(s.finishedAt)>=e).reduce((s,a)=>s+a.elapsedMs,0);return Math.round(t/6e4)}function Lt(){const e=new Date;e.setHours(0,0,0,0);const t=["日","一","二","三","四","五","六"];return Array.from({length:7},(s,a)=>{const n=new Date(e);n.setDate(e.getDate()-(6-a));const o=new Date(n);o.setDate(n.getDate()+1);const r=i.sessions.filter(c=>{const p=new Date(c.finishedAt);return p>=n&&p<o}).reduce((c,p)=>c+p.elapsedMs,0);return{day:t[n.getDay()],minutes:Math.round(r/6e4),isToday:n.toDateString()===e.toDateString()}})}function nt(e){const t=new Date(e),s=new Date;s.setHours(0,0,0,0);const a=new Date(t);a.setHours(0,0,0,0);const n=Math.round((s-a)/864e5);return n<=0?"今天":n===1?"昨天":n<7?`${n} 天前`:`${t.getMonth()+1} 月 ${t.getDate()} 日`}function Te(){const e=new Date,t=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][e.getDay()];return`${e.getMonth()+1} 月 ${e.getDate()} 日 · ${t}`}function it(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return"尚未记录";const s=a=>String(a).padStart(2,"0");return`${t.getMonth()+1} 月 ${t.getDate()} 日 ${s(t.getHours())}:${s(t.getMinutes())}`}function Ot(){try{return localStorage.getItem(le)==="1"}catch{return!1}}function Bt(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function Ue(){const e=navigator.userAgent||"";return/iPad|iPhone|iPod/.test(e)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Ct(){return Object.values(i.scratches).filter(e=>typeof e=="string"&&e.trim()).length}function Ut(){const e=[];return Ae||e.push(`
      <section class="status-banner offline-banner" role="status">
        <span class="status-banner-icon">${l("cloud-off")}</span>
        <div><strong>当前处于离线状态</strong><span>已缓存的题目和本机学习记录仍可正常使用。</span></div>
      </section>`),xe&&e.push(`
      <section class="status-banner update-banner" role="status">
        <span class="status-banner-icon">${l("refresh")}</span>
        <div><strong>学习台有新版本</strong><span>更新不会清除错题、草稿或专注记录。</span></div>
        <button class="btn btn-dark btn-small" data-action="apply-update">更新并刷新</button>
      </section>`),!Bt()&&!ue&&(Ue()||C)&&e.push(`
      <section class="status-banner install-banner" role="status">
        <span class="status-banner-icon">${l("download")}</span>
        <div>
          <strong>把畅畅学习台安装到主屏幕</strong>
          <span>${Ue()?"点 Safari 的分享按钮，再选“添加到主屏幕”；安装后可全屏、离线使用。":"安装后可从桌面直接打开，并在离线时继续学习。"}</span>
        </div>
        <div class="status-banner-actions">
          ${C?'<button class="btn btn-primary btn-small" data-action="install-app">立即安装</button>':""}
          <button class="btn btn-ghost btn-small" data-action="dismiss-install">知道了</button>
        </div>
      </section>`),e.length?`<div class="status-banners">${e.join("")}</div>`:""}function zt(){const e=new Date().getHours();return e<6?"夜深了，稳稳收尾":e<11?"早上好，先把第一步走稳":e<14?"中午好，留一点时间给思考":e<18?"下午好，继续把知识连起来":"晚上好，今天也向前一点"}function d(e){be.textContent=e,be.classList.add("show"),window.clearTimeout(d.timer),d.timer=window.setTimeout(()=>be.classList.remove("show"),2400)}function ee(e){Ie.includes(e)&&(i.view==="english"&&e!=="english"&&X(!1),H()===e?(i.view=e,u()):window.location.hash=e)}function _t(){return`
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 24h7v-6h6v-6h6V6" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 22v4M22 24h4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`}function $e(){for(const e of B)e.url&&URL.revokeObjectURL(e.url)}async function Me(){const e=I(),t=++fe;de=e.id;try{const s=await et(e.id);if(t!==fe||i.view!=="practice"||I().id!==e.id)return;$e(),B=s.sort((a,n)=>new Date(a.createdAt)-new Date(n.createdAt)).map(a=>({...a,url:URL.createObjectURL(a.blob)})),y&&!B.some(a=>a.id===y)&&(y=null),u()}catch{if(t!==fe)return;$e(),B=[],u()}}function Ht(e){return new Promise((t,s)=>{const a=URL.createObjectURL(e),n=new Image;n.onload=()=>{URL.revokeObjectURL(a),t(n)},n.onerror=()=>{URL.revokeObjectURL(a),s(new Error("image decode failed"))},n.src=a})}async function Wt(e){if(!e||!e.type.startsWith("image/"))throw new Error("请选择图片文件");const t=await Ht(e),s=Math.max(t.naturalWidth||t.width,t.naturalHeight||t.height),a=s>Re?Re/s:1,n=Math.max(1,Math.round((t.naturalWidth||t.width)*a)),o=Math.max(1,Math.round((t.naturalHeight||t.height)*a)),r=document.createElement("canvas");r.width=n,r.height=o;const c=r.getContext("2d");return c.fillStyle="#ffffff",c.fillRect(0,0,n,o),c.drawImage(t,0,0,n,o),new Promise((p,m)=>{r.toBlob(h=>{h?p(h):m(new Error("图片压缩失败"))},"image/jpeg",.82)})}async function Ft(e){const t=[...e].filter(a=>a&&a.type.startsWith("image/"));if(!t.length){d("请选择 JPG、PNG 或 HEIC 图片。");return}const s=I();try{const a=await et(s.id),n=F-a.length;if(n<=0){d(`每道题最多保留 ${F} 张过程图，可先删除不用的照片。`);return}const o=t.slice(0,n);let r=0;for(const c of o)try{const p=await Wt(c),m=new Date().toISOString();await Mt({id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,questionId:s.id,subjectId:i.subjectId,name:c.name||`过程照片-${r+1}.jpg`,type:"image/jpeg",size:p.size,createdAt:m,blob:p}),r+=1}catch{}r>0?(await Me(),d(t.length>o.length?`已保存 ${r} 张，每道题最多 ${F} 张。`:`已把 ${r} 张过程图保存在本题草稿中。`)):d("图片读取失败，请换一张 JPG 或 PNG 再试。")}catch{d("这台设备暂时无法保存过程照片。")}}async function Vt(e){try{await Dt(e),y===e&&(y=null),await Me(),d("已删除这张过程图。")}catch{d("删除失败，请稍后再试。")}}function Kt(){if(!y)return"";const e=B.find(s=>s.id===y);if(!e)return"";const t=Y(I().id);return`
    <div class="modal-backdrop photo-viewer-backdrop">
      <section class="photo-viewer" role="dialog" aria-modal="true" aria-label="过程照片预览">
        <header class="photo-viewer-head">
          <div>
            <span class="mini-kicker">${k(t.subject.name)} · ${k(t.chapter)}</span>
            <h2>过程照片</h2>
          </div>
          <button class="icon-btn" data-action="close-photo-viewer" aria-label="关闭照片预览">${l("x")}</button>
        </header>
        <div class="photo-viewer-canvas">
          <img src="${e.url}" alt="${k(e.name)}" />
        </div>
        <footer class="photo-viewer-foot">
          <span>${l("shield")} 仅保存在这台 iPad，可用双指继续放大</span>
          <button class="btn btn-ghost btn-small danger" data-action="delete-process-photo" data-photo-id="${e.id}">删除这张</button>
        </footer>
      </section>
    </div>`}function ie(){return S.find(e=>e.id===i.speakingPromptId)||S[0]}function ke(){for(const e of G)e.url&&URL.revokeObjectURL(e.url);Ye=[]}async function De(){const e=++ge;try{const t=await tt();if(e!==ge)return;ke(),G=t.sort((s,a)=>new Date(a.createdAt)-new Date(s.createdAt)).map(s=>{const a=URL.createObjectURL(s.blob);return Ye.push(a),{...s,url:a}})}catch{if(e!==ge)return;ke(),G=[]}ne=!0,i.view==="english"&&u()}function ot(e=ie().id){return G.find(t=>t.promptId===e)||null}function ce(e){const t=Math.max(0,Math.floor((Number(e)||0)/1e3)),s=Math.floor(t/60),a=t%60;return`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Qt(){const t=(window.speechSynthesis?.getVoices?.()||[]).filter(s=>/^en(?:-|_|$)/i.test(s.lang||""));return t.find(s=>s.localService&&/en[-_]US/i.test(s.lang))||t.find(s=>s.localService)||t.find(s=>/en[-_]US/i.test(s.lang))||t[0]||null}function X(e=!0){te+=1,"speechSynthesis"in window&&window.speechSynthesis.cancel();const t=!!L;L=null,t&&e&&i.view==="english"&&u()}function Gt(e){if(!("speechSynthesis"in window)||typeof window.SpeechSynthesisUtterance!="function"){d("当前浏览器不支持系统朗读，请换用 Safari 或 Chrome 打开。");return}const t=ie(),s=`${t.id}:${e}`;if(L===s){X();return}te+=1;const a=te;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(t.sentence);n.lang="en-US",n.rate=e==="slow"?.72:.92,n.pitch=1;const o=Qt();o&&(n.voice=o);const r=()=>{a===te&&(L=null,i.view==="english"&&u())};n.onend=r,n.onerror=r,L=s,u();try{window.speechSynthesis.speak(n)}catch{a===te&&(L=null,u()),d("系统朗读暂时无法播放，请检查 iPad 音量后再试。")}}function rt(e){S.some(t=>t.id===e)&&(X(!1),i.speakingPromptId=e,f(),u())}function ze(e){const t=S.findIndex(a=>a.id===i.speakingPromptId),s=(Math.max(0,t)+e+S.length)%S.length;rt(S[s].id)}function Yt(){return typeof window.MediaRecorder>"u"?"":["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(t=>window.MediaRecorder.isTypeSupported?.(t))||""}function Jt(){if(!se)return;const e=Date.now()-se,t=ce(e);document.querySelectorAll("[data-recording-time]").forEach(s=>{s.textContent=t}),e>=6e4&&!re&&(re=!0,he(),d("已录满 60 秒，录音正在保存。"))}function ct(){N&&window.clearInterval(N),N=null,$=null,pe=null,je=null,se=0,re=!1}async function Zt(e,t,s,a,n){const o=Math.max(0,Date.now()-s),r=pe;$===e?ct():N&&(window.clearInterval(N),N=null),r?.getTracks?.().forEach(p=>p.stop());const c=new Blob(a,{type:e.mimeType||n||"audio/webm"});if(o<500||!c.size){i.view==="english"&&u(),d("录音太短了，请完整读一句后再点击结束。");return}try{await Pt({id:t,promptId:t,mimeType:c.type||n||"audio/webm",size:c.size,durationMs:o,createdAt:new Date().toISOString(),blob:c}),ne=!1,await De(),d(`这句跟读已保存（${ce(o)}），只保存在本机。`)}catch{i.view==="english"&&u(),d("录音已停止，但暂时无法保存到本机。")}}async function Xt(){if(!window.isSecureContext){d("麦克风需要 HTTPS 安全连接，请从已部署的 HTTPS 地址打开学习台。");return}if(!navigator.mediaDevices?.getUserMedia||typeof window.MediaRecorder>"u"){d("当前浏览器不支持录音，请使用较新版本的 iPadOS Safari 或 Chrome。");return}X(!1);const e=ie();let t;try{t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch(r){r?.name==="NotAllowedError"||r?.name==="SecurityError"?d("麦克风权限未开启。请在 Safari 网站设置中允许麦克风后再试。"):r?.name==="NotFoundError"?d("没有检测到可用的麦克风。"):d("暂时无法打开麦克风，请稍后再试。");return}const s=Yt();let a;try{a=s?new MediaRecorder(t,{mimeType:s}):new MediaRecorder(t)}catch{t.getTracks().forEach(c=>c.stop()),d("当前浏览器无法创建录音，请更新 iPadOS 后再试。");return}const n=[],o=Date.now();$=a,pe=t,je=e.id,se=o,re=!1,a.addEventListener("dataavailable",r=>{r.data?.size&&n.push(r.data)}),a.addEventListener("stop",()=>{Zt(a,e.id,o,n,s)},{once:!0}),a.addEventListener("error",()=>{$===a&&a.state!=="inactive"&&a.stop()});try{a.start(250)}catch{ct(),t.getTracks().forEach(c=>c.stop()),d("录音没有成功开始，请再试一次。");return}N=window.setInterval(Jt,250),u(),d("开始跟读录音，读完点击“结束录音”。")}function he(){$&&$.state!=="inactive"&&$.stop()}function es(){$?he():Xt()}async function ts(){const e=ie();if(ot(e.id)&&window.confirm("确定删除这句的最新跟读录音吗？"))try{await Nt(e.id),ne=!1,await De(),d("已删除这句录音。")}catch{d("删除录音失败，请稍后再试。")}}function ss(){const e=ie(),t=S.findIndex(c=>c.id===e.id),s=ot(e.id),a=!!($&&je===e.id),n=a?Date.now()-se:s?.durationMs||0,o=L===`${e.id}:normal`,r=L===`${e.id}:slow`;return`
    <main class="page-wrap english-page" data-zoom-scope>
      <div class="page-head english-head">
        <div>
          <span class="eyebrow">ENGLISH LISTENING &amp; SPEAKING · 高考高频句</span>
          <h1 class="page-title">英语听说</h1>
          <p class="page-subtitle">先听示范，再跟读并回听自己的声音。录音只留在本机，可以随学习数据一起备份。</p>
        </div>
        <div class="english-head-note">
          <span>${l("headphones")}</span>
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
            ${S.map((c,p)=>{const m=G.some(h=>h.promptId===c.id);return`
                <button class="prompt-list-item ${c.id===e.id?"active":""}" data-action="select-speaking-prompt" data-prompt-id="${c.id}">
                  <span class="prompt-number">${String(p+1).padStart(2,"0")}</span>
                  <span class="prompt-list-copy"><strong>${k(c.tag)}</strong><small>${k(c.title)}</small></span>
                  ${m?`<span class="prompt-recorded" title="已有跟读录音">${l("mic")}</span>`:`<span class="prompt-arrow">${l("chevron")}</span>`}
                </button>`}).join("")}
          </div>
          <div class="prompt-queue-tip">${l("shield")} 示范朗读调用系统英文语音；录音不会上传。</div>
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
                ${l(o?"pause":"play")} <span><strong>${o?"正在朗读…":"常速示范"}</strong><small>约 0.9 倍语速</small></span>
              </button>
              <button class="speech-btn ${r?"is-speaking":""}" data-action="speak-prompt" data-mode="slow" aria-pressed="${r}">
                ${l(r?"pause":"headphones")} <span><strong>${r?"慢速朗读中…":"慢速示范"}</strong><small>约 0.7 倍语速</small></span>
              </button>
            </div>
            <div class="grammar-tip">
              <span>${l("spark")} 语法与表达提示</span>
              <p>${k(e.tip)}</p>
            </div>
            <div class="speaking-stage-nav">
              <button class="btn btn-light btn-small" data-action="prev-speaking-prompt">${l("arrow")} 上一句</button>
              <span>可以先听两遍，再按住节奏读完整句</span>
              <button class="btn btn-dark btn-small" data-action="next-speaking-prompt">下一句 ${l("arrow")}</button>
            </div>
          </section>

          <section class="recording-card surface ${a?"is-recording":""} ${s?"has-recording":""}">
            <div class="recording-copy">
              <span class="mini-kicker">SHADOWING · 跟读练习</span>
              <h3>${a?"正在听你读…":s?"回听刚才的跟读":"轮到你读这一句"}</h3>
              <p>${a?"尽量读完整句，注意连读和句尾语气。最长录音 60 秒，点击右侧按钮结束。":s?"先听自己的发音，再和上面的示范对比；每句话只保留最新一条录音。":"点击麦克风开始录音。建议先慢速跟读，熟悉后再用正常语速读一遍。"}</p>
              <div class="recording-notice">${l("shield")} 录音仅保存在这台 iPad，可在顶部“数据备份”中导出。</div>
            </div>
            <div class="recording-console">
              <button class="record-button ${a?"recording":""}" data-action="toggle-prompt-recording" aria-label="${a?"结束录音":"开始录音"}">
                ${l(a?"stop":"mic")}
              </button>
              <div class="recording-readout">
                <span class="recording-state" data-recording-state>${a?"录音中":s?"已保存":"准备录音"}</span>
                <strong data-recording-time>${ce(n)}</strong>
                <span class="recording-action-label">${a?"点击结束并保存":s?"点击麦克风重新录制":"点击麦克风开始跟读"}</span>
              </div>
              <div class="recording-wave ${a?"active":""}" aria-hidden="true">
                ${Array.from({length:9}).map((c,p)=>`<i style="--wave-delay:${p*70}ms;--wave-height:${30+p*23%55}%"></i>`).join("")}
              </div>
            </div>
            ${s&&!a?`
              <div class="recording-playback">
                <div class="recording-playback-head">
                  <span>${l("headphones")} 我的最新录音</span>
                  <small>${ce(s.durationMs)} · ${it(s.createdAt)}</small>
                </div>
                <audio controls preload="metadata" src="${s.url}"></audio>
                <div class="recording-playback-actions">
                  <button class="btn btn-light btn-small" data-action="toggle-prompt-recording">${l("refresh")} 重录这一句</button>
                  <button class="btn btn-ghost btn-small danger" data-action="delete-recording">${l("trash")} 删除录音</button>
                </div>
              </div>`:""}
          </section>
        </div>
      </div>
    </main>`}function as(e){return new Promise((t,s)=>{const a=new FileReader;a.onload=()=>{const n=String(a.result||"");t(n.includes(",")?n.slice(n.indexOf(",")+1):n)},a.onerror=()=>s(a.error||new Error("文件读取失败")),a.readAsDataURL(e)})}function _e(e,t){if(typeof e!="string"||!e)throw new Error("备份中包含无效的媒体数据");const s=atob(e),a=new Uint8Array(s.length);for(let n=0;n<s.length;n+=1)a[n]=s.charCodeAt(n);return new Blob([a],{type:t||"application/octet-stream"})}async function He(e,t){return Promise.all(e.map(async s=>({...s,kind:t,blob:void 0,dataBase64:await as(s.blob)})))}async function lt(){const[e,t]=await Promise.all([Xe(),tt()]);return{app:Ve,kind:Ke,version:kt,exportedAt:new Date().toISOString(),state:i,photos:await He(e,"photo"),recordings:await He(t,"recording")}}function ns(e){let t;try{t=JSON.parse(e)}catch{throw new Error("文件内容不是有效的 JSON")}if(!q(t)||t.app!==Ve||t.kind!==Ke)throw new Error("这不是畅畅学习台的备份文件");if(![1,2].includes(Number(t.version))||!q(t.state))throw new Error("备份版本不受支持或内容不完整");const s=Array.isArray(t.photos)?t.photos:[],a=Array.isArray(t.recordings)?t.recordings:[];if(s.length+a.length>500)throw new Error("备份中的媒体文件过多");return{...t,photos:s,recordings:a}}function We(e,t){let s=0;return e.map(a=>{if(!q(a)||typeof a.dataBase64!="string"||!a.dataBase64)throw new Error("备份中的媒体内容损坏");if(s+=a.dataBase64.length,s>80*1024*1024)throw new Error("备份中的图片或录音总大小过大");if(t==="photo"){if(typeof a.id!="string"||!V[a.questionId])throw new Error("备份中的过程图关联题目无效");return{id:a.id,questionId:a.questionId,subjectId:V[a.questionId].subjectId,name:typeof a.name=="string"?a.name:"过程照片.jpg",type:typeof a.type=="string"?a.type:"image/jpeg",size:Number(a.size)||0,createdAt:typeof a.createdAt=="string"?a.createdAt:new Date().toISOString(),blob:_e(a.dataBase64,a.type||"image/jpeg")}}const n=typeof a.promptId=="string"?a.promptId:a.id;if(!S.some(o=>o.id===n))throw new Error("备份中的录音关联句无效");return{id:n,promptId:n,mimeType:typeof a.mimeType=="string"?a.mimeType:"audio/mp4",size:Number(a.size)||0,durationMs:Number(a.durationMs)||0,createdAt:typeof a.createdAt=="string"?a.createdAt:new Date().toISOString(),blob:_e(a.dataBase64,a.mimeType||"audio/mp4")}})}async function is(e){const t=qe(e.state);t.view=H();const s=We(e.photos,"photo"),a=We(e.recordings,"recording");let n=!0;try{await Rt(s,a)}catch{n=!1}i=t,T=!1,y=null,$e(),B=[],de=null,ve=!0,ke(),G=[],ne=!1,f(),u(),d(n?"备份已恢复，错题、草稿、过程图和录音均已载入。":"学习记录已恢复；当前浏览器无法写入图片或录音。")}async function dt(e){if($){d("请先结束当前录音，再恢复备份。");return}let t;try{t=ns(e)}catch(s){d(`无法恢复：${s.message}`);return}if(window.confirm("恢复备份会覆盖这台 iPad 当前的学习记录和过程媒体，确定继续吗？"))try{await is(t)}catch(s){d(`恢复失败：${s.message||"备份内容无法读取"}`)}}function os(e=new Date){const t=s=>String(s).padStart(2,"0");return`changchang-backup-${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}.json`}async function rs(){if(!O){O=!0;try{const e=await lt(),t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),a=document.createElement("a");a.href=s,a.download=os(),document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1500),i.lastBackupAt=new Date().toISOString(),f(),u(),d("备份文件已生成，请妥善保存到“文件”或 iCloud。")}catch{d("备份生成失败，请稍后再试。")}finally{O=!1}}}function cs(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();const s=document.execCommand("copy");if(t.remove(),!s)throw new Error("copy failed")}async function ls(){if(!O){O=!0;try{const e=await lt(),t=JSON.stringify(e);navigator.clipboard?.writeText?await navigator.clipboard.writeText(t):cs(t),i.lastBackupAt=new Date().toISOString(),f(),u(),d("备份文本已复制，可粘贴到备忘录中保存。")}catch{d("复制失败，请改用“下载备份文件”。")}finally{O=!1}}}async function ds(){T=!0,y=null,W=null,u();try{W=(await Xe()).length}catch{W=0}const e=document.querySelector("[data-backup-photo-count]");T&&e&&(e.textContent=String(W))}function ps(){if(!T)return"";const e=W===null?"…":W;return`
    <div class="modal-backdrop backup-backdrop">
      <section class="backup-modal surface" role="dialog" aria-modal="true" aria-labelledby="backup-title" tabindex="-1">
        <header class="backup-modal-head">
          <div class="backup-title-wrap">
            <span class="backup-title-icon">${l("shield")}</span>
            <div>
              <span class="mini-kicker">LOCAL-FIRST · SAFE BACKUP</span>
              <h2 id="backup-title">数据备份与恢复</h2>
              <p>错题、作答、草稿、专注记录、过程照片和英语录音都保存在本机，也可以导出留档。</p>
            </div>
          </div>
          <button class="icon-btn" data-action="close-backup" aria-label="关闭数据备份">${l("x")}</button>
        </header>
        <div class="backup-overview">
          <div><strong>${i.mistakes.length}</strong><span>错题记录</span></div>
          <div><strong>${i.sessions.length}</strong><span>专注轮次</span></div>
          <div><strong>${Ct()}</strong><span>文字草稿</span></div>
          <div><strong data-backup-photo-count>${e}</strong><span>过程照片</span></div>
        </div>
        <div class="backup-last ${i.lastBackupAt?"has-backup":""}">
          ${l(i.lastBackupAt?"check":"clock")}
          <span>${i.lastBackupAt?`上次导出：${it(i.lastBackupAt)}`:"尚未主动导出备份，建议完成一组学习后备份一次。"}</span>
        </div>
        <div class="backup-grid">
          <section class="backup-card">
            <span class="backup-card-icon download">${l("download")}</span>
            <div>
              <h3>导出备份</h3>
              <p>生成一个 JSON 文件，包含学习记录、过程照片和英语录音；可保存到 iPad“文件”或 iCloud。</p>
            </div>
            <div class="backup-card-actions">
              <button class="btn btn-primary" data-action="download-backup" ${O?"disabled":""}>${l("download")} 下载备份文件</button>
              <button class="btn btn-light" data-action="copy-backup" ${O?"disabled":""}>${l("copy")} 复制备份文本</button>
            </div>
          </section>
          <section class="backup-card">
            <span class="backup-card-icon upload">${l("upload")}</span>
            <div>
              <h3>从备份恢复</h3>
              <p>选择此前导出的文件，或把备份文本粘贴到下方。恢复会覆盖这台 iPad 当前的数据。</p>
            </div>
            <input id="backup-file-input" type="file" accept="application/json,.json" hidden />
            <div class="backup-card-actions">
              <button class="btn btn-dark" data-action="choose-backup-file">${l("upload")} 选择备份文件</button>
            </div>
            <textarea id="backup-import-text" rows="3" placeholder="也可以在这里粘贴备份文本……" aria-label="粘贴备份文本"></textarea>
            <button class="btn btn-light backup-text-restore" data-action="restore-backup-text">${l("refresh")} 用粘贴文本恢复</button>
          </section>
        </div>
        <footer class="backup-footnote">
          ${l("shield")} <span>备份只保存在你选择的位置，不会上传到任何服务器。正式部署并启用云端 AI 分析前，我们会单独说明数据范围并征得同意。</span>
        </footer>
      </section>
    </div>`}function us(){const e=i.subjectId,t=Z(),s=st(),a=[["overview","grid","学习总览"],["knowledge","book","知识库"],["practice","pen","在线练习"],["english","headphones","英语听说"],["mistakes","note","错题本",at()]];return`
    <aside class="sidebar">
      <a class="brand" href="#overview" data-action="navigate" data-view="overview" aria-label="畅畅学习台学习总览">
        <span class="brand-mark">${_t()}</span>
        <span>
          <span class="brand-name">畅畅学习台</span>
          <span class="brand-sub">CHANGCHANG · STUDY</span>
        </span>
      </a>

      <div class="nav-label">学习空间</div>
      <nav class="side-nav" aria-label="主导航">
        ${a.map(([n,o,r,c])=>`
          <button class="nav-item ${i.view===n?"active":""}" data-action="navigate" data-view="${n}">
            <span class="nav-icon">${l(o)}</span>
            <span>${r}</span>
            ${c!==void 0?`<span class="nav-count">${c}</span>`:""}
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
          <span class="side-timer-state">${Ee()}</span>
        </div>
        <div class="side-timer-digits" data-timer-digits>${P(z())}</div>
        <div class="side-timer-note">${s.subject.name} · ${s.chapter}</div>
      </button>

      <div class="profile-chip">
        <span class="avatar">畅</span>
        <span>
          <span class="profile-name">畅畅的学习档案</span>
          <span class="profile-desc">iPad 9 · 专属学习空间</span>
        </span>
        ${l("more")}
      </div>
    </aside>`}function ms(){const e=Math.round(_[i.zoomIndex]*100);return`
    <header class="topbar">
      <div class="topbar-name">畅畅学习台 <span>/</span> ${{overview:"学习总览",knowledge:"知识库",practice:"在线练习",english:"英语听说",mistakes:"错题本"}[i.view]}</div>
      <div class="topbar-meta">
        <span class="streak-chip">${l("flame")} 连续学习 6 天</span>
        <span class="date-chip">${Te()}</span>
        <button class="topbar-action" data-action="open-backup" aria-label="打开数据备份">
          ${l("shield")} <span>数据备份</span>
        </button>
        <div class="zoom-control" aria-label="页面缩放">
          <button data-action="zoom-out" aria-label="缩小页面" ${i.zoomIndex===0?"disabled":""}>A−</button>
          <button class="zoom-value" data-action="zoom-reset" aria-label="恢复默认大小">${e}%</button>
          <button data-action="zoom-in" aria-label="放大页面" ${i.zoomIndex===_.length-1?"disabled":""}>A+</button>
        </div>
      </div>
    </header>`}function pt(e,t="select-subject-pill"){return`
    <div class="subject-pills tablet-scroll" aria-label="选择科目">
      ${w.map(s=>`
        <button class="subject-pill ${e===s.id?"active":""}" style="${U(s)}" data-action="${t}" data-subject="${s.id}">
          <span class="subject-glyph">${s.glyph}</span>
          <span>${s.name}</span>
        </button>`).join("")}
    </div>`}function hs(){const e=Z(),t=z(),s=st(),a=ye(),n=a.reduce((m,h)=>m+h.elapsedMs,0),o=e==="idle"?"开始计时":e==="running"?"暂停计时":e==="paused"?"继续计时":"开始新一轮",r=e==="running"?"pause":e==="finished"?"refresh":"play",c=e==="idle"||e==="finished",p=[...i.sessions].sort((m,h)=>new Date(h.finishedAt)-new Date(m.finishedAt)).slice(0,2);return`
    <div class="timer-panel">
      <section class="timer-card ${e}">
        <div class="timer-topline">
          <span>${l("clock")} 手动计时</span>
          <span class="timer-status">${Ee()}</span>
        </div>
        <div class="timer-context">
          <span class="timer-context-glyph" style="color:${s.subject.soft};background:color-mix(in srgb,${s.subject.color} 28%, transparent)">${s.subject.glyph}</span>
          <span>
            <strong>${s.subject.name} · ${s.chapter}</strong>
            <small>计时只在你点击按钮后开始</small>
          </span>
        </div>
        <div class="timer-digits" data-timer-digits aria-live="off">${P(t)}</div>
        <div class="timer-ruler" aria-hidden="true"></div>
        <div class="timer-actions">
          <button class="timer-primary" data-action="timer-toggle">
            ${l(r)} ${o}
          </button>
          <button class="timer-stop" data-action="timer-finish" ${c?"disabled":""}>
            ${l("stop")} 结束并记录
          </button>
        </div>
        <div class="timer-summary">
          <span><strong>${P(n)}</strong> 今日累计</span>
          <span><strong>${a.length}</strong> 轮记录</span>
          <span><strong>${P(t)}</strong> 本轮</span>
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
          ${l("more")}
        </div>
        <div class="recent-focus-list">
          ${p.map(m=>{const h=Y(m.questionId,m.subjectId);return`
              <div class="recent-focus-item">
                <span class="subject-dot" style="--subject-color:${h.subject.color}"></span>
                <span class="recent-focus-name"><strong>${h.subject.name} · ${h.chapter}</strong><small>${nt(m.finishedAt)}</small></span>
                <span class="recent-focus-time">${P(m.elapsedMs)}</span>
              </div>`}).join("")}
        </div>
      </section>
    </div>`}function bs(){const e=j(),t=I(),s=i.progress[e.id]||0,a=i.answers[t.id]||{selected:null,submitted:!1},n=!!a.submitted,o=n&&a.selected===t.correct,r=a.selected,c=de===t.id?B:[],p=c.length>=F,m=t.options.map((g,v)=>{let b="",D="";return n?v===t.correct?(b="is-correct",D=l("check")):v===r?(b="is-wrong",D=l("x")):b="is-muted":v===r&&(b="is-selected",D=l("check")),`
      <button class="option-item ${b}" data-action="select-option" data-option="${v}" ${n?"disabled":""}>
        <span class="option-key">${Q[v]}</span>
        <span class="option-text">${g}</span>
        <span class="option-mark">${D}</span>
      </button>`}).join(""),h=n?`
    <div class="answer-feedback ${o?"correct":"wrong"}">
      <div class="feedback-title">
        <span class="feedback-icon">${l(o?"check":"x")}</span>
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
        <span>${l("spark")} 易错提醒</span>
        <p>${t.trap}</p>
      </div>
    </div>`:"";return`
    <div class="question-shell">
      <div class="question-progress-line">
        <span>第 <strong>${s+1}</strong> / ${e.questions.length} 题</span>
        <span class="swipe-hint">${l("arrow")} 左右滑动切题</span>
      </div>
      <article class="question-card surface" data-swipe-zone>
        <div class="question-meta">
          <span class="question-type">${t.type}</span>
          <span class="question-level"><i style="--dot-color:${e.color}"></i>${t.level}</span>
          <span class="question-difficulty" aria-label="难度 ${t.difficulty} 星">${"●".repeat(t.difficulty)}${"○".repeat(3-t.difficulty)}</span>
        </div>
        <div class="question-heading">
          <span class="question-index" style="${U(e)}">${String(s+1).padStart(2,"0")}</span>
          <h2>${t.prompt}</h2>
        </div>
        <div class="options-list" role="group" aria-label="答案选项">
          ${m}
        </div>
        ${h}
        <div class="question-actions">
          ${n?`
              <button class="btn btn-primary" data-action="next-question">${s===e.questions.length-1?"回到第 1 题":"下一题"} ${l("arrow")}</button>
              <button class="btn btn-light" data-action="retry-question">${l("refresh")} 重做本题</button>`:`
              <button class="btn btn-primary" data-action="submit-answer">${l("check")} 提交答案</button>
              <button class="btn btn-light" data-action="next-question">先看下一题 ${l("arrow")}</button>`}
        </div>
      </article>
      <section class="scratch-card surface">
        <div class="scratch-head">
          <div>
            <span class="mini-kicker">草稿区</span>
            <h3>把关键步骤写下来</h3>
          </div>
          <span class="autosave-note">${l("check")} 自动保存</span>
        </div>
        <textarea id="scratch-input" data-scratch-id="${t.id}" rows="3" placeholder="在这里写公式、画思路，或记下自己为什么选这个答案……" aria-label="本题草稿">${k(i.scratches[t.id]||"")}</textarea>
        <div class="process-photo-block">
          <div class="process-photo-head">
            <div>
              <span class="process-photo-title">${l("camera")} 纸上过程</span>
              <p>过程较长的题，可以先写在草稿纸上，再拍照或从相册选图，原图会压缩后保存在这道题下面。</p>
            </div>
            <input id="process-photo-input" type="file" accept="image/*" multiple hidden />
            <button class="btn btn-light btn-small process-photo-add" data-action="choose-process-photo" ${p?"disabled":""}>
              ${l("camera")} ${c.length?`继续添加 ${c.length}/${F}`:"拍照 / 选图"}
            </button>
          </div>
          ${c.length?`
            <div class="process-photo-grid" aria-label="本题过程照片">
              ${c.map((g,v)=>`
                <button class="process-photo-thumb" data-action="view-process-photo" data-photo-id="${g.id}" aria-label="查看过程图 ${v+1}">
                  <img src="${g.url}" alt="${k(g.name||`过程图 ${v+1}`)}" />
                  <span>${v+1}</span>
                </button>`).join("")}
              ${Array.from({length:Math.max(0,F-c.length)}).map(()=>`<span class="process-photo-placeholder" aria-hidden="true">${l("camera")}</span>`).join("")}
            </div>`:`
            <div class="process-photo-empty">
              <span>${l("camera")}</span>
              <div><strong>还没有过程图</strong><small>最多 4 张 · 只保存在这台 iPad，可用双指放大查看</small></div>
            </div>`}
        </div>
      </section>
    </div>`}function fs(){return`
    <main class="page-wrap practice-page" data-zoom-scope>
      <div class="page-head practice-head">
        <div>
          <span class="eyebrow">ONLINE PRACTICE · iPAD 9</span>
          <h1 class="page-title">在线练习</h1>
          <p class="page-subtitle">手动开始、暂停、结束计时。切题或翻页都不会替你自动计时，节奏由孩子自己掌握。</p>
        </div>
        <div class="page-date-block">
          <strong>${Te()}</strong>
          <span>横竖屏均可 · 支持双指缩放</span>
        </div>
      </div>
      <div class="practice-toolbar">
        ${pt(i.subjectId)}
        <div class="book-chip" style="${U(j())}">
          ${l("book")} <span><strong>${j().book}</strong><small>${j().edition}</small></span>
        </div>
      </div>
      <div class="practice-grid">
        ${bs()}
        ${hs()}
      </div>
    </main>`}function gs(){const e=Lt(),t=Math.max(...e.map(r=>r.minutes),30),s=Z(),a=i.mistakes.filter(r=>!r.mastered).slice(0,3),n=[...i.sessions].sort((r,c)=>new Date(c.finishedAt)-new Date(r.finishedAt)).slice(0,1)[0],o=n?Y(n.questionId,n.subjectId):null;return`
    <main class="page-wrap overview-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">TODAY'S STUDY DESK</span>
          <h1 class="page-title">${zt()}</h1>
          <p class="page-subtitle">把知识库、在线练习和错题复习放进同一张学习台，每次只专注眼前的一小步。</p>
        </div>
        <div class="page-date-block"><strong>${Te()}</strong><span>知识库共 ${w.reduce((r,c)=>r+c.chapters.length,0)} 个学习单元</span></div>
      </div>

      <section class="hero-card">
        <div class="hero-copy">
          <span class="hero-kicker">${l("spark")} 今日学习建议</span>
          <h2>先完成一题，<br>再把知识连成线。</h2>
          <p>${o?`上次停在「${o.subject.name} · ${o.chapter}」。现在回到练习，手动开始新一轮专注。`:"从数学数列或英语语法填空开始，手动点击后才会计时。"}</p>
          <button class="btn btn-lime hero-btn" data-action="start-practice">进入在线练习 ${l("arrow")}</button>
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
          <span class="hero-timer-label">${l("clock")} 当前计时 · ${Ee()}</span>
          <strong data-timer-digits>${P(z())}</strong>
          <small>${s==="running"?"正在专注，点击回到练习":"点击进入练习页手动开始"}</small>
        </button>
      </section>

      <section class="stats-grid" aria-label="学习统计">
        <article class="stat-card">
          <span class="stat-icon blue">${l("book")}</span>
          <div><small>知识单元</small><strong>${w.reduce((r,c)=>r+c.chapters.length,0)}</strong><span>覆盖 5 门科目</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon coral">${l("note")}</span>
          <div><small>待巩固错题</small><strong>${at()}</strong><span>${i.mistakes.filter(r=>r.mastered).length} 道已掌握</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon green">${l("clock")}</span>
          <div><small>本周专注</small><strong>${Ce()}<em>分</em></strong><span>近 7 天手动计时</span></div>
        </article>
        <article class="stat-card">
          <span class="stat-icon amber">${l("target")}</span>
          <div><small>今日练习</small><strong>${ye().length}<em>轮</em></strong><span>${P(ye().reduce((r,c)=>r+c.elapsedMs,0))} 累计</span></div>
        </article>
      </section>

      <div class="overview-grid">
        <section class="overview-subjects">
          <div class="section-heading">
            <div><span class="mini-kicker">SUBJECT MAP</span><h2>五科学习地图</h2></div>
            <button class="btn btn-ghost" data-action="navigate" data-view="knowledge">打开知识库 ${l("arrow")}</button>
          </div>
          <div class="subject-card-grid">
            ${w.map(r=>`
              <button class="subject-card" style="${U(r)}" data-action="open-subject-practice" data-subject="${r.id}">
                <span class="subject-card-top">
                  <span class="subject-card-glyph">${r.glyph}</span>
                  <span class="subject-card-arrow">${l("arrow")}</span>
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
              <span class="week-total">${Ce()} 分钟</span>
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
              <button class="text-link" data-action="navigate" data-view="mistakes">全部错题 ${l("arrow")}</button>
            </div>
            <div class="compact-mistake-list">
              ${a.map(r=>{const c=Y(r.questionId,r.subjectId);return`
                  <button class="compact-mistake" data-action="mistake-redo" data-question="${r.questionId}">
                    <span class="compact-subject" style="${U(c.subject)}">${c.subject.glyph}</span>
                    <span><strong>${c.question.chapter}</strong><small>${c.question.prompt.slice(0,35)}…</small></span>
                    ${l("chevron")}
                  </button>`}).join("")}
            </div>
          </section>
        </aside>
      </div>
    </main>`}function vs(e,t){return t?[e.title,e.subtitle,e.formula,e.caution,...e.points].join(" ").toLowerCase().includes(t.toLowerCase()):!0}function ws(){const e=j(),t=i.knowledgeQuery.trim(),s=e.chapters.filter(r=>vs(r,t)),a=i.expanded[e.id],n=s[0]||e.chapters[0],o=r=>e.questions.filter(c=>c.chapterId===r).length;return`
    <main class="page-wrap knowledge-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">KNOWLEDGE BASE · 5 SUBJECTS</span>
          <h1 class="page-title">知识库</h1>
          <p class="page-subtitle">按教材册次与高频考点整理。先看知识骨架，再抓住公式与易错点，最后跳转到对应题目练习。</p>
        </div>
        <label class="search-box">
          ${l("search")}
          <input type="search" data-knowledge-search value="${k(i.knowledgeQuery)}" placeholder="搜索章节、公式或易错点" aria-label="搜索知识库" />
          <kbd>⌘ K</kbd>
        </label>
      </div>

      <div class="knowledge-toolbar">
        ${pt(i.subjectId)}
        <span class="result-count" data-result-count>${s.length} / ${e.chapters.length} 个单元</span>
      </div>

      <div class="knowledge-grid">
        <section class="chapter-column" aria-live="polite">
          <div class="subject-intro-card" style="${U(e)}">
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
            ${s.map((r,c)=>{const p=!!t||a===r.id;return`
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
                    <span class="chapter-toggle">${l("chevron")}</span>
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
                        <span class="content-label">${l("spark")} 必记结论</span>
                        <strong>${r.formula}</strong>
                      </div>
                      <div class="caution-line">
                        <span>易错提醒</span>
                        <p>${r.caution}</p>
                      </div>
                      <div class="chapter-footer">
                        <span>${o(r.id)?`已有 ${o(r.id)} 道配套原型题`:"配套题目将在后续题库中补充"}</span>
                        <button class="btn btn-primary btn-small" data-action="practice-chapter" data-subject="${e.id}" data-chapter="${r.id}">去练本章 ${l("arrow")}</button>
                      </div>
                    </div>
                  </div>
                </article>`}).join("")}
          </div>
          <div class="knowledge-empty" data-knowledge-empty ${s.length?"hidden":""}>
            ${l("search")}
            <strong>没有找到匹配的知识点</strong>
            <p>换一个关键词，或切换到其他科目看看。</p>
          </div>
        </section>

        <aside class="knowledge-aside">
          <section class="knowledge-overview-card surface" style="${U(e)}">
            <div class="mini-card-head">
              <div><span class="mini-kicker">SUBJECT SNAPSHOT</span><h3>${e.name}学习概览</h3></div>
              ${l("more")}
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
              ${l("spark")}
            </div>
            <span class="key-note-unit">${n.number} · ${n.title}</span>
            <div class="formula-card warm"><strong>${n.formula}</strong></div>
            <div class="caution-line"><span>最容易丢分</span><p>${n.caution}</p></div>
          </section>

          <section class="catalog-note">
            <span>${l("book")}</span>
            <div><strong>章节目录为原型示例</strong><p>后续可按学校实际教材版本、教学进度和老师讲义继续补充与调整。</p></div>
          </section>
        </aside>
      </div>
    </main>`}function ys(){return i.mistakes.filter(e=>i.filterSubject==="all"||e.subjectId===i.filterSubject).filter(e=>i.filterStatus==="pending"?!e.mastered:i.filterStatus==="mastered"?e.mastered:!0).sort((e,t)=>Number(e.mastered)-Number(t.mastered)||new Date(t.updatedAt)-new Date(e.updatedAt))}function $s(){const e=i.mistakes.filter(o=>!o.mastered).length,t=i.mistakes.filter(o=>o.mastered).length,s=new Set(i.mistakes.map(o=>o.subjectId)).size,a=i.mistakes.length?Math.round(t/i.mistakes.length*100):0,n=ys();return`
    <main class="page-wrap mistakes-page" data-zoom-scope>
      <div class="page-head">
        <div>
          <span class="eyebrow">MISTAKE NOTEBOOK · REVIEW LOOP</span>
          <h1 class="page-title">错题本</h1>
          <p class="page-subtitle">错题不是失败，是下一次得分的线索。每道题都保留“我的答案、正确答案、错因和重做入口”。</p>
        </div>
        <button class="btn btn-primary" data-action="navigate" data-view="practice">去在线练习 ${l("arrow")}</button>
      </div>

      <section class="mistake-hero">
        <div class="mistake-hero-copy">
          <span class="hero-kicker">${l("target")} 复习闭环</span>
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
            <button class="filter-reset" data-action="clear-mistake-filter">${l("refresh")} 重置筛选</button>`:""}
        </div>
      </div>

      <div class="mistake-list">
        ${n.length?n.map(o=>{const r=Y(o.questionId,o.subjectId),c=r.question,p=c.options[o.userAnswer]??"未作答",m=c.options[c.correct];return`
            <article class="mistake-card surface ${o.mastered?"mastered":""}" style="${U(r.subject)}">
              <div class="mistake-card-head">
                <div class="mistake-tags">
                  <span class="mistake-subject"><i>${r.subject.glyph}</i>${r.subject.name}</span>
                  <span class="mistake-chapter">${r.chapter}</span>
                  <span class="mistake-date">${nt(o.updatedAt)}收录</span>
                </div>
                <span class="mastery-status ${o.mastered?"done":""}">${l(o.mastered?"check":"clock")} ${o.mastered?"已掌握":"待巩固"}</span>
              </div>
              <h2 class="mistake-prompt">${c.prompt}</h2>
              <div class="answer-compare">
                <div class="answer-box wrong">
                  <span>我的答案</span>
                  <strong>${Q[o.userAnswer]??"—"} · ${p}</strong>
                </div>
                <div class="answer-box correct">
                  <span>正确答案</span>
                  <strong>${Q[c.correct]} · ${m}</strong>
                </div>
              </div>
              <div class="mistake-note">
                <span>${l("pen")} 错因记录</span>
                <p>${k(o.note)}</p>
              </div>
              <details class="mistake-analysis">
                <summary>展开解析与易错提醒 ${l("chevron")}</summary>
                <p>${c.analysis}</p>
                <div class="trap-inline">${l("spark")} ${c.trap}</div>
              </details>
              <div class="mistake-card-footer">
                <span class="mistake-source">${l("book")} ${c.source}</span>
                <div class="mistake-actions">
                  <button class="btn btn-ghost btn-small danger" data-action="mistake-delete" data-id="${o.id}">移出错题本</button>
                  <button class="btn btn-light btn-small" data-action="mistake-master" data-id="${o.id}">${l(o.mastered?"refresh":"check")} ${o.mastered?"重新巩固":"标记已掌握"}</button>
                  <button class="btn btn-dark btn-small" data-action="mistake-redo" data-question="${o.questionId}">${l("pen")} 重做这道题</button>
                </div>
              </div>
            </article>`}).join(""):`
          <div class="mistake-empty surface">
            <span>${l("spark")}</span>
            <h2>这里暂时很清爽</h2>
            <p>当前筛选条件下还没有错题。可以切回“全部”，或去在线练习做一题。</p>
            <button class="btn btn-primary" data-action="clear-mistake-filter">查看全部错题</button>
          </div>`}
      </div>
    </main>`}function u(){const e={overview:"学习总览",knowledge:"知识库",practice:"在线练习",english:"英语听说",mistakes:"错题本"},t=i.view!==Be,s={overview:gs,knowledge:ws,practice:fs,english:ss,mistakes:$s}[i.view]();Le.innerHTML=`
    <div class="app-shell">
      ${us()}
      <div class="main-shell">
        ${ms()}
        ${Ut()}
        ${s}
      </div>
    </div>
    ${Kt()}
    ${ps()}`,t&&Le.querySelector("main")?.classList.add("view-enter"),Be=i.view,document.title=`${e[i.view]} · 畅畅学习台`,document.body.classList.toggle("modal-open",T||!!y),ks(),i.view==="practice"&&(ve||de!==I().id)&&(ve=!1,Me()),i.view==="english"&&!ne&&De()}function ks(){const e=_[i.zoomIndex]??1;document.documentElement.style.setProperty("--ui-scale",e)}function ae(e,t=null){const s=j(),a=s.questions.length,n=i.progress[s.id]||0,o=t===null?(n+e+a)%a:t;i.progress[s.id]=Math.max(0,Math.min(a-1,o)),f(),u()}function Ss(e,t){const s=new Date().toISOString(),a=i.mistakes.find(o=>o.questionId===e.id),n=`你选择了 ${Q[t]}，正确选项是 ${Q[e.correct]}。${e.trap}`;a?(a.userAnswer=t,a.mastered=!1,a.note=n,a.updatedAt=s):i.mistakes.unshift({id:`mistake-${Date.now()}`,questionId:e.id,subjectId:j().id,userAnswer:t,note:n,mastered:!1,createdAt:s,updatedAt:s})}function Is(){const e=i.timer,t=Z();if(t==="running"){e.elapsedMs=z(),e.startedAt=null,e.running=!1,f(),u(),d("计时已暂停，确认好后可继续。");return}if(t==="finished"||t==="idle"){const s=I();e.elapsedMs=0,e.finished=!1,e.boundSubjectId=i.subjectId,e.boundQuestionId=s.id}e.startedAt=Date.now(),e.running=!0,e.finished=!1,f(),u(),d(t==="paused"?"继续计时。":"计时已开始，由你决定何时停下。")}function js(){const e=Z();if(e==="idle"||e==="finished")return;const t=z();if(t<1e3){d("计时不足 1 秒，再专注一会儿吧。");return}const s=i.timer;s.elapsedMs=t,s.startedAt=null,s.running=!1,s.finished=!0,i.sessions.push({id:`session-${Date.now()}`,subjectId:s.boundSubjectId,questionId:s.boundQuestionId,elapsedMs:t,finishedAt:new Date().toISOString()}),f(),u(),d(`本轮 ${P(t)} 已记录到专注历史。`)}const xs=new Set(["navigate","choose-subject","open-subject-practice","select-subject-pill","practice-chapter","mistake-redo","start-practice","open-backup","select-speaking-prompt","prev-speaking-prompt","next-speaking-prompt","speak-prompt","delete-recording","apply-update","install-app","choose-backup-file","download-backup","copy-backup","restore-backup-text"]);async function As(){if(!C)return;const e=C;C=null;try{if(await e.prompt(),(await e.userChoice)?.outcome==="accepted"){ue=!0;try{localStorage.setItem(le,"1")}catch{}d("正在安装到主屏幕。")}}catch{d("安装提示已失效，请从浏览器菜单选择“安装应用”或“添加到主屏幕”。")}u()}function qs(){xe=!1,u(),typeof we=="function"?we(!0):window.location.reload()}function Es(e,t){const s=t.dataset;if($&&xs.has(e)){d("正在录音，请先点击停止按钮保存，再切换页面或题目。");return}switch(e){case"navigate":ee(s.view);break;case"choose-subject":case"open-subject-practice":i.subjectId=s.subject,f(),ee("practice");break;case"select-subject-pill":i.subjectId=s.subject,f(),u();break;case"select-option":{const a=I();if((i.answers[a.id]||{submitted:!1}).submitted)return;i.answers[a.id]={selected:Number(s.option),submitted:!1},f(),u();break}case"submit-answer":{const a=I(),n=i.answers[a.id];if(!n||n.selected===null||n.selected===void 0){d("请先选择一个答案，再提交。");return}n.submitted=!0;const o=n.selected===a.correct;o||Ss(a,n.selected),f(),u(),d(o?"回答正确。":"已把这道题加入错题本。");break}case"retry-question":{const a=I();i.answers[a.id]={selected:null,submitted:!1},f(),u(),d("已清空本题作答，可以重新选择。");break}case"next-question":ae(1);break;case"question-select":ae(0,Number(s.index));break;case"timer-toggle":Is();break;case"timer-finish":js();break;case"choose-process-photo":document.querySelector("#process-photo-input")?.click();break;case"view-process-photo":B.some(a=>a.id===s.photoId)&&(y=s.photoId,u());break;case"close-photo-viewer":y=null,u();break;case"delete-process-photo":window.confirm("确定删除这张过程图吗？")&&Vt(s.photoId);break;case"toggle-chapter":{const a=j();i.expanded[a.id]=i.expanded[a.id]===s.chapter?null:s.chapter,f(),u();break}case"practice-chapter":{i.subjectId=s.subject;const a=j(),n=a.questions.findIndex(o=>o.chapterId===s.chapter);n>=0&&(i.progress[a.id]=n),f(),ee("practice");break}case"mistake-filter-subject":i.filterSubject=s.filter,f(),u();break;case"mistake-filter-status":i.filterStatus=s.filter,f(),u();break;case"clear-mistake-filter":i.filterSubject="all",i.filterStatus="all",f(),u();break;case"mistake-redo":{const a=V[s.question];if(!a)return;const n=w.find(o=>o.id===a.subjectId);i.subjectId=n.id,i.progress[n.id]=n.questions.findIndex(o=>o.id===a.id),i.answers[a.id]={selected:null,submitted:!1},f(),ee("practice"),d(`已定位到${n.name} · ${a.chapter}。`);break}case"mistake-master":{const a=i.mistakes.find(n=>n.id===s.id);if(!a)return;a.mastered=!a.mastered,a.updatedAt=new Date().toISOString(),f(),u(),d(a.mastered?"已标记为掌握，继续保持。":"已移回待巩固列表。");break}case"mistake-delete":{if(!i.mistakes.find(n=>n.id===s.id)||!window.confirm("确定把这道题移出错题本吗？"))return;i.mistakes=i.mistakes.filter(n=>n.id!==s.id),f(),u(),d("已移出错题本。");break}case"speak-prompt":Gt(s.mode==="slow"?"slow":"normal");break;case"select-speaking-prompt":rt(s.promptId);break;case"prev-speaking-prompt":ze(-1);break;case"next-speaking-prompt":ze(1);break;case"toggle-prompt-recording":es();break;case"delete-recording":ts();break;case"open-backup":ds();break;case"close-backup":T=!1,u();break;case"download-backup":rs();break;case"copy-backup":ls();break;case"choose-backup-file":document.querySelector("#backup-file-input")?.click();break;case"restore-backup-text":{const a=document.querySelector("#backup-import-text");if(!a?.value.trim()){d("请先选择备份文件，或把备份文本粘贴到输入框。");return}dt(a.value);break}case"install-app":As();break;case"dismiss-install":ue=!0,C=null;try{localStorage.setItem(le,"1")}catch{}u();break;case"apply-update":qs();break;case"start-practice":ee("practice");break;case"zoom-out":i.zoomIndex=Math.max(0,i.zoomIndex-1),f(),u();break;case"zoom-in":i.zoomIndex=Math.min(_.length-1,i.zoomIndex+1),f(),u();break;case"zoom-reset":i.zoomIndex=1,f(),u();break}}document.addEventListener("click",e=>{const t=e.target.closest("[data-action]");if(!t){e.target.matches?.(".modal-backdrop")&&(y?(y=null,u()):T&&(T=!1,u()));return}t.tagName==="A"&&e.preventDefault(),Es(t.dataset.action,t)});document.addEventListener("change",async e=>{const t=e.target;if(t.id==="process-photo-input"){const s=[...t.files||[]];t.value="",s.length&&await Ft(s);return}if(t.id==="backup-file-input"){const s=t.files?.[0];if(t.value="",!s)return;if(s.size>95*1024*1024){d("备份文件太大，无法在这台设备上安全恢复。");return}try{const a=await s.text();await dt(a)}catch{d("读取备份文件失败，请确认文件完整后重试。")}}});document.addEventListener("input",e=>{const t=e.target.closest("[data-knowledge-search]");if(t){const a=t.value.trim();i.knowledgeQuery=t.value;const n=[...document.querySelectorAll("[data-chapter-search]")];let o=0;n.forEach(p=>{const m=!a||p.dataset.chapterSearch.toLowerCase().includes(a.toLowerCase());p.hidden=!m,p.classList.toggle("open",m&&!!a),m&&(o+=1)});const r=document.querySelector("[data-knowledge-empty]");r&&(r.hidden=o>0);const c=document.querySelector("[data-result-count]");c&&(c.textContent=`${o} / ${n.length} 个单元`);return}const s=e.target.closest("[data-scratch-id]");s&&(i.scratches[s.dataset.scratchId]=s.value,f())});let A=null,ut=0;function Pe(e){const t=e.changedTouches?.[0]||e.touches?.[0];return t?{x:t.clientX,y:t.clientY}:{x:e.clientX,y:e.clientY}}function mt(e){if(!(e.type==="touchstart"||e.pointerType==="touch")||i.view!=="practice"||Date.now()-ut<420||A&&Date.now()-A.time<100)return;const s=e.target.closest("button, a, input, textarea, summary, [role='button']");if(s&&!s.matches(".option-item:disabled")||!e.target.closest("[data-swipe-zone]"))return;const a=Pe(e);A={x:a.x,y:a.y,lastX:a.x,lastY:a.y,time:Date.now()}}function ht(e){if(!A)return;const t=Pe(e);A.lastX=t.x,A.lastY=t.y}function bt(e){if(!A)return;const t=A;if(A=null,i.view!=="practice")return;const s=Pe(e),a=s.x-t.x,n=s.y-t.y;Date.now()-t.time>800||Math.abs(a)<64||Math.abs(a)<Math.abs(n)*1.35||(ut=Date.now(),ae(a<0?1:-1))}document.addEventListener("pointerdown",mt);document.addEventListener("pointermove",ht,{passive:!0});document.addEventListener("pointerup",bt);document.addEventListener("pointercancel",()=>{A=null});document.addEventListener("touchstart",mt,{passive:!0});document.addEventListener("touchmove",ht,{passive:!0});document.addEventListener("touchend",bt,{passive:!0});document.addEventListener("touchcancel",()=>{A=null},{passive:!0});document.addEventListener("keydown",e=>{const t=e.target.tagName;if(e.key==="Escape"){if($){he(),d("已结束录音并保存。");return}X(!1),y?(y=null,u()):T&&(T=!1,u());return}["INPUT","TEXTAREA"].includes(t)||i.view==="practice"&&(e.key==="ArrowRight"&&ae(1),e.key==="ArrowLeft"&&ae(-1))});window.addEventListener("hashchange",()=>{$&&he(),i.view==="english"&&H()!=="english"&&X(!1),i.view=H(),f(),u(),window.scrollTo(0,0)});window.addEventListener("online",()=>{Ae=!0,u(),d("网络已恢复，继续学习吧。")});window.addEventListener("offline",()=>{Ae=!1,u(),d("已进入离线状态，本机题目和记录仍可使用。")});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),C=e,u()});window.addEventListener("appinstalled",()=>{C=null,ue=!0;try{localStorage.setItem(le,"1")}catch{}u(),d("已安装到主屏幕，可以从桌面直接打开。")});window.addEventListener("beforeunload",e=>{$&&(e.preventDefault(),e.returnValue="")});window.addEventListener("pagehide",()=>{if($)try{$.stop()}catch{}pe?.getTracks?.().forEach(e=>e.stop()),N&&window.clearInterval(N)});window.setInterval(()=>{if(!i.timer.running)return;const e=P(z());document.querySelectorAll("[data-timer-digits]").forEach(t=>{t.textContent=e})},250);function Ts(){if("serviceWorker"in navigator)try{we=$t({immediate:!0,onNeedRefresh(){xe=!0,u(),d("发现新版本，准备好后点击“更新并刷新”。")},onOfflineReady(){d("离线缓存已完成，之后断网也能打开已加载内容。")},onRegisteredSW(e,t){jt=t||null,t&&window.setInterval(()=>t.update().catch(()=>{}),3600*1e3)}})}catch{}}async function Ms(){if(window.location.hash||window.history.replaceState(null,"","#practice"),i.view=H(),i.zoomIndex=Math.max(0,Math.min(_.length-1,Number(i.zoomIndex)||1)),!Ge)try{const e=await Tt();e&&(i=qe(e),i.view=H(),i.zoomIndex=Math.max(0,Math.min(_.length-1,Number(i.zoomIndex)||1)),f())}catch{}Qe=!0,Ze(),u(),Ts()}Ms();
