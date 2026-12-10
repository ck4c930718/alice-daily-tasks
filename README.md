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

- 在「今日任務」寫下任務，勾選完成可獲得 1 次抽卡機會，
  隨機一位仙境人物也會依人設回應你（例如完成「買奶粉」，
  瘋帽子可能會大笑問奶粉泡奶茶好不好喝）。
  未設定 AI 時使用內建人物台詞；設定 AI 後改由 AI 生成，見下方選用章節。
- 在「抽卡」翻開隨機人物卡（普通／稀有／傳說），重複的卡會累積張數。
- 「卡牌圖鑑」看收集進度；「故事書」集齊特定組合就能解鎖章節閱讀。
- 未完成的任務會留到明天，已完成的會在換日（台北時間）後自動封存。

---

## 選用：AI 人物回覆（已移除）

> 人物回覆功能已依需求移除：完成任務後不再跳出回覆卡、不再呼叫 AI 端點。以下保留原設定說明供參考，`character-replies.js` 與後端函式檔案保留未刪。

不設定也能玩：完成任務時會使用網站內建的人物台詞（依人物個性與
任務關鍵字組成，不是 AI 生成）。想讓回覆更貼近任務內容、每次都不一樣，
可以再接上 AI。做法是把 Gemini API key 放在 Supabase 的後端函式裡，
網站只呼叫那個函式，金鑰不會出現在網站或 GitHub 上。

1. 到 <https://aistudio.google.com> 用 Google 帳號登入，
   點 **Get API key** 建立一組 Gemini API key，先複製下來。
   免費額度與價格以 Google 公布為準，超過額度可能收費或被限流，
   建議在 Google Cloud 設定用量上限或預算提醒。
2. 回到 Supabase 專案，左側選單點 **Edge Functions**，
   點 **Deploy a new function**（或 **Create function**），
   名稱輸入 `character-reply`。
3. 把這個 repo 裡 `supabase/functions/character-reply/index.ts`
   的全部內容複製貼進編輯器，取代原本的範例程式。
4. 確認 **Verify JWT**（或 Enforce JWT verification）保持開啟，
   然後點 **Deploy** 部署。網站會帶著 anon key 呼叫，
   所以開啟 JWT 驗證仍然可以正常使用。
5. 在 Edge Functions 頁面找到 **Secrets**（管理密鑰），
   新增一筆：名稱 `GEMINI_API_KEY`，值貼上第 1 步的 Gemini API key。
   （選用）也可以加 `GEMINI_MODEL` 指定模型，不加預設用 `gemini-3.5-flash-lite`。
6. 複製這個函式的網址，長得像
   `https://xxxx.supabase.co/functions/v1/character-reply`。
7. 回到 GitHub 打開 `config.js`，把網址填進 `AI_REPLY_ENDPOINT`
   的引號裡，按 **Commit changes**。
8. 打開網站完成一項任務，人物回覆右上角會標示「AI 生成」，
   就代表設定成功。如果顯示「仙境台詞」，代表 AI 呼叫失敗、
   自動退回內建台詞，網站其他功能不受影響。

注意：

- **絕對不要**把 Gemini API key 填進 `config.js` 或任何 GitHub 檔案，
  它只能放在 Supabase Secrets 裡。
- 這個函式網址是公開的，anon key 也是公開的，
  理論上知道網址的人都能呼叫它、消耗你的 Gemini 額度。
  函式已限制只能生成人物回覆，但仍建議在 Google 那邊
  設定 API key 用途限制與用量上限；發現異常用量就換一組新 key。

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
| `character-replies.js` | 人物人設與內建備援台詞（未設定 AI 時使用） |
| `config.js` | Supabase 連線設定（填 Project URL 與 anon key；AI 端點網址也填這裡） |
| `setup.sql` | Supabase 資料表與函式，貼到 SQL Editor 執行一次 |
| `supabase/functions/character-reply/index.ts` | 選用的 AI 人物回覆後端函式，部署到 Supabase Edge Functions |
| `.nojekyll` | 讓 GitHub Pages 直接提供靜態檔案 |
