const PptxGenJS = require("pptxgenjs")

// 创建演示文稿
let pres = new PptxGenJS()
pres.layout = "LAYOUT_16x9"
pres.author = "AI Assistant"
pres.title = "MiniMax 2025年度财务报告"
pres.subject = "MiniMax Financial Report"

// 定义科技风配色方案 - 深蓝科技风
const colors = {
  primary: "0A2540", // 深海蓝
  secondary: "00D4AA", // 科技青
  accent: "00A3FF", // 亮蓝
  dark: "061829", // 更深的蓝
  light: "E8F4F8", // 浅蓝白
  text: "2D3748", // 深灰文字
  white: "FFFFFF",
  gray: "718096",
}

// 定义字体
const fonts = {
  title: {
    fontFace: "Microsoft YaHei",
    fontSize: 44,
    bold: true,
    color: colors.white,
  },
  subtitle: { fontFace: "Microsoft YaHei", fontSize: 24, color: colors.light },
  heading: {
    fontFace: "Microsoft YaHei",
    fontSize: 32,
    bold: true,
    color: colors.primary,
  },
  body: { fontFace: "Microsoft YaHei", fontSize: 16, color: colors.text },
  number: {
    fontFace: "Arial",
    fontSize: 48,
    bold: true,
    color: colors.secondary,
  },
  label: { fontFace: "Microsoft YaHei", fontSize: 14, color: colors.gray },
}

// ==================== 第1页：封面 ====================
let slide1 = pres.addSlide()

// 深色背景
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: "100%",
  fill: { color: colors.dark },
})

// 装饰性渐变条
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: 0.15,
  fill: { color: colors.secondary },
})

// 公司Logo区域（模拟）
slide1.addShape(pres.shapes.RECTANGLE, {
  x: 0.5,
  y: 1.2,
  w: 1.2,
  h: 0.6,
  fill: { color: colors.secondary },
  line: { color: colors.secondary, width: 2 },
})
slide1.addText("MiniMax", {
  x: 0.5,
  y: 1.35,
  w: 1.2,
  h: 0.3,
  fontFace: "Arial",
  fontSize: 20,
  bold: true,
  color: colors.dark,
  align: "center",
})

// 主标题
slide1.addText("2025年度财务报告", {
  x: 0.5,
  y: 2.2,
  w: 9,
  h: 1,
  fontFace: "Microsoft YaHei",
  fontSize: 54,
  bold: true,
  color: colors.white,
})

// 副标题
slide1.addText("Annual Financial Report | AI大模型独角兽的成长轨迹", {
  x: 0.5,
  y: 3.3,
  w: 9,
  h: 0.5,
  fontFace: "Microsoft YaHei",
  fontSize: 18,
  color: colors.light,
})

// 关键数据预览
slide1.addText("营收增长 158.9%", {
  x: 0.5,
  y: 4.2,
  w: 3,
  h: 0.5,
  fontFace: "Arial",
  fontSize: 28,
  bold: true,
  color: colors.secondary,
})

slide1.addText("毛利率 25.4%", {
  x: 3.8,
  y: 4.2,
  w: 3,
  h: 0.5,
  fontFace: "Arial",
  fontSize: 28,
  bold: true,
  color: colors.secondary,
})

slide1.addText("估值 42亿美元", {
  x: 7.1,
  y: 4.2,
  w: 3,
  h: 0.5,
  fontFace: "Arial",
  fontSize: 28,
  bold: true,
  color: colors.secondary,
})

// 日期
slide1.addText("2025年3月", {
  x: 0.5,
  y: 5.2,
  w: 3,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 14,
  color: colors.gray,
})

console.log("封面页创建完成")

// ==================== 第2页：公司概况 ====================
let slide2 = pres.addSlide()

// 浅色背景
slide2.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: "100%",
  fill: { color: colors.white },
})

// 顶部装饰条
slide2.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: 0.08,
  fill: { color: colors.primary },
})

// 页面标题
slide2.addText("公司概况", {
  x: 0.5,
  y: 0.25,
  w: 4,
  h: 0.6,
  fontFace: "Microsoft YaHei",
  fontSize: 36,
  bold: true,
  color: colors.primary,
})

// 公司名称
slide2.addText("上海稀宇极智科技有限公司", {
  x: 0.5,
  y: 0.9,
  w: 5,
  h: 0.4,
  fontFace: "Microsoft YaHei",
  fontSize: 18,
  color: colors.gray,
})

