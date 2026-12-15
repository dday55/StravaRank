# ⏱️ StravaRank

<div align="center">

![StravaRank Preview](assets/og-image.jpg)

[![License: MIT](https://img.shields.io/badge/License-MIT-orange.svg)](LICENSE)
[![GitHub Actions](https://img.shields.io/badge/Auto--Update-Daily%2000:00%20UTC-emerald.svg)](.github/workflows/update-pricing.yml)

**实时追踪全球 27 个国家与地区 Strava 官方订阅定价、每日外汇自动折算与跨区索引**

👉 **[在线访问：https://dday55.github.io/StravaRank/](https://dday55.github.io/StravaRank/)**

</div>

---

### ✨ 核心特性

- **多币种实时折算**：支持 CNY、USD、EUR、GBP、JPY 等币种一键切换，外汇牌价每日定时自动同步。
- **全周期套餐对比**：涵盖个人年付、月付、4 人家庭拼车人均及学生优惠方案。
- **实操门槛研判**：标记各地区发卡行 BIN 限制、外区礼品卡与国内信用卡实测支持情况。
- **4 人车队均摊测算**：动态滑块计算各区合租人均开销与每年集体节省金额。

---

### 🔄 数据更新机制

- **每日外汇汇率**：通过 GitHub Actions 每日北京时间早 08:00 自动拉取国际金融牌价并重排榜单；
- **官方标价巡检**：每周自动巡检 Apple App Store 全球 27 区内购公开定价变动；
- **SEO 快照**：部署前自动生成静态价格表、FAQ、JSON-LD 与 sitemap，确保搜索引擎可抓取最新数据；
- **静态样式构建**：部署时通过 Tailwind CLI 编译 CSS，并自托管字体，避免运行时 CDN 与外部字体依赖。

---

### 📄 开源协议

本项目基于 [MIT License](LICENSE) 发布。
