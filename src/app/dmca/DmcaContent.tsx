"use client";

import Link from "@/src/components/ui/HoverPrefetchLink";
import { ContactModalTrigger } from "@/src/components/contact";
import { useStoreDetails } from "@/src/components/providers/StoreDetailsProvider";
import EnumeratedSectionHeading from "@/src/components/site/EnumeratedSectionHeading";
import TrustPageHero from "@/src/components/site/TrustPageHero";
import { resolveSupportEmail } from "@/src/lib/site/supportEmail";

export default function DmcaContent() {
  const storeDetails = useStoreDetails();
  const storeTitle = storeDetails?.title?.trim() || "KeyAway";
  const supportEmail = resolveSupportEmail(storeDetails);

  return (
    <div className="min-h-screen static-bg text-[#c6d4df]">
      <TrustPageHero
        label="Policy"
        title={
          <>
            Report <span className="text-gradient-pro">Content</span>
          </>
        }
        subtitle={<>How to notify {storeTitle} about copyright, trademark, or listing concerns.</>}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-sm border border-[#2a475e] bg-[#1b2838] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:p-8">
          <section>
            <EnumeratedSectionHeading index={1}>What to send</EnumeratedSectionHeading>
            <ul className="list-inside list-disc space-y-2 leading-relaxed">
              <li>Your contact name and email</li>
              <li>URL of the program page or content in question</li>
              <li>Description of the issue (copyright, trademark, inaccurate listing, etc.)</li>
              <li>Proof of ownership or authority to act, if applicable</li>
            </ul>
          </section>

          <section>
            <EnumeratedSectionHeading index={2}>
              Impersonation &amp; <span className="text-gradient-pro">trademark</span>
            </EnumeratedSectionHeading>
            <div className="space-y-3 leading-relaxed">
              <p>
                The official {storeTitle} service is only{" "}
                <a href="https://www.keyaway.app" className="text-[#66d9ff] underline hover:text-white">
                  keyaway.app
                </a>
                . KeyAway™ is a trademark of Mindaugas Straksys, trading as KeyAway. Sites or apps that use the KeyAway
                name,
                logo, or phrasing such as &quot;KeyAway team&quot; for a competing giveaway hub are not affiliated with
                us.
              </p>
              <p>
                To report impersonation or unauthorized use of the mark, email{" "}
                <a
                  href={`mailto:${supportEmail}?subject=${encodeURIComponent(`Impersonation / trademark — ${storeTitle}`)}`}
                  className="text-[#66d9ff] underline hover:text-white">
                  {supportEmail}
                </a>{" "}
                with subject &quot;Impersonation / trademark — {storeTitle}&quot;, and include the impersonating URL(s)
                and screenshots if you have them.
              </p>
            </div>
          </section>

          <section>
            <EnumeratedSectionHeading index={3}>How to reach us</EnumeratedSectionHeading>
            <p className="leading-relaxed">
              Email{" "}
              <a href={`mailto:${supportEmail}`} className="text-[#66d9ff] underline hover:text-white">
                {supportEmail}
              </a>{" "}
              with subject line &quot;Content report — {storeTitle}&quot; or{" "}
              <ContactModalTrigger tab="contact" className="text-[#66d9ff] underline hover:text-white">
                use the contact form
              </ContactModalTrigger>
              .
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={4}>What we may do</EnumeratedSectionHeading>
            <p className="leading-relaxed">
              After review we may update, hide, or remove listings, keys, or comments. We aim to respond to good-faith
              reports promptly. Impersonation reports help us document third-party misuse of the KeyAway mark for
              enforcement.
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={5}>Related</EnumeratedSectionHeading>
            <ul className="list-inside list-disc space-y-2 leading-relaxed">
              <li>
                <Link href="/verification-policy" className="text-[#66d9ff] underline hover:text-white">
                  Verification Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-[#66d9ff] underline hover:text-white">
                  Terms of Service (trademark section)
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
