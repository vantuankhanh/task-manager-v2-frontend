import { Link, useSearchParams } from "react-router-dom";
import {
  PrivacyNoticeLanguage,
  privacyNoticeContentByLanguage,
} from "@/components/pages/privacy/privacy-notice-content";
import {
  iamPrivacyNoticeUrl,
  privacyNoticeVersion,
} from "@/libs/privacy/privacy-notice";

// The public personal data notice of the application (FR-AUTHZ-10 and
// ADR-020 of VTK IAM): no sign-in needed, because the IAM links here before
// it lets anyone in. Vietnamese and English; ?lang=vi or ?lang=en picks one,
// otherwise the browser's languages decide.
const isPrivacyNoticeLanguage = (value: string | null): value is PrivacyNoticeLanguage =>
  value === "vi" || value === "en";

const browserPrefersVietnamese = () =>
  typeof navigator !== "undefined" &&
  (navigator.languages ?? [navigator.language]).some((language) =>
    language.toLowerCase().startsWith("vi"),
  );

const PrivacyNotice = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedLanguage = searchParams.get("lang");
  const language: PrivacyNoticeLanguage = isPrivacyNoticeLanguage(requestedLanguage)
    ? requestedLanguage
    : browserPrefersVietnamese()
      ? "vi"
      : "en";
  const otherLanguage: PrivacyNoticeLanguage = language === "vi" ? "en" : "vi";
  const content = privacyNoticeContentByLanguage[language];

  return (
    <main lang={language} className="min-h-screen bg-white px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{content.title}</h1>
            <p className="mt-2 text-gray-500">
              {content.versionLabel} {privacyNoticeVersion}
            </p>
          </div>
          <button
            type="button"
            className="rounded-sm border border-blue-600 px-3 py-1 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            onClick={() => setSearchParams({ lang: otherLanguage }, { replace: true })}
          >
            {content.otherLanguageLabel}
          </button>
        </div>

        <p className="mt-6 text-gray-700">{content.introduction}</p>

        <section
          aria-labelledby="privacy-summary"
          className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5"
        >
          <h2 id="privacy-summary" className="text-xl font-bold text-gray-900">
            {content.summaryHeading}
          </h2>
          <dl className="mt-3 flex flex-col gap-2">
            {content.summaryLines.map((summaryLine) => (
              <div key={summaryLine.label}>
                <dt className="inline font-semibold text-gray-900">{summaryLine.label}: </dt>
                <dd className="inline text-gray-700">{summaryLine.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {content.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id} className="mt-8">
            <h2 id={section.id} className="text-xl font-bold text-gray-900">
              {section.heading}
            </h2>
            {section.items && (
              <ul className="mt-3 list-disc pl-6 text-gray-700">
                {section.items.map((item) => (
                  <li key={item} className="mt-2">
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-gray-700">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section aria-labelledby="privacy-shared" className="mt-8">
          <h2 id="privacy-shared" className="text-xl font-bold text-gray-900">
            {content.sharedPartsHeading}
          </h2>
          <p className="mt-3 text-gray-700">{content.sharedPartsText}</p>
          <p className="mt-3">
            <a
              className="font-semibold text-blue-600 underline"
              href={language === "en" ? `${iamPrivacyNoticeUrl}?lang=en` : iamPrivacyNoticeUrl}
            >
              {content.iamNoticeLinkLabel}
            </a>
          </p>
        </section>

        <p className="mt-10 border-t border-gray-200 pt-4">
          <Link className="text-blue-600 underline" to="/">
            {content.backToApplicationLabel}
          </Link>
        </p>
      </div>
    </main>
  );
};

export default PrivacyNotice;
