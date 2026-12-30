const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** 두 값이 모두 있어야 DB를 쓴다. 없으면 샘플 지문과 브라우저 저장소로 동작한다. */
export const supabaseConfig = url && anonKey ? { url, anonKey } : null;
