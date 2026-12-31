import DemoForm from './components/DemoForm';

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="wrap nav-in">
          <a href="#top" className="logo">
            <svg className="mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="1.5" y="1.5" width="21" height="21" rx="6" stroke="#015464" strokeWidth="1.7" />
              <path d="M8 7v10M8 12l6-5M8 12l5 5" stroke="#BE9A45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <b>
              kase<span>line</span>
            </b>
          </a>
          <div className="nav-links">
            <a href="#problem">The problem</a>
            <a href="#how">How it works</a>
            <a href="#who">Who it&apos;s for</a>
            <a href="#demo">Contact</a>
          </div>
          <a href="#demo" className="nav-cta">Book a demo</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Governed case management</span>
            <h1 className="hero-h">
              Every request
              <br />
              finds its <span className="em">thread.</span>
            </h1>
            <p className="hero-sub">
              Support arrives as noise — WhatsApp, calls, emails, walk-ins. Kaseline turns that tangle into structured
              cases: routed to the right hands, tracked to the second, on the record for good.
            </p>
            <div className="hero-cta-row">
              <a href="#demo" className="btn-primary">Book a 20-min demo</a>
              <a href="#how" className="btn-ghost">See how it works &rarr;</a>
            </div>
            <div className="hero-trust">
              <span>Government agencies</span><span className="sep" />
              <span>Banks &amp; fintechs</span><span className="sep" />
              <span>Multi-site enterprises</span>
            </div>
          </div>

          <div className="hero-art" aria-label="A tangle of support channels resolving into ordered cases">
            <span className="hero-chaos-tag">the noise</span>
            <span className="hero-order-tag">the record</span>
            <svg viewBox="0 0 520 480" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <linearGradient id="thr" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#AEBFBC" />
                  <stop offset=".55" stopColor="#015464" />
                  <stop offset="1" stopColor="#2E8E86" />
                </linearGradient>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stopColor="#2E8E86" stopOpacity=".4" />
                  <stop offset="1" stopColor="#2E8E86" stopOpacity="0" />
                </radialGradient>
                <filter id="soft"><feGaussianBlur stdDeviation="3" /></filter>
              </defs>

              <g filter="url(#soft)" opacity=".7" stroke="#BFCECB" fill="none" strokeWidth="2.4" strokeLinecap="round">
                <path d="M40 120 C120 60,60 200,140 150 S80 250,160 210 S70 320,150 290" />
                <path d="M55 90 C150 110,70 170,150 180 S90 270,170 250 S80 350,165 330" />
                <path d="M35 180 C130 150,80 240,160 230 S110 300,180 280" />
                <path d="M60 240 C140 210,90 300,170 300 S120 360,185 345" />
                <path d="M45 300 C130 280,100 350,180 355" />
              </g>
              <g opacity=".9">
                <circle cx="58" cy="108" r="8" fill="#D6E0DD" /><circle cx="92" cy="168" r="7" fill="#D6E0DD" />
                <circle cx="66" cy="232" r="9" fill="#D6E0DD" /><circle cx="104" cy="292" r="7" fill="#D6E0DD" />
                <circle cx="78" cy="340" r="6" fill="#D6E0DD" /><circle cx="120" cy="128" r="6" fill="#D6E0DD" />
              </g>

              <g fill="none" stroke="url(#thr)" strokeWidth="2.8" strokeLinecap="round">
                <path d="M150 150 C240 150,230 236,330 236" />
                <path d="M160 210 C250 210,250 240,330 240" />
                <path d="M150 290 C250 290,250 244,330 244" />
                <path d="M165 330 C260 330,255 248,330 248" />
              </g>

              <circle cx="330" cy="242" r="26" fill="url(#glow)" />
              <path d="M330 242 L420 242" stroke="#015464" strokeWidth="3.4" strokeLinecap="round" />
              <circle cx="330" cy="242" r="6.5" fill="#2E8E86" />

              <g>
                <rect x="398" y="92" width="112" height="74" rx="11" fill="#FFFFFF" stroke="#015464" strokeOpacity=".3" />
                <rect x="398" y="204" width="112" height="74" rx="11" fill="#FFFFFF" stroke="#2E8E86" strokeOpacity=".75" />
                <rect x="398" y="316" width="112" height="74" rx="11" fill="#FFFFFF" stroke="#015464" strokeOpacity=".3" />
                <g stroke="#CBD7D4" strokeWidth="3" strokeLinecap="round">
                  <path d="M410 112 h40" /><path d="M410 126 h62" /><path d="M410 140 h50" />
                  <path d="M410 336 h40" /><path d="M410 350 h62" /><path d="M410 364 h50" />
                </g>
                <g stroke="#2E8E86" strokeWidth="3" strokeLinecap="round">
                  <path d="M410 224 h40" /><path d="M410 238 h62" /><path d="M410 252 h50" />
                </g>
                <circle cx="498" cy="104" r="4" fill="#BE9A45" />
                <circle cx="498" cy="216" r="4" fill="#2E8E86" />
                <circle cx="498" cy="328" r="4" fill="#015464" />
              </g>
            </svg>

            <div className="float-card" style={{ right: '-6%', top: '40%', width: 190 }}>
              <div className="fc-top"><span className="fc-id">KSL-0847</span><span className="fc-badge">Routed</span></div>
              <div className="fc-title">Network outage — Branch 3</div>
              <div className="fc-meta">Owner: M. Okonkwo · SLA 6h</div>
            </div>
          </div>
        </div>
      </header>

      {/* STATS */}
      <section className="stats">
        <div className="wrap stats-grid">
          <div className="stat"><div className="n">100<span>%</span></div><div className="l">of cases carry an ID &amp; audit trail</div></div>
          <div className="stat"><div className="n">&lt;60<span>s</span></div><div className="l">from any channel to a routed case</div></div>
          <div className="stat"><div className="n">Web<span> + </span>WA</div><div className="l">dual-channel intake, one system</div></div>
          <div className="stat"><div className="n">Multi<span>·</span></div><div className="l">tenant — isolated per organisation</div></div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="sec" id="problem">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag"><span className="dot" />The problem</span>
            <h2 className="sec-h">When every channel is the channel, <span className="em">nothing is on the record.</span></h2>
            <p className="sec-lead">Requests scatter across the tools your teams already live in. Each one feels harmless. Together they are a system with no owner, no memory, and no way to prove what happened.</p>
          </div>

          <div className="noise-wall">
            <div className="noise-cloud">
              <span className="noise-chip big">&quot;Who&apos;s handling this?&quot;</span>
              <span className="noise-chip">forwarded email</span>
              <span className="noise-chip hot">BVN in a group chat</span>
              <span className="noise-chip big">missed call</span>
              <span className="noise-chip">&quot;any update?&quot;</span>
              <span className="noise-chip">voice note</span>
              <span className="noise-chip hot">former staff still in the group</span>
              <span className="noise-chip big">walk-in request</span>
              <span className="noise-chip">screenshot</span>
              <span className="noise-chip">&quot;resend please&quot;</span>
              <span className="noise-chip hot">no case ID</span>
              <span className="noise-chip big">&quot;it&apos;s urgent&quot;</span>
              <span className="noise-chip">another thread</span>
            </div>
            <div className="noise-foot">
              <span className="noise-arrow">Kaseline pulls one thread</span>
              <span>&mdash; and the whole tangle comes into order.</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="sec sec--paper" id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag"><span className="dot" />How it works</span>
            <h2 className="sec-h">Three moves. <span className="em">Every case accounted for.</span></h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="tag">Web &amp; WhatsApp</span>
              <div className="step-n">1</div>
              <h3>Submit</h3>
              <p>Staff raise a case the way they already work — a private WhatsApp bot or the web portal. A guided intake captures what matters and returns a unique Case ID in seconds.</p>
            </div>
            <div className="step">
              <span className="tag">Automatic</span>
              <div className="step-n">2</div>
              <h3>Route</h3>
              <p>Kaseline sends each case to the right team, starts the SLA clock, and notifies the owner — with full context attached. No manual triage, no forwarding.</p>
            </div>
            <div className="step">
              <span className="tag">On the record</span>
              <div className="step-n">3</div>
              <h3>Resolve</h3>
              <p>Teams resolve, escalate or note — every action timestamped in an audit trail. The requester is updated automatically. Leadership sees it all, live.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag"><span className="dot" />What you get</span>
            <h2 className="sec-h">Control that <span className="em">shows its working.</span></h2>
          </div>
          <div className="split">
            <div className="bens">
              <div className="ben"><div className="bn">01</div><div><h4>Meet teams where they are</h4><p>The channel stays familiar — WhatsApp or web. The structure happens behind the scenes. No new habit to force, no adoption fight.</p></div></div>
              <div className="ben"><div className="bn">02</div><div><h4>Need-to-know by design</h4><p>Each person sees only their own cases and data. Sensitive records stop living in a group of 190 people — and former staff lose the keys.</p></div></div>
              <div className="ben"><div className="bn">03</div><div><h4>An answer for every audit</h4><p>Who accessed what, when, and why — timestamped and exportable. When a regulator or board asks, Kaseline has already kept the receipt.</p></div></div>
              <div className="ben"><div className="bn">04</div><div><h4>Leadership sees the whole floor</h4><p>Open cases, SLA health, escalations and workload across every site — one live view, no report to chase.</p></div></div>
            </div>

            <div className="proof-art" aria-label="Kaseline leadership dashboard">
              <div className="pa-top"><span className="pa-ttl">Operations · all sites</span><span className="pa-live">Live</span></div>
              <div className="pa-kpis">
                <div className="pa-kpi"><div className="v teal">142</div><div className="k">Open cases</div></div>
                <div className="pa-kpi"><div className="v">88%</div><div className="k">SLA on track</div></div>
                <div className="pa-kpi"><div className="v gold">11</div><div className="k">Escalated</div></div>
              </div>
              <div className="pa-bars">
                <div className="pa-bar" style={{ height: '58%' }} /><div className="pa-bar" style={{ height: '82%' }} />
                <div className="pa-bar" style={{ height: '70%' }} /><div className="pa-bar" style={{ height: '94%' }} />
                <div className="pa-bar" style={{ height: '64%' }} /><div className="pa-bar" style={{ height: '78%' }} />
                <div className="pa-bar" style={{ height: '50%' }} />
              </div>
              <div className="pa-rows">
                <div className="pa-row"><span>KSL-0847 · Network — Branch 3</span><span className="pill ok">On track</span></div>
                <div className="pa-row"><span>KSL-0831 · Access — HQ</span><span className="pill warn">Escalated</span></div>
                <div className="pa-row"><span>KSL-0822 · Billing query</span><span className="pill ok">On track</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO */}
      <section className="sec sec--paper" id="who">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag"><span className="dot" />Who it&apos;s for</span>
            <h2 className="sec-h">Built for any organisation with <span className="em">distributed teams and something to lose</span> when a request goes missing.</h2>
          </div>
          <div className="sectors">
            {['Government agencies', 'Commercial banks', 'Fintechs', 'Telcos & utilities', 'Hospitals & HMOs', 'Insurance & pensions', 'Regulators', 'Multi-site enterprises'].map((s) => (
              <div className="sector" key={s}><span className="sm" />{s}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="demo">
        <div className="wrap">
          <div className="cta-card">
            <div className="cta-left">
              <h2>See your noise <span className="em">become a thread.</span></h2>
              <p>Twenty minutes on a live Kaseline instance, configured for your sector — web portal, WhatsApp bot, routing, and the leadership view. No obligation.</p>
              <div className="cta-checks">
                <div className="cta-check"><span className="tk">&#10003;</span><span>Live demo on a real Kaseline environment</span></div>
                <div className="cta-check"><span className="tk">&#10003;</span><span>Web and WhatsApp channels both shown</span></div>
                <div className="cta-check"><span className="tk">&#10003;</span><span>Tailored to how your organisation is structured</span></div>
              </div>
            </div>
            <div className="cta-form">
              <DemoForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap foot-in">
          <div className="foot-brand"><b>kaseline</b> — structure the way support works. · A product of Moolah Integrated Tech</div>
          <div className="foot-links">
            <a href="#how">How it works</a><a href="#who">Who it&apos;s for</a>
            <a href="mailto:hello@kaseline.com">hello@kaseline.com</a>
          </div>
        </div>
      </footer>
    </>
  );
}
