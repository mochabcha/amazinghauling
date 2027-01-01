import type { Metadata } from 'next'
import { SitePolicy } from '@/components/templates/SitePolicy'

export const metadata: Metadata = {
  title: 'Website Privacy',
  description: 'Information about quote requests, work applications, and analytics on the Amazing Hauling website.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <SitePolicy title="Website Privacy">
      <h2>Information you submit</h2>
      <p>When you request a quote, the site receives the contact and project details you enter so our team can follow up. A work application can include your contact details, qualifications, work history and vehicle information. These submissions are saved for our team to review and notification emails are used to alert the team.</p>
      <p>The submission system also records an IP address and browser user-agent, and uses information about recent submissions to help prevent repeated or unwanted requests. The form submission process is separate from optional website analytics.</p>
      <h2>Website analytics</h2>
      <p>After 15 seconds of inactivity while the cookie notice is visible, the site begins basic page counts for the current tab only. If you affirmatively Accept, optional measurements also help us understand navigation, successful quote requests, phone link usage, and overall interaction with our site. Reject stops both basic counts and optional measurements. They use our self-hosted Umami system. Short, text-masked replays are sampled only on selected public pages following an affirmative Accept choice; form contents and private views are excluded.</p>
      <p>To learn what we measure and how to change your preference, see <a href="/terms#cookies">Cookies and analytics</a>. Your analytics choice does not prevent you from requesting a quote or contacting us.</p>
      <h2>Questions</h2>
      <p>For questions about information you have submitted through this site, contact Amazing Hauling of North Florida through the <a href="/contact">contact page</a>.</p>
    </SitePolicy>
  )
}
