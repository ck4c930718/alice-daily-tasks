# 愛麗絲的每日任務清單（兩人共享版）

愛麗絲夢遊仙境風格的每日任務清單網站。兩個人輸入相同的**房間代碼＋密碼**，
就能共用同一份任務與卡牌收藏：完成任務抽人物卡，集齊組合解鎖故事章節。

- 網站本體放在 GitHub Pages（免費）。
- 共享資料放在 Supabase（免費方案）。
- 不需要各自註冊帳號，只要記住房間代碼與密碼。

---

## 第一次設定（只要做一次）

### 第一步：建立 Supabase 專案

1. 打開 <https://supabase.com>，點右上角 **Start your project**。
2. 選擇 **Continue with GitHub**，用你的 GitHub 帳號登入並授權。
3. 登入後點 **New project**（新專案）。
4. 專案名稱隨意，例如 `alice-daily-tasks`；資料庫密碼隨意設定一組並記下來
   （這個密碼之後用不到，只是建立專案時必填）。
5. Region（地區）選離台灣近的，例如 Singapore 或 Tokyo，然後點
   **Create new project**，等它跑完（約一兩分鐘）。

### 第二步：建立資料表

1. 在 Supabase 專案頁面左側選單點 **SQL Editor**。
2. 點 **New query**（或直接在編輯區裡）。
3. 打開這個 repo 裡的 `setup.sql`，把**全部內容**複製貼上。
4. 按右下角的 **Run**。看到成功訊息就完成了，這一步只需要做一次。

### 第三步：把 Supabase 資訊填進 config.js

1. 回到 Supabase 專案頁面，點左下角齒輪 **Project Settings**，再點 **API**。
2. 你會看到兩個值：
   - **Project URL**（長得像 `https://xxxx.supabase.co`）
   - **anon public** key（一長串文字）
3. 回到 GitHub 的 repo，打開 `config.js`，點右上角鉛筆圖示編輯，
   把兩個值分別填進 `SUPABASE_URL` 和 `SUPABASE_ANON_KEY` 的引號裡，例如：

   ```js
   window.ALICE_CONFIG = {
     SUPABASE_URL: "https://xxxx.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOi....（你複製的那一長串）"
   };
   ```

4. 按 **Commit changes** 儲存。

> 注意：只能填 **anon public** key，絕對不要把 **service_role** key 填進來，
> 也不要把 service_role key 分享給任何人。

### 第四步：開啟 GitHub Pages

1. 在 GitHub repo 頁面點上方的 **Settings**。
2. 左側選單點 **Pages**。
3. 在 **Build and deployment** 的 Source 選 **Deploy from a branch**。
4. Branch 選 **main**，資料夾選 **/ (root)**，按 **Save**。
5. 等一兩分鐘，重新整理這個頁面，上方會出現網站網址，
   長得像 `https://你的帳號.github.io/alice-daily-tasks/`。

把這個網址傳給對方，兩個人就可以開始用了。

---

## 兩個人怎麼一起用

1. 其中一個人先打開網站，輸入自己想好的**房間代碼**（例如 `alice-tea-party`）
   和**房間密碼**（至少 8 個字元），按「建立新房間」。
2. 把房間代碼與密碼告訴對方。
3. 對方打開同一個網站，輸入相同的代碼與密碼，按「加入房間」。
4. 之後兩個人看到的就是同一份任務清單與卡牌收藏，
   一個人做的變更，另一邊幾秒內會自動更新。

玩法：

- 在「今日任務」寫下任務，勾選完成可獲得 1 次抽卡機會。
- 在「抽卡」翻開隨機人物卡（普通／稀有／傳說），重複的卡會累積張數。
- 「卡牌圖鑑」看收集進度；「故事書」集齊特定組合就能解鎖章節閱讀。
- 未完成的任務會留到明天，已完成的會在換日（台北時間）後自動封存。

---

## 安全說明

- 知道房間代碼＋密碼的人就能進入房間、修改任務與收藏，
  所以請用一組**夠長、不要與其他帳號相同**的密碼，也不要公開分享。
- 密碼在瀏覽器裡會先雜湊才送出，資料庫裡不存明文密碼。
- repo 是公開的，但裡面沒有任何秘密：`config.js` 裡的 anon key
  本來就是設計給公開前端使用的，資料表本身有權限保護，
  沒有正確的房間代碼與密碼就讀不到任何房間資料。
- 唯一絕對不能公開的是 Supabase 的 **service_role** key，它不在這個專案裡，
  也不要把它加進來。

---

## 本機預覽

如果 `config.js` 裡的兩個值是空的，網站會以「本機預覽模式」運作：
可以建立本機房間、玩任務與抽卡，但資料只存在自己瀏覽器的 localStorage，
無法與另一人同步，畫面上方也會出現提醒。

想在自己電腦上預覽，可以在專案資料夾執行：

```bash
python3 -m http.server 8000
```

然後打開 <http://localhost:8000>。

---

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 網站頁面 |
| `styles.css` | 童話風格樣式 |
| `app.js` | 任務、抽卡、圖鑑、故事與同步邏輯 |
| `config.js` | Supabase 連線設定（填 Project URL 與 anon key） |
| `setup.sql` | Supabase 資料表與函式，貼到 SQL Editor 執行一次 |
| `.nojekyll` | 讓 GitHub Pages 直接提供靜態檔案 |
