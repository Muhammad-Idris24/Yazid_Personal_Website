import type { Metadata } from "next";
import { getSettings } from "@/lib/content";
import { canonical, withSocial } from "@/lib/site";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = withSocial({
  title: "Website Privacy Notice — Yazid Mikail",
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
      <Container className="py-14 sm:py-16">
        <div className="prose-article mx-auto max-w-[78ch]">
          <p className="border-l-4 border-gold bg-white/60 p-4 text-base">
            <strong>Status:</strong> this notice describes the website as currently built. It will be updated with the
            hosting and email providers and retention periods before the enquiry form opens.
          </p>

          <h2>Who is responsible</h2>
          <p>
            {s.name} is responsible for this website and for personal data sent through it.
            {s.email ? ` You can contact me at ${s.email}.` : " Contact details will be published here before the enquiry form opens."}
          </p>

          <h2>What this website collects</h2>
          <ul>
            <li>
              <strong>Browsing.</strong> This website does not use advertising trackers, analytics cookies or a newsletter.
              Like any website, the hosting provider processes technical data such as IP addresses to deliver pages and
              protect the service.
            </li>
            <li>
              <strong>Enquiries.</strong> When the enquiry form is open, it collects your name, email address, enquiry
              category, optional organisation and your message. It does not accept attachments.
            </li>
          </ul>

          <h2>Why, and on what basis</h2>
          <p>
            Enquiry details are used only to read and reply to your enquiry and to keep a record of the conversation.
            The basis is your request to be contacted and my legitimate interest in responding to it. Your details are
            not sold, used for marketing or added to a mailing list.
          </p>

          <h2>Who processes it</h2>
          <p>
            Providers for hosting and email delivery will be named here before the enquiry form opens, including whether
            data is processed outside Nigeria and the safeguards that apply.
          </p>

          <h2>How long it is kept</h2>
          <p>The retention period for enquiries will be stated here before the enquiry form opens.</p>

          <h2>Your rights</h2>
          <p>
            Under the Nigeria Data Protection Act 2023 you can ask to access, correct or delete your personal data, object
            to its use, or withdraw consent where consent is the basis. You can also complain to the Nigeria Data
            Protection Commission. To make a request, use the contact page and choose “Other”.
          </p>
        </div>
      </Container>
    </>
  );
}
