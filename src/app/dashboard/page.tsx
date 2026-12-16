import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="dashboardShell">
      <header className="dashNav"><Link className="brand" href="/">web<span>pulse</span><i>.</i></Link><Link href="/">← Back to home</Link></header>
      <section className="dashIntro"><div className="eyebrow"><span className="pulseDot" /> WORKSPACE</div><h1>Your website<br /><em>command center.</em></h1><p>The dashboard foundation is ready. Website registration and live scanning are the next development milestone.</p></section>
      <section className="dashCards"><article><small>WEBSITES</small><strong>0</strong><span>No websites added yet</span></article><article><small>SCANS COMPLETED</small><strong>0</strong><span>Your reports will appear here</span></article><article><small>PLAN</small><strong>Free</strong><span>Pro features are planned</span></article></section>
      <div className="notice"><strong>Coming next: Website onboarding</strong><p>We’ll add secure website registration, URL validation, and the first real audit workflow. No sample or fabricated scan results are shown here.</p></div>
    </main>
  );
}
