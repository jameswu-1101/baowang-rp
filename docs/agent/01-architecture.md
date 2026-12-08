# 代理後台架構

## 技術棧

- Vite、React 18、TypeScript、React Router 6。
- 元件用 Ant Design 5，語系 `zh_TW`。
- `ConfigProvider` 設定 `button={{ autoInsertSpace: false }}`。
- 日期用 dayjs，語系 `zh-tw`，並啟用 `customParseFormat`。
- 不使用 React StrictMode。
- 套件管理用 pnpm。

## 路由

| 路徑 | 畫面 |
| --- | --- |
| `/login` | 登入頁。已登入時導向 `/` |
| `/` | 數據總覽 |
| `/overview` | 代理總覽 |
| `/reports` | 報表 |
| `/commission` | 佣金管理 |

未登入打開上述任一頁，導回 `/login`。登入頁文案是「登入後進入代理後台。」不要寫成可選擇其他後台。

帳號只有一組：`superadmin` / `test1234`。帳號比對前去掉前後空白，密碼必須完全一致。失敗顯示「帳號或密碼錯誤」。成功後把 `superadmin` 寫入 `localStorage` 鍵 `baowang-agent-auth`。其餘帳號都不能登入。

這個後台的選單沒有子層，頁面內部的分頁用元件狀態即可。

## 目錄

```
src/
  App.tsx
  auth.ts
  main.tsx
  state.ts
  nav.ts
  period.ts         基準日 2026-11-23
  csv.ts
  ui.tsx
  layout/Shell.tsx
  pages/Login.tsx
  pages/Dashboard.tsx
  pages/Overview.tsx
  pages/Reports.tsx
  pages/Commission.tsx
```

## 狀態

用一份模組層級的反應式物件當資料庫。寫入物件屬性就會重新渲染。不要把整個資料庫放進 `useMemo` 的依賴。

重新整理後登入狀態保留，資料庫回到程式裡的初始值。資料庫不要寫進 `localStorage`。

## 殼層

左右分欄。左側深色選單寬 232px，標題「曜博包網」，副標「代理後台」。右側頂欄顯示目前頁名、「RP 示意」與「代理商 · 華南一組」。

側欄與頂欄都不要放「切換到平台後台」或「返回入口」。這個殼層也不要讀平台站點的維護開關。

每個頁面頂部有三層：標題、灰色說明、藍色驗收提示。提示只描述這個專案裡看得到的結果。

## 身份與環境

- 操作身份固定是華南一組，編號 A001，邀請碼 `YB-HN-018`。
- 幣別人民幣，前綴 `¥`，`zh-Hant`，兩位小數。
- 時區 `Asia/Taipei`，畫面時間 `YYYY-MM-DD HH:mm`。
- 報表的「今天」固定是 `2026-11-23`。
- 下線輸贏的正值代表會員輸，負值代表會員贏。

## 明確不做

- 不做前台，不做平台後台，不做兩者之間的入口。
- 不能改佔成方案，也不能新增方案。
- 這個專案沒有佣金提現與域名的審核按鈕。新申請維持待審核。
- 收款方式只有銀行卡（示意）、雲錢包（示意）。
- 建立類按鈕寫「建立」，不寫「發布」。
