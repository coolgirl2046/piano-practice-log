// Supabase 접속 객체를 "딱 한 번" 만들어서 앱 전체가 같이 쓰도록 하는 파일
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 환경변수가 빠졌을 때 앱이 하얗게 죽지 않고, 화면에 이유를 보여줄 수 있게 표시해 둔다
export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null
