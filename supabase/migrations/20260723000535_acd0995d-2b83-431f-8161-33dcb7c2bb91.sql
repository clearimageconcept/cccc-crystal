
ALTER TABLE public.waitlist
  ADD COLUMN IF NOT EXISTS phone text,
  ADD COLUMN IF NOT EXISTS early_tester boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS demo_requested boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS demo_requested_at timestamptz,
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'waitlist',
  ADD COLUMN IF NOT EXISTS joined_at timestamptz NOT NULL DEFAULT now();
