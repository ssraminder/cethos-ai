import { SITE_URL } from '@/lib/site'

type AuditJob = 'run-free' | 'run-comprehensive'

// Long enough for the request to leave this function, short enough not to hold up the visitor
const HANDOFF_MS = 2000

/**
 * Start an audit job in its own function invocation.
 * A fetch that is not awaited can be dropped when a serverless function
 * returns, so wait briefly for the request to be handed over. The job itself
 * keeps running after this returns.
 */
export async function dispatchAudit(job: AuditJob, auditRequestId: string): Promise<void> {
  const request = fetch(`${SITE_URL}/api/audit/${job}?id=${encodeURIComponent(auditRequestId)}`, {
    method: 'POST',
    headers: { 'X-Internal-Secret': process.env.INTERNAL_API_SECRET ?? '' },
  })
    .then((res) => {
      if (!res.ok) console.error(`Audit job ${job} returned ${res.status}`)
    })
    .catch((err) => console.error(`Audit job ${job} could not be started:`, err))

  await Promise.race([request, new Promise((resolve) => setTimeout(resolve, HANDOFF_MS))])
}
