# Chatalorie 官网（chatalorie-site）

[Chatalorie](https://github.com/foreversimon/Chatalorie) 的开源静态官网，采用纯 HTML / CSS / JavaScript 构建，零构建依赖，直接部署于 GitHub Pages。

- **在线访问**：https://foreversimon.github.io/chatalorie-site/
- **主项目仓库**：https://github.com/foreversimon/Chatalorie
- **最新版本下载**：https://github.com/foreversimon/Chatalorie/releases/latest

## 页面特性

- **实时同步 GitHub 数据**：通过 GitHub API 自动读取 `foreversimon/Chatalorie` 的当前 Star 数与最新 Release 版本及 Android APK 直链下载（带 10 分钟本地缓存与优雅降级）。
- **交互式界面预览**：复刻 Chatalorie 真实 UI 风格（深绿黑画布 + 翡翠绿/琥珀黄/紫罗兰营养配色），提供首屏 4 页可交互手机预览（首页看板、拍照记餐、记录明细、摄入方案）与 6 大核心模块展示。
- **完整用法说明与双语支持**：涵盖身体资料代谢估算、拍照/小票/离线语音记账、7 日趋势图表、弹性周方案、Token 缓存监控、可选数据包与 JSON 本地备份，支持中文 / English 一键切换。

## 目录结构

```text
.
├── index.html                 # 官网主页面
├── styles.css                 # 响应式样式与 UI 组件
├── app.js                     # 交互预览、双语切换与 GitHub API 同步
├── favicon.svg                # Chatalorie 矢量图标
├── assets/
│   └── chatalorie_logo.png    # 社交分享 / 图标资源
├── .nojekyll                  # 跳过 Jekyll 构建，纯静态直出
└── README.md
```

## 本地预览

仓库为纯静态页面，使用任意静态 HTTP 服务即可预览：

```bash
# Node.js
npx serve .

# 或 Python 3
python -m http.server 8765
```

浏览器打开 `http://localhost:8765` 即可查看。

## GitHub Pages 部署

1. 将代码推送至本仓库 `main` 分支。
2. 打开仓库 **Settings → Pages → Build and deployment**：
   - **Source**：`Deploy from a branch`
   - **Branch**：`main` · `/ (root)`
3. 点击 **Save**，等待约 1–2 分钟即可生效。

## 联系与交流

如果你在使用中有任何问题、功能建议，或者想交流 AI / 健身控卡相关想法，欢迎通过以下方式联系我：

- **微信**：`windsyouarethehero`（添加时可备注 `Chatalorie`）
- **GitHub Issues**：https://github.com/foreversimon/Chatalorie/issues

## 请作者喝杯咖啡

Chatalorie 完全免费开源、本地存储无广告。如果这个项目对你有帮助，欢迎顺手在 GitHub 留一颗 Star，也欢迎请作者喝杯咖啡支持持续维护 ☕

| 微信支付 | 支付宝 |
| :---: | :---: |
| <img src="./assets/sponsor/wechat.png" alt="微信赞赏码" width="220" /> | <img src="./assets/sponsor/alipay.jpg" alt="支付宝收款码" width="220" /> |