// 公司介绍卡片
slide2.addShape(pres.shapes.RECTANGLE, {
  x: 0.5,
  y: 1.4,
  w: 5,
  h: 2,
  fill: { color: "F7FAFC" },
  line: { color: "E2E8F0", width: 1 },
  rectRadius: 0.1,
})

slide2.addText(
  'MiniMax 是中国领先的通用人工智能科技公司，专注于大语言模型技术的研发与应用。公司致力于通过AI技术赋能千行百业，打造"智能时代的基础设施"。',
  {
    x: 0.7,
    y: 1.6,
    w: 4.6,
    h: 1.6,
    fontFace: "Microsoft YaHei",
    fontSize: 14,
    color: colors.text,
    lineSpacing: 28,
  },
)

// 右侧关键数据
slide2.addText("关键数据", {
  x: 6,
  y: 0.25,
  w: 3.5,
  h: 0.6,
  fontFace: "Microsoft YaHei",
  fontSize: 24,
  bold: true,
  color: colors.primary,
})

// 数据卡片
const keyData = [
  { label: "成立时间", value: "2021年" },
  { label: "最新估值", value: "42亿美元" },
  { label: "融资轮次", value: "7轮" },
  { label: "员工规模", value: "500+" },
]

keyData.forEach((item, index) => {
  let y = 1.0 + index * 0.9

  // 数据卡片背景
  slide2.addShape(pres.shapes.RECTANGLE, {
    x: 6,
    y: y,
    w: 3.5,
    h: 0.75,
    fill: { color: colors.primary },
    rectRadius: 0.05,
  })

  // 标签
  slide2.addText(item.label, {
    x: 6.2,
    y: y + 0.08,
    w: 1.5,
    h: 0.25,
    fontFace: "Microsoft YaHei",
    fontSize: 12,
    color: colors.light,
  })

  // 数值
  slide2.addText(item.value, {
    x: 6.2,
    y: y + 0.32,
    w: 3,
    h: 0.35,
    fontFace: "Arial",
    fontSize: 22,
    bold: true,
    color: colors.secondary,
  })
})

console.log("公司概况页创建完成")

// ==================== 第3页：财务表现 ====================
let slide3 = pres.addSlide()

// 浅色背景
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: "100%",
  fill: { color: colors.white },
})

// 顶部装饰条
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: 0.08,
  fill: { color: colors.primary },
})

// 页面标题
slide3.addText("财务表现", {
  x: 0.5,
  y: 0.25,
  w: 4,
  h: 0.6,
  fontFace: "Microsoft YaHei",
  fontSize: 36,
  bold: true,
  color: colors.primary,
})

// 副标题
slide3.addText("2024-2025年度核心财务指标", {
  x: 0.5,
  y: 0.85,
  w: 5,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 14,
  color: colors.gray,
})

// 营收增长卡片
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 0.5,
  y: 1.3,
  w: 4,
  h: 1.8,
  fill: { color: colors.primary },
  rectRadius: 0.1,
})

slide3.addText("年度营收", {
  x: 0.7,
  y: 1.45,
  w: 2,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 14,
  color: colors.light,
})

slide3.addText("$79.04M", {
  x: 0.7,
  y: 1.8,
  w: 3,
  h: 0.6,
  fontFace: "Arial",
  fontSize: 42,
  bold: true,
  color: colors.secondary,
})

slide3.addText("同比增长 +158.9%", {
  x: 0.7,
  y: 2.55,
  w: 3,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 13,
  color: colors.secondary,
})

// 毛利率卡片
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 4.8,
  y: 1.3,
  w: 2.2,
  h: 1.8,
  fill: { color: "F7FAFC" },
  line: { color: "E2E8F0", width: 1 },
  rectRadius: 0.1,
})

slide3.addText("毛利率", {
  x: 5,
  y: 1.45,
  w: 2,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 13,
  color: colors.gray,
})

slide3.addText("25.4%", {
  x: 5,
  y: 1.85,
  w: 2,
  h: 0.6,
  fontFace: "Arial",
  fontSize: 36,
  bold: true,
  color: colors.primary,
})

slide3.addText("2024年: 12.2%", {
  x: 5,
  y: 2.5,
  w: 2,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 11,
  color: colors.gray,
})

