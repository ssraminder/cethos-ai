import type { Metadata } from 'next'
import { LegalPage } from '@/components/shared/LegalPage'
import { getCompanyContact } from '@/lib/company'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Privacy Policy',
    description: 'What information we collect through this website, how we use it, and how to have it corrected or deleted.',
  }
}

export default async function PrivacyPage() {
  const { name, email, address } = await getCompanyContact()

  return (
    <LegalPage
      title="Privacy Policy"
      updated="21 December 2026"
      intro={`This policy explains what ${name} collects through this website, why we collect it, and the choices you have.`}
      sections={[
        {
          heading: 'What we collect',
          paragraphs: [
            'Contact form: your name, email address, company, the service and budget you select, your preferred language, and your message.',
            'Website audit: your name, email address, website address, and, if you give them, your company, phone number and country. We also record your IP address to limit repeated requests, and store the results of the audit.',
            'We keep a cookie that remembers your language choice. Our hosting provider keeps standard server logs, such as IP address, browser type and pages requested.',
          ],
        },
        {
          heading: 'How we use it',
          paragraphs: [
            'We use this information to reply to you, prepare and send the audit you asked for, follow up about our services, and keep the website secure. We do not sell it.',
          ],
        },
        {
          heading: 'Who processes it for us',
          paragraphs: [
            'We use service providers for website hosting, database storage, email delivery, payments and AI-assisted analysis. If you buy a paid report, the payment provider handles your card details and we do not see or store them. Audits also send the website address you submit to third-party website analysis services.',
            'Some of these providers operate outside your province or country, so your information may be processed there.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            `You can ask to see, correct or delete your information, or stop hearing from us, by writing to ${email}. You can also clear the language cookie in your browser at any time.`,
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [`${name}, ${address}. Email: ${email}.`],
        },
      ]}
    />
  )
}
