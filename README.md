# 🎰 马铃薯头抽奖小工具

一个简单、公平、有趣的在线抽奖工具，使用纯HTML/CSS/JavaScript构建。

## ✨ 功能特点

### 🎯 核心功能
- **一键抽奖** - 简单易用的抽奖界面
- **多种模式** - 随机抽奖、概率加权、排除已中奖
- **可视化动画** - 转盘动画效果，增强抽奖体验
- **结果记录** - 自动保存抽奖历史
- **数据导出** - 支持JSON格式导出抽奖结果

### 🎨 界面设计
- **现代化UI** - 渐变背景、卡片设计、平滑动画
- **响应式布局** - 适配手机、平板、电脑各种屏幕
- **交互反馈** - 按钮悬停效果、表单验证提示
- **音效支持** - 抽奖过程音效增强体验

### 🔧 技术特性
- **纯前端实现** - 无需后端服务器
- **零依赖** - 不使用任何第三方库
- **本地存储** - 使用浏览器localStorage保存历史
- **离线可用** - 所有资源本地化，支持离线使用

## 🚀 快速开始

### 在线使用
1. 直接打开 `index.html` 文件
2. 在参与者名单中输入名字（每行一个）
3. 设置抽奖数量和模式
4. 点击"开始抽奖"按钮
5. 查看中奖结果并导出

### 本地部署
```bash
# 克隆或下载项目
git clone https://github.com/PotatoHeadAI/lottery-tool.git

# 进入项目目录
cd lottery-tool

# 直接打开index.html
# 或使用本地服务器
python3 -m http.server 8000
# 然后访问 http://localhost:8000
```

## 📋 使用指南

### 1. 输入参与者
- 在文本框中输入参与者名单
- 每行一个名字
- 支持中文、英文、数字等
- 实时显示参与者数量

### 2. 设置抽奖
- **抽奖数量**：使用滑块选择中奖名额（1-10人）
- **抽奖模式**：
  - 🎲 **随机抽奖**：完全随机抽取
  - ⚖️ **概率加权**：名字越短，中奖概率越高
  - 🚫 **排除已中奖**：避免重复中奖

### 3. 开始抽奖
- 点击"开始抽奖"按钮
- 观看转盘动画
- 查看中奖者名单
- 可导出结果或查看历史记录

### 4. 高级功能
- **历史记录**：查看过往抽奖记录
- **数据导出**：导出JSON格式的抽奖结果
- **键盘快捷键**：
  - `Ctrl + Enter`：开始抽奖
  - `Escape`：关闭历史记录窗口

## 🛠️ 技术架构

### 文件结构
```
lottery-tool/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── lottery.js     # 主逻辑文件
├── images/            # 图片资源
└── README.md          # 说明文档
```

### 核心技术
- **HTML5** - 语义化标签、Canvas动画
- **CSS3** - Flexbox布局、Grid布局、CSS动画
- **JavaScript ES6+** - 面向对象编程、DOM操作
- **Web APIs** - LocalStorage、Audio API、Blob API

## 🌐 浏览器兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+
- ✅ 移动端浏览器

## 📱 响应式设计

- **桌面端**：两栏布局，充分利用屏幕空间
- **平板端**：自适应布局，优化显示效果
- **手机端**：单栏布局，触摸友好

## 🔒 隐私与安全

- **完全本地运行**：所有数据都在浏览器中处理
- **无数据上传**：不收集任何用户信息
- **隐私保护**：参与者名单仅保存在当前会话

## 🎯 应用场景

### 🏢 企业活动
- 年会抽奖
- 团队建设活动
- 客户答谢会

### 🎓 教育机构
- 课堂互动
- 学生活动
- 学术会议

### 🏠 家庭聚会
- 家庭游戏
- 节日活动
- 朋友聚会

### 🛍️ 商业活动
- 店铺促销
- 线上活动
- 粉丝互动

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 开发流程
1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

### 代码规范
- 使用ES6+语法
- 添加必要的注释
- 保持代码简洁
- 测试所有功能

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

感谢所有参与测试和提供反馈的用户！

## 📞 联系与支持

- 问题反馈：[GitHub Issues](https://github.com/PotatoHeadAI/lottery-tool/issues)
- 功能建议：[GitHub Discussions](https://github.com/PotatoHeadAI/lottery-tool/discussions)
- 邮箱：shutou@aispud.com

---

**Made with ❤️ by PotatoHeadAI** 🥔

希望这个抽奖小工具能为你带来欢乐和便利！