CREATE TABLE public.coating_enquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 vehicle text NOT NULL,
 message text NOT NULL,
 conversation jsonb NOT NULL DEFAULT '[]'::jsonb,
 notification_sent boolean NOT NULL DEFAULT false,
 trap text NOT NULL DEFAULT ''
);
REVOKE ALL ON public.coating_enquiries FROM anon, authenticated;
GRANT ALL ON public.coating_enquiries TO service_role;
ALTER TABLE public.coating_enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX coating_enquiries_created_at_idx ON public.coating_enquiries(created_at DESC);