import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = withSocial({
  title: "Website Privacy Notice – Yazid Mikail",
  description: "How this website handles personal data.",
  alternates: canonical("/privacy/"),
});

/*
 * INCOMPLETE NOTICE — must be completed against the actual deployment before launch
 * (hosting provider, mail provider, inbox, retention) and reviewed against the
 * Nigeria Data Protection Act 2023 and NDPC guidance. See docs/SOURCE_REGISTER.md S41.
 */
export default function Privacy() {
  const s = getSettings();
  return (
    <>
      <PageHero eyebrow="Privacy" title="Website privacy notice" intro="This notice explains what personal data this website collects, why, and what you can ask for." />
      <Container className="py-10 sm:py-12">
        <div className="prose-article mx-auto max-w-[78ch]">
          <p className="border-l-4 border-gold bg-white/60 p-4 text-base">
            <strong>Status:</strong> this notice describes the website as currently built. Retention periods will be
            added before launch.
          </p>

          <h2>Who is responsible</h2>
          <p>
            {s.name} is responsible for this website and for personal data sent through it.
            {s.email ? ` You can contact me at ${s.email}.` : ""}
          </p>

          <h2>What this website collects</h2>
          <ul>
            <li>
              <strong>Browsing.</strong> This website does not use advertising trackers, analytics cookies or a newsletter.
              Like any website, the hosting provider processes technical data such as IP addresses to deliver pages and
              protect the service.
            </li>
            <li>
              <strong>Article views.</strong> Each article shows roughly how many times it has been viewed. So that you are
              counted once, your browser keeps a small note of which articles it has opened. The note stays on your
              device and you can remove it by clearing this site’s data. Only the total for each article is stored, with
              nothing that identifies you.
            </li>
            <li>
              <strong>Enquiries.</strong> This website has no contact form. If you write by email or through LinkedIn,
              I receive whatever you choose to include, such as your name, email address and message.
            </li>
          </ul>

          <h2>Why, and on what basis</h2>
          <p>
            Enquiry details are used only to read and reply to your enquiry and to keep a record of the conversation.
            The basis is your request to be contacted and my legitimate interest in responding to it. Your details are
            not sold, used for marketing or added to a mailing list. Article view counts rest on my legitimate interest in
            knowing how widely an article is read.
          </p>

          <h2>Who processes it</h2>
          <p>
            Emails are received in a Google (Gmail) account and LinkedIn messages are handled by LinkedIn, under those
            providers’ own terms; both may process data outside Nigeria. The website itself is hosted by Vercel, and the
            article view totals are kept in an Upstash database.
          </p>

          <h2>How long it is kept</h2>
          <p>The retention period for enquiries will be stated here before launch.</p>

          <h2>Your rights</h2>
          <p>
            Under the Nigeria Data Protection Act 2023 you can ask to access, correct or delete your personal data, object
            to its use, or withdraw consent where consent is the basis. You can also complain to the Nigeria Data
            Protection Commission. To make a request, email me{s.email ? ` at ${s.email}` : ""}.
          </p>
        </div>
      </Container>
    </>
  );
}
