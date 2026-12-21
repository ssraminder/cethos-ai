'use server'

import { createClient } from '@supabase/supabase-js'
import { getResend } from '@/lib/resend'
import type { ContactSubmission } from '@/lib/types'

export type ContactResult = { ok: true } | { ok: false }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null
  return value.trim().slice(0, maxLength) || null
}

export async function submitContactForm(input: ContactSubmission): Promise<ContactResult> {
  const name = clean(input?.name, 200)
  const email = clean(input?.email, 320)
  if (!name || !email || !EMAIL_PATTERN.test(email)) return { ok: false }

  const submission = {
    name,
    email,
    company: clean(input.company, 200),
    service_interest: clean(input.service_interest, 200),
    budget_range: clean(input.budget_range, 200),
    message: clean(input.message, 5000),
    preferred_language: clean(input.preferred_language, 100) ?? 'English',
    status: 'new',
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    console.error('Contact form: Supabase is not configured')
    return { ok: false }
  }

  const supabase = createClient(url, key)
  try {
    const { error } = await supabase.from('agp_contact_submissions').insert(submission)
    if (error) throw error
  } catch (err) {
    console.error('Contact form: could not save submission', err)
    return { ok: false }
  }

  // The submission is already saved, so a failed notification must not fail the form.
  try {
    const { data: company } = await supabase.from('agp_company_info').select('email').single()
    const { error } = await getResend().emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'Ascelo AI <noreply@ascelo.ai>',
      to: company?.email ?? 'info@ascelo.ai',
      replyTo: email,
      subject: `New website enquiry from ${name.replace(/\s+/g, ' ')}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${submission.company ?? '-'}`,
        `Service: ${submission.service_interest ?? '-'}`,
        `Budget: ${submission.budget_range ?? '-'}`,
        `Preferred language: ${submission.preferred_language}`,
        '',
        submission.message ?? '(no message)',
      ].join('\n'),
    })
    if (error) throw error
  } catch (err) {
    console.error('Contact form: saved, but the notification email failed', err)
  }

  return { ok: true }
}
