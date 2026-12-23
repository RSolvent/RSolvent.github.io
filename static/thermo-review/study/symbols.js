'use strict';
// 共享基本量的解释。下标、单位或物理意义随课节改变时，优先使用该节的定义。
const symbolGuide=(()=>{
 const common=new Map(),special=course.map(()=>new Map());
 function add(id,lines){
  const map=id?special[id-1]:common;
  for(const line of lines.trim().split('\n')){
   const [key,name,unit,...note]=line.trim().split(' ');
   map.set(key,{key,name,unit,note:note.join(' ')});
  }
 }
 add(0,`
Δ 变化量 与原量相同 读作 delta。用末态减初态，例如 ΔT = T₂ − T₁。Δ 本身不代表温度。
∂ 偏微分 运算符 表示在指定其他变量保持不变时研究一个量的微小变化。括号右下标说明保持什么量不变。
∫ 积分 运算符 把一路上每一小步的贡献累加起来。上下标指定起点和终点。
w 比功 kJ/kg 每千克工质传递的功。大写 W 是总功，小写 w 是比功。
m 质量 kg 一共多少千克物质。不要和质量流量 ṁ 混淆。
m{入} 流入质量 kg 所选时间内进入系统的总质量。
m{出} 流出质量 kg 所选时间内离开系统的总质量。
Δm 质量变化 kg Δ 表示终态减初态。正数表示系统里存下的物质增多。
V 总体积 m³ 所有物质合起来占据的空间。1 m³ 等于 1000 L。
v 比体积 m³/kg 每千克物质占多大空间。小写 v 等于总体积 V 除以质量 m。
ρ 密度 kg/m³ 每立方米有多少千克物质。ρ 读作 rho，与比体积 v 互为倒数。
p 绝对压力 kPa 单位面积上受到的法向力，以真空为零点。1 bar = 100 kPa。
T 绝对温度 K 摄氏温度加 273.15 得到开尔文数值。计算温度比时用 K。
t 摄氏温度 °C 温度计上常用的读数。0 °C 相当于 273.15 K。
ΔT 温度变化 K 末温减初温。升高 1 °C 与升高 1 K 的温差相同。
Q 热量 kJ 通过温差传递的能量。按本系统约定，吸热为正，放热为负。
W 功 kJ 这里取系统对外做功为正。外界给系统输入功时，W 为负。
W{b} 边界功 kJ 下标 b 代表边界。活塞移动导致体积变化时传递的功，膨胀取正。
p{外} 外压 kPa 移动边界克服的外界阻力除以面积。用 kPa 乘 m³ 得 kJ。
R 比气体常数 kJ/(kg·K) 按每千克气体计算。空气常取 0.287 kJ/(kg·K)，不同气体的数值不同。
c{p} 定压比热容 kJ/(kg·K) 下标 p 表示压力固定。定压时，每千克物质升高 1 K 所对应的比焓增量。
c{v} 定容比热容 kJ/(kg·K) 下标 v 表示比体积固定。定容时，每千克物质升高 1 K 所对应的比内能增量。
γ 比热比 无量纲 读作 gamma。定压比热容除以定容比热容，常温空气常取约 1.4。
U 内能 kJ 整个系统的微观能量。与系统整体运动的动能、高度产生的势能分开计算。
u 比内能 kJ/kg 每千克物质的内能。总内能 U = mu。
Δu 比内能变化 kJ/kg 末态比内能减初态比内能。定比热理想气体可用定容比热容乘温差。
H 焓 kJ 总焓 H = U + pV，包括内能与压力乘体积这一项。
h 比焓 kJ/kg 每千克物质的焓，h = u + pv。先确定物质和状态，再查表或计算。
Δh 比焓变化 kJ/kg 末态比焓减初态比焓。定比热理想气体可用定压比热容乘温差。
h{fg} 汽化潜热 kJ/kg 同一饱和压力下，饱和蒸汽比焓减饱和液体比焓。
S 熵 kJ/K 整个系统的熵，是状态量。对均匀系统，S = ms。
s 比熵 kJ/(kg·K) 每千克物质的熵。注意小写 s 的单位比 S 多除以 kg。
S{产} 熵产 kJ/K 过程内部因不可逆因素产生的熵。可逆时为零，不可逆时为正。
A 截面积 m² 与流动方向垂直的通道面积。圆管面积等于圆周率乘直径平方再除以 4。
C 流速 m/s 流体每秒前进的距离。计算质量流量时取截面平均法向速度。
η 热效率 无量纲 读作 eta。循环净输出功除以吸热量，乘以 100% 可写成百分数。
T{H} 热端温度 K 下标 H 指高温热源。代入温度比之前先换成绝对温度。
T{L} 冷端温度 K 下标 L 指低温热源，通常低于热端温度。
q{入} 单位质量吸热量 kJ/kg 工质每千克从外部吸收的热量，按正的大小计。
q{出} 单位质量排热量 kJ/kg 工质每千克向外排出的热量，按正的大小计。
Ma 马赫数 无量纲 流速除以当地声速，Ma 小于 1 为亚声速，等于 1 为声速，大于 1 为超声速。
ln 自然对数 运算符 计算器上按 ln 键。括号中应为正的无量纲数，例如用相同单位计算的温度比。
Σ 求和 运算符 读作 sigma。按下标把每一项分别算出，再把数值相加。
√ 平方根 运算符 取根号内整个表达式的非负平方根。
`);
 add(1,`
m₁ 初始质量 kg 开始观察时，边界内已经有多少物质。
m₂ 最终质量 kg 结束观察时，边界内还剩多少物质。
`);
 add(2,`
p{绝} 绝对压力 kPa 以真空为零点。热力学状态方程里的压力一般取这个值。
p{表} 表压 kPa 压力表相对于当地大气压的读数。低于大气压时可为负。
p{大气} 当地大气压 kPa 周围空气施加的压力，随海拔和天气改变。
`);
 add(3,`
d 微分符号 运算符 紧挨变量写时表示这个量的微小变化，例如 dV 指体积的微小变化。
∫₁² 从初态到终态积分 运算符 沿实际过程，把每一步的外压乘以微小体积变化后相加。1 与 2 表示两个状态。
dV 微小体积变化 m³ d 表示很小的一步。压缩时体积减小，所以 dV 为负。
P 平均功率 kW 这段时间平均每秒做多少功。大写 P 表示功率，小写 p 表示压力。
Δt 时间间隔 s 此式的 t 表示时间。1 kJ 除以 1 s 就是 1 kW。
`);
 add(5,`
x 干度 无量纲 蒸汽质量占汽液总质量的比例。0 对应饱和液，1 对应饱和蒸汽。
m{气} 蒸汽质量 kg 只数气相里的水，液滴不算在内。
m{液} 液态水质量 kg 液相中的质量，与蒸汽质量相加得到总质量。
h{f} 饱和液比焓 kJ/kg 下标 f 指饱和液。查表时从对应温度或压力的同一行读数。
h{g} 饱和蒸汽比焓 kJ/kg 下标 g 指干饱和蒸汽。它与饱和液比焓之差就是汽化潜热。
v{f} 饱和液比体积 m³/kg 饱和液体每千克占据的体积。
v{g} 饱和蒸汽比体积 m³/kg 干饱和蒸汽每千克占据的体积，一般大于饱和液的比体积。
p 饱和压力 bar 附录压力表采用绝对压力，1 bar = 100 kPa。
`);
 add(6,`
Z 压缩因子 无量纲 同温同压下，实际比体积与理想气体预测比体积之比。
T{r} 对比温度 无量纲 下标 r 表示对比量。用绝对温度除以该气体的临界温度。
p{r} 对比压力 无量纲 实际绝对压力除以临界压力，两者采用相同单位。
T{c} 临界温度 K 下标 c 表示临界点，是物质的特征温度。
p{c} 临界压力 kPa 物质在临界点的压力。计算对比压力前先确认压力单位一致。
a 引力修正参数 kPa·m⁶/kg² 范德瓦尔方程中描述分子间吸引作用的参数，与声速的 a 含义不同。
b 排除体积参数 m³/kg 反映分子本身占据空间的参数。本式按单位质量计算。
α{v} 体膨胀系数 K⁻¹ α 读作 alpha。在定压下，温度每升高 1 K，比体积相对改变多少。
κ{T} 等温压缩率 kPa⁻¹ κ 读作 kappa。定温下每增加单位压力，比体积相对减小多少。
∂v 比体积的微小变化 m³/kg ∂ 是偏微分符号。整个括号的下标 p 表示定压，T 表示定温。
∂T 温度的微小变化 K 在 (∂v/∂T)ₚ 中，只改变温度，观察比体积的响应。
∂p 压力的微小变化 kPa 在等温偏导中，只改变压力，观察比体积的响应。
`);
 add(7,`
E 系统总能量 kJ 内能、动能、势能等能量的总和。
ΔE 总能量变化 kJ 终态总能量减初态总能量，包括内能、动能和势能的变化。
ΔU 内能变化 kJ 整个系统内能的变化量。固定质量时等于质量乘以比内能变化。
ΔE{k} 动能变化 kJ 下标 k 表示动能。系统整体速度不变时这一项为零。
ΔE{p} 势能变化 kJ 此处下标 p 指势能。重力场中系统高度不变时这一项为零。
n 多变指数 无量纲 规定压力随体积怎样变化。n 为 1 时边界功要用对数形式。
ⁿ n次方 指数 Vⁿ 表示 V 的 n 次幂。这里 n 为多变指数。
p 过程压力 kPa 做功积分中用边界压力。准静态无摩擦时可用系统绝对压力。
`);
 add(8,`
轴功率 轴功率 kW 设备每秒通过轴传递的功。质量流量的 kg/s 乘比功的 kJ/kg 得到 kJ/s。
ṁ 质量流量 kg/s m 上的一点表示按时间计算。每秒有多少千克流体穿过截面。
q 单位质量吸热量 kJ/kg 每千克工质得到的热。吸热取正，放热取负。
w{s} 单位质量输出轴功 kJ/kg 下标 s 指转轴。设备输出功为正，输入功为负。乘质量流量可得 kW。
g 重力加速度 m/s² 近地面通常取 9.81 m/s²。
z 高度 m 相对同一参考平面量取的垂直高度，只有高度差影响势能变化。
`);
 add(9,`
h{入} 入口比焓 kJ/kg 每千克流入的工质携带的焓。焓有变化时用质量加权平均值。
h{出} 出口比焓 kJ/kg 每千克流出的工质带走的焓。乘流出质量后得到流出的焓总量。
`);
 add(10,`
W{净} 净输出功 kJ 热机每循环对外输出的净功，等于吸热量减排热量。
Q{H} 热端吸热量 kJ 热机每圈从高温热源吸收的热，取正值。
Q{L} 冷端排热量 kJ 热机每圈排给低温热源的热，取其大小。
η{卡诺} 卡诺热效率 无量纲 在同一对恒温热源间，可逆热机能达到的热效率上限。
COP{冷,可逆} 可逆制冷性能系数 无量纲 理想制冷机每消耗一份功，能从冷端搬走多少份热量。
`);
 add(11,`
j 传热段编号 下标 把不同边界温度下的传热分段编号，Q 和 T 采用对应的同一个编号。
ΔS 总熵的变化 kJ/K 末态总熵减初态总熵。系统可因放热而熵减。
Δs 比熵变化 kJ/(kg·K) 每千克物质的熵变化。定比热理想气体可用温度比配合压力比或比体积比计算。
Q{j} 第j段净吸热量 kJ j 为编号。对每一段传热，进入系统取正，流出系统取负。
T{j} 第j段边界温度 K 传递这部分热量时边界处的绝对温度。按恒温段分别计算。
`);
 add(12,`
T₀ 环境温度 K 下标 0 指环境基准。在㶲的计算中，将环境视为恒温热源。
T 热源或系统温度 K 热量㶲公式中取供热热源的温度，自由能公式中取系统温度。
E{热} 热量㶲 kJ 在指定环境下，这份热量理论上最多能转化成的有用功。
I 㶲损 kJ 不可逆过程损失的做功能力。字母是大写 i。
e{流} 比流动㶲 kJ/kg 忽略动能、势能和化学变化时，单位质量流体相对于环境的最大有用功能力。
h₀ 环境态比焓 kJ/kg 工质达到所选环境温度和压力时的比焓。
s₀ 环境态比熵 kJ/(kg·K) 工质在相同环境基准状态下的比熵。
F 亥姆霍兹自由能 kJ 用内能减去绝对温度与总熵的乘积得到，常用于定温定容问题。
G 吉布斯自由能 kJ 用焓减去绝对温度与总熵的乘积得到，常用于定温定压问题。
`);
 add(13,`
T{2s} 等熵出口温度 K 从入口等熵压缩到指定出口压力时的理想温度。2 是出口，s 表示等熵。
h{2s} 等熵出口比焓 kJ/kg 与实际出口压力相同、比熵等于入口比熵的理想出口比焓。
η 等熵效率 无量纲 衡量实际设备与理想等熵设备的做功差距。要先区分压缩机和涡轮。
η{压} 压缩机等熵效率 无量纲 理想耗功除以实际耗功。实际压缩通常需要更多功。
η{涡} 涡轮等熵效率 无量纲 实际产功除以理想产功。和压缩机的分子、分母顺序不同。
p{中} 最佳中间压力 kPa 两级相同且完全中冷时，使总耗功最小的级间绝对压力。
p{入} 总入口压力 kPa 第一级压缩机入口的绝对压力。
p{出} 总出口压力 kPa 第二级压缩机出口的绝对压力。
`);
 add(14,`
w{泵} 水泵输入比功 kJ/kg 每千克给水升压消耗的功，按正值计算。
w{涡} 汽轮机输出比功 kJ/kg 每千克蒸汽膨胀时输出的功，尚未扣除泵功。
`);
 add(15,`
r 压缩比 无量纲 压缩前的比体积除以压缩后的比体积。该比值通常大于 1。
η{奥托} 理想奥托循环效率 无量纲 在定比热空气标准假设下，由体积压缩比和比热比决定。
`);
 add(17,`
π 压比 无量纲 这里的 π 表示压缩机出口绝对压力与入口绝对压力之比，不表示圆周率。
τ 等熵压缩温度比 无量纲 读作 tau。压缩机等熵出口温度除以入口温度，二者都用 K。
w{净} 净输出比功 kJ/kg 涡轮每千克产功减去压缩机每千克耗功。
`);
 add(18,`
COP 性能系数 无量纲 从冷端吸收或向热端提供的热量与输入功之比。
q{L} 单位质量制冷量 kJ/kg 每千克制冷剂在蒸发器中从低温空间吸收的热量。
q{H} 单位质量供热量 kJ/kg 每千克制冷剂在冷凝器中向高温空间放出的热量。
w{入} 压缩机输入比功 kJ/kg 驱动压缩机所需的功，按每千克制冷剂计算，取正值。
COP{冷} 制冷性能系数 无量纲 每消耗一份功，从冷端搬走多少份热量。COP 是性能系数的英文缩写。
COP{热} 供热性能系数 无量纲 每消耗一份功，向热端提供多少份热量。同一循环中比制冷性能系数大 1。
`);
 add(19,`
i 组分编号 下标 每一种气体分配一个编号。例如 i = 2 时，pᵢ 表示第 2 种气体的分压。
y{i} 摩尔分数 无量纲 小写 y。第 i 种气体的物质的量占总物质的量的比例，用它求分压。
Y{i} 质量分数 无量纲 大写 Y。第 i 种气体的质量占混合物总质量的比例，用它对质量基准的物性加权。
n{i} 组分物质的量 kmol i 是气体组分的编号。1 kmol = 1000 mol。
m{i} 组分质量 kg 单独取出第 i 种气体时，它的质量是多少。
M{i} 组分摩尔质量 kg/kmol 大写 M 表示每千摩尔该气体的质量。乘以物质的量后得到质量。
p{i} 组分分压 kPa 第 i 种理想气体在相同温度下单独占满容器时产生的压力。
p 混合物总压 kPa 各种理想气体的分压之和，使用绝对压力。
R{i} 组分比气体常数 kJ/(kg·K) 第 i 种气体每千克对应的气体常数。
R{混} 混合物比气体常数 kJ/(kg·K) 把每种气体的比气体常数乘各自的质量分数后相加。
c{p,i} 组分定压比热容 kJ/(kg·K) p 说明定压，i 说明这是第几种气体。
c{p,混} 混合物定压比热容 kJ/(kg·K) 混合物每千克的定压比热容，由各组分按质量分数加权得到。
`);
 add(20,`
φ 相对湿度 无量纲 读作 phi。水蒸气分压除以同温度下的饱和蒸汽压。计算时 60% 写成 0.60。
p{v} 水蒸气分压 kPa 下标 v 代表水蒸气。总压减去它就是干空气的分压。
p{饱} 饱和蒸汽压 kPa 括号中的温度指定查表条件。p{饱}(t) 表示在温度 t 下的饱和压力。
t 干球温度 °C 普通温度计测到的空气温度。本节比焓近似式用摄氏温度。
t{露} 露点温度 °C 保持水蒸气分压不变，冷却到刚好饱和时的温度。
p 湿空气总压 kPa 干空气分压与水蒸气分压之和。
d 含湿量 kg水/kg干空气 每千克干空气携带的水蒸气质量。若图中给 g/kg，先除以 1000。
h 湿空气比焓 kJ/kg干空气 干空气与所含水蒸气的焓之和，按每千克干空气计。
`);
 add(21,`
C{x} 碳原子及其个数 化学符号 C 为碳，右下角 x 表示每个燃料分子含有几个碳原子。
H{y} 氢原子及其个数 化学符号 H 为氢，右下角 y 表示每个燃料分子含有几个氢原子。
x 碳原子数 个 每个烃分子中的碳原子个数。在这里与蒸汽干度无关。
y 氢原子数 个 每个烃分子中的氢原子个数。氢原子两两结合进入水分子。
O₂ 氧气 化学式 O 是氧，右下角 2 表示每个氧气分子含两个氧原子。
CO₂ 二氧化碳 化学式 一个碳原子和两个氧原子组成一个二氧化碳分子。
H₂O 水 化学式 两个氢原子和一个氧原子组成一个水分子。
AF{理论} 理论空燃比 kg空气/kg燃料 每千克燃料恰好完全燃烧所需的空气质量。AF 表示空气与燃料之比。
AF{实际} 实际空燃比 kg空气/kg燃料 实际供入的空气质量除以燃料质量。
m{氧,需} 理论需氧质量 kg 按配平的反应式计算的纯氧气质量，不含空气中的氮。
Y{氧} 空气中氧的质量分数 无量纲 氧气质量除以空气总质量，需区别于氧的体积分数。
m{燃料} 燃料质量 kg 本次燃烧所用的燃料总质量。
λ 过量空气系数 无量纲 读作 lambda。实际空燃比除以理论空燃比，等于 1 表示刚好按理论量供气。
`);
 add(22,`
热值 单位质量燃料放热量 kJ/kg燃料 需要先确认是高位热值还是低位热值。
ΔH°{反应} 标准反应焓 kJ/mol反应 按所写反应式，产物焓减去反应物焓。Δ 表示变化，° 表示标准态。
ν 化学计量系数 无量纲 希腊字母 nu。配平后物质前面的数值，别把它读作比体积 v。
ΔH°{f,产物} 产物标准摩尔生成焓 kJ/mol f 代表生成。每种产物分别查表，乘以相应的计量系数后求和。
ΔH°{f,反应物} 反应物标准摩尔生成焓 kJ/mol 反应式左侧每种物质的标准生成焓，注意表中给出的物态。
HHV 高位热值 kJ/kg燃料 按生成的水冷凝为液态计算的单位质量燃料放热量。
LHV 低位热值 kJ/kg燃料 按生成的水保持蒸气状态计算的单位质量燃料放热量。
m{水} 每千克燃料生成的水量 kg水/kg燃料 注意分母是燃料质量，要先折算到 1 kg 燃料。
h{fg} 水的汽化潜热 kJ/kg水 每千克水由饱和液变为饱和蒸汽所需的热量，取所选参考温度下的数值。
Q{放} 总放热量 kJ 本式取放出的热量的大小，为正数。
m{燃料} 燃料质量 kg 与热值相乘时，质量单位必须与热值的分母相符。
`);
 add(23,`
a 当地声速 m/s 微小压力扰动相对于流体的传播速度。用当地静温计算。
R 比气体常数 J/(kg·K) 声速用 m/s 时，空气的 R 要取 287 J/(kg·K)，不能直接用 0.287。
T 静温 K 气流在当地的热力学温度，用来计算声速。
p 静压 Pa或kPa 流体在当地的绝对压力。求压比时与总压使用相同单位。
T₀ 滞止温度 K 也叫总温，气流绝热无轴功地减速到静止时达到的温度。这里的 0 表示滞止态。
p₀ 滞止压力 Pa或kPa 也叫总压，气流等熵减速到静止时的压力。
`);
 add(24,`
dA 截面积微小变化 m² d 表示微小变化。正值表示沿流动方向截面变大。
dC 流速微小变化 m/s 正值代表流体加速，负值代表减速。
p* 临界压力 kPa 星号表示当地马赫数等于 1 的状态。本节讨论喷管，与物质相变临界点不同。
p₀ 上游总压 kPa 上游气流等熵减速到静止时的绝对压力。
`);

 // 同一下标在储罐中指时刻，在设备中指截面，在循环中指课件图的状态点。
 const locations={
  1:['初态','终态'],3:['初态','终态'],7:['初态','终态'],8:['入口','出口'],
  9:['初态','终态'],11:['初态','终态'],13:['入口','实际出口'],
  14:['汽轮机入口','汽轮机出口','水泵入口','水泵出口'],
  15:['压缩前','压缩后'],16:['膨胀结束','压缩开始','压缩结束','膨胀开始'],
  17:['压缩机入口','压缩机出口','涡轮入口','涡轮出口'],
  18:['压缩机入口','压缩机出口','开始冷凝','冷凝器出口','节流阀出口'],
  24:['喷管入口','喷管出口']
 };
 for(const [id,labels] of Object.entries(locations)){
  const map=special[id-1];
  labels.forEach((label,i)=>{
   for(const k of ['m','u','h','p','v','V','T','C','z']){
    const key=k+'₁₂₃₄₅'[i],base=map.get(k)||common.get(k);
    if(!base||map.has(key))continue;
    map.set(key,{key,name:label+base.name,unit:base.unit,note:'下标 '+(i+1)+' 表示'+label+'。'+base.note});
   }
  });
 }

 // 按长符号优先识别，保留 pV 和 pv 的大小写区别。
 return course.map(l=>{
  const words=new Map([...common,...special[l.id-1]]);
  const keys=[...words.keys()].sort((a,b)=>b.length-a.length);
  const used=new Map();
  function scan(text){
   const tokens=[];
   for(let i=0;i<text.length;){
    if(text.startsWith('^[',i)){
     const end=text.indexOf(']',i+2);
     if(end<0)throw new Error('缺失指数右括号 '+text);
     tokens.push({exponent:scan(text.slice(i+2,end))});i=end+1;continue;
    }
    const key=keys.find(k=>text.startsWith(k,i));
    if(key){
     used.set(key,words.get(key));tokens.push({key});i+=key.length;
    }else{
     // 偏导的定压或定温下标跟在右括号后。
     if(text[i]==='{'){
      const end=text.indexOf('}',i+1);
      if(end<0)throw new Error('缺失下标右括号 '+text);
      tokens.push({index:scan(text.slice(i+1,end))});i=end+1;continue;
     }
     if(text.startsWith('kg',i)){tokens.push({literal:'kg'});i+=2;continue}
     const ch=text[i++];
     if(tokens.at(-1)?.literal)tokens.at(-1).literal+=ch;
     else tokens.push({literal:ch});
    }
   }
   return tokens;
  }
  const lines=l.formula.map(raw=>raw.split('　　').map(scan));
  // 例题、正文和插图中的辅助符号也可在本节总表找到。
  for(const [names] of l.terms)for(const k of names.split('、')){
   if(words.has(k))used.set(k,words.get(k));
  }
  const extras={3:['d','∫','w'],6:['∂'],7:['w'],8:['w'],11:['j'],19:['i']};
  for(const name of extras[l.id]||[])used.set(name,words.get(name));
  if(l.formula.some(line=>line.includes('Δ')))used.set('Δ',common.get('Δ'));
  return {lines,terms:[...used.values()]};
 });
})();

