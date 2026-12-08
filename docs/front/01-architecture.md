# 前台架構

## 技術棧

- Vite、React 18、TypeScript。
- 版面用自己的 CSS。Ant Design 只用在按鈕、抽屜、數字輸入與訊息條。
- `ConfigProvider` 設定 `button={{ autoInsertSpace: false }}`，兩個中文字的按鈕不要被插入空格。
- 日期用 dayjs，語系 `zh-tw`。
- 不使用 React StrictMode。
- 套件管理用 pnpm。

## 路由

整個站是一個頁面，路徑是 `/`。大廳、盤口、我的、客服都用畫面狀態切換，不要拆成多個後台路由，也不要做登入頁。

Logo 點下去回到這個站的首頁。不要連到別的專案。

## 目錄

```
src/
  App.tsx
  main.tsx
  pages/SportEvents.tsx    頂欄、選單、注單與各大廳的切換
  pages/Sections.tsx       真人、棋牌、電子、彩票、我的、客服、充提、VIP
  front/menu.ts            選單鍵與分組
  front/events.ts          賽事、盤口、冠軍
  front/catalog.ts         娛樂、彩票、優惠的假資料
  front/cdn.ts             線上圖片與影片網址
  state.ts                 金額格式、台北時間、訊息
  styles.css
```

## 狀態

餘額、注單、充提紀錄放在頁面自己的 state。起始餘額 `12840.5`。起始紀錄有一筆充值 3000（2026-11-23 08:12，銀行轉帳（示意））與一筆投注 -100（2026-11-23 21:10，英超 曼城 讓分）。

這些資料不寫進 `localStorage`。重新整理後回到上面的初始值。

## 身份與環境

- 幣別人民幣，前綴 `¥`，`zh-Hant`，兩位小數。負數先寫負號。
- 時區 `Asia/Taipei`，時間格式 `YYYY-MM-DD HH:mm`。
- 畫面上的會員固定是曜博會員，識別碼 YB100281，VIP3，有效投注 620000，距離 VIP4 還差 180000。
- 不接真實賽事、支付、第三方遊戲或客服。

## 明確不做

- 不做帳號登入，也不做入口選擇頁。
- 不新增第七個 VIP 等級。
- 支付通道只有銀行轉帳（示意）、雲錢包（示意）。
- 賽事、隊名、比分與賠率用寫死的示意資料，不抓即時賽事。
