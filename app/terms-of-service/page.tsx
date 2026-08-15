import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Service | Mabui Receipt Organizer", description: "Terms governing your use of the Mabui Receipt Organizer free beta service." };

const sections = [
  { title: "Acceptance of These Terms", content: <><p>Welcome to Mabui Receipt Organizer, a free beta service provided by Mabui Find.</p><p>By accessing or using this service, you agree to these Terms of Service.</p><p>If you do not agree with these terms, please do not use the service.</p></> },
  { title: "Description of the Service", content: <><p>Mabui Receipt Organizer helps users:</p><ul><li>Save supported PDF, PNG, JPG, and JPEG attachments from the currently open Gmail message</li><li>Organize saved files into Year and Month folders in Google Drive</li><li>Prevent duplicate uploads based on file content</li></ul><p>The service acts only when the user opens a message and requests the save action. It does not search the Gmail inbox or run automatic background scans.</p><p>The service is currently provided as a free beta version.</p></> },
  { title: "Eligibility", content: <><p>You must have a valid Google Account and be authorized to access the Gmail and Google Drive data used with the service.</p><p>You are responsible for complying with applicable laws in your jurisdiction.</p></> },
  { title: "User Responsibilities", content: <><p>Users are responsible for:</p><ul><li>Using the service only for lawful purposes</li><li>Maintaining the security of their Google Account</li><li>Reviewing and verifying files saved by the application</li><li>Keeping original receipts and important financial records when necessary</li></ul></> },
  { title: "Prohibited Uses", content: <><p>You may not:</p><ul><li>Use the service to violate any law or regulation</li><li>Attempt to interfere with or disrupt the service</li><li>Exploit or misuse the application</li><li>Use the service in a way that harms other users or Google services</li></ul></> },
  { title: "Beta Service", content: <><p>Mabui Receipt Organizer is currently offered as a beta service.</p><p>Features may change, be interrupted, or become unavailable.</p><p>Some functions may contain bugs or unexpected behavior.</p></> },
  { title: "No Guarantee of Complete Results", content: <><p>We do not guarantee that:</p><ul><li>Every attachment format or message structure will be supported</li><li>Every attachment will be saved</li><li>Duplicate detection will always be perfect</li><li>The service will always operate without interruption</li></ul><p>The service does not automatically detect or save messages that the user does not open and process. Users should verify important documents themselves.</p></> },
  { title: "No Professional Advice", content: <><p>Mabui Receipt Organizer is an organizational tool only.</p><p>It does not provide tax, accounting, legal, or financial advice.</p><p>Users are responsible for maintaining their own financial and legal records.</p></> },
  { title: "Changes or Discontinuation", content: <p>We may modify, suspend, or discontinue the service at any time.</p> },
  { title: "Intellectual Property", content: <p>The software, design, branding, and related materials of Mabui Receipt Organizer are owned by Mabui Find unless otherwise stated.</p> },
  { title: "Disclaimer", content: <><p>The service is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind to the extent permitted by law.</p><p>We do not guarantee uninterrupted or error-free operation.</p></> },
  { title: "Limitation of Liability", content: <p>To the maximum extent permitted by applicable law, Mabui Find will not be liable for indirect, incidental, special, consequential, or punitive damages arising from use of the service.</p> },
  { title: "Termination", content: <><p>Users may stop using the service at any time and may revoke Google permissions through Google Account settings.</p><p>We may suspend access where these Terms are violated.</p></> },
  { title: "Changes to These Terms", content: <><p>These Terms may be updated from time to time.</p><p>Updates will be published on this page with a revised Effective Date.</p></> },
  { title: "Contact", content: <><p>Mabui Find</p><p><a href="mailto:yugo.k@mabuifind.com">yugo.k@mabuifind.com</a></p></> },
];

export default function TermsOfService() { return <LegalPage title="Terms of Service" effectiveDate="August 16, 2026" intro="The terms that apply when you use Mabui Receipt Organizer." sections={sections} />; }
