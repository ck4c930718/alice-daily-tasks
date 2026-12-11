// 共享後端設定（Supabase）
// 依照 README 的步驟建立 Supabase 專案後，把下面兩個值填上：
//   SUPABASE_URL：Supabase 專案的 Project URL（例如 https://xxxx.supabase.co）
//   SUPABASE_ANON_KEY：anon public key（這把鑰匙本來就是公開用的，可以放在公開的 repo 裡）
// 注意：絕對不要把 service_role key 填在這裡。
// 兩個值都留空時，網站會以「本機預覽模式」運作，資料只存在自己的瀏覽器裡。
//
// AI 人物回覆（選用，設定方式看 README「選用：AI 人物回覆」）：
//   AI_REPLY_ENDPOINT：Supabase Edge Function 的網址
//     （例如 https://xxxx.supabase.co/functions/v1/character-reply）
//   留空時，完成任務會使用內建的人物台詞，不會呼叫 AI。
//   注意：絕對不要把 Gemini API key 或任何 AI 金鑰填在這裡，
//   金鑰只能放在 Supabase Edge Function 的 Secrets 裡。
window.ALICE_CONFIG = {
  SUPABASE_URL: "https://ehnjroaizoegibmhahfw.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_45zvaqMpIH8mxrFRufqKSw_SYU3VeHC",
  AI_REPLY_ENDPOINT: "https://ehnjroaizoegibmhahfw.supabase.co/functions/v1/character-reply",
  // 推播通知（Web Push）：VAPID 公鑰本來就是公開用的，可以放在這裡；
  // VAPID 私鑰只能放在 Supabase Edge Function 的 Secrets，絕對不要填在這裡。
  VAPID_PUBLIC_KEY: "BPJGSDnMQvkbHT8z__lVZdP-DKKjFv1puiVUra9QhqqCTDfbc3o04_Piae_8KThNiQ03CYsV2faUYxkO5RelgJw",
  SEND_PUSH_ENDPOINT: "https://ehnjroaizoegibmhahfw.supabase.co/functions/v1/send-push"
};
