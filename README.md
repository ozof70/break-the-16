# 假期不空城 · No Empty Town

**政大商圈寒暑假客源活化計畫**　|　NCCU Food Street Holiday Revival Plan

🔗 **網站：<https://dennis-tw.com/management/>**

![No Empty Town demo](docs/preview.jpg)

## 摘要

學期縮短為十六週後，寒暑假變長，學生一離開，政大周邊商圈就跟著冷清。
「假期不空城」用兩條路把人帶回指南路，目標是降低假期人流波動，讓商圈、消費者與社區三方共好：

1. **轉盤優惠券**：動物園遊客掃 QR Code 進站，選擇一人、二人或多人，轉出一張政大商圈合作店家的優惠券。優惠約 1 成、最高 1.5 成，以加量或送品項為主，每店每日限量；出示 QR Code 即可核銷，並附公車路線、來回時間與停車提醒。
2. **心動鈴（假期飯友）**：留校生、外籍生與附近居民填寫用餐日期、時段、預算與口味，按下心動鈴登記。網站會依口味推薦店家，團隊再幫大家湊成一桌。

網站支援中文、英文、日文切換，以手機瀏覽為主要設計，並附一個需要金鑰才能進入的後台，用來查看心動鈴報名與優惠券發放、核銷的數據。

## Summary (English)

Shorter 16-week semesters mean longer holidays, and the food street around National Chengchi University (NCCU) goes quiet. *No Empty Town* brings people back in two ways:

- **Coupon wheel**: zoo visitors pick their party size and spin for a deal at a local shop. Each coupon has a redeem screen and bus directions from the zoo.
- **Meal Bell**: students and locals who stay over the holidays set a date, budget and food preference to be matched into a shared table.

The site is bilingual (中文 / English), mobile-first, and has a key-protected admin dashboard.

## 規劃依據

上線前我們訪談了 5 位動物園遊客與 5 家政大商圈店家（樣本小，數字為口頭意願與估計）：

- **遊客**：60% 願意前往政大用餐，平均意願 3.4／5；5 位都提到交通、時間或停車。優惠是動機，交通是門檻。
- **店家**：假期營收平均下降約 3.6 成；可接受的優惠約 1 成、最高 1.5 成；5 家多人桌合計 8 桌；4 家明確願意合作。

因此網站做了四項調整：優惠券附上公車路線與來回時間、整理停車資訊、優惠控制在 1～1.5 成並比較打折與加量、先小規模試辦並以 QR Code 核銷驗證。

## 功能一覽

| 頁面 | 內容 |
| --- | --- |
| 首頁 `index.html` | 循環小動畫（會眨眼的角色、載著動物的公車）＋ 轉盤優惠券 |
| 為什麼做這個 `why.html` | 問題背景、訪談結果、四項調整、到店人數試算、成效指標與紅黃綠燈 |
| 數據分析 `analysis.html` | 店家營收下滑、遊客意願、每位客人 204 元的分配、年度效益，以及可拖動的試算器 |
| 交通資訊 `access.html` | Google 地圖、從捷運動物園站搭公車到政大站的路線、校內停車（1 小時內免費） |
| 心動鈴 `bell.html` | 飯友媒合報名表，送出後推薦符合口味的店家 |
| 合作店家 `shops.html` | 11 間政大商圈店家（與成本估算的 11 家樣本一致），標示類型、對應服務（動物園家庭遊客／留校學生日常用餐／心動鈴多人合菜）與估計客單價，可依類別篩選並查看各人數方案；附店家招募說明 |
| 關於我們 `about.html` | 團隊介紹、七人專案團隊分工與聯繫方式 |
| 後台 `admin.html` | 心動鈴與優惠券數據、圖表與 CSV 匯出（需 `ADMIN_KEY`） |

> 優惠內容目前為模擬資料，實際合作以店家確認為準；5 家訪談店家的優惠依其訪談時表示可接受的範圍設計。

**互動設計**：進站時有可愛的循環載入動畫（抱著湯碗彈跳的吉祥物）；主色為緩慢流動的黃色漸層，滑鼠移到哪裡，背景就亮起暖光與蜂巢紋；桌機有自訂游標。觸控裝置與「減少動態」設定下自動簡化。

## 技術架構

- **前端**：純 HTML / CSS / JavaScript，不需框架。共用的頁首、頁尾與中英文字串都在 `site/app.js`。
- **後端**：Netlify Functions
  - `POST /api/track`：驗證並儲存心動鈴報名與優惠券事件
  - `GET /api/admin`：用 `x-admin-key` 驗證後回傳所有數據
- **資料**：Netlify Blobs（store `events`）
- **部署**：Netlify 網站 `nccu-po-ju-16`，透過 dennis-tw.com 的轉址規則對外提供於 `/management/`

```
site/               靜態網站（實際部署的檔案）
src/                子頁內容範本，由 build.py 包成 site/*.html
netlify/functions/  後端 API
video/              展示影片：record.py 錄製手機畫面，compose2.py 合成橫式（h）或直式（v）影片
docs/               README 用圖片
```

## 本機開發與部署

```bash
# 修改 src/*.html 後重新產生子頁
python build.py

# 本機預覽（後端 API 需在 Netlify 上才會運作）
python -m http.server 5178 -d site

# 部署到 Netlify
npm install
netlify deploy --prod --dir site --functions netlify/functions
```

後台金鑰請在 Netlify 環境變數設定 `ADMIN_KEY`，不要寫進程式碼。

> ⚠️ 站內連結必須保持相對路徑，網站才能在 `/management/` 子路徑下正常運作；Netlify 的 Pretty URLs 需保持關閉。

## 聯繫

我們是來自國立政治大學的一個小團隊。
蕭志紘 · 0905116999

## 手機預覽

本機開發時執行 `python tools/devserver.py 5178 site`，開啟 <http://localhost:5178/iphone.html> 可在 iPhone 外框中操作網站；檔案一更新，畫面會自動重新整理。
