import type { Metadata } from 'next'
import { LegalPage } from '@/components/shared/LegalPage'
import { getCompanyContact } from '@/lib/company'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Terms of Use',
    description: 'The terms that apply when you use this website and its website audit.',
  }
}

export default async function TermsPage() {
  const { name, email, address } = await getCompanyContact()

  return (
    <LegalPage
      title="Terms of Use"
      updated="21 December 2026"
      intro={`These terms apply when you use this website, which is operated by ${name}.`}
      sections={[
        {
          heading: 'Using this website',
          paragraphs: [
            'You may use this website to learn about our services, contact us and request a website audit. Do not misuse it, for example by trying to disrupt it, access other people’s information, or submit false details.',
          ],
        },
        {
          heading: 'Website audits',
          paragraphs: [
            'Only request an audit for a website you own or are allowed to have reviewed. Audits are automated, rely partly on third-party data, and are provided for information. They may contain errors and do not promise a particular search ranking or business result.',
          ],
        },
        {
          heading: 'Our services',
          paragraphs: [
            'Marketing and automation services are provided under a separate written agreement. If that agreement differs from this website, the agreement applies.',
          ],
        },
        {
          heading: 'Content and liability',
          paragraphs: [
            `The text, design and graphics on this website belong to ${name} or its licensors. The website is provided as is. To the extent the law allows, we are not liable for losses that come from relying on its content or from it being unavailable.`,
          ],
        },
        {
          heading: 'Governing law and contact',
          paragraphs: [
            'These terms are governed by the laws of Alberta, Canada.',
            `${name}, ${address}. Email: ${email}.`,
          ],
        },
      ]}
    />
  )
}
