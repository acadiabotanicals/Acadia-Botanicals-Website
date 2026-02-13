import { CAMPAIGN } from '@/lib/constants';

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <div className="bg-navy py-16">
        <div className="container-campaign text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Privacy Policy
          </h1>
        </div>
      </div>

      <div className="container-campaign py-12 md:py-16 max-w-3xl">
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            Megens-Sedor for Congress (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
            the privacy of our supporters. This Privacy Policy explains how we collect, use, and
            safeguard your personal information.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            Information We Collect
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We may collect personal information that you voluntarily provide when you:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
            <li>Sign up for email updates</li>
            <li>Make a donation</li>
            <li>Volunteer or sign up to get involved</li>
            <li>RSVP to events</li>
            <li>Contact us via email or phone</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            This information may include your name, email address, mailing address, phone number,
            employer, occupation, and donation amounts.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            How We Use Your Information
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
            <li>Send campaign updates and communications</li>
            <li>Process donations and comply with FEC reporting requirements</li>
            <li>Coordinate volunteer activities and events</li>
            <li>Improve our website and outreach</li>
          </ul>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            FEC Disclosure Requirements
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Federal law requires political campaigns to report the name, mailing address, occupation,
            and employer of individuals whose contributions exceed $200 in an election cycle.
            This information is reported to the Federal Election Commission (FEC) and is publicly
            available.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            Data Security
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We take reasonable measures to protect your personal information from unauthorized access,
            disclosure, alteration, or destruction. However, no method of electronic storage or
            transmission is 100% secure.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            Third-Party Services
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We may use third-party services such as ActBlue for donation processing, Action Network
            for volunteer coordination, and Mailchimp for email communications. These services have
            their own privacy policies governing their use of your data.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            Your Rights
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            You may unsubscribe from our email communications at any time by clicking the unsubscribe
            link in any email. You may also contact us at{' '}
            <a href={`mailto:${CAMPAIGN.email}`} className="text-navy underline">
              {CAMPAIGN.email}
            </a>{' '}
            to request access to, correction of, or deletion of your personal information.
          </p>

          <h2 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            If you have questions about this Privacy Policy, please contact us at{' '}
            <a href={`mailto:${CAMPAIGN.email}`} className="text-navy underline">
              {CAMPAIGN.email}
            </a>.
          </p>

          <p className="text-gray-500 text-sm mt-12 border-t pt-6">
            Last updated: March 2025
          </p>
        </div>
      </div>
    </div>
  );
}
