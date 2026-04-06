# 📋 Taste Diary (飲食日記) - 全端飲食追蹤系統

[![.NET](https://img.shields.io/badge/.NET-8.0-512bd4.svg)](https://dotnet.microsoft.com/download)
[![Angular](https://img.shields.io/badge/Angular-17+-dd0031.svg)](https://angular.io/)
[![SQLite](https://img.shields.io/badge/SQLite-Latest-003b57.svg)](https://www.sqlite.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38bdf8.svg)](https://tailwindcss.com/)

**Taste Diary** 是一個專為個人健康管理打造的現代化全端飲食追蹤系統。結合了 **ASP.NET Core Web API** 的強大後端運算與 **Angular** 的流暢前端體驗，幫助使用者輕鬆紀錄每日攝取的營養素，掌握自身的健康狀況。

---

## ✨ 核心特色

- 🥗 **每日餐點紀錄**：直覺的新增介面，支援餐別（早、中、晚、點心、宵夜）分類。
- 📊 **營養素追蹤**：完整追蹤卡路里 (Calories)、蛋白質 (Protein)、脂肪 (Fat) 與碳水化合物 (Carbs)。
- 🗒️ **歷史資料回顧**：支援以日期分組的歷史清單，內建總合計算功能。
- 📱 **響應式設計 (RWD)**：完美適配桌面端與行動端瀏覽器。
- 🕒 **時區友善**：系統預設支援 UTC+8 時區，確保紀錄時間精確無誤。

---

## 🛠️ 技術棧

| 領域 | 技術與工具 |
| :--- | :--- |
| **後端 (API)** | ASP.NET Core 8.0, Entity Framework Core, Minimal API |
| **資料庫 (DB)** | SQLite (免安裝輕量級資料庫) |
| **前端 (Web)** | Angular 17/18, TypeScript, RxJS, Tailwind CSS |
| **開發工具** | VS Code / Visual Studio, .NET CLI, npm |

---

## 🚀 快速開始

### 1. 複製專案
```bash
git clone https://github.com/YourUsername/taste-diary.git
cd taste-diary
```

### 2. 後端伺服器建置 (DietTracker.API)
後端使用 SQLite，首次執行會自動產生資料庫檔案。
```bash
cd DietTracker.API
dotnet restore
dotnet run
```
> [!TIP]
> 你也可以直接執行 `.\run-dev.bat`，它會自動開啟 Swagger 測試介面。
> API 預設位址：`http://localhost:5000`

### 3. 前端網頁建置 (DietTracker.Web)
確保你已安裝 [Node.js](https://nodejs.org/) 與 Angular CLI。
```bash
cd DietTracker.Web
npm install
npm start
```
> [!IMPORTANT]
> 前端預設位址：`http://localhost:4200`
> 請確保後端 API 已啟動，否則無法讀取資料。

---

## 📁 專案結構

```text
taste-diary/
├── DietTracker.API/         # ASP.NET Core API 控制中心
│   ├── Controllers/         # API 路由邏輯
│   ├── Models/              # 資料實體模型
│   └── LocalDiet.db         # 本地測試資料庫 (已忽略)
├── DietTracker.Web/         # Angular 前端界面
│   ├── src/app/pages/       # 主要頁面組件 (今天、歷史)
│   ├── src/app/services/    # API 連線服務
│   └── tailwind.config.js   # Tailwind 樣式配置
└── .gitignore               # 全域忽略規則
```

---

## 📄 開源許可
本專案基於 **MIT License** 授權。

---

> [!NOTE]
> 本系統目前仍持續開發中，若有任何問題或功能建議，歡迎隨時聯繫！