function equations(l){
 const {lines,terms}=symbolGuide[l.id-1];
 return '<div class="equations" data-lesson="'+l.id+'">'+lines.map(parts=>{
  const ids=new Set();
  function tokensHTML(sequence){
   return sequence.map(t=>{
    if(t.literal)return esc(t.literal);
    if(t.exponent)return '<sup>'+tokensHTML(t.exponent)+'</sup>';
    if(t.index)return '<sub>'+tokensHTML(t.index)+'</sub>';
    const id=terms.findIndex(item=>item.key===t.key),term=terms[id];
    ids.add(id);
    const label=esc(plainKey(term.key)+' · '+term.name+' · '+term.unit);
    return '<button type="button" class="varKey" data-act="symbol" data-id="'+id+'" title="'+label+'" aria-label="'+label+'" aria-pressed="false">'+fmt(t.key)+'</button>';
   }).join('');
  }
  const math=parts.map(part=>'<span>'+tokensHTML(part)+'</span>').join('');
  const keys=[...ids].map(id=>{
   const term=terms[id];
   return '<button class="varLabel" data-act="symbol" data-id="'+id+'" aria-pressed="false"><b>'+fmt(term.key)+'</b>'+esc(term.name)+'</button>';
  }).join('');
  return '<section class="eqLine"><div class="math">'+math+'</div><div class="varLabels">'+keys+'</div><div class="varNote" aria-live="polite" hidden></div></section>';
 }).join('')+'</div>';
}
function selectSymbol(el){
 const line=el.closest('.eqLine'),info=$('.varNote',line);
 const id=+el.dataset.id,doc=symbolGuide[+line.parentElement.dataset.lesson-1];
 const term=doc.terms[id],show=el.getAttribute('aria-pressed')!=='true';
 $$('[data-act="symbol"]',line).forEach(b=>b.setAttribute('aria-pressed',String(show&&+b.dataset.id===id)));
 info.hidden=!show;
 info.innerHTML=show?'<div><b>'+fmt(term.key)+'　'+esc(term.name)+'</b><span>'+esc(term.unit)+'</span></div>'+fmt(term.note):'';
 if(show && info.getBoundingClientRect().bottom>innerHeight-12)info.scrollIntoView({block:'nearest'});
}
function symbolTable(l){
 const rows=symbolGuide[l.id-1].terms.map(t=>'<tr><td>'+fmt(t.key)+'</td><td>'+esc(t.name)+'</td><td>'+esc(t.unit)+'</td></tr>').join('');
 return '<details class="symbolTable"><summary>本节字母与单位对照表</summary><div class="terms"><table><thead><tr><th>符号</th><th>含义</th><th>单位 / 说明</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>';
}
const plainKey=s=>s.normalize('NFKC').replace(/[{}\s_]/g,'').replace(/，/g,',');
const greekNames={rho:'ρ',gamma:'γ',eta:'η',alpha:'α',kappa:'κ',lambda:'λ',phi:'φ',nu:'ν',pi:'π',tau:'τ',sigma:'Σ',delta:'Δ',mdot:'ṁ'};
function symbolSearch(entries,input){
 const text=plainKey(input),q=Object.hasOwn(greekNames,text.toLowerCase())?greekNames[text.toLowerCase()]:text.replace(/^delta/i,'Δ');
 if(!q)return entries;
 const exact=entries.filter(t=>plainKey(t.key)===q);
 const more=entries.filter(t=>plainKey(t.key)!==q&&(plainKey(t.key).startsWith(q)||t.name.includes(q)));
 if(exact.length||more.length)return [...exact,...more];
 return entries.filter(t=>plainKey(t.key).toLowerCase().includes(q.toLowerCase())||t.note.includes(q)||t.unit.includes(q));
}
function letterResults(){
 const found=new Map();
 course.forEach(l=>{
  if(filter&&l.ch!==filter)return;
  for(const term of symbolGuide[l.id-1].terms){
   const key=JSON.stringify(term);
   if(!found.has(key))found.set(key,{...term,lessons:[]});
   found.get(key).lessons.push(l);
  }
 });
 const results=symbolSearch([...found.values()],$('#eqFind').value.trim());
 $('#eqList').innerHTML=results.map(t=>{
  const links=t.lessons.map(l=>'<a href="'+url(l.id)+'">'+esc(l.title)+icon('right',13)+'</a>').join('');
  return '<section class="letterRow"><div class="letterGlyph">'+fmt(t.key)+'</div><div><div class="letterTitle"><b>'+esc(t.name)+'</b><span>'+esc(t.unit)+'</span></div><p>'+fmt(t.note)+'</p><div class="letterLinks">'+links+'</div></div></section>';
 }).join('')||empty('没有找到这个符号，试试中文名称或切换到全部章节。');
}
function symbolPage(){
 const letters=location.hash==='#formula/letters';
 const samples=['p','P','V','v','T₀','h₂','c{p}','c{v}','η','γ','ρ','Δ','ṁ'];
 return '<article class="paper panel">'+panelTitle('公式速查',letters?'输入字母或中文含义。区分大小写，cₚ、h₂、T₀ 可以直接输入 cp、h2、T0。':'公式下方列出每个字母的含义，点字母可查看单位和用法。')+
 '<nav class="eqMode" aria-label="查找方式"><a href="#formula" '+(!letters?'aria-current="page"':'')+'>查公式</a><a href="#formula/letters" '+(letters?'aria-current="page"':'')+'>查字母</a></nav>'+
 '<div class="bar">'+findBox(letters?'试试 V、v、cp、比焓或 gamma':'输入公式、符号或关键词','eqFind')+selectChapter()+'</div>'+
 (letters?'<div class="letterQuick">'+samples.map(k=>'<button data-act="lookup" data-key="'+esc(plainKey(k))+'">'+fmt(k)+'</button>').join('')+'</div>':'')+
 '<div id="eqList" data-mode="'+(letters?'letters':'formula')+'"></div></article>';
}
