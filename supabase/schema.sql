-- Supabase 대시보드 > SQL Editor 에 이 파일 전체를 붙여넣고 Run 을 누르세요.

-- 1) 연습 기록 테이블
create table if not exists public.practices (
  id           bigint generated always as identity primary key,
  title        text not null check (char_length(title) > 0),
  composer     text not null check (char_length(composer) > 0),
  minutes      integer not null check (minutes > 0 and minutes <= 600),
  practiced_on date not null default current_date,
  status       text not null default 'started'
               check (status in ('started', 'practicing', 'done')),
  memo         text,
  created_at   timestamptz not null default now()
);

-- 2) RLS(행 단위 보안) 켜기 + 로그인 없이 누구나 읽기/쓰기 허용
--    과제용 설정입니다. 실제 서비스라면 로그인한 사용자만 쓰도록 바꿔야 합니다.
alter table public.practices enable row level security;

drop policy if exists "public read" on public.practices;
drop policy if exists "public insert" on public.practices;
drop policy if exists "public update" on public.practices;
drop policy if exists "public delete" on public.practices;

create policy "public read"   on public.practices for select using (true);
create policy "public insert" on public.practices for insert with check (true);
create policy "public update" on public.practices for update using (true) with check (true);
create policy "public delete" on public.practices for delete using (true);

-- 3) 샘플 데이터
insert into public.practices (title, composer, minutes, practiced_on, status, memo) values
  ('샤콘느 D단조 (BWV 1004)', '바흐 (부조니 편곡)', 60, current_date - 2, 'started',
   '도입부 주제. 왼손 옥타브 저음이 묻히지 않게 천천히.'),
  ('샤콘느 D단조 (BWV 1004)', '바흐 (부조니 편곡)', 45, current_date - 1, 'practicing',
   '아르페지오 변주 구간 손가락 번호 정리.'),
  ('녹턴 20번 C#단조', '쇼팽', 30, current_date, 'done',
   '전곡 연결 완료. 다음엔 녹음해서 들어보기.');
