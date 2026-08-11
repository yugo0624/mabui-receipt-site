import { Icon } from "@/components/Icons";

const features = [
  { icon: "search" as const, title: "Find Receipt Emails", text: "Search Gmail for receipt and invoice emails." },
  { icon: "file" as const, title: "Save Attachments", text: "Save supported PDF, PNG, JPG, and JPEG attachments directly to Google Drive." },
  { icon: "folder" as const, title: "Automatic Organization", text: "Organize saved files into Year / Month folders." },
  { icon: "calendar" as const, title: "Manual & Weekly Scans", text: "Run a scan manually or enable weekly automatic scans." },
  { icon: "copy" as const, title: "Duplicate Prevention", text: "Avoid saving the same attachment multiple times." },
];

const permissions = [
  { icon: "gmail" as const, title: "Gmail Read-only", text: "Used only to find receipt and invoice emails and read supported attachments.", note: "Mabui Receipt Organizer does not send, delete, edit, archive, or mark your emails as read." },
  { icon: "drive" as const, title: "Google Drive File Access", text: "Used to create and manage the files and folders used by Mabui Receipt Organizer.", note: "The application is not designed to freely browse or modify unrelated files in your Google Drive." },
  { icon: "clock" as const, title: "Apps Script Trigger Permission", text: "Used to perform weekly automatic scans when you are not actively using the application.", note: "You can stop scheduled scans or revoke access at any time." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="container hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> Free Beta by Mabui Find</div>
          <h1>Mabui Receipt<br /><span>Organizer</span></h1>
          <p className="hero-lead">Organize your Gmail receipts into Google Drive automatically.</p>
          <p className="hero-copy">A simple tool that finds receipt and invoice attachments in Gmail and organizes them into your Google Drive.</p>
          <a className="primary-button" href="https://script.google.com/macros/s/AKfycbxeAminTL78ShCX96Tr2nu3qv5TO-f557RzW_NWe4tUcgi5ps_tWE3S58_t8dPmTddEkw/exec">Open Receipt Organizer <span aria-hidden="true">→</span></a>
          <p className="hero-note">Your files stay in your Google account.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="features-heading">
        <div className="container">
          <div className="section-heading"><p className="kicker">Features</p><h2 id="features-heading">Everything you need.<br /><span>Nothing you don&apos;t.</span></h2></div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="card feature-card" key={feature.title}>
                <div className="icon-box"><Icon name={feature.icon} /></div>
                <h3>{feature.title}</h3><p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how-section" aria-labelledby="how-heading">
        <div className="container">
          <div className="section-heading centered"><p className="kicker">How it works</p><h2 id="how-heading">From inbox to organized<br /><span>in three simple steps.</span></h2></div>
          <ol className="steps">
            <li><span className="step-number">01</span><h3>Connect Google</h3><p>Allow the required Google permissions.</p></li>
            <li><span className="step-number">02</span><h3>Scan Gmail</h3><p>Run a manual scan or enable weekly automatic scanning.</p></li>
            <li><span className="step-number">03</span><h3>Organize Receipts</h3><p>Supported attachments are saved into organized folders in your Google Drive.</p></li>
          </ol>
        </div>
      </section>

      <section className="section permissions-section" aria-labelledby="permissions-heading">
        <div className="container permissions-layout">
          <div className="permissions-intro">
            <p className="kicker light">Google permissions</p>
            <h2 id="permissions-heading">Clear access.<br />Clear purpose.</h2>
            <p>We request only the Google permissions needed to find and organize your receipts.</p>
            <a href="/privacy-policy">Read our Privacy Policy <span aria-hidden="true">→</span></a>
          </div>
          <div className="permission-list">
            {permissions.map((permission) => (
              <article className="permission-card" key={permission.title}>
                <div className="permission-title"><div className="icon-box dark"><Icon name={permission.icon} /></div><h3>{permission.title}</h3></div>
                <p>{permission.text}</p><p className="permission-note">{permission.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="privacy-heading">
        <div className="container privacy-block">
          <div><p className="kicker">Privacy</p><h2 id="privacy-heading">Your data remains yours.</h2><p>Your Google data stays within your Google account whenever possible. Receipt attachments are saved directly to your own Google Drive.</p></div>
          <ul className="check-list">
            <li>We do not sell Google user data.</li>
            <li>Google user data is not used for advertising.</li>
            <li>Email contents and attachments are not stored in an external application database.</li>
          </ul>
        </div>
      </section>

      <section className="section beta-section">
        <div className="container beta-card">
          <div><p className="kicker">Free Beta</p><h2>Simple receipt organization,<br />available to try.</h2><p>Mabui Receipt Organizer is currently provided as a free beta service. Features may change and occasional errors or interruptions may occur.</p></div>
          <a className="secondary-button" href="https://script.google.com/macros/s/AKfycbxeAminTL78ShCX96Tr2nu3qv5TO-f557RzW_NWe4tUcgi5ps_tWE3S58_t8dPmTddEkw/exec">Open Receipt Organizer <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="container contact-inner"><div><p className="kicker">Contact</p><h2 id="contact-heading">Questions? We&apos;re here.</h2></div><div><p>Mabui Find</p><a href="mailto:yugo.k@mabuifind.com">yugo.k@mabuifind.com <span aria-hidden="true">↗</span></a></div></div>
      </section>
    </>
  );
}
