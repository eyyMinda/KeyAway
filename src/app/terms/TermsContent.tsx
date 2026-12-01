"use client";

import { ContactModalTrigger } from "@/src/components/contact";
import { useStoreDetails } from "@/src/components/providers/StoreDetailsProvider";
import EnumeratedSectionHeading from "@/src/components/site/EnumeratedSectionHeading";
import { resolveStoreDisplayName, resolveStoreDomain, resolveStoreWebsiteHref } from "@/src/lib/site/storeIdentity";

export default function TermsContent() {
  const storeDetails = useStoreDetails();
  const storeTitle = storeDetails?.title?.trim() || "KeyAway";
  const storeDisplayName = resolveStoreDisplayName(storeDetails?.title, storeDetails?.seo?.siteUrl);
  const storeDomain = resolveStoreDomain(storeDetails?.seo?.siteUrl);
  const storeWebsiteHref = resolveStoreWebsiteHref(storeDetails?.seo?.siteUrl);

  return (
    <div className="min-h-screen static-bg text-[#c6d4df]">
      {/* Hero Section */}
      <div className="border-b border-[#2a475e] bg-[#16202d]">
        <div className="mx-auto max-w-360 px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="section-label mx-auto mb-4">Legal</div>
            <h1 className="section-title mb-4">
              Terms of <span className="text-gradient-pro">Service</span>
            </h1>
            <p className="mb-3 text-base text-[#8f98a0]">Last updated: December 1, 2026</p>
            <p className="mx-auto max-w-3xl text-[#c6d4df]">
              {storeTitle} is the service operated at{" "}
              <a href={storeWebsiteHref} className="text-[#66d9ff] underline hover:text-white">
                {storeDomain}
              </a>
              . These terms govern your use of our platform for sharing publicly available giveaway CD keys. The
              official site is only keyaway.app; other domains using the KeyAway name are not affiliated unless we say
              so in writing.
            </p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-sm border border-[#2a475e] bg-[#1b2838] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:p-8">
          <section>
            <EnumeratedSectionHeading index={1}>
              Acceptance of <span className="text-gradient-pro">Terms</span>
            </EnumeratedSectionHeading>
            <p className="leading-relaxed text-[#c6d4df]">
              By accessing and using KeyAway, you agree to comply with these Terms of Service. If you do not agree,
              please discontinue use of the website.
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={2}>
              Purpose of the <span className="text-gradient-pro">Site</span>
            </EnumeratedSectionHeading>
            <div className="space-y-4">
              <p className="leading-relaxed text-[#c6d4df]">
                {storeTitle} provides access to publicly available giveaway CD keys for selected software programs.
                These keys are released by the software distributors themselves as limited-time or version-specific
                promotional offers.
              </p>
              <div className="rounded-sm border border-[#3f6441] bg-[#1c3021] p-4">
                <p className="font-semibold text-[#9fd7a3]">
                  <strong>We do not host, distribute, or promote pirated or stolen keys.</strong>
                  <br />
                  <span className="text-[#cde9cf]">
                    {storeTitle}&apos;s role is to make legitimate giveaway keys easier to discover in one place.
                  </span>
                </p>
              </div>
            </div>
          </section>

          <section>
            <EnumeratedSectionHeading index={3}>
              Affiliate disclosure and <span className="text-gradient-pro">outbound links</span>
            </EnumeratedSectionHeading>
            <div className="space-y-4">
              <p className="leading-relaxed text-[#c6d4df]">
                {storeTitle} does <strong className="text-white">not</strong> sell software, licenses, or subscriptions
                on this website. There is no checkout on {storeDomain} - you cannot complete a purchase here.
              </p>
              <p className="leading-relaxed text-[#c6d4df]">
                Some outbound links (for example official <strong className="text-[#66d9ff]">download</strong> links,
                upgrade or Pro-license offers, or promotional banners) may be{" "}
                <strong className="text-white">affiliate links</strong>
                {
                  " arranged with software vendors or their partners. If you visit a vendor's site through such a link and make a purchase "
                }
                <em>on that vendor&apos;s site</em>
                {`, ${storeTitle} may earn a small commission from the vendor at `}
                <strong className="text-white">no extra cost to you</strong>
                {`. Prices and checkout are always controlled by the vendor, not ${storeTitle}.`}
              </p>
              <p className="leading-relaxed text-[#c6d4df]">
                {`${storeTitle} also shows `}
                <strong className="text-white">advertisements</strong>
                {
                  " from a third-party ad network, labeled “Advertisement” or “Sponsored”. Advertised products and sites are not endorsed or checked by "
                }
                {`${storeTitle}, and anything you do on them is between you and the advertiser.`}
              </p>
              <p className="text-neutral-100 leading-relaxed">
                These arrangements help support the operation of the site and keep giveaway listings and content free.
                Browsing {storeTitle} and copying publicly listed giveaway keys does not require a purchase.
              </p>
              <div className="rounded-sm border border-[#4a90c4] bg-[#1a2f45] p-4">
                <p className="text-sm leading-relaxed text-[#c6d4df]">
                  <strong className="text-[#9fc6e3]">Third-party sites:</strong>
                  {
                    " When you leave KeyAway, the vendor's terms, privacy policy, and payment processing apply. We do not control those sites."
                  }
                </p>
              </div>
            </div>
          </section>

          <section>
            <EnumeratedSectionHeading index={4}>
              User Contributions &amp; <span className="text-gradient-pro">Key Suggestions</span>
            </EnumeratedSectionHeading>
            <div className="space-y-4">
              <p className="leading-relaxed text-[#c6d4df]">Users can contribute to KeyAway by:</p>
              <ul className="ml-4 list-inside list-disc space-y-2 text-[#c6d4df]">
                <li>
                  <strong className="text-[#66d9ff]">Suggesting CD Keys:</strong> Submit new legitimate giveaway keys
                  for any software through our suggestion form
                </li>
                <li>
                  <strong className="text-[#66d9ff]">Reporting Key Status:</strong> Mark keys as working, expired, or
                  limit reached to help maintain accuracy
                </li>
                <li>
                  <strong className="text-[#66d9ff]">Program comments:</strong> Post comments on program pages using a
                  display name; {storeTitle} may moderate or remove abusive content
                </li>
              </ul>
              <div className="rounded-sm border border-[#6a5933] bg-[#352d1d] p-4">
                <p className="text-sm text-[#e3c884]">
                  <strong>By contributing, you agree:</strong>
                  <br />
                  • To only submit legitimate giveaway keys from official sources
                  <br />
                  • Not to post unlawful, offensive, or harmful content
                  <br />• That {storeDisplayName} reserves the right to moderate, verify, or remove any submission
                  <br />• That submitted keys may be published publicly after verification
                </p>
              </div>
            </div>
          </section>

          <section>
            <EnumeratedSectionHeading index={5}>
              Validity of <span className="text-gradient-pro">Keys</span>
            </EnumeratedSectionHeading>
            <p className="leading-relaxed text-[#c6d4df]">
              Giveaway keys may only work with specific versions of the software and for a limited time. We cannot
              guarantee their availability or functionality once the distributor ends the promotion.
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={6}>
              <span className="text-gradient-pro">Donations</span>
            </EnumeratedSectionHeading>
            <p className="leading-relaxed text-[#c6d4df]">
              Donations are voluntary and non-refundable. They are used solely to support the operation and hosting of
              the website.
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={7}>
              Limitation of <span className="text-gradient-pro">Liability</span>
            </EnumeratedSectionHeading>
            <p className="leading-relaxed text-[#c6d4df]">
              {storeTitle} is provided &quot;as is.&quot; We are not responsible for invalid, expired, or misused CD
              keys, nor for damages arising from the use of this website.
            </p>
          </section>

          <section>
            <EnumeratedSectionHeading index={8}>
              Trademark, brand, and <span className="text-gradient-pro">official site</span>
            </EnumeratedSectionHeading>
            <div className="space-y-4">
              <p className="leading-relaxed text-[#c6d4df]">
                <strong className="text-white">KeyAway™</strong> is a trademark of{" "}
                <strong className="text-white">Mindaugas Straksys</strong>, trading as KeyAway, who operates keyaway.app.
                Unauthorized use of the KeyAway name, logo, or branding—especially for a competing software giveaway or
                license-key directory—is prohibited.
              </p>
              <p className="leading-relaxed text-[#c6d4df]">
                The open-source codebase may be available under the MIT License. That license covers{" "}
                <strong className="text-white">source code only</strong>. It does{" "}
                <strong className="text-white">not</strong> grant rights to the KeyAway mark. Public deployments of forks
                must be <strong className="text-white">rebranded</strong> (no KeyAway product name, logo, or confusing
                domain).
              </p>
              <p className="leading-relaxed text-[#c6d4df]">
                To report impersonation or unauthorized use of the mark,{" "}
                <ContactModalTrigger
                  tab="contact"
                  className="inline cursor-pointer text-[#66d9ff] underline hover:text-white">
                  contact us
                </ContactModalTrigger>{" "}
                or use the{" "}
                <a href="/dmca" className="text-[#66d9ff] underline hover:text-white">
                  report content
                </a>{" "}
                page.
              </p>
            </div>
          </section>

          <section>
            <EnumeratedSectionHeading index={9}>
              Contact &amp; <span className="text-gradient-pro">Questions</span>
            </EnumeratedSectionHeading>
            <p className="leading-relaxed text-[#c6d4df]">
              If you have any questions about these Terms of Service or need to report an issue, please{" "}
              <ContactModalTrigger
                tab="contact"
                className="inline cursor-pointer text-[#66d9ff] underline hover:text-white">
                contact us
              </ContactModalTrigger>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
