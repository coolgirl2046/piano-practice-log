// Firebase 접속 객체를 "딱 한 번" 만들어서 앱 전체가 같이 쓰도록 하는 파일
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// 환경변수가 빠졌을 때 앱이 하얗게 죽지 않고, 화면에 이유를 보여줄 수 있게 표시해 둔다
export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId)

export const db = isFirebaseConfigured ? getFirestore(initializeApp(config)) : null