// 净亏损卡片
slide3.addShape(pres.shapes.RECTANGLE, {
  x: 7.2,
  y: 1.3,
  w: 2.8,
  h: 1.8,
  fill: { color: "FFF5F5" },
  line: { color: "FED7D7", width: 1 },
  rectRadius: 0.1,
})

slide3.addText("净亏损", {
  x: 7.4,
  y: 1.45,
  w: 2,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 13,
  color: colors.gray,
})

slide3.addText("$1.87B", {
  x: 7.4,
  y: 1.85,
  w: 2.5,
  h: 0.6,
  fontFace: "Arial",
  fontSize: 36,
  bold: true,
  color: "C53030",
})

slide3.addText("同比扩大 302.3%", {
  x: 7.4,
  y: 2.5,
  w: 2.5,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 11,
  color: colors.gray,
})

// 底部说明
slide3.addText("数据来源：MiniMax 2025年度财报 | 单位：美元", {
  x: 0.5,
  y: 5.4,
  w: 9,
  h: 0.2,
  fontFace: "Microsoft YaHei",
  fontSize: 10,
  color: colors.gray,
  italic: true,
})

console.log("财务表现页创建完成")

// ==================== 第4页：业务亮点 ====================
let slide4 = pres.addSlide()

// 浅色背景
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: "100%",
  fill: { color: colors.white },
})

// 顶部装饰条
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: 0.08,
  fill: { color: colors.primary },
})

// 页面标题
slide4.addText("业务亮点", {
  x: 0.5,
  y: 0.25,
  w: 4,
  h: 0.6,
  fontFace: "Microsoft YaHei",
  fontSize: 36,
  bold: true,
  color: colors.primary,
})

// 副标题
slide4.addText("核心业务与技术突破", {
  x: 0.5,
  y: 0.85,
  w: 5,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 14,
  color: colors.gray,
})

// 左侧：AI原生产品收入
slide4.addShape(pres.shapes.RECTANGLE, {
  x: 0.5,
  y: 1.3,
  w: 4.5,
  h: 2.2,
  fill: { color: colors.primary },
  rectRadius: 0.1,
})

slide4.addText("AI原生产品收入", {
  x: 0.7,
  y: 1.45,
  w: 3,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 16,
  bold: true,
  color: colors.white,
})

slide4.addText("$38.02M", {
  x: 0.7,
  y: 1.9,
  w: 3,
  h: 0.6,
  fontFace: "Arial",
  fontSize: 40,
  bold: true,
  color: colors.secondary,
})

slide4.addText("占总收入 71.1%", {
  x: 0.7,
  y: 2.6,
  w: 3,
  h: 0.3,
  fontFace: "Microsoft YaHei",
  fontSize: 14,
  color: colors.light,
})

slide4.addText("2023年仅 $75.8万 → 2024年 $2,180万 → 2025年 $3,802万", {
  x: 0.7,
  y: 3.0,
  w: 4,
  h: 0.4,
  fontFace: "Microsoft YaHei",
  fontSize: 11,
  color: colors.light,
})

// 右侧：其他业务亮点
const highlights = [
  { title: "海外收入占比", value: ">70%", desc: "全球化布局成效显著" },
  { title: "大模型技术", value: "自研", desc: "abab系列大模型持续迭代" },
  { title: "融资历程", value: "7轮", desc: "累计融资超15亿美元" },
  { title: "核心投资方", value: "腾讯/阿里", desc: "米哈游、高瓴、红杉等" },
]

highlights.forEach((item, index) => {
  let y = 1.3 + index * 1.0

  // 卡片背景
  slide4.addShape(pres.shapes.RECTANGLE, {
    x: 5.3,
    y: y,
    w: 4.5,
    h: 0.9,
    fill: { color: "F7FAFC" },
    line: { color: "E2E8F0", width: 1 },
    rectRadius: 0.05,
  })

  // 标题
  slide4.addText(item.title, {
    x: 5.5,
    y: y + 0.12,
    w: 2,
    h: 0.25,
    fontFace: "Microsoft YaHei",
    fontSize: 12,
    color: colors.gray,
  })

  // 数值
  slide4.addText(item.value, {
    x: 5.5,
    y: y + 0.38,
    w: 2,
    h: 0.4,
    fontFace: "Arial",
    fontSize: 22,
    bold: true,
    color: colors.primary,
  })

  // 描述
  slide4.addText(item.desc, {
    x: 7.6,
    y: y + 0.32,
    w: 2,
    h: 0.4,
    fontFace: "Microsoft YaHei",
    fontSize: 11,
    color: colors.gray,
  })
})

