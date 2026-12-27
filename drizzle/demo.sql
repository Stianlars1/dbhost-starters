CREATE TABLE public.dbhost_demo_projects (
  id uuid DEFAULT gen_random_uuid(),
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT dbhost_demo_v1 PRIMARY KEY (id)
);
