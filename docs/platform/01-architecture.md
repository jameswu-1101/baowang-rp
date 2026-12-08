# 平台後台架構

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
| `/members` | 會員管理 |
| `/finance` | 資金管理 |
| `/operations` | 運營管理 |
| `/products` | 產品管理 |
| `/agents` | 代理管理 |
| `/support` | 客服管理 |
| `/reports` | 報表 |
| `/system` | 系統管理 |

未登入打開上述任一頁，導回 `/login`。登入頁文案是「登入後進入平台後台。」不要寫成可選擇其他後台。

帳號只有一組：`superadmin` / `test1234`。帳號比對前去掉前後空白，密碼必須完全一致。失敗顯示「帳號或密碼錯誤」。成功後把 `superadmin` 寫入 `localStorage` 鍵 `baowang-platform-auth`。其餘帳號都不能登入。

分頁用網址 `?tab=`。切換分頁時以 `replace` 更新查詢字串。沒有 tab 時，該路徑的第一個子項視為選取。

## 目錄

```
src/
  App.tsx
  auth.ts
  main.tsx
  state.ts          記憶體資料、金額、日誌
  nav.ts
  pageTab.ts
  period.ts         基準日 2026-11-23
  csv.ts
  ui.tsx            狀態標籤、頁首說明、盈虧顏色
  layout/Shell.tsx
  pages/Login.tsx
  pages/Dashboard.tsx
  pages/Members.tsx
  pages/Finance.tsx
  pages/Ops.tsx
  pages/Products.tsx
  pages/Agents.tsx
  pages/Support.tsx
  pages/Reports.tsx
  pages/System.tsx
```

## 狀態

用一份模組層級的反應式物件當資料庫。寫入物件屬性就會重新渲染。不要把整個資料庫放進 `useMemo` 的依賴。

重新整理後登入狀態保留，資料庫回到程式裡的初始值。資料庫不要寫進 `localStorage`。

## 殼層

左右分欄。左側深色選單寬 232px，標題「曜博包網」，副標「平台後台」。右側頂欄顯示目前頁名、「RP 示意」與「平台營運 · demo.ops」。

側欄與頂欄都不要放「切換到代理後台」或「返回入口」。

站點設定若被標成維護，頂欄下方出現警告：「站點目前設為維護中。這是系統管理裡的示意開關，只會出現在這個後台。」

每個頁面頂部有三層：標題、灰色說明、藍色驗收提示。

## 身份與環境

- 幣別人民幣，前綴 `¥`，`zh-Hant`，兩位小數。
- 時區 `Asia/Taipei`，畫面時間 `YYYY-MM-DD HH:mm`。
- 報表的「今天」固定是 `2026-11-23`。
- 操作日誌的操作者是 `demo.ops`，IP 是 `10.8.0.12`。

## 明確不做

- 不做前台，不做代理後台，不做兩者之間的入口。
- 不新增第七個 VIP 等級。
- 不提供佔成方案的新增。
- 風控規則只標示與開關，不自動凍結、扣點或拒單。
- 支付通道只有虛構名稱。
- 建立類按鈕寫「建立」，不寫「發布」。
- 不接真實支付、賽事或客服系統。
