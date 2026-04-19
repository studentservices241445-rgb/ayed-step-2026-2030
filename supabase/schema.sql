create table if not exists profiles (
  id uuid references auth.users primary key,
  full_name text,
  phone text,
  telegram_id bigint,
  created_at timestamp default now()
);

create table if not exists courses (
  id serial primary key,
  slug text unique,
  title text,
  description text,
  price decimal,
  duration_hours int,
  level text,
  image_url text,
  featured boolean default false,
  syllabus jsonb,
  created_at timestamp default now()
);

create table if not exists enrollments (
  id serial primary key,
  user_id uuid references profiles(id),
  course_id int references courses(id),
  purchase_date timestamp default now(),
  status text,
  expires_at timestamp
);

create table if not exists payments (
  id serial primary key,
  user_id uuid references profiles(id),
  amount decimal,
  method text,
  status text,
  receipt_url text,
  admin_approved boolean default false,
  invoice_pdf_url text,
  created_at timestamp default now()
);

create table if not exists quiz_questions (
  id serial primary key,
  section text,
  question_text text,
  options jsonb,
  correct_answer text,
  explanation text
);

create table if not exists quiz_results (
  id serial primary key,
  user_id uuid references profiles(id),
  total_score int,
  sections_score jsonb,
  recommendations text,
  created_at timestamp default now()
);
