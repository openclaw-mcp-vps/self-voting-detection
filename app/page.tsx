export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Platform Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Fake Engagement &amp;<br />Vote Manipulation
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A powerful API that analyzes behavioral patterns, IP addresses, device fingerprints, and temporal voting data to catch coordinated manipulation — in real time.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $49/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant API access after payment.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">&#128270;</div>
            <h3 className="font-semibold text-white mb-1">Behavioral Analysis</h3>
            <p className="text-sm text-[#8b949e]">Detects suspicious voting bursts, timing anomalies, and coordinated account clusters.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">&#127760;</div>
            <h3 className="font-semibold text-white mb-1">IP &amp; Device Fingerprinting</h3>
            <p className="text-sm text-[#8b949e]">Cross-references IPs, VPNs, and device fingerprints to surface sock puppet networks.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">&#9889;</div>
            <h3 className="font-semibold text-white mb-1">Real-Time Webhooks</h3>
            <p className="text-sm text-[#8b949e]">Instant alerts and ML-scored risk reports delivered to your platform via webhooks.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$49<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to protect your platform</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Up to 500,000 API calls/month</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> ML-powered manipulation scoring</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> IP, VPN &amp; device fingerprint checks</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Real-time webhook alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Dashboard &amp; audit logs</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Email support</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Start Protecting Your Platform
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">No contracts. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the detection API work?</h3>
            <p className="text-sm text-[#8b949e]">You send vote or engagement events to our REST API. We analyze IP addresses, device fingerprints, account age, and temporal patterns using ML models to return a risk score and detailed flags within milliseconds.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What platforms is this compatible with?</h3>
            <p className="text-sm text-[#8b949e]">Any platform with a voting, rating, or engagement system — forums, marketplaces, review sites, social networks, and more. Our REST API integrates in minutes with any backend language or framework.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is there a free trial?</h3>
            <p className="text-sm text-[#8b949e]">We offer a 7-day money-back guarantee. If you are not satisfied with the results, contact us within 7 days of your first payment for a full refund — no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Self-Voting Detection. All rights reserved.
      </footer>
    </main>
  );
}
