// Firestore와 직접 대화하는 함수들만 모아 둔 곳 (화면 코드와 분리)
// 페이지와 훅은 이 함수들만 부르므로, 저장소를 바꿔도 이 파일만 고치면 된다
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocsFromServer,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from './firebase'

const COLLECTION = 'practices'

function ensureDb() {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase 환경변수(VITE_FIREBASE_...)가 설정되지 않았습니다.')
  }
  return db
}

// 쓰기 요청은 네트워크가 끊기면 응답 없이 계속 기다린다.
// 10초 안에 응답이 없으면 시간 초과 안내를 던져, 폼이 "저장 중…"에 멈추지 않게 한다.
// (요청 자체는 Firestore가 보관했다가 연결이 돌아오면 늦게 반영될 수 있다)
const TIMEOUT_MS = 10000
function withTimeout(promise) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('10초 안에 서버 응답을 확인하지 못했습니다. 목록에서 반영 여부를 확인한 뒤 다시 시도하세요.')), TIMEOUT_MS),
    ),
  ])
}

// Firestore 문서 → 화면에서 쓰기 좋은 평범한 객체 { id, title, ... }
function toPractice(snapshot) {
  const { createdAt, ...data } = snapshot.data()
  return { id: snapshot.id, ...data, createdAtMs: createdAt?.toMillis?.() ?? 0 }
}

export async function fetchPractices() {
  // getDocs는 서버에 닿지 못하면 빈 캐시를 돌려줘 "기록 없음"처럼 보인다.
  // FromServer 버전은 서버에서 못 받으면 오류를 던지므로 ErrorState가 제대로 뜬다.
  const snap = await getDocsFromServer(collection(ensureDb(), COLLECTION))
  // 최신 날짜 먼저, 같은 날짜면 나중에 만든 것 먼저
  return snap.docs
    .map(toPractice)
    .sort(
      (a, b) =>
        b.practiced_on.localeCompare(a.practiced_on) || b.createdAtMs - a.createdAtMs,
    )
}

export async function fetchPractice(id) {
  const snap = await getDocFromServer(doc(ensureDb(), COLLECTION, id))
  return snap.exists() ? toPractice(snap) : null // 없으면 null
}

export async function createPractice(values) {
  const ref = await withTimeout(
    addDoc(collection(ensureDb(), COLLECTION), {
      ...values,
      createdAt: serverTimestamp(),
    }),
  )
  return { id: ref.id, ...values }
}

export async function updatePractice(id, values) {
  await withTimeout(updateDoc(doc(ensureDb(), COLLECTION, id), values))
  return { id, ...values }
}

export async function deletePractice(id) {
  await withTimeout(deleteDoc(doc(ensureDb(), COLLECTION, id)))
}
