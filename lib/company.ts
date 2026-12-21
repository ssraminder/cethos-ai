import { createClient } from '@supabase/supabase-js'

interface CompanyContact {
  name: string
  email: string
  address: string
}

/** Company name and contact details for server-rendered text, from agp_company_info. */
export async function getCompanyContact(): Promise<CompanyContact> {
  const fallback = {
    name: 'Ascelo AI',
    email: 'info@ascelo.ai',
    address: '421, 7th Ave SW, Floor 30, Calgary, AB, T2P 4K9, Canada',
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return fallback

  const { data } = await createClient(url, key)
    .from('agp_company_info')
    .select('agency_name, email, address_line1, address_line2, city, state, postal_code, country')
    .single()
  if (!data) return fallback

  const address = [data.address_line1, data.address_line2, data.city, data.state, data.postal_code, data.country]
    .filter(Boolean)
    .join(', ')
  return {
    name: data.agency_name ?? fallback.name,
    email: data.email ?? fallback.email,
    address: address || fallback.address,
  }
}
