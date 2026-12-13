// Firestore와 직접 대화하는 함수들만 모아 둔 곳 (화면 코드와 분리)
// 페이지와 훅은 이 함수들만 부르므로, 저장소를 바꿔도 이 파일만 고치면 된다
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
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

// Firestore 문서 → 화면에서 쓰기 좋은 평범한 객체 { id, title, ... }
function toPractice(snapshot) {
  const { createdAt, ...data } = snapshot.data()
  return { id: snapshot.id, ...data, createdAtMs: createdAt?.toMillis?.() ?? 0 }
}

export async function fetchPractices() {
  const snap = await getDocs(collection(ensureDb(), COLLECTION))
  // 최신 날짜 먼저, 같은 날짜면 나중에 만든 것 먼저
  return snap.docs
    .map(toPractice)
    .sort(
      (a, b) =>
        b.practiced_on.localeCompare(a.practiced_on) || b.createdAtMs - a.createdAtMs,
    )
}

export async function fetchPractice(id) {
  const snap = await getDoc(doc(ensureDb(), COLLECTION, id))
  return snap.exists() ? toPractice(snap) : null // 없으면 null
}

export async function createPractice(values) {
  const ref = await addDoc(collection(ensureDb(), COLLECTION), {
    ...values,
    createdAt: serverTimestamp(),
  })
  return { id: ref.id, ...values }
}

export async function updatePractice(id, values) {
  await updateDoc(doc(ensureDb(), COLLECTION, id), values)
  return { id, ...values }
}

export async function deletePractice(id) {
  await deleteDoc(doc(ensureDb(), COLLECTION, id))
}
