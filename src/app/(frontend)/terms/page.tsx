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
      <p>We use a first-party cookie named <strong>site_analytics_v1</strong> to remember your analytics preference for up to 180 days. The preference is separate from permission to record interactions. Choose Dismiss for basic visit counts only, or Accept for additional interaction measurements. Dismiss does not grant permission for goal events, heatmaps or session replays. Both choices are remembered for up to 180 days. The notice does not make a choice on your behalf.</p>
      <p>If you choose Accept, we may collect optional website analytics using our self-hosted Umami system. We use the following measurements to make the website easier to use:</p>
      <ul>
        <li><strong>Traffic and navigation:</strong> page visits and interactions, including how visitors find services and navigate to the quote request page.</li>
        <li><strong>Conversion goals:</strong> phone link taps and successful quote requests, without the submitted form content.</li>
        <li><strong>Heatmaps:</strong> aggregate click and scroll patterns that help reveal where visitors interact or stop reading.</li>
        <li><strong>Session replays:</strong> a sample of short, text-masked recordings (up to two minutes) on selected public pages. We exclude form content and private views from these recordings.</li>
      </ul>
      <h2>Manage your choice</h2>
      <p>You can continue using the site regardless of your choice. Reopen <a href="/#cookie-settings">Cookie settings</a> on our homepage at any time to select Dismiss for basic counts only, opt out of counts, or Accept optional interaction measurements. These measurements respect Do Not Track and Global Privacy Control signals.</p>
      <p>Read our <a href="/privacy">privacy notice</a> for information about quote requests, work applications and website data.</p>
    </SitePolicy>
  )
}
