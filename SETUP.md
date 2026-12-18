# 會員制設定說明（學華語向前走）

## 這個版本做了什麼

- **免費內容**：每一區的前三則，包括課本第一冊第 1–3 課、臺灣生活前 3 則、簡易新聞前 3 則、每週時事前 3 則。這些課程直接放在網頁裡，不用登入。
- **會員專屬**：其他所有課程都不放在網頁裡，而是存在 Firebase Firestore（集合 `hy_lessons`）。只有用 Google 登入、而且 Gmail 在會員名單（集合 `hy_members`）上的人才讀得到。
- **未登入或不是會員**：課程列表會顯示 🔐 Members。點進去會看到加入會員的說明和老師的聯絡方式。
- **學員的練習進度**存在自己的裝置上。從免費變成會員，進度都會保留，不會消失。
- **會員管理頁** `admin.html`：只有管理員的 Gmail 能用。可以新增或移除會員，也可以上傳會員專屬課程。

## 老師需要做的步驟

### 1. 提供設定資料給 Claude
- 國字注音 Firebase 專案的 `firebaseConfig`：主控台 → ⚙️ 專案設定 → 一般 → 你的應用程式。
- 管理員 Gmail。
- 學員聯絡用的 Email（會顯示在加入會員頁面上，LINE ID 已經預設為 tinachang0501）。

### 2. Firebase 主控台設定
1. **Authentication → Sign-in method**：確認 **Google** 已啟用（國字注音應該已經開了）。
2. **Authentication → Settings → Authorized domains**：確認有 `tinachang0501.github.io`。
3. **Firestore Database → 規則**：
   - ⚠️ **不要整個取代**國字注音原本的規則。
   - 把 `firestore.rules.snippet` 的內容貼進原本的 `match /databases/{database}/documents { … }` 大括號裡面。
   - 把裡面的 `admin@gmail.com` 換成管理員 Gmail，再按「發布」。
   - 新的集合名稱都用 `hy_` 開頭，不會碰到國字注音的資料。

### 3. 讓付費內容真的不外流（重要）
現在的 GitHub repo 是**公開**的，裡面的舊版本和 `src/` 資料夾都有全部課文。要真正保護付費內容，需要分成兩個 repo：
- **原始碼 repo（私有）**：把現在的 repo 改名為 `mandarin-step-by-step-source`，再改成 Private。（GitHub → Settings → General → Repository name，以及最下方 Danger Zone → Change visibility。）
- **網站 repo（公開）**：另外新建一個公開的 `mandarin-step-by-step`，只放 build 出來的 `index.html` 和 `admin.html`，並開啟 GitHub Pages（main／root）。這樣網址維持不變。

之前已經公開過的內容，可能已經被別人下載或備份，這部分沒辦法收回。

### 4. 上傳會員課程、加入會員
1. 打開 `https://tinachang0501.github.io/mandarin-step-by-step/admin.html`，用管理員 Gmail 登入。
2. 選擇 `build/paid.json` 上傳（Claude 會提供這個檔案）。
3. 先把英國朋友的 Gmail 加進會員名單。**切換到會員版之前一定要先加**，不然他會只剩前三課可以用。

## 日常操作
- **新會員**：收到款項 → 進 admin.html 輸入 Gmail 和備註（付款日期、方案、到期日）→ 學員重新整理網頁就能看到全部課程。
- **到期或退出**：在 admin.html 按「移除」。
- **課程更新**：執行 `python3 build.py` 後，在 admin.html 重新上傳 `build/paid.json`。同一課會被覆蓋成新版本，不會重複。

## 檔案說明
| 檔案 | 用途 |
|---|---|
| `src/firebase-config.js` | Firebase 設定、管理員 Gmail、聯絡方式 |
| `src/members.js` | 登入、讀取會員課程 |
| `src/admin.html` | 會員管理頁原始檔 |
| `tools/split.js` | 把課程分成免費與會員專屬（免費規則：每區前 3 則） |
| `build.py` | 產生 `index.html`、`admin.html`、`build/paid.json`（`build/` 不會上傳到 GitHub） |
| `firestore.rules.snippet` | 要加進 Firestore 規則的段落 |
