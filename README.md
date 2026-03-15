# Briar-img Project

## 项目简介

Briar-img 是一个用于生成 PowerPoint 演示文稿的项目，基于 Node.js 和 pptxgenjs 库。该项目可以帮助用户快速创建具有科技风格的商业演示文稿，特别适用于公司财报、业务汇报等场景。

## 功能特性

- 使用 pptxgenjs 库生成 PowerPoint 演示文稿
- 支持科技风格的配色方案和布局
- 可定制化的幻灯片内容和结构
- 包含技能工具集成，支持更高级的 PPT 编辑功能

## 安装步骤

1. 克隆或下载项目到本地
2. 安装项目依赖：

```bash
npm install
```

## 使用方法

### 生成 Minimax 公司财报 PPT

项目中包含了一个示例脚本 `create_minimax_ppt.js`，用于生成关于 Minimax 公司财报的 5 页 PPT：

```bash
node create_minimax_ppt.js
```

执行后，会在项目目录中生成名为 `MiniMax_2025_财务报告.pptx` 的演示文稿。

### 自定义 PPT 内容

可以修改 `create_minimax_ppt.js` 文件来定制 PPT 的内容、风格和结构。主要配置包括：

- 配色方案：可在脚本中修改科技风配色
- 字体样式：可调整字体大小、颜色和粗细
- 幻灯片内容：可修改每页的标题、文本和数据
- 布局结构：可调整文本框和图表的位置

## 技能工具集成

项目集成了 PPT 相关的技能工具，位于 `.agents/skills/` 目录中。这些工具提供了更高级的 PPT 编辑功能，如：

- 幻灯片编辑和美化
- 内容布局优化
- 格式一致性检查

## 项目结构

```
briar-img/
├── .agents/            # 技能工具目录
├── create_minimax_ppt.js  # PPT 生成脚本
├── package.json        # 项目配置文件
├── package-lock.json   # 依赖锁定文件
├── skills-lock.json    # 技能工具锁定文件
└── README.md           # 项目说明文件
```

## 依赖项

- pptxgenjs: ^4.0.1 - 用于生成 PowerPoint 演示文稿的核心库

## 注意事项

- 执行脚本时，确保已安装 Node.js 环境
- 生成的 PPT 文件会保存在项目根目录中
- 如需添加动画效果，需要使用其他支持动画的 PPT 库或工具
- 为确保布局对齐，建议在文本框属性中设置 `margin: 0`

## 许可证

ISC License
