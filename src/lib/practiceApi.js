// Supabase와 직접 대화하는 함수들만 모아 둔 곳 (화면 코드와 분리)
import { supabase, isSupabaseConfigured } from './supabase'

const TABLE = 'practices'

function ensureClient() {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다.',
    )
  }
  return supabase
}

// Supabase는 실패해도 throw 하지 않고 { error } 를 돌려주므로, 여기서 throw로 바꿔 준다
function unwrap({ data, error }) {
  if (error) throw new Error(error.message)
  return data
}

export async function fetchPractices() {
  const res = await ensureClient()
    .from(TABLE)
    .select('*')
    .order('practiced_on', { ascending: false })
    .order('id', { ascending: false })
  return unwrap(res)
}

export async function fetchPractice(id) {
  const res = await ensureClient().from(TABLE).select('*').eq('id', id).maybeSingle()
  return unwrap(res) // 없으면 null
}

export async function createPractice(values) {
  const res = await ensureClient().from(TABLE).insert(values).select().single()
  return unwrap(res)
}

export async function updatePractice(id, values) {
  const res = await ensureClient().from(TABLE).update(values).eq('id', id).select().single()
  return unwrap(res)
}

export async function deletePractice(id) {
  const res = await ensureClient().from(TABLE).delete().eq('id', id)
  unwrap(res)
}
