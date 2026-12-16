# Weather App

一个中文界面的天气应用，基于 React + Vite 构建，并已配置 Capacitor Android 工程。天气数据来自 Open-Meteo 公开 API，无需注册或 API Key。仓库地址：<https://github.com/Guzhantt/weather-app>。

## 功能

- **城市管理**：内置北京、上海、东京、伦敦、纽约；支持中文/英文城市搜索、添加和删除；选择结果保存在 `localStorage`
- **定位**：授权浏览器定位后自动加入「当前位置」并切换为当前城市
- **天气展示**：当前温度/体感/最高最低、未来 24 小时逐小时预报、多日预报，以及紫外线、能见度、湿度、气压、风速风向、日出日落等详情
- **视觉与交互**：按天气类别切换的动态背景、昼夜图标、移动端设备外框、加载骨架屏与错误重试

## 技术栈

| 项 | 版本 / 说明 |
| --- | --- |
| React | 19.2.x |
| Vite | 8.x |
| Capacitor | 8.4.x（已生成 Android 工程） |
| ESLint | 10.x |
| Node.js | 22+（Capacitor 8 要求） |
| 数据源 | Open-Meteo Forecast API + Geocoding API |

## 目录结构

```
.
├── src/
│   ├── App.jsx                  # 主界面与城市/定位/数据状态
│   ├── main.jsx                 # 入口
│   ├── index.css                # 全局样式
│   ├── components/              # 设备外框、背景、城市搜索、逐小时/多日预报、详情、图标
│   └── services/weatherApi.js   # Open-Meteo 请求与数据格式化
├── public/                      # SVG 图标
├── android/                     # Capacitor Android 工程（可打包）
├── dist/                        # 构建产物（不入库）
├── capacitor.config.json        # appId: com.nengtaowang.weatherapp, webDir: dist
└── vite.config.js
```

## 本地开发

```bash
npm install
npm run dev      # 开发服务器，默认 http://localhost:5173
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
npm run lint     # 代码检查
```

## 打包 Android

前置环境：Android Studio Otter（2025.2.1+）、JDK 21（Capacitor 8 的最低要求）。

```bash
npm run build
npx cap sync android
npx cap open android   # 在 Android Studio 中构建 APK
```

`android/local.properties` 存放本机 SDK 路径，已在 `.gitignore` 中忽略，不会入库。

## 数据源与署名

天气与城市搜索数据来自 [Open-Meteo](https://open-meteo.com/)，数据按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权，使用时需署名。

免费 API **仅限非商业用途**，限量为每天 10,000 次、每月 300,000 次调用，且无 SLA 保证。若用于带广告、订阅或其他商业场景，需订阅 Open-Meteo 付费计划。

## 已知限制

- 目前只配置了 Android 平台；iOS 需要另行安装 `@capacitor/ios` 并用 Xcode 26+ 生成工程
- 应用主体运行在 WebView 中；直接提交 App Store 可能因审核指南 4.2「最低功能」被拒，需补充小组件、推送或离线能力
- 定位功能依赖浏览器或 WebView 的位置权限；无网络时显示错误提示与重试按钮
- 多日预报天数以 API 返回为准（当前请求未指定 `forecast_days`，通常为 7 天）

## 许可

仓库未附带 `LICENSE` 文件，使用或复用源码前请与仓库所有者确认。
