/* 题库数据：由源课件/截图人工核对整理；请勿手工改动格式 */
window.QUESTIONS = JSON.parse(String.raw`[
 {
  "id": "R01",
  "type": "single",
  "q": "以下哪种情况可将物体视为质点？（ ）",
  "options": [
   "研究地球自转",
   "研究运动员跳水时的空翻动作",
   "计算高铁从北京到上海的平均速度",
   "分析陀螺的旋转速度"
  ],
  "answer": [
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "当物体的大小和形状对所研究问题的影响可以忽略时，物体可视为质点。研究地球自转、跳水空翻和陀螺旋转时物体各部分的运动差异不可忽略；计算高铁从北京到上海的平均速度时，列车长度远小于两地路程，可视为质点。",
  "source": "期末复习题 PPT 第2页"
 },
 {
  "id": "R02",
  "type": "single",
  "q": "关于曲线运动中某时刻速度的方向，下列说法正确的是（ ）",
  "options": [
   "沿轨迹在该点的切线方向，指向质点前进的一方",
   "沿初位置指向末位置的方向",
   "沿轨迹在该点的法线方向，指向曲率中心",
   "与加速度的方向相同"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "曲线运动中质点的瞬时速度方向沿轨迹在该点的切线方向，并指向质点前进的一侧，A 正确；初位置指向末位置是位移方向，法线方向指向曲率中心，加速度方向与速度方向一般不同。",
  "source": "期末复习题 PPT 第3页"
 },
 {
  "id": "R03",
  "type": "single",
  "q": "一质点在平面上运动，质点位置矢量的表达式为 $\\vec{r}=at^2\\vec{i}+bt^2\\vec{j}$，其中 $a$、$b$ 为常量，则质点做（ ）。",
  "options": [
   "匀速直线运动",
   "匀变速直线运动",
   "抛物线运动",
   "一般曲线运动"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "$\\vec{r}=(a\\vec{i}+b\\vec{j})t^2$，故 $\\vec{v}=2t(a\\vec{i}+b\\vec{j})$、$\\vec{a}=2(a\\vec{i}+b\\vec{j})$ 为恒矢量；初速度为零，速度与加速度始终共线，质点沿固定直线做匀加速直线运动，即匀变速直线运动。",
  "source": "期末复习题 PPT 第4页"
 },
 {
  "id": "R04",
  "type": "fill",
  "q": "一质点的运动方程为 $x=6t-t^2$，则在 $t$ 由 $0$ 到 $4\\,\\mathrm{s}$ 的时间内，质点的位移大小为 ______，质点通过的路程为 ______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "位移大小",
    "answer": "$8\\,\\mathrm{m}$"
   },
   {
    "label": "路程",
    "answer": "$10\\,\\mathrm{m}$"
   }
  ],
  "ref": [
   {
    "label": "位移大小",
    "text": "$x(0)=0$，$x(4)=6\\times4-4^2=8\\,\\mathrm{m}$，位移大小 $\\Delta x=|x(4)-x(0)|=8\\,\\mathrm{m}$。"
   },
   {
    "label": "路程",
    "text": "$v=\\frac{dx}{dt}=6-2t$，$t=3\\,\\mathrm{s}$ 时 $v=0$、质点到达 $x(3)=9\\,\\mathrm{m}$ 后折返；$x(4)=8\\,\\mathrm{m}$，故路程 $s=(9-0)+(9-8)=10\\,\\mathrm{m}$。"
   }
  ],
  "explain": "先由位置函数求位移；再注意 $t=3\\,\\mathrm{s}$ 时速度为零、质点到达 $x=9\\,\\mathrm{m}$ 后折返，故路程为 $9+1=10\\,\\mathrm{m}$，大于位移大小 $8\\,\\mathrm{m}$。",
  "source": "期末复习题 PPT 第4页"
 },
 {
  "id": "R05",
  "type": "fill",
  "q": "质量为 $M$ 的平板车，以速率 $v$ 在光滑的水平面上滑行，质量为 $m$ 的物体从 $h$ 高处竖直落到车子里，两者合在一起的速度大小为 ______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "",
    "answer": "$\\frac{Mv}{M+m}$"
   }
  ],
  "ref": [
   {
    "label": "",
    "text": "物体竖直下落对系统水平方向动量无贡献，水平面光滑、水平方向合外力为零，由动量守恒：$Mv=(M+m)v'$，得 $v'=\\frac{Mv}{M+m}$。"
   }
  ],
  "explain": "系统在水平方向动量守恒：$Mv=(M+m)v'$，解得 $v'=\\frac{Mv}{M+m}$。原页面上只给出这一结果式，未列出其他选项。",
  "source": "期末复习题 PPT 第6页"
 },
 {
  "id": "R06",
  "type": "fill",
  "q": "质点的运动方程为 $x=3+2t+5t^2+t^3$，初始时刻质点的位置坐标是 ______；质点的速度公式为 ______，初始速度等于 ______；加速度公式为 ______，初始时刻的加速度等于 ______。此质点作 ______ 运动。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "初始位置坐标",
    "answer": "$3$"
   },
   {
    "label": "速度公式",
    "answer": "$v=2+10t+3t^2$"
   },
   {
    "label": "初始速度",
    "answer": "$2$"
   },
   {
    "label": "加速度公式",
    "answer": "$a=10+6t$"
   },
   {
    "label": "初始加速度",
    "answer": "$10$"
   },
   {
    "label": "运动类型",
    "answer": "变加速直线运动"
   }
  ],
  "ref": [
   {
    "label": "",
    "text": "$t=0$ 时 $x=3$；$v=\\frac{dx}{dt}=2+10t+3t^2$，故 $v(0)=2$；$a=\\frac{dv}{dt}=10+6t$，故 $a(0)=10$；加速度随时间变化但与速度共线，质点做变加速直线运动。"
   }
  ],
  "explain": "对位置函数求导得速度，再求导得加速度，代入 $t=0$ 得初始值。因 $a=10+6t$ 随时间变化，故为变加速直线运动（题中数值未给单位）。",
  "source": "期末复习题 PPT 第7页"
 },
 {
  "id": "R07",
  "type": "short",
  "q": "在水平桌面上，有一个质量 $m=2\\,\\mathrm{kg}$ 的物体，受到一个与水平方向成 $37^\\circ$ 角斜向上的拉力 $F=10\\,\\mathrm{N}$ 作用，物体与桌面间的动摩擦因数 $\\mu=0.1$。已知 $\\sin37^\\circ=0.6$，$\\cos37^\\circ=0.8$，重力加速度 $g=10\\,\\mathrm{m/s^2}$，求：（1）物体受到的支持力大小；（2）物体受到的摩擦力大小；（3）物体的加速度大小。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "竖直方向受力平衡：$N=mg-F\\sin37^\\circ=2\\times10-10\\times0.6=14\\,\\mathrm{N}$。"
   },
   {
    "label": "(2)",
    "text": "物体滑动，摩擦力为滑动摩擦力：$f=\\mu N=0.1\\times14=1.4\\,\\mathrm{N}$。"
   },
   {
    "label": "(3)",
    "text": "水平方向由牛顿第二定律：$F\\cos37^\\circ-f=ma$，得 $a=\\frac{10\\times0.8-1.4}{2}=3.3\\,\\mathrm{m/s^2}$。"
   }
  ],
  "explain": "先由竖直方向平衡求支持力，注意拉力有向上的分力 $F\\sin37^\\circ$；再由 $f=\\mu N$ 求摩擦力，最后在水平方向列牛顿第二定律求加速度。",
  "source": "期末复习题 PPT 第8页"
 },
 {
  "id": "R08",
  "type": "short",
  "q": "以 $20\\,\\mathrm{m/s}$ 的初速度将一质量为 $0.5\\,\\mathrm{kg}$ 的物体竖直上抛，达到的高度为 $16\\,\\mathrm{m}$。求空气阻力对它做的功。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "",
    "text": "取地球与物体为系统，重力为保守内力，由功能原理，机械能的变化等于空气阻力做的功：$W_{\\text{阻}}=E_2-E_1=mgh-\\frac{1}{2}mv_0^2$。取 $g=9.8\\,\\mathrm{m/s^2}$：$W_{\\text{阻}}=0.5\\times9.8\\times16-\\frac{1}{2}\\times0.5\\times20^2=78.4-100=-21.6\\,\\mathrm{J}$，即空气阻力做负功 $21.6\\,\\mathrm{J}$。"
   }
  ],
  "explain": "重力做功不改变系统机械能，机械能的减少量等于空气阻力做的功；结果 $-21.6\\,\\mathrm{J}$ 对应取 $g=9.8\\,\\mathrm{m/s^2}$（题面未明写 $g$ 值）。",
  "source": "期末复习题 PPT 第9页"
 },
 {
  "id": "R09",
  "type": "short",
  "q": "一质量为 $0.05\\,\\mathrm{kg}$、速率为 $10\\,\\mathrm{m\\cdot s^{-1}}$ 的刚球，以与钢板法线呈 $45^\\circ$ 角的方向撞击在钢板上，并以相同的速率和角度弹回来。设碰撞时间为 $0.05\\,\\mathrm{s}$。求在此时间内钢板所受到的平均冲力。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "",
    "text": "取图中 $x$ 轴（水平向左，垂直于钢板）为正。对球用动量定理：$\\bar{F}_x\\Delta t=mv\\cos\\alpha-(-mv\\cos\\alpha)=2mv\\cos\\alpha$，$\\bar{F}_y\\Delta t=mv\\sin\\alpha-mv\\sin\\alpha=0$，故 $\\bar{F}=\\bar{F}_x=\\frac{2mv\\cos\\alpha}{\\Delta t}=\\frac{2\\times0.05\\times10\\times\\cos45^\\circ}{0.05}=14.1\\,\\mathrm{N}$。钢板受到的平均冲力 $\\bar{F}'=-\\bar{F}$，大小为 $14.1\\,\\mathrm{N}$；PPT 原文写其“方向与 $Ox$ 轴正向相同”（原文如此）。"
   }
  ],
  "explain": "只考虑垂直于钢板的法向：反弹后法向速度反向，动量变化量为 $2mv\\cos45^\\circ$，除以碰撞时间得平均冲力约 $14.1\\,\\mathrm{N}$。注：按图中 $Ox$ 轴正向向左，球受钢板的冲力沿 $+x$，而钢板受球的冲力应水平向右（与 $Ox$ 轴正向相反），PPT 写“方向与 $Ox$ 轴正向相同”疑为笔误，大小 $14.1\\,\\mathrm{N}$ 不变。",
  "source": "期末复习题 PPT 第10页",
  "fig": "钢板竖直放置，$O$ 为入射点；$x$ 轴垂直于钢板、正方向水平向左，$y$ 轴竖直向下；球从左上方向 $O$ 入射，与 $x$ 轴夹角 $\\alpha=45^\\circ$，碰后沿左下方反弹，与 $x$ 轴夹角同为 $\\alpha$。"
 },
 {
  "id": "R10",
  "type": "short",
  "q": "雪橇从高 $50\\,\\mathrm{m}$ 的山顶 $A$ 点沿冰道由静止下滑，坡道 $AB$ 长 $500\\,\\mathrm{m}$。滑至 $B$ 点后，又沿水平冰道继续滑行若干米后停止在 $C$ 处。若 $\\mu=0.050$，求雪橇沿水平冰道滑行的路程。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "",
    "text": "设水平冰道滑行路程为 $s$。坡道倾角 $\\theta$ 满足 $\\sin\\theta=\\frac{h}{s'}=0.1$，取 $\\cos\\theta\\approx1$。摩擦力做功 $W_f=-\\mu mg\\cos\\theta\\,s'-\\mu mgs\\approx-\\mu mg(s'+s)$；由功能关系 $W_f=E_2-E_1=-mgh$，得 $\\mu mg(s'+s)=mgh$，故 $s=\\frac{h}{\\mu}-s'=\\frac{50}{0.050}-500=500\\,\\mathrm{m}$。"
   }
  ],
  "explain": "重力做正功 $mgh$ 全部用来克服坡道和水平段的摩擦力，因取 $\\cos\\theta\\approx1$，得 $s=\\frac{h}{\\mu}-s'=500\\,\\mathrm{m}$。注：若保留 $\\cos\\theta=\\sqrt{1-0.1^2}\\approx0.995$，精确结果为 $s=\\frac{h}{\\mu}-s'\\cos\\theta\\approx502.5\\,\\mathrm{m}$，官方答案取近似值 $500\\,\\mathrm{m}$。",
  "source": "期末复习题 PPT 第12页"
 },
 {
  "id": "R11",
  "type": "single",
  "q": "下列关于热力学第一定律的说法，正确的是",
  "options": [
   "物体吸收的热量全部转化为内能，不会对外做功",
   "一定质量的理想气体，内能变化量等于吸收的热量与外界对气体做功的代数和",
   "热力学第一定律只适用于气体，不适用于固体和液体",
   "物体对外做功时，内能一定减少"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "热力学第一定律 $\\Delta U=Q+W$ 是能量守恒定律在热现象中的体现，对气体、液体、固体均适用；一定质量理想气体的内能变化量等于吸热与外界对气体做功的代数和，B 正确。物体吸热的同时可以对外做功，对外做功时若同时吸热，内能不一定减少。",
  "source": "期末复习题 PPT 第14页"
 },
 {
  "id": "R12",
  "type": "multi",
  "q": "关于理想气体的性质，下列说法中正确的是",
  "options": [
   "理想气体是一种假想的物理模型，实际并不存在",
   "理想气体的存在是一种人为规定，它是一种严格遵守气体实验定律的气体",
   "一定质量的理想气体，内能增大，其温度升高",
   "氦是液化温度最低的气体，任何情况下均可视为理想气体"
  ],
  "answer": [
   "A",
   "B",
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "理想气体是忽略分子大小和分子间相互作用力的理想化模型，实际并不存在，它严格遵守气体实验定律，A、B 正确；一定质量理想气体的内能只由温度决定，内能增大则温度升高，C 正确。氦的液化温度最低，但在压强很大或温度很低时实际气体偏离气体实验定律，不能视为理想气体，D 错误。",
  "source": "期末复习题 PPT 第15页"
 },
 {
  "id": "R13",
  "type": "fill",
  "q": "判断电势能和电势的变化（场源为正点电荷，电场线沿径向向外）：（1）正电荷顺电场线移动，电势能如何变化？电势如何变化？（2）负电荷顺电场线移动，电势能如何变化？电势如何变化？（3）正电荷逆电场线移动，电势能如何变化？电势如何变化？（4）负电荷逆电场线移动，电势能如何变化？电势如何变化？",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "电势能减小（↓），电势降低（↓）"
   },
   {
    "label": "(2)",
    "answer": "电势能增加（↑），电势降低（↓）"
   },
   {
    "label": "(3)",
    "answer": "电势能增加（↑），电势升高（↑）"
   },
   {
    "label": "(4)",
    "answer": "电势能减小（↓），电势升高（↑）"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "正电荷顺电场线移动，电场力做正功，电势能减少；沿电场线方向电势降低。"
   },
   {
    "label": "(2)",
    "text": "负电荷顺电场线移动，所受电场力逆电场线，电场力做负功，电势能增加；顺电场线方向电势仍降低。"
   },
   {
    "label": "(3)",
    "text": "正电荷逆电场线移动，电场力做负功，电势能增加；逆电场线方向电势升高。"
   },
   {
    "label": "(4)",
    "text": "负电荷逆电场线移动，所受电场力顺电场线、与位移同向，电场力做正功，电势能减少；逆电场线方向电势升高。"
   }
  ],
  "explain": "电场力做正功电势能减少、做负功电势能增加（$W_{\\text{电}}=-\\Delta E_p$）；沿电场线方向电势降低、逆电场线方向电势升高，电势只由电场本身决定。顺电场线时正电荷电势能减小、负电荷电势能增加，逆电场线时相反。",
  "source": "期末复习题 PPT 第16页",
  "fig": "左图正试探电荷在 $A$ 点受沿电场线向外的力并顺电场线右移；右图负试探电荷在 $A$ 点受逆电场线向左的力并左移；图注“电势能变化与位置和电荷有关”“电势变化只与位置有关”。"
 },
 {
  "id": "R14",
  "type": "single",
  "q": "下列叙述正确的是（ ）",
  "options": [
   "电势等于零的物体一定不带电",
   "电势高的地方，电场强度一定大",
   "电场强度为零时，电势一定为零",
   "负电荷沿着电场线方向移动，它的电势能增加"
  ],
  "answer": [
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "电势零点可人为选取，电势为零的物体可以带电；电势高低与电场强度大小无必然联系（如匀强电场中沿场强方向电势降低而场强不变）；场强为零处电势不一定为零。负电荷沿电场线方向移动时电场力做负功，电势能增加，D 正确。",
  "source": "期末复习题 PPT 第17页"
 },
 {
  "id": "R15",
  "type": "single",
  "q": "在真空中，两个点电荷相距 $r$ 时，它们之间的静电力大小为 $F$。若将它们的距离增大为 $2r$，并将其中一个电荷的电荷量减半，则此时静电力的大小变为",
  "options": [
   "$\\frac{F}{8}$",
   "$\\frac{F}{4}$",
   "$\\frac{F}{2}$",
   "$2F$"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "由库仑定律 $F=k\\frac{q_1q_2}{r^2}$，距离变为 $2r$ 使力变为原来的 $\\frac{1}{4}$，再有一个电荷量减半乘 $\\frac{1}{2}$，共变为 $\\frac{1}{8}$，即 $F'=\\frac{F}{8}$。",
  "source": "期末复习题 PPT 第19页"
 },
 {
  "id": "R16",
  "type": "short",
  "q": "一个电量为 $+3\\times10^{-9}\\,\\mathrm{C}$ 的带电粒子在匀强电场中逆电场线移动了 $0.05\\,\\mathrm{m}$，外力对它做功为 $6\\times10^{-6}\\,\\mathrm{J}$，此粒子的动能增加了 $4.5\\times10^{-6}\\,\\mathrm{J}$，求（1）电场力对带电粒子做的功，和（2）匀强电场的电场强度大小。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "由动能定理 $W_{\\text{外}}+W_{\\text{电}}=\\Delta E_k$，得 $W_{\\text{电}}=\\Delta E_k-W_{\\text{外}}=4.5\\times10^{-6}-6\\times10^{-6}=-1.5\\times10^{-6}\\,\\mathrm{J}$。"
   },
   {
    "label": "(2)",
    "text": "粒子逆电场线移动，电场力做负功：$W_{\\text{电}}=-qEd$，故 $E=\\frac{-W_{\\text{电}}}{qd}=\\frac{1.5\\times10^{-6}}{3\\times10^{-9}\\times0.05}=1\\times10^{4}\\,\\mathrm{V/m}$。"
   }
  ],
  "explain": "对粒子应用动能定理可求电场力做功，结果为负，说明电场力做负功；再由 $W_{\\text{电}}=-qEd$（逆电场线移动）解得电场强度大小 $E=1\\times10^{4}\\,\\mathrm{V/m}$。",
  "source": "期末复习题 PPT 第21页"
 },
 {
  "id": "R17",
  "type": "short",
  "q": "如图所示，在均匀恒定磁场 $B$ 中，一根长为 $L$ 的导体棒 $ab$，在垂直于磁场的平面内绕其一端做匀速转动，角速度为 $\\omega$。求导体棒 $ab$ 的感应电动势。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "",
    "text": "设棒在 $\\Delta t$ 内由 $ab'$ 转到 $ab$，扫过小扇形面积 $\\Delta S=\\frac{1}{2}L^2\\Delta\\theta$，穿过该面积的磁通量 $\\Delta\\Phi_m=B\\Delta S=\\frac{1}{2}BL^2\\Delta\\theta$。由法拉第电磁感应定律 $\\varepsilon=-\\frac{d\\Phi_m}{dt}=-\\frac{1}{2}BL^2\\frac{d\\theta}{dt}=-\\frac{1}{2}BL^2\\omega$，负号表示感应电动势方向与回路 $abb'a$ 的绕向相反，即在 $ab$ 棒中由 $b$ 指向 $a$，大小为 $\\varepsilon=\\frac{1}{2}BL^2\\omega$。"
   }
  ],
  "explain": "棒转动时切割磁感线，$\\Delta t$ 内扫过扇形面积 $\\frac{1}{2}L^2\\Delta\\theta$，磁通量变化率为 $\\frac{1}{2}BL^2\\omega$；由楞次定律得棒中感应电动势方向由 $b$ 到 $a$（$a$ 端电势高），大小为 $\\frac{1}{2}BL^2\\omega$。",
  "source": "期末复习题 PPT 第23页",
  "fig": "匀强磁场垂直纸面向里；导体棒 $a$ 端为转轴，$a$ 在左、$b$ 在右上方，虚线 $ab'$ 为 $t=0$ 时棒的水平位置，实线 $ab$ 为经 $\\Delta t$ 后转到的位置，$b$ 端沿圆弧 $bb'$ 运动，$\\omega$ 为逆时针方向，棒扫过扇形 $abb'$，面积为 $\\Delta S$。"
 },
 {
  "id": "R18",
  "type": "single",
  "q": "如图所示，匀强磁场与圆形导体环平面垂直，导体 $ef$ 与环接触良好，当 $ef$ 向右匀速运动时（ ）",
  "options": [
   "圆环中磁通量不变，环上无感应电流产生",
   "整个环中有顺时针方向的电流",
   "整个环中有逆时针方向的电流",
   "环的右侧有逆时针方向的电流，环的左侧有顺时针方向的电流"
  ],
  "answer": [
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "导体棒 $ef$ 向右运动切割磁感线，相当于电源，把圆环分成左、右两个回路。磁场垂直纸面向外：左侧回路面积增大、向外磁通增加，感应电流方向为顺时针；右侧回路面积减小、向外磁通减少，感应电流方向为逆时针，故 D 正确。",
  "source": "期末复习题 PPT 第25页"
 },
 {
  "id": "R19",
  "type": "short",
  "q": "如图，水平放置的两条平行金属导轨间距 $d=1.0\\,\\mathrm{m}$，左端接阻值 $R=5\\,\\Omega$ 的电阻。匀强磁场垂直于导轨平面向上，磁感应强度 $B=0.5\\,\\mathrm{T}$。一根金属棒与导轨成 $30^\\circ$ 角放置，金属棒和导轨的电阻均不计。金属棒沿垂直于棒自身的方向以恒定速度 $v=5\\,\\mathrm{m/s}$ 滑行。求：（1）金属棒夹在两导轨之间那段的有效切割长度 $L$ 及棒中产生的感应电动势 $E$；（2）通过电阻 $R$ 的电流大小，并判断电流经过 $R$ 的方向。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "有效切割长度为两导轨间那段棒长：$L=\\frac{d}{\\sin30^\\circ}=\\frac{1.0}{0.5}=2.0\\,\\mathrm{m}$；感应电动势 $E=BLv=0.5\\times2.0\\times5=5.0\\,\\mathrm{V}$。"
   },
   {
    "label": "(2)",
    "text": "$I=\\frac{E}{R}=\\frac{5.0}{5}=1.0\\,\\mathrm{A}$。由右手定则，棒中感应电流方向为 $M\\to N$，$N$ 端电势较高，故通过电阻 $R$ 的电流方向为自下而上（从 $R$ 下端流向上端）。"
   }
  ],
  "explain": "棒倾斜放置时，两导轨间的有效切割长度 $L=\\frac{d}{\\sin30^\\circ}=2.0\\,\\mathrm{m}$，故 $E=BLv=5.0\\,\\mathrm{V}$，$I=\\frac{E}{R}=1.0\\,\\mathrm{A}$。棒中电流由 $M$ 到 $N$，$N$ 端为高电势端，外电路电阻 $R$ 中电流自下而上。",
  "source": "期末复习题 PPT 第26页",
  "fig": "两导轨水平平行，电阻 $R$ 接在左端；磁场垂直纸面向外（点）；金属棒 $MN$ 斜放，$N$ 端在下导轨上，棒与下导轨成 $\\theta=30^\\circ$ 角，速度 $v$ 垂直于棒斜向右下。"
 },
 {
  "id": "R20",
  "type": "short",
  "q": "一个匝数 $N=100$ 的线圈，通过每匝线圈的磁通量为 $\\Phi_m=5\\times10^{-4}\\sin10\\pi t$，求（1）任意时刻内线圈感应电动势的大小；（2）在 $t=10\\,\\mathrm{s}$ 时，线圈内感应电动势的大小。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "由法拉第电磁感应定律 $\\varepsilon=-N\\frac{d\\Phi_m}{dt}$，任意时刻感应电动势的大小为 $\\varepsilon=N\\left|\\frac{d\\Phi_m}{dt}\\right|=100\\times5\\times10^{-4}\\times10\\pi|\\cos10\\pi t|=0.5\\pi|\\cos10\\pi t|\\,\\mathrm{(V)}$。"
   },
   {
    "label": "(2)",
    "text": "$t=10\\,\\mathrm{s}$ 时，$\\varepsilon=0.5\\pi|\\cos(10\\pi\\times10)|=0.5\\pi|\\cos100\\pi|=0.5\\pi\\,\\mathrm{V}\\approx1.57\\,\\mathrm{V}$。"
   }
  ],
  "explain": "先对磁通量求导再乘匝数并取绝对值，得 $\\varepsilon=0.5\\pi|\\cos10\\pi t|$；$t=10\\,\\mathrm{s}$ 时 $\\cos100\\pi=1$，故 $\\varepsilon=0.5\\pi\\,\\mathrm{V}\\approx1.57\\,\\mathrm{V}$。注：PPT 解析第（2）问误写成 $t=5\\,\\mathrm{s}$，但 $\\cos500\\pi=1$，结果同为 $0.5\\pi\\,\\mathrm{V}$，与题干 $t=10\\,\\mathrm{s}$ 一致。",
  "source": "期末复习题 PPT 第28页"
 },
 {
  "id": "R21",
  "type": "single",
  "q": "机械波的形成需要哪些条件？（ ）",
  "options": [
   "波源和弹性介质",
   "波源和任意介质",
   "波源和真空",
   "波源和电磁场"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "机械波是振动形式在弹性介质中的传播，必须有波源（引起振动）和弹性介质（传播振动），二者缺一不可；真空中不能传播机械波，电磁场传播的是电磁波。附：同页另有填空“波传播过程中，某一时刻最前面的波面叫（波前）”，红字答案为“波前”。",
  "source": "期末复习题 PPT 第29页"
 },
 {
  "id": "R22",
  "type": "short",
  "q": "已知波函数为 $y=0.1\\cos\\frac{\\pi}{10}(25t-x)$，求：（1）振幅、波长、周期、波速；（2）距原点为 $8\\,\\mathrm{m}$ 和 $10\\,\\mathrm{m}$ 两点处质点振动的相位差；（3）波线上某质点在时间间隔 $0.2\\,\\mathrm{s}$ 内的相位差。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "将波函数化为标准形式：$y=0.1\\cos\\left[\\frac{5\\pi}{2}\\left(t-\\frac{x}{25}\\right)\\right]$，与 $y=A\\cos\\left[\\omega\\left(t-\\frac{x}{u}\\right)+\\varphi_0\\right]$ 比较得 $A=0.1\\,\\mathrm{m}$，$\\omega=\\frac{5\\pi}{2}\\,\\mathrm{rad/s}$，$u=25\\,\\mathrm{m/s}$，$\\varphi_0=0$；故 $T=\\frac{2\\pi}{\\omega}=0.8\\,\\mathrm{s}$，$\\lambda=uT=20\\,\\mathrm{m}$。"
   },
   {
    "label": "(2)",
    "text": "波程差 $\\delta=x_2-x_1=10-8=2\\,\\mathrm{m}$，相位差 $\\Delta\\varphi=-\\frac{2\\pi}{\\lambda}\\delta=-\\frac{2\\pi}{20}\\times2=-\\frac{\\pi}{5}$（负号表示 $x_2$ 处相位落后，相位差大小为 $\\frac{\\pi}{5}$）。"
   },
   {
    "label": "(3)",
    "text": "同一给定点在不同时刻的相位差 $\\Delta\\varphi=\\omega\\Delta t=\\frac{5\\pi}{2}\\times0.2=\\frac{\\pi}{2}$。"
   }
  ],
  "explain": "先把波函数化为 $A\\cos[\\omega(t-x/u)]$ 的标准形式，读出 $A$、$\\omega$、$u$，再算 $T=\\frac{2\\pi}{\\omega}$ 和 $\\lambda=uT$。同一时刻两点的相位差 $\\Delta\\varphi=-\\frac{2\\pi\\delta}{\\lambda}$（$\\delta=x_2-x_1$ 为波程差）；同一点经 $\\Delta t$ 的相位差为 $\\omega\\Delta t$。",
  "source": "期末复习题 PPT 第30页"
 },
 {
  "id": "C1-01",
  "type": "single",
  "q": "质点沿半径为 $R$ 的圆周做匀速率运动，经过时间 $T$ 转动一圈，那么在 $2T$ 时间内，其平均速度的大小和平均速率分别为（ ）",
  "options": [
   "$\\dfrac{2\\pi R}{T},\\ \\dfrac{2\\pi R}{T}$",
   "$0,\\ \\dfrac{2\\pi R}{T}$",
   "$0,\\ 0$",
   "$\\dfrac{2\\pi R}{T},\\ 0$"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "平均速度是位移与时间之比，$2T$ 内质点恰好回到出发点，位移为 $0$，故平均速度为 $0$；平均速率是路程与时间之比，路程为 $4\\pi R$，故平均速率为 $\\dfrac{4\\pi R}{2T}=\\dfrac{2\\pi R}{T}$。故选 B。",
  "source": "第一章/1.png"
 },
 {
  "id": "C1-02",
  "type": "single",
  "q": "对功的概念有以下几种说法：①保守力做正功时，系统内相应的势能增加；②质点运动经一闭合路径，保守力对质点做的功为零；③作用力和反作用力大小相等、方向相反，所以两者做功的代数和为零。上述说法中（ ）。",
  "options": [
   "①②是正确的",
   "②③是正确的",
   "只有②是正确的",
   "只有③是正确的"
  ],
  "answer": [
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "保守力做正功时系统势能减少而不是增加，①错；保守力沿闭合路径做功为零是保守力的定义性质，②对；作用力与反作用力做功的代数和一般不为零（如一对滑动摩擦力做负功），③错。故只有②正确。",
  "source": "第一章/2.png"
 },
 {
  "id": "C1-04",
  "type": "single",
  "q": "一个不稳定的原子核，其质量为 $M$，开始是静止的。当它分裂出一个质量为 $m$、速度为 $v_0$ 的粒子后，原子核的其余部分沿相反方向反冲，其反冲速度为（ ）。",
  "options": [
   "$\\dfrac{mv_0}{M-m}$",
   "$\\dfrac{mv_0}{M}$",
   "$\\dfrac{M+m}{m}v_0$",
   "$\\dfrac{m}{M+m}v_0$"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "分裂过程内力远大于外力，动量守恒：$0=mv_0-(M-m)V$，剩余部分质量为 $M-m$，故反冲速度大小 $V=\\dfrac{mv_0}{M-m}$，方向与 $v_0$ 相反。",
  "source": "第一章/4.png"
 },
 {
  "id": "C1-06",
  "type": "short",
  "q": "一质量为 $2\\,\\mathrm{kg}$ 的质点沿 $x$ 轴运动，所受合力 $F=3t^2$（SI 单位）。已知 $t=0$ 时 $x_0=3\\,\\mathrm{m}$，$v_0=6\\,\\mathrm{m/s}$。求质点在任意时刻的速度和位置坐标。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "由牛顿第二定律，$a=\\dfrac{F}{m}=\\dfrac{3t^2}{2}$。"
   },
   {
    "label": "速度",
    "text": "$v_x=v_0+\\int_0^t a\\,\\mathrm{d}t=6+\\int_0^t\\dfrac{3t^2}{2}\\,\\mathrm{d}t=6+\\dfrac{t^3}{2}\\ (\\mathrm{m/s})$"
   },
   {
    "label": "位置",
    "text": "$x=x_0+\\int_0^t v_x\\,\\mathrm{d}t=3+\\int_0^t\\left(6+\\dfrac{t^3}{2}\\right)\\mathrm{d}t=3+6t+\\dfrac{t^4}{8}\\ (\\mathrm{m})$"
   },
   {
    "label": "结果",
    "text": "$v_x=\\dfrac{t^3}{2}+6$（SI 单位 $\\mathrm{m/s}$），$x=\\dfrac{t^4}{8}+6t+3$（SI 单位 $\\mathrm{m}$）"
   }
  ],
  "explain": "先由 $a=F/m$ 求加速度，再积分一次得速度（代入初值 $v_0=6$）、再积分一次得位置（代入初值 $x_0=3$）。",
  "source": "第一章/6.png"
 },
 {
  "id": "C1-07",
  "type": "short",
  "q": "质量为 $m$ 的质点，在沿 $Ox$ 轴的外力 $F_x=bt$（$b$ 为常量）作用下从静止开始沿 $Ox$ 轴运动，求在 $T(\\mathrm{s})$ 内外力做的功。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "由牛顿第二定律 $a=\\dfrac{F_x}{m}=\\dfrac{bt}{m}$，由 $v(0)=0$ 积分得 $v=\\displaystyle\\int_0^t\\dfrac{bt}{m}\\,\\mathrm{d}t=\\dfrac{bt^2}{2m}$。"
   },
   {
    "label": "功（力的定义式）",
    "text": "$W=\\displaystyle\\int_0^T F_x\\,\\mathrm{d}x=\\int_0^T F_x v\\,\\mathrm{d}t=\\int_0^T bt\\cdot\\dfrac{bt^2}{2m}\\,\\mathrm{d}t=\\dfrac{b^2}{2m}\\int_0^T t^3\\,\\mathrm{d}t=\\dfrac{b^2T^4}{8m}$"
   },
   {
    "label": "功（动能定理校验）",
    "text": "$t=T$ 时 $v_T=\\dfrac{bT^2}{2m}$，$W=\\Delta E_k=\\dfrac12 mv_T^2-0=\\dfrac12 m\\dfrac{b^2T^4}{4m^2}=\\dfrac{b^2T^4}{8m}$，结果一致。"
   },
   {
    "label": "结果",
    "text": "$W=\\dfrac{b^2T^4}{8m}$"
   }
  ],
  "explain": "由 $a=F/m$ 积分得 $v=\\dfrac{bt^2}{2m}$，再按 $W=\\int F\\,\\mathrm{d}x=\\int Fv\\,\\mathrm{d}t$ 积分得 $W=\\dfrac{b^2T^4}{8m}$，与动能定理 $\\Delta E_k$ 结果相同。",
  "source": "第一章/7.png"
 },
 {
  "id": "C1-08",
  "type": "short",
  "q": "质量为 $m$ 的小球与桌面相碰撞，碰撞前后小球的速度都是 $v$，入射方向与出射方向与桌面的法线方向夹角都是 $\\alpha$，如题图 1-3 所示。若小球与桌面的作用时间为 $\\Delta t$，求小球对桌面的平均冲力。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "取竖直向上为正方向（沿桌面法线方向）。碰撞前小球速度的法向分量为 $-v\\cos\\alpha$，碰撞后为 $+v\\cos\\alpha$，切向分量不变。"
   },
   {
    "label": "动量变化",
    "text": "$\\Delta p_y=mv\\cos\\alpha-(-mv\\cos\\alpha)=2mv\\cos\\alpha$，方向竖直向上。"
   },
   {
    "label": "桌面对球的作用力",
    "text": "由动量定理，$\\overline{F}\\,\\Delta t=\\Delta p_y$，故桌面对小球的平均冲力大小 $\\overline{F}=\\dfrac{2mv\\cos\\alpha}{\\Delta t}$，方向竖直向上。"
   },
   {
    "label": "球对桌面的平均冲力",
    "text": "由牛顿第三定律，小球对桌面的平均冲力大小 $\\overline{F}'=\\dfrac{2mv\\cos\\alpha}{\\Delta t}$，方向竖直向下（相应的冲力冲量为 $2mv\\cos\\alpha$，方向竖直向下）。"
   },
   {
    "label": "结果",
    "text": "$F=\\dfrac{2mv\\cos\\alpha}{\\Delta t}$，方向竖直向下"
   }
  ],
  "explain": "碰撞前后速度的切向分量不变、法向分量反向，动量变化沿法线方向，大小为 $2mv\\cos\\alpha$；由动量定理求桌面对球的平均力，再用牛顿第三定律得球对桌面的平均冲力，方向竖直向下。",
  "source": "第一章/8.png"
 },
 {
  "id": "C2-01",
  "type": "single",
  "q": "关于理想气体状态方程 $pV=nRT$，下列说法正确的是（ ）",
  "options": [
   "该方程仅适用于单原子理想气体，双原子气体不适用",
   "方程中 $R$ 是玻尔兹曼常数，其数值与单位无关",
   "使用时各物理量必须采用国际单位制，或统一采用非国际单位制的对应单位",
   "一定质量的理想气体，温度不变时压强与体积成正比"
  ],
  "answer": [
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "理想气体状态方程对单原子、双原子等各类理想气体均适用，A 错；式中 $R=8.31\\ \\mathrm{J/(mol\\cdot K)}$ 是摩尔气体常量（玻尔兹曼常量为 $k_B=R/N_A$），且其数值与所用单位有关，B 错；等温时 $p$ 与 $V$ 成反比（玻意耳定律），D 错；使用方程时单位必须统一（国际单位制或同一套对应单位），C 对。",
  "source": "第二章/1.png"
 },
 {
  "id": "C2-02",
  "type": "single",
  "q": "一定质量的理想气体经历准静态过程，在 $p$-$V$ 图像上表现为一条从状态1到状态2的直线，下列说法正确的是（ ）",
  "options": [
   "过程中气体的温度可能先升高后降低",
   "该过程一定是等温过程",
   "气体对外做功的大小一定等于图像与 $V$ 轴围成的面积",
   "过程中气体的内能一定增大"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "直线过程 $p$ 随 $V$ 线性变化，温度 $T\\propto pV$；当直线斜率为负时，沿过程的 $pV$ 乘积可能先增大后减小，故温度可能先升高后降低，A 对。等温过程在 $p$-$V$ 图上是双曲线而非直线，B 错；内能由温度决定，温度不一定升高，D 错。本题按官方答案取 A。",
  "source": "第二章/2.png"
 },
 {
  "id": "C2-03",
  "type": "single",
  "q": "热力学第一定律表达式为 $\\Delta U=Q+W$，其中符号规定正确的是（ ）",
  "options": [
   "系统向外界放热时 $Q$ 为正值",
   "外界对系统做功时 $W$ 为正值",
   "系统内能减少时 $\\Delta U$ 为正值",
   "系统对外做功时 $W$ 为正值"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "按 $\\Delta U=Q+W$ 的规定：系统吸热 $Q>0$、放热 $Q<0$；外界对系统做功 $W>0$、系统对外做功 $W<0$；内能增加 $\\Delta U>0$、减少 $\\Delta U<0$。故只有 B 正确。",
  "source": "第二章/3.png"
 },
 {
  "id": "C2-04",
  "type": "single",
  "q": "一定质量的理想气体在等容过程中，温度从 $27^\\circ\\mathrm{C}$ 升高到 $127^\\circ\\mathrm{C}$，则气体的压强变化情况是（ ）",
  "options": [
   "压强变为原来的 $1/4$",
   "压强变为原来的 $1/3$",
   "压强变为原来的 $3$ 倍",
   "压强变为原来的 $4/3$ 倍"
  ],
  "answer": [
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "等容过程遵从查理定律 $\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$，温度须用热力学温度：$T_1=27+273=300\\ \\mathrm{K}$，$T_2=127+273=400\\ \\mathrm{K}$。于是 $p_2=p_1\\dfrac{T_2}{T_1}=p_1\\times\\dfrac{400}{300}=\\dfrac43 p_1$，即压强变为原来的 $4/3$ 倍。",
  "source": "第二章/4.png"
 },
 {
  "id": "C2-05",
  "type": "single",
  "q": "关于理想气体内能，下列说法正确的是（ ）",
  "options": [
   "理想气体的内能与体积和温度都有关",
   "单原子理想气体的内能包含分子转动动能",
   "一定质量的理想气体，温度不变则内能不变",
   "双原子理想气体的内能计算无需考虑自由度"
  ],
  "answer": [
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "理想气体分子间无势能，内能只与温度（及物质的量）有关，与体积无关，A 错、C 对；单原子分子只有 3 个平动自由度，无转动动能，B 错；内能 $E=\\dfrac{i}{2}nRT$，须按自由度 $i$ 计算（双原子常温下 $i=5$），D 错。",
  "source": "第二章/5.png"
 },
 {
  "id": "C2-06",
  "type": "multi",
  "q": "下列情况中，理想气体状态方程适用的是（ ）",
  "options": [
   "一定质量的氧气在恒温下体积膨胀",
   "一定质量的氮气在等压下温度升高",
   "正在充气的气球内的气体（质量变化）",
   "一定质量的氮气在绝热过程中压强变化"
  ],
  "answer": [
   "A",
   "B",
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "理想气体状态方程 $pV=nRT$（或 $pV=\\dfrac{m}{M}RT$）要求气体质量（物质的量）一定。A、B、D 中气体质量均不变，无论等温、等压还是绝热过程方程都适用；C 中气球内气体质量不断变化，不能直接对球内气体使用该方程。",
  "source": "第二章/6.png"
 },
 {
  "id": "C2-07",
  "type": "multi",
  "q": "关于热力学第一定律，下列说法正确的有（ ）",
  "options": [
   "它反映了能量守恒与转化定律在热现象中的具体应用",
   "准静态过程中，做功的大小与过程无关",
   "Q和W是过程量，ΔU是状态量",
   "绝热过程中Q=0，系统内能变化等于外界对系统做的功"
  ],
  "answer": [
   "A",
   "C",
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "热力学第一定律 $\\Delta U=Q+W$ 是能量守恒与转化定律在热现象中的体现，A 对；准静态过程中功 $W=\\int p\\,\\mathrm{d}V$ 与路径（过程曲线）有关，是过程量，B 错；$Q$、$W$ 是过程量而 $\\Delta U$ 只由初末状态决定，C 对；绝热 $Q=0$ 时 $\\Delta U=W$，D 对。",
  "source": "第二章/7.png"
 },
 {
  "id": "C2-08",
  "type": "multi",
  "q": "一定质量的理想气体从状态A经不同过程到达状态B，下列说法正确的是（ ）",
  "options": [
   "不同过程中，气体的内能变化一定不同",
   "不同过程中，气体吸收的热量可能不同",
   "不同过程中，气体对外做的功可能不同",
   "不同过程中，Q与W的差值一定不同"
  ],
  "answer": [
   "B",
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "初末状态相同，内能是状态量，故 $\\Delta U$ 一定相同，A 错；$Q$ 和 $W$ 都是过程量，不同路径做功 $W=\\int p\\,\\mathrm{d}V$ 可以不同，吸收的热量 $Q=\\Delta U-W$ 也随之可能不同，B、C 对；$Q$ 与 $W$ 的差值 $Q-W=\\Delta U$ 是相同的，D 错。",
  "source": "第二章/8.png"
 },
 {
  "id": "C2-09",
  "type": "multi",
  "q": "解决气体变质量问题（如充气、抽气）的核心思路是（ ）",
  "options": [
   "选取总质量不变的气体作为研究对象",
   "对选取的总气体应用理想气体状态方程",
   "直接对变化后的气体应用玻意耳定律",
   "忽略质量变化，近似使用理想气体状态方程"
  ],
  "answer": [
   "A",
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "气体变质量问题的关键是扩展研究对象：把变化前后的全部气体（总质量不变）作为一个整体，再对其应用理想气体状态方程，如充气问题可写成 $p_1V_1=p_2V_2+p_3V_3$。直接对质量变化后的气体用玻意耳定律或忽略质量变化都是错误的，C、D 错。",
  "source": "第二章/9.png"
 },
 {
  "id": "C2-10",
  "type": "multi",
  "q": "下列关于准静态过程的说法正确的是（ ）",
  "options": [
   "准静态过程由无数个平衡态组成",
   "实际生活中所有热力学过程都是准静态过程",
   "弛豫时间远小于过程进行时间的过程可近似为准静态过程",
   "准静态过程中，系统的宏观参量可准确描述"
  ],
  "answer": [
   "A",
   "C",
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "准静态过程是每一时刻系统都无限接近平衡态的过程，可看作由无数个平衡态组成，过程中系统的 $p$、$V$、$T$ 等宏观参量随时有确定值，A、D 对；实际过程或多或少偏离准静态，只有当弛豫时间远小于过程进行时间时才可近似看作准静态，B 错、C 对。",
  "source": "第二章/10.png"
 },
 {
  "id": "C2-11",
  "type": "short",
  "q": "简述理想气体状态方程的适用条件，并说明为什么在气体变质量问题中不能直接对单一容器内的气体应用该方程。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "适用条件",
    "text": "理想气体状态方程 $pV=nRT$ 的适用条件：(1) 气体为一定质量（物质的量 $n$ 保持不变）；(2) 气体处于平衡态（或准静态过程），可用压强 $p$、体积 $V$、温度 $T$ 等宏观参量描述；(3) 气体可视为理想气体，即分子本身大小不计、除碰撞外分子间无相互作用，温度不太高、压强不太低；(4) 各物理量单位统一，如 $p$ 用 $\\mathrm{Pa}$、$V$ 用 $\\mathrm{m^3}$、$T$ 用热力学温度 $\\mathrm{K}$、$R=8.31\\ \\mathrm{J/(mol\\cdot K)}$。"
   },
   {
    "label": "不能直接应用的原因",
    "text": "在充气、抽气等变质量过程中，容器内气体的质量（物质的量 $n$）随时间改变，$n$ 不再是常量，单一容器内的气体不再满足“一定质量”这一适用条件，故不能直接对单一容器内的气体应用 $pV=nRT$。"
   },
   {
    "label": "正确处理方法",
    "text": "选取总质量（总物质的量）守恒的那部分气体作为研究对象：把容器内原有气体与充入的气体合并为一个整体，或把抽气后容器内剩余气体与抽出的气体合并为整体，再对整体应用理想气体状态方程。"
   }
  ],
  "explain": "理想气体状态方程只对“一定质量的理想气体在平衡态（或准静态过程）”成立；变质量时容器内 $n$ 变化，必须把变化前后的全部气体作为总质量不变的整体来列方程。",
  "source": "第二章/11.png"
 },
 {
  "id": "C2-12",
  "type": "short",
  "q": "从能量转化的角度解释热力学第一定律，并说明准静态过程中“做功”与“传热”的区别。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "定律表述",
    "text": "热力学第一定律：系统内能的增量等于系统从外界吸收的热量与外界对系统所做功之和，即 $\\Delta U=Q+W$（$W$ 为外界对系统做的功）；也可写成 $Q=\\Delta U+W_{对外}$。"
   },
   {
    "label": "能量转化角度",
    "text": "它表明热现象中能量转化与守恒：做功和传热是改变系统内能的两种方式，能量不会凭空产生也不会凭空消失，只能从一种形式转化为另一种形式，或从一个物体转移到另一个物体，总量保持不变。"
   },
   {
    "label": "准静态过程做功",
    "text": "准静态过程是系统每一时刻都无限接近平衡态的过程，过程中气体对外做的功等于 $p$-$V$ 图上过程曲线下的面积，即 $W_{对外}=\\int p\\,\\mathrm{d}V$。"
   },
   {
    "label": "做功与传热的区别",
    "text": "做功是系统与外界之间通过宏观位移（体积变化等力学作用）传递能量，是宏观机械运动与内能之间的转化，功是过程量，其大小与具体路径有关；传热是系统与外界存在温度差时，通过分子碰撞、辐射等微观方式传递能量，是内能在系统与外界之间的转移，不伴随宏观位移，热量也是过程量，其大小同样与路径有关。二者在改变内能的效果上等效，但能量传递的方式和本质不同。"
   }
  ],
  "explain": "热力学第一定律是包括内能在内的能量守恒定律：$\\Delta U=Q+W$；准静态过程对外做功 $W_{对外}=\\int p\\,\\mathrm{d}V$ 对应宏观位移引发的能量转化，传热则因温度差以内能形式转移能量，二者均为过程量但本质不同。",
  "source": "第二章/12.png"
 },
 {
  "id": "C2-13",
  "type": "short",
  "q": "一定质量的理想气体从状态1（$p_1=2\\times 10^5\\,\\mathrm{Pa}$，$V_1=0.5\\,\\mathrm{m^3}$，$T_1=300\\,\\mathrm{K}$）经等压过程变化到状态2（$V_2=1.0\\,\\mathrm{m^3}$），再经等温过程变化到状态3（$p_3=1\\times 10^5\\,\\mathrm{Pa}$）。求：(1) 状态2的温度 $T_2$；(2) 状态3的体积 $V_3$；(3) 从状态1到状态2过程中气体对外做的功 $W$ 及内能变化 $\\Delta U$。（已知该气体等压摩尔热容 $C_p=29.1\\,\\mathrm{J/(mol\\cdot K)}$，气体常数 $R=8.31\\,\\mathrm{J/(mol\\cdot K)}$，$1\\,\\mathrm{mol}$ 气体。）",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "(1)",
    "text": "状态 $1\\to 2$ 为等压过程，$p_2=p_1=2\\times10^5\\ \\mathrm{Pa}$。由盖-吕萨克定律 $\\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2}$ 得 $T_2=T_1\\dfrac{V_2}{V_1}=300\\times\\dfrac{1.0}{0.5}=600\\ \\mathrm{K}$。"
   },
   {
    "label": "(2)",
    "text": "状态 $2\\to 3$ 为等温过程，$T_3=T_2=600\\ \\mathrm{K}$。由玻意耳定律 $p_2V_2=p_3V_3$ 得 $V_3=\\dfrac{p_2V_2}{p_3}=\\dfrac{2\\times10^5\\times1.0}{1\\times10^5}=2.0\\ \\mathrm{m^3}$。"
   },
   {
    "label": "(3) 功",
    "text": "状态 $1\\to 2$ 为等压膨胀，气体对外做功 $W=p_2(V_2-V_1)=2\\times10^5\\times(1.0-0.5)=1.0\\times10^5\\ \\mathrm{J}$。"
   },
   {
    "label": "(3) 内能变化",
    "text": "定容摩尔热容 $C_V=C_p-R=29.1-8.31=20.79\\ \\mathrm{J/(mol\\cdot K)}$，$\\Delta T=T_2-T_1=600-300=300\\ \\mathrm{K}$。按题给 $n=1\\ \\mathrm{mol}$ 计算：$\\Delta U=nC_V\\Delta T=1\\times20.79\\times300\\approx6.24\\times10^3\\ \\mathrm{J}$。"
   },
   {
    "label": "结果",
    "text": "$T_2=600\\ \\mathrm{K}$，$V_3=2.0\\ \\mathrm{m^3}$，$W=1.0\\times10^5\\ \\mathrm{J}$，$\\Delta U\\approx6.24\\times10^3\\ \\mathrm{J}$（按 $n=1\\ \\mathrm{mol}$）。"
   },
   {
    "label": "数据自洽性说明",
    "text": "题给数据与 $n=1\\ \\mathrm{mol}$ 并不自洽：由 $p_1V_1=nRT_1$ 得 $n=\\dfrac{2\\times10^5\\times0.5}{8.31\\times300}\\approx40.1\\ \\mathrm{mol}$。若按 $n\\approx40.1\\ \\mathrm{mol}$ 计算，则 $Q=nC_p\\Delta T\\approx3.50\\times10^5\\ \\mathrm{J}$，$\\Delta U=Q-W\\approx2.50\\times10^5\\ \\mathrm{J}=nC_V\\Delta T$，与等压升温内能增加一致。"
   }
  ],
  "explain": "原课件答案 $\\Delta U=-9120\\ \\mathrm{J}$ 有误，原因有二：①计算上把 $Q-W=8730-1\\times10^5=-91270\\ \\mathrm{J}$ 误写为 $-9120\\ \\mathrm{J}$；②更根本的是题给数据不自洽，由 $p_1V_1=nRT_1$ 得 $n\\approx40.1\\ \\mathrm{mol}$，与题给 $n=1\\ \\mathrm{mol}$ 矛盾，按 $n=1\\ \\mathrm{mol}$ 算出的吸热 $Q=nC_p\\Delta T=8730\\ \\mathrm{J}$ 与 $W=1.0\\times10^5\\ \\mathrm{J}$ 不匹配，才会得出等压升温内能减少的负值。合理结果应为 $T_2=600\\ \\mathrm{K}$、$V_3=2.0\\ \\mathrm{m}^3$、$W=1.0\\times10^5\\ \\mathrm{J}$；按 $n=1\\ \\mathrm{mol}$ 则 $\\Delta U=nC_V\\Delta T\\approx6.24\\times10^3\\ \\mathrm{J}$（按 $n\\approx40.1\\ \\mathrm{mol}$ 则 $\\Delta U\\approx2.50\\times10^5\\ \\mathrm{J}$）。",
  "source": "第二章/13.png"
 },
 {
  "id": "C3-01",
  "type": "single",
  "q": "在任意电场中，下列说法正确的是（ ）",
  "options": [
   "通过某一面元的电场线条数越多，面元所在处的电场越强",
   "通过与电场线垂直的面元的电场线条数越多，面元所在处的电场越强",
   "面元所在处的电场线越密，该处的电场越强",
   "通过与电场线垂直的单位面积的电场线条数越多，则该处的电场越强"
  ],
  "answer": [
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "只有电场线密度（通过与电场线垂直的单位面积的电场线条数）才等于该点场强的大小，D 的表述完整准确；A、B 既未限定单位面积，也未说明面元与电场线的取向关系，C 只是定性描述且未指明“密”是指垂直于电场线方向上的线密度，均不如 D 严谨。另：原题 B 项“面元”处误印为“埋怨”，此处按文意订正。",
  "source": "第三章/1.png"
 },
 {
  "id": "C3-02",
  "type": "single",
  "q": "在电场强度为 $E$ 的匀强电场中，有一个半径为 $R$ 的半球面，若电场强度 $E$ 的方向与半球面的对称轴平行，则通过这个半球面的电场强度通量的大小为（ ）",
  "options": [
   "$\\pi R^2E$",
   "$2\\pi R^2E$",
   "$\\sqrt{2}\\pi R^2E$",
   "$\\dfrac{1}{\\sqrt{2}}\\pi R^2E$"
  ],
  "answer": [
   "A"
  ],
  "blanks": null,
  "ref": null,
  "explain": "半球面在垂直于 $\\vec E$ 的平面内的投影是半径为 $R$ 的圆面，穿过半球面的电场线条数与穿过该圆面的相同，故 $\\varPhi_E=E\\pi R^2$，大小为 $\\pi R^2E$，选 A。",
  "source": "第三章/2.png"
 },
 {
  "id": "C3-03",
  "type": "single",
  "q": "如图所示，两根平行的无限长直导线，分别通有电流 $I_1$ 和 $I_2$。已知其下方一点 $P$ 处的磁感应强度 $B=0$，则两电流的 $I_1$ 和 $I_2$ 的大小和方向必有（ ）",
  "options": [
   "$I_1>I_2$，同向",
   "$I_1>I_2$，反向",
   "$I_1<I_2$，同向",
   "$I_1<I_2$，反向"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "原截图缺图（题干所说的示意图未显示）；按官方答案 B（两电流反向、$I_1>I_2$，$P$ 点离 $I_2$ 较近）。理由：$B=0$ 要求两电流在 $P$ 点的磁场等大反向，即 $\\mu_0I_1/(2\\pi r_1)=\\mu_0I_2/(2\\pi r_2)$，由 $r_1>r_2$ 得 $I_1>I_2$；磁场反向则两电流方向相反。",
  "source": "第三章/3.png",
  "fig": "原题配图在截图中缺失；据官方答案，两电流方向相反、$I_1>I_2$，$P$ 点离导线 2 更近。"
 },
 {
  "id": "C3-04",
  "type": "judge",
  "q": "电场强度为零时，电势一定为零。（ ）",
  "options": null,
  "answer": [
   "错"
  ],
  "blanks": null,
  "ref": null,
  "explain": "$\\vec E=0$ 只说明电势的空间变化率为零（该区域为等势区），电势的高低取决于零势点的选取，例如带电导体内部 $\\vec E=0$ 而 $V\\neq0$，故说法错误。",
  "source": "第三章/4.png"
 },
 {
  "id": "C3-05",
  "type": "judge",
  "q": "负电荷沿着电场线方向移动，它的电势能增加。（ ）",
  "options": null,
  "answer": [
   "对"
  ],
  "blanks": null,
  "ref": null,
  "explain": "沿电场线方向电势降低，负电荷沿此方向移动时电场力做负功（$W=qU$，$q<0$、$U>0$），由 $W_{电}=-\\Delta E_p$ 可知电势能增加，故说法正确。",
  "source": "第三章/5.png"
 },
 {
  "id": "C3-06",
  "type": "judge",
  "q": "电流元能在它周围任意点产生磁场。（ ）",
  "options": null,
  "answer": [
   "错"
  ],
  "blanks": null,
  "ref": null,
  "explain": "由毕奥-萨伐尔定律 $\\mathrm d\\vec B=\\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\mathrm d\\vec l\\times\\hat{\\vec r}}{r^2}$，电流元在沿其延长线的各点上 $\\mathrm d\\vec l\\parallel\\hat{\\vec r}$，产生的磁场为零，并非周围任意点都有磁场，故说法错误。",
  "source": "第三章/6.png"
 },
 {
  "id": "C3-07",
  "type": "fill",
  "q": "在点电荷 $-Q$ 的电场中有 $a$ 和 $b$ 两点，距 $-Q$ 的距离分别为 $r_a$ 和 $r_b$，且 $r_a>r_b$，则______点的电场强度大，______点的电势高。一正电荷 $q$ 置于 $b$ 点时具有的电势能等于______，若将此点电荷从 $b$ 点移到 $a$ 点，则电场力做______（填正、负）功，电势能将______（填增大、减小或不变）。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "b"
   },
   {
    "label": "(2)",
    "answer": "a"
   },
   {
    "label": "(3)",
    "answer": "$-\\dfrac{qQ}{4\\pi\\varepsilon_0 r_b}$"
   },
   {
    "label": "(4)",
    "answer": "负"
   },
   {
    "label": "(5)",
    "answer": "增大"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "$E=\\dfrac{kQ}{r^2}$，$r_b<r_a$，故 $b$ 点场强大"
   },
   {
    "label": "(2)",
    "text": "$V=-\\dfrac{kQ}{r}$ 随 $r$ 增大而升高（负值变小、趋近于零），$r_a>r_b$，故 $a$ 点电势高"
   },
   {
    "label": "(3)",
    "text": "$E_{pb}=qV_b=-q\\dfrac{kQ}{r_b}=-\\dfrac{qQ}{4\\pi\\varepsilon_0 r_b}$，其中 $k=\\dfrac{1}{4\\pi\\varepsilon_0}$"
   },
   {
    "label": "(4)",
    "text": "$W_{ba}=q(V_b-V_a)$，$V_a>V_b$ 且 $q>0$，故 $W_{ba}<0$，电场力做负功"
   },
   {
    "label": "(5)",
    "text": "$W_{电}=-\\Delta E_p<0\\Rightarrow\\Delta E_p>0$，电势能增大，$\\Delta E_p=\\dfrac{kQq}{r_b}-\\dfrac{kQq}{r_a}>0$"
   }
  ],
  "explain": "点电荷场强 $E=kQ/r^2$ 随距离增大而减小，电势 $V=-kQ/r$ 随距离增大而升高，故场强大的是 $b$、电势高的是 $a$；正电荷由电势低的 $b$ 移到电势高的 $a$，电场力做负功，电势能增加。",
  "source": "第三章/7.png"
 },
 {
  "id": "C3-08",
  "type": "fill",
  "q": "将导线弯曲成两个半径分别为 $R_1$ 和 $R_2$ 且共面的两个半圆，圆心为 $O$，通过的电流为 $I$，如图所示，则圆心 $O$ 处的磁感应强度的大小为______，方向为______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "$\\dfrac{\\mu_0I}{4}\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)$"
   },
   {
    "label": "(2)",
    "answer": "垂直纸面向里"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "半径为 $R$ 的半圆电流在圆心处产生的磁感应强度为 $\\dfrac12\\cdot\\dfrac{\\mu_0I}{2R}=\\dfrac{\\mu_0I}{4R}$；两段半圆分别为 $\\dfrac{\\mu_0I}{4R_1}$ 与 $\\dfrac{\\mu_0I}{4R_2}$，方向相同，故 $B=\\dfrac{\\mu_0I}{4}\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)$"
   },
   {
    "label": "(2)",
    "text": "由右手螺旋定则，两段半圆电流在 $O$ 点产生的磁场同向，均为垂直纸面向里"
   }
  ],
  "explain": "每段半圆电流在其圆心处贡献 $\\mu_0I/(4R_i)$，两段电流绕行方向使它们在 $O$ 点产生的磁场同向（均垂直纸面向里），大小直接相加得 $\\dfrac{\\mu_0I}{4}\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)$。",
  "source": "第三章/8.png",
  "fig": "导线弯成共面的两个同心半圆，圆心为 $O$，电流沿导线依次流过两个半圆（两半圆在 $O$ 点产生的磁场同向）。"
 },
 {
  "id": "C3-09",
  "type": "fill",
  "q": "如图所示，导线 $ab$ 在匀强磁场中作下列运动时，分别填入是否有电动势，方向如何。(a) 垂直于 $B$ 做平动，______；(b) 绕 $a$ 端做垂直于 $B$ 的转动，______；(c) 绕中心点 $O$ 做垂直于 $B$ 的转动，______；(d) 绕通过中心点 $O$ 的水平轴做平行于 $B$ 的转动，______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "有，从 $a$ 指向 $b$"
   },
   {
    "label": "(2)",
    "answer": "有，从 $a$ 指向 $b$"
   },
   {
    "label": "(3)",
    "answer": "无"
   },
   {
    "label": "(4)",
    "answer": "无"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "平动时导线切割磁感线，$\\varepsilon=\\int(\\vec v\\times\\vec B)\\cdot\\mathrm d\\vec l=BLv\\neq0$，由 $\\vec v\\times\\vec B$ 判断方向从 $a$ 指向 $b$"
   },
   {
    "label": "(2)",
    "text": "绕 $a$ 端转动时各点速度方向一致，$\\varepsilon=\\int_0^L B\\omega r\\,\\mathrm dr=\\dfrac12B\\omega L^2\\neq0$，方向从 $a$ 指向 $b$"
   },
   {
    "label": "(3)",
    "text": "绕中心 $O$ 转动时上下两半段速度方向相反，产生的电动势大小相等、沿导线方向相反，相互抵消，总电动势为零"
   },
   {
    "label": "(4)",
    "text": "转轴过中心 $O$ 且平行于 $B$，两半段产生的电动势同样等大反向而抵消，总电动势为零"
   }
  ],
  "explain": "判断动生电动势看导线是否有效切割磁感线及两段电动势是否抵消：(a)(b) 有法拉第/洛伦兹力驱动电荷定向移动，由 $\\vec v\\times\\vec B$ 定方向为 $a\\to b$；(c)(d) 两半段对称、电动势反向抵消，净电动势为零。",
  "source": "第三章/9.png",
  "fig": "导线 $ab$ 位于纸面内，匀强磁场垂直纸面向里：$(a)$ 棒垂直于 $B$ 平动；$(b)$ 绕 $a$ 端在纸面内转动；$(c)$ 绕中心 $O$ 在纸面内转动；$(d)$ 绕通过 $O$ 且平行于 $B$ 的水平轴转动。"
 },
 {
  "id": "C3-10",
  "type": "short",
  "q": "两个带电量分别为 $-10\\times10^{-9}\\ \\mathrm{C}$ 和 $30\\times10^{-9}\\ \\mathrm{C}$ 的点电荷相距 $20\\ \\mathrm{cm}$，求连线中点 $O$ 处的电场强度和电势。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "$q_1=-10\\times10^{-9}\\ \\mathrm{C}=-1.0\\times10^{-8}\\ \\mathrm{C}$，$q_2=30\\times10^{-9}\\ \\mathrm{C}=3.0\\times10^{-8}\\ \\mathrm{C}$，连线中点 $O$ 到两电荷距离 $r=0.10\\ \\mathrm{m}$"
   },
   {
    "label": "(1) 场强",
    "text": "$E_1=\\dfrac{k|q_1|}{r^2}=\\dfrac{9\\times10^9\\times1.0\\times10^{-8}}{(0.10)^2}=9.0\\times10^3\\ \\mathrm{N/C}$，方向由 $O$ 指向 $q_1$；$E_2=\\dfrac{kq_2}{r^2}=\\dfrac{9\\times10^9\\times3.0\\times10^{-8}}{(0.10)^2}=2.7\\times10^4\\ \\mathrm{N/C}$，方向背离 $q_2$，也指向 $q_1$ 一侧"
   },
   {
    "label": "(1) 结果",
    "text": "两者同向，$E=E_1+E_2=9.0\\times10^3+2.7\\times10^4=3.6\\times10^4\\ \\mathrm{N/C}$，方向沿两电荷连线指向 $-10\\times10^{-9}\\ \\mathrm{C}$ 的电荷"
   },
   {
    "label": "(2) 电势",
    "text": "取无穷远为电势零点，$V=\\dfrac{kq_1}{r}+\\dfrac{kq_2}{r}=\\dfrac{k(q_1+q_2)}{r}=\\dfrac{9\\times10^9\\times(2.0\\times10^{-8})}{0.10}=1.8\\times10^3\\ \\mathrm{V}$"
   },
   {
    "label": "答",
    "text": "$O$ 点场强 $3.6\\times10^4\\ \\mathrm{N/C}$，方向指向 $-10\\times10^{-9}\\ \\mathrm{C}$ 的电荷；电势 $1.8\\times10^3\\ \\mathrm{V}$"
   }
  ],
  "explain": "$O$ 点处两电荷产生的场强同向（都指向负电荷一侧），直接相加得 $3.6\\times10^4\\ \\mathrm{N/C}$；电势是标量，代数相加 $V=k(q_1+q_2)/r=1.8\\times10^3\\ \\mathrm{V}$。该题为未批改主观题、截图无官方答案，参考解与所交答案一致。",
  "source": "第三章/10.png"
 },
 {
  "id": "C3-11",
  "type": "short",
  "q": "如图所示，两根无限长载流直导线互相垂直地放置，已知 $I_1=4\\ \\mathrm{A}$，$I_2=6\\ \\mathrm{A}$（$I_2$ 的流向为垂直于纸面向外），$d=2\\ \\mathrm{cm}$，求点 $P$ 处的磁感应强度大小。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "$P$ 点到 $I_1$、$I_2$ 的距离均为 $d=2\\ \\mathrm{cm}=0.02\\ \\mathrm{m}$"
   },
   {
    "label": "(1) $B_1$",
    "text": "$B_1=\\dfrac{\\mu_0I_1}{2\\pi d}=\\dfrac{4\\pi\\times10^{-7}\\times4}{2\\pi\\times0.02}=4.0\\times10^{-5}\\ \\mathrm{T}$，由右手螺旋定则方向垂直纸面向里"
   },
   {
    "label": "(2) $B_2$",
    "text": "$B_2=\\dfrac{\\mu_0I_2}{2\\pi d}=\\dfrac{4\\pi\\times10^{-7}\\times6}{2\\pi\\times0.02}=6.0\\times10^{-5}\\ \\mathrm{T}$，$I_2$ 垂直纸面向外、$P$ 在其正下方，方向在纸面内水平向右"
   },
   {
    "label": "(3) 合成",
    "text": "$\\vec B_1\\perp\\vec B_2$，$B=\\sqrt{B_1^2+B_2^2}=\\sqrt{(4.0\\times10^{-5})^2+(6.0\\times10^{-5})^2}=\\sqrt{52}\\times10^{-5}\\approx7.2\\times10^{-5}\\ \\mathrm{T}$"
   },
   {
    "label": "答",
    "text": "$P$ 点磁感应强度大小约为 $7.2\\times10^{-5}\\ \\mathrm{T}$"
   }
  ],
  "explain": "两无限长直导线在 $P$ 点产生的磁场分别为 $4.0\\times10^{-5}\\ \\mathrm{T}$（垂直纸面向里）和 $6.0\\times10^{-5}\\ \\mathrm{T}$（纸面内水平向右），二者相互垂直，按勾股定理合成得 $\\approx7.2\\times10^{-5}\\ \\mathrm{T}$。该题为未批改主观题、截图无官方答案。",
  "source": "第三章/11.png",
  "fig": "$I_1$ 为纸面内竖直向上的无限长直导线；$I_2$ 垂直纸面向外，位于 $I_1$ 右侧距离 $d$ 处；$P$ 点在 $I_2$ 正下方、距 $I_2$ 也为 $d$（故 $P$ 到 $I_1$ 的水平距离为 $d$）。"
 },
 {
  "id": "C8-01",
  "type": "single",
  "q": "两根完全相同的弹簧悬吊后系上质量分别为 $m_1$ 和 $m_2$ 的物体，构成弹簧振子“1”和“2”，设 $m_1>m_2$，两者振幅相等，则它们的周期和机械能的关系为（ ）。",
  "options": [
   "$T_1>T_2,\\ E_1>E_2$",
   "$T_1<T_2,\\ E_1<E_2$",
   "$T_1>T_2,\\ E_1=E_2$",
   "$T_1=T_2,\\ E_1>E_2$"
  ],
  "answer": [
   "C"
  ],
  "blanks": null,
  "ref": null,
  "explain": "$T=2\\pi\\sqrt{m/k}$，两弹簧完全相同（$k$ 相同）而 $m_1>m_2$，故 $T_1>T_2$；简谐振动的机械能 $E=\\dfrac12kA^2$ 只由劲度系数与振幅决定，两者相同，故 $E_1=E_2$，选 C。",
  "source": "第八章作业/第1题"
 },
 {
  "id": "C8-02",
  "type": "single",
  "q": "有两个沿 $Ox$ 作简谐振动的质点，它们的振幅、频率都相同，当第一个质点自平衡位置向负向运动时，第二个质点在 $x=-\\dfrac{A}{2}$ 处向正向运动，则两者的相位差 $\\Delta\\varphi$ 为（ ）。",
  "options": [
   "$\\dfrac{\\pi}{6}$",
   "$\\dfrac{5\\pi}{6}$",
   "$\\dfrac{7\\pi}{6}$",
   "$\\dfrac{\\pi}{2}$"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "取 $x=A\\cos(\\omega t+\\varphi)$：质点 1 过平衡位置且 $v<0$，得 $\\varphi_1=\\dfrac{\\pi}{2}$；质点 2 在 $x=-\\dfrac{A}{2}$ 且 $v>0$，即 $\\cos\\varphi_2=-\\dfrac12$、$\\sin\\varphi_2<0$，得 $\\varphi_2=\\dfrac{4\\pi}{3}$；故 $\\Delta\\varphi=\\varphi_2-\\varphi_1=\\dfrac{4\\pi}{3}-\\dfrac{\\pi}{2}=\\dfrac{5\\pi}{6}$，选 B。",
  "source": "第八章作业/第2题"
 },
 {
  "id": "C8-03",
  "type": "single",
  "q": "简谐振动的物体从平衡位置到最远点所用时间为 $\\dfrac{T}{4}$，则这段距离前半段所需时间 $t_1$ 和后半段所需时间 $t_2$ 的关系为（ ）。",
  "options": [
   "$t_1=t_2$",
   "$t_1=\\dfrac{t_2}{2}$",
   "$t_1=2t_2$",
   "$t_1=\\dfrac{t_2}{3}$"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "从 $x=0$ 到 $x=\\dfrac{A}{2}$ 相位变化 $\\dfrac{\\pi}{6}$，$t_1=\\dfrac{T}{12}$；从 $x=\\dfrac{A}{2}$ 到 $x=A$ 相位变化 $\\dfrac{\\pi}{3}$，$t_2=\\dfrac{T}{6}$；故 $t_1=\\dfrac{t_2}{2}$，选 B。",
  "source": "第八章作业/第3题"
 },
 {
  "id": "C8-04",
  "type": "single",
  "q": "频率为 $10\\ \\mathrm{Hz}$、沿 $x$ 轴正向传播的简谐波，波线上有前后两点，若后一点开始振动落后 $0.05\\ \\mathrm{s}$，则前一点相位比后一点相位超前（ ）。",
  "options": [
   "$\\dfrac{\\pi}{2}$",
   "$\\pi$",
   "$\\dfrac{3}{2}\\pi$",
   "$2\\pi$"
  ],
  "answer": [
   "B"
  ],
  "blanks": null,
  "ref": null,
  "explain": "$T=\\dfrac1\\nu=0.1\\ \\mathrm{s}$，时间差 $0.05\\ \\mathrm{s}=\\dfrac{T}{2}$，对应相位差 $\\Delta\\varphi=2\\pi\\cdot\\dfrac{\\Delta t}{T}=2\\pi\\times\\dfrac{0.05}{0.1}=\\pi$，即前一点比后一点超前 $\\pi$，选 B。",
  "source": "第八章作业/第4题"
 },
 {
  "id": "C8-05",
  "type": "fill",
  "q": "一平面简谐波波动方程为 $y=10^{-7}\\cos(20\\pi t-0.02\\pi x)\\ \\mathrm{m}$，式中时间 $t$ 以 $\\mathrm{s}$ 计，振动频率为______，周期为______，该波的波长为______，波速为______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "$10\\ \\mathrm{Hz}$"
   },
   {
    "label": "(2)",
    "answer": "$0.1\\ \\mathrm{s}$"
   },
   {
    "label": "(3)",
    "answer": "$100\\ \\mathrm{m}$"
   },
   {
    "label": "(4)",
    "answer": "$1000\\ \\mathrm{m/s}$"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "$\\omega=20\\pi\\ \\mathrm{rad/s}$，$\\nu=\\dfrac{\\omega}{2\\pi}=10\\ \\mathrm{Hz}$"
   },
   {
    "label": "(2)",
    "text": "$T=\\dfrac1\\nu=\\dfrac{1}{10}=0.1\\ \\mathrm{s}$"
   },
   {
    "label": "(3)",
    "text": "$k=0.02\\pi\\ \\mathrm{m^{-1}}$（角波数），$\\lambda=\\dfrac{2\\pi}{k}=\\dfrac{2\\pi}{0.02\\pi}=100\\ \\mathrm{m}$"
   },
   {
    "label": "(4)",
    "text": "$u=\\lambda\\nu=100\\times10=1000\\ \\mathrm{m/s}$"
   }
  ],
  "explain": "与标准形式 $y=A\\cos(\\omega t-kx)$ 对比读出 $\\omega=20\\pi\\ \\mathrm{rad/s}$、$k=0.02\\pi\\ \\mathrm{m^{-1}}$，再由 $\\nu=\\omega/2\\pi$、$T=1/\\nu$、$\\lambda=2\\pi/k$、$u=\\lambda/T$ 依次求得。",
  "source": "第八章作业/第5题"
 },
 {
  "id": "C8-06",
  "type": "fill",
  "q": "一简谐振动的振幅为 $A$，则：(1) 若初状态为 $x_0=A$，则初相位 $\\varphi=$______；(2) 若初状态为 $x_0=0$，$v_0>0$，则初相位 $\\varphi=$______；(3) 若初状态为 $x_0=\\dfrac{A}{2}$，$v_0>0$，则初相位 $\\varphi=$______；(4) 若初状态为 $x_0=\\dfrac{A}{\\sqrt{2}}$，$v_0<0$，则初相位 $\\varphi=$______。",
  "options": null,
  "answer": null,
  "blanks": [
   {
    "label": "(1)",
    "answer": "0"
   },
   {
    "label": "(2)",
    "answer": "$\\dfrac{3\\pi}{2}$"
   },
   {
    "label": "(3)",
    "answer": "$\\dfrac{5\\pi}{3}$"
   },
   {
    "label": "(4)",
    "answer": "$\\dfrac{\\pi}{4}$"
   }
  ],
  "ref": [
   {
    "label": "(1)",
    "text": "$x_0=A\\cos\\varphi=A\\Rightarrow\\cos\\varphi=1$，得 $\\varphi=0$"
   },
   {
    "label": "(2)",
    "text": "$\\cos\\varphi=0$；$v_0=-A\\omega\\sin\\varphi>0\\Rightarrow\\sin\\varphi<0$，故 $\\varphi=\\dfrac{3\\pi}{2}$（与 $-\\dfrac{\\pi}{2}$ 等效）"
   },
   {
    "label": "(3)",
    "text": "$\\cos\\varphi=\\dfrac12$；$v_0>0\\Rightarrow\\sin\\varphi<0$，故 $\\varphi=\\dfrac{5\\pi}{3}$（与 $-\\dfrac{\\pi}{3}$ 等效）"
   },
   {
    "label": "(4)",
    "text": "$\\cos\\varphi=\\dfrac{1}{\\sqrt2}$；$v_0<0\\Rightarrow\\sin\\varphi>0$，故 $\\varphi=\\dfrac{\\pi}{4}$"
   }
  ],
  "explain": "由 $x_0=A\\cos\\varphi$ 定 $\\cos\\varphi$，由 $v_0=-A\\omega\\sin\\varphi$ 的符号定 $\\sin\\varphi$ 的符号，两者联立（或用旋转矢量法）即可唯一确定初相位。",
  "source": "第八章作业/第6题"
 },
 {
  "id": "C8-07",
  "type": "short",
  "q": "红、蓝两种光同时照到杨氏双缝上，哪种光的干涉条纹间距大？",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "答",
    "text": "红光。双缝干涉条纹间距 $\\Delta x=\\dfrac{D}{d}\\lambda$ 与波长成正比，而 $\\lambda_{红}>\\lambda_{蓝}$，故红光的干涉条纹间距大。"
   }
  ],
  "explain": "条纹间距 $\\Delta x=\\dfrac{D}{d}\\lambda$ 只与装置几何量和波长有关，红光波长比蓝光长，所以红光的相邻条纹间距更大、条纹更疏。",
  "source": "第八章作业/第7题"
 },
 {
  "id": "C8-08",
  "type": "single",
  "q": "在双缝干涉实验中，两缝处相位相同的光束到达屏上第一级暗纹中心所在位置时，光程差为（ ）。",
  "options": [
   "$2\\lambda$",
   "$\\dfrac{3}{2}\\lambda$",
   "$\\lambda$",
   "$\\dfrac{\\lambda}{2}$"
  ],
  "answer": [
   "D"
  ],
  "blanks": null,
  "ref": null,
  "explain": "两相干光相位相同时暗纹条件为 $\\delta=\\pm(2k+1)\\dfrac{\\lambda}{2}$，第一级暗纹取 $k=0$，得 $\\delta=\\dfrac{\\lambda}{2}$，选 D。",
  "source": "第八章作业/第8题"
 },
 {
  "id": "C8-09",
  "type": "short",
  "q": "杨氏双缝干涉中，用单色平行光垂直照射双缝，已知双缝间距 $a=0.40\\ \\mathrm{mm}$，在距缝 $2\\ \\mathrm{m}$ 远的屏上测得第 4 级明条纹到中央明条纹中心的距离为 $1.10\\ \\mathrm{cm}$。① 求入射光波长。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "第 $k$ 级明纹位置 $x_k=k\\dfrac{D}{a}\\lambda$，取 $k=4$、$D=2\\ \\mathrm{m}$、$a=0.40\\ \\mathrm{mm}=4.0\\times10^{-4}\\ \\mathrm{m}$、$x_4=1.10\\ \\mathrm{cm}=1.10\\times10^{-2}\\ \\mathrm{m}$"
   },
   {
    "label": "波长",
    "text": "$\\lambda=\\dfrac{ax_4}{kD}=\\dfrac{4.0\\times10^{-4}\\times1.10\\times10^{-2}}{4\\times2}=5.5\\times10^{-7}\\ \\mathrm{m}=550\\ \\mathrm{nm}$"
   },
   {
    "label": "答",
    "text": "入射光波长约为 $550\\ \\mathrm{nm}$（黄绿光）"
   }
  ],
  "explain": "由 $x_k=k\\dfrac{D}{a}\\lambda$ 反解 $\\lambda=\\dfrac{ax_k}{kD}$，代入 $k=4$、$D=2\\ \\mathrm{m}$、$a=4.0\\times10^{-4}\\ \\mathrm{m}$、$x_4=1.10\\times10^{-2}\\ \\mathrm{m}$ 得 $5.5\\times10^{-7}\\ \\mathrm{m}=550\\ \\mathrm{nm}$。截图仅拍到第①问，后续小问未显示。",
  "source": "第八章作业/第9题"
 },
 {
  "id": "C8-10",
  "type": "short",
  "q": "波长为 $\\lambda=500\\ \\mathrm{nm}$ 的单色光，垂直入射到宽度为 $a$ 的狭缝上，测出夫琅禾费衍射第一级明纹的衍射角 $\\theta=\\pi/6$，求狭缝宽度 $a$。",
  "options": null,
  "answer": null,
  "blanks": null,
  "ref": [
   {
    "label": "解",
    "text": "单缝夫琅禾费衍射明纹条件 $a\\sin\\theta=(2k+1)\\dfrac{\\lambda}{2}$，第一级明纹取 $k=1$，即 $a\\sin\\theta=\\dfrac{3\\lambda}{2}$"
   },
   {
    "label": "计算",
    "text": "$a=\\dfrac{3\\lambda}{2\\sin\\theta}=\\dfrac{3\\times500\\times10^{-9}}{2\\times\\sin(\\pi/6)}=\\dfrac{1.5\\times10^{-6}}{1}=1.5\\times10^{-6}\\ \\mathrm{m}$"
   },
   {
    "label": "答",
    "text": "狭缝宽度 $a=1.5\\times10^{-6}\\ \\mathrm{m}$（$1.5\\ \\mu\\mathrm{m}$）"
   }
  ],
  "explain": "单缝衍射第一级明纹对应 $a\\sin\\theta=\\dfrac32\\lambda$（$k=1$），代入 $\\lambda=500\\ \\mathrm{nm}$、$\\sin\\dfrac{\\pi}{6}=0.5$，得 $a=\\dfrac{3\\lambda}{2\\sin\\theta}=1.5\\times10^{-6}\\ \\mathrm{m}$。",
  "source": "第八章作业/第10题"
 }
]`);
