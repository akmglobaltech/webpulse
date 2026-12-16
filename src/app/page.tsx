import Link from "next/link";

const features = [
  { number: "01", title: "Technical SEO", text: "Find crawlability, metadata, indexing, and site-structure issues." },
  { number: "02", title: "Security & SSL", text: "Review HTTPS configuration and essential website security signals." },
  { number: "03", title: "Performance", text: "Understand the technical factors that influence user experience." },
  { number: "04", title: "Reports & monitoring", text: "Keep a history of audits and track changes over time." }
];

export default function HomePage() {
  return (
    <main className="shell">
      <nav className="nav">
        <Link className="brand" href="/">web<span>pulse</span><i>.</i></Link>
        <div className="navLinks"><a href="#features">Features</a><a href="#how">How it works</a><Link className="navCta" href="/dashboard">Open dashboard ↗</Link></div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span className="pulseDot" /> WEBSITE INTELLIGENCE, SIMPLIFIED</div>
        <h1>Make your website<br /><em>work smarter.</em></h1>
        <p className="lead">A clearer view of your website’s SEO, performance, and security — all in one pulse.</p>
        <div className="heroActions"><Link className="primaryButton" href="/dashboard">Explore dashboard <span>→</span></Link><a className="textButton" href="#features">Discover features ↓</a></div>
        <div className="preview">
          <div className="previewTop"><div className="windowDots"><b /><b /><b /></div><span>WEBPULSE / OVERVIEW</span><span className="live">● SYSTEM READY</span></div>
          <div className="previewBody">
            <div><small>YOUR WEBSITE HEALTH</small><div className="score">—<sup>/100</sup></div><p>Run your first audit to see your score.</p></div>
            <div className="previewStats"><div><small>SEO CHECKS</small><strong>Ready</strong></div><div><small>SECURITY</small><strong>Ready</strong></div><div><small>PERFORMANCE</small><strong>Ready</strong></div></div>
          </div>
          <div className="previewFoot"><span>Connect a website to begin</span><span>FREE PLAN · PRO COMING SOON</span></div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="sectionIntro"><div className="eyebrow">THE TOOLKIT</div><h2>Everything important.<br /><em>One clear picture.</em></h2></div>
        <div className="featureGrid">{features.map((feature) => <article className="feature" key={feature.number}><span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p><b>↗</b></article>)}</div>
      </section>
      <section id="how" className="bottomCta"><div><div className="eyebrow">YOUR NEXT STEP</div><h2>Start with a clearer<br /><em>picture of your site.</em></h2></div><Link className="primaryButton" href="/dashboard">Go to dashboard →</Link></section>
      <footer><Link className="brand" href="/">web<span>pulse</span><i>.</i></Link><span>Website intelligence for a better web.</span><span>© {new Date().getFullYear()} WEBPULSE</span></footer>
    </main>
  );
}