console.log("业务亮点页创建完成")

// ==================== 第5页：总结与展望 ====================
let slide5 = pres.addSlide()

// 深色背景
slide5.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: "100%",
  fill: { color: colors.dark },
})

// 顶部装饰条
slide5.addShape(pres.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: "100%",
  h: 0.15,
  fill: { color: colors.secondary },
})

// 页面标题
slide5.addText("总结与展望", {
  x: 0.5,
  y: 0.35,
  w: 4,
  h: 0.6,
  fontFace: "Microsoft YaHei",
  fontSize: 36,
  bold: true,
  color: colors.white,
})

// 核心成就
slide5.addText("核心成就", {
  x: 0.5,
  y: 1.1,
  w: 3,
  h: 0.4,
  fontFace: "Microsoft YaHei",
  fontSize: 18,
  bold: true,
  color: colors.secondary,
})

const achievements = [
  "✓ 2025年营收同比增长158.9%，达7903.8万美元",
  "✓ 毛利率从12.2%提升至25.4%，盈利能力显著改善",
  "✓ AI原生产品收入占比超70%，商业模式得到验证",
  "✓ 海外市场收入占比超70%，全球化布局领先同行",
]

achievements.forEach((item, index) => {
  slide5.addText(item, {
    x: 0.5,
    y: 1.5 + index * 0.45,
    w: 5,
    h: 0.4,
    fontFace: "Microsoft YaHei",
    fontSize: 14,
    color: colors.light,
  })
})

// 右侧：未来展望
slide5.addText("未来展望", {
  x: 6,
  y: 1.1,
  w: 3,
  h: 0.4,
  fontFace: "Microsoft YaHei",
  fontSize: 18,
  bold: true,
  color: colors.secondary,
})

// 展望卡片
const outlooks = [
  { title: "技术突破", content: "持续迭代大模型能力，缩小与GPT-4的差距" },
  { title: "商业化加速", content: "2026年目标实现正向经营现金流" },
  { title: "全球扩张", content: "进一步拓展欧美及东南亚市场" },
]

outlooks.forEach((item, index) => {
  let y = 1.5 + index * 1.0

  // 卡片背景
  slide5.addShape(pres.shapes.RECTANGLE, {
    x: 6,
    y: y,
    w: 3.8,
    h: 0.9,
    fill: { color: colors.primary },
    rectRadius: 0.05,
  })

  // 标题
  slide5.addText(item.title, {
    x: 6.2,
    y: y + 0.12,
    w: 3.4,
    h: 0.25,
    fontFace: "Microsoft YaHei",
    fontSize: 14,
    bold: true,
    color: colors.secondary,
  })

  // 内容
  slide5.addText(item.content, {
    x: 6.2,
    y: y + 0.42,
    w: 3.4,
    h: 0.4,
    fontFace: "Microsoft YaHei",
    fontSize: 12,
    color: colors.light,
  })
})

// 底部投资亮点
slide5.addShape(pres.shapes.RECTANGLE, {
  x: 0.5,
  y: 4.6,
  w: 9,
  h: 0.8,
  fill: { color: colors.secondary },
})

slide5.addText(
  "投资亮点：AI大模型赛道头部企业 | 强劲收入增长 | 全球化布局领先 | 顶级投资方背书",
  {
    x: 0.7,
    y: 4.85,
    w: 8.6,
    h: 0.3,
    fontFace: "Microsoft YaHei",
    fontSize: 14,
    bold: true,
    color: colors.dark,
    align: "center",
  },
)

console.log("总结与展望页创建完成")

// ==================== 保存文件 ====================
pres
  .writeFile({ fileName: "MiniMax_2025_财务报告.pptx" })
  .then(() => {
    console.log("✅ PPT创建成功！文件已保存为: MiniMax_2025_财务报告.pptx")
    console.log("\n📊 文件包含以下5页：")
    console.log("  1. 封面页 - MiniMax 2025年度财务报告")
    console.log("  2. 公司概况 - 企业简介与关键数据")
    console.log("  3. 财务表现 - 营收、毛利率、净亏损")
    console.log("  4. 业务亮点 - AI产品收入与核心优势")
    console.log("  5. 总结与展望 - 核心成就与未来规划")
  })
  .catch((err) => {
    console.error("❌ 创建PPT时出错:", err)
  })
