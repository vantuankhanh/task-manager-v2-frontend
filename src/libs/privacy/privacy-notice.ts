// The application's own personal data notice (FR-AUTHZ-10 and ADR-020 of
// VTK IAM): a public page at /privacy, which the IAM asks people to accept
// before it signs them in here.
//
// The version is the day the text was published, YYYY-MM-DD (".2" for a
// second change on one day). Change it together with the text, deploy, and
// only then set the same version in the IAM console: a version set first
// would ask people to accept a text they cannot read yet.
export const privacyNoticeVersion = "2026-11-22";

export const privacyNoticePath = "/privacy";

// The rights of the person, how to send a request, response times, breach
// notices, people under 16 and the contact are the same for every
// application of the same controller, so this page links to the IAM's notice
// instead of copying them (ADR-020 section 1).
export const iamPrivacyNoticeUrl = "https://auth.vantuankhanh.com/privacy";
