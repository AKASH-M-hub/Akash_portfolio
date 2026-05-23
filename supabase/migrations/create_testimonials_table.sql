-- Create testimonials table
create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  company text not null,
  content text not null,
  rating integer default 5 check (rating >= 1 and rating <= 5),
  avatar text,
  approved boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable RLS if needed
alter table public.testimonials enable row level security;

-- Create policies for public read access to approved testimonials
create policy "Anyone can view approved testimonials"
  on public.testimonials for select
  using (approved = true);

-- Create policy to allow anyone to insert new testimonials
create policy "Anyone can insert testimonials"
  on public.testimonials for insert
  with check (true);

-- Create policy for admins to manage all testimonials
create policy "Enable all access for admins"
  on public.testimonials
  using (true)
  with check (true);

-- Create indexes for better performance
create index if not exists testimonials_approved_idx on public.testimonials(approved);
create index if not exists testimonials_created_at_idx on public.testimonials(created_at desc);
