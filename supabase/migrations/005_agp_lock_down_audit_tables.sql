-- The audit tables hold names, emails, phone numbers, IP addresses and one-time
-- codes. With row level security off, anyone with the public anon key can read
-- and change them. The site only uses them through the service role, which
-- bypasses row level security, so no policies are needed.
ALTER TABLE agp_audit_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE agp_audit_otps ENABLE ROW LEVEL SECURITY;

-- These policies were meant for the service role but apply to everyone, so the
-- public could rewrite page titles, descriptions and structured data. The edge
-- functions write with the service role and do not need them.
DROP POLICY IF EXISTS "Service write" ON agp_seo_config;
DROP POLICY IF EXISTS "Service write deploys" ON agp_deploy_log;
