export default function AboutPage() {
  return (
    <section className="prose">
      <h1 className="page-title">소개</h1>
      <p>
        음악을 전공하고 AI를 공부하는 과정에서, 피아노 연습을 꾸준히 기록하기 위해 만든 작은 React 앱입니다.
        곡별로 연습 시간과 진도(시작 → 연습 중 → 완성)를 남기고, 총 연습 시간을 확인할 수 있어요.
      </p>
      <h2 className="section-title">사용한 기술</h2>
      <ul>
        <li>React + Vite</li>
        <li>React Router (페이지 이동)</li>
        <li>Firebase Firestore (데이터 저장)</li>
        <li>Vercel (배포)</li>
      </ul>
      <p className="muted">
        포트폴리오: <a href="https://coolgirl2046.github.io" target="_blank" rel="noreferrer">From Music to AI</a>
      </p>
    </section>
  )
}
