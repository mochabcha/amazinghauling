import type { Metadata } from 'next'
import { SitePolicy } from '@/components/templates/SitePolicy'

export const metadata: Metadata = {
  title: 'Website Terms and Cookies',
  description: 'How Amazing Hauling of North Florida uses cookies and optional website analytics.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <SitePolicy title="Website Terms & Cookies">
      <h2>Using this website</h2>
      <p>This website is a resource for learning about our material hauling services, service areas, projects and opportunities to work with us. A quote request is an inquiry, not a confirmed booking or agreement for services.</p>
      <h2 id="cookies">Cookies and analytics</h2>
      <p>We use a first-party cookie named <strong>site_analytics_v1</strong> to remember your analytics preference for up to 180 days. The preference is separate from permission to record interactions. After 15 seconds of inactivity while the notice is visible, the notice closes and only basic page counts begin for the current tab. This timeout choice is stored as <strong>site_counts_v1</strong> in session storage. It does not set an accepted consent cookie or permit conversion events, heatmaps or replays.</p>
      <p>If you choose Accept, we may collect optional website analytics using our self-hosted Umami system. We use the following measurements to make the website easier to use:</p>
      <ul>
        <li><strong>Traffic and navigation:</strong> page visits and interactions, including how visitors find services and navigate to the quote request page.</li>
        <li><strong>Conversion goals:</strong> phone link taps and successful quote requests, without the submitted form content.</li>
        <li><strong>Heatmaps:</strong> aggregate click and scroll patterns that help reveal where visitors interact or stop reading.</li>
        <li><strong>Session replays:</strong> a sample of short, text-masked recordings (up to two minutes) on selected public pages. We exclude form content and private views from these recordings.</li>
      </ul>
      <h2>Manage your choice</h2>
      <p>Choose Reject to stop page counts and optional analytics. You can continue using the site. Reopen <a href="/#cookie-settings">Cookie settings</a> on our homepage to change your choice. These measurements respect Do Not Track and Global Privacy Control signals.</p>
      <p>Read our <a href="/privacy">privacy notice</a> for information about quote requests, work applications and website data.</p>
    </SitePolicy>
  )
}
