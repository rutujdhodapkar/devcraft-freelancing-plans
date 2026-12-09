import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, Check, Code2, FileText, Github, GraduationCap, Layers3, MessageCircle, Presentation, Rocket, ShieldCheck, Sparkles, BookOpen, HelpCircle, X, Mail, ExternalLink } from "lucide-react";
import "./styles.css";

const plans = [
  {
    name: "Student", price: "Up to ₹15,000", eyebrow: "Academic project package",
    description: "Everything students need to complete, document and confidently present an academic project.",
    featured: true,
    items: [
      "Project planning & requirement analysis", "Working web / mobile / software project",
      "Source code & database integration", "Project documentation",
      "Complete Black Book / project report", "PPT presentation deck",
      "PPT viva questions & answers", "ER / UML / flow diagrams",
      "Test cases, screenshots & results", "Installation & setup guide",
      "Demo walkthrough & viva preparation", "Deployment assistance where applicable",
      "Up to 3 revision rounds", "Project handover"
    ]
  },
  {
    name: "Starter", price: "₹15,000", eyebrow: "Project essentials",
    description: "A reliable foundation for a focused digital product or software build.",
    featured: false,
    items: [
      "Discovery & requirement mapping", "Responsive web application",
      "Frontend implementation", "Backend and database integration",
      "Core application workflows", "Clean, organized source code",
      "Technical setup documentation", "Basic functional testing",
      "Deployment assistance", "2 revision rounds", "Project handover"
    ]
  },
  {
    name: "Professional", price: "₹20,000", eyebrow: "Most balanced",
    description: "A polished application with more complete engineering, integrations and launch support.",
    featured: false,
    items: [
      "Everything in Starter", "Modern responsive UI",
      "Advanced feature development", "API and third-party integrations",
      "Authentication & role-based access", "System design & architecture",
      "Test cases & technical results", "Deployment assistance",
      "Demo walkthrough", "3 revision rounds", "Post-delivery technical support"
    ]
  },
  {
    name: "Complete", price: "₹30,000", eyebrow: "Full project package",
    description: "End-to-end delivery for larger, more involved applications and production-style requirements.",
    featured: false,
    items: [
      "Advanced feature development", "AI / ML / IoT / API integrations",
      "Production-style architecture", "Database and backend optimization",
      "Complete source code & technical documentation", "Detailed testing and QA",
      "Live deployment", "Demo walkthrough",
      "5 revision rounds", "30 days technical support"
    ]
  },
  {
    name: "Custom", price: "Let's scope it", eyebrow: "Built around your brief",
    description: "For ambitious builds, unusual requirements, multiple integrations, or projects that need a tailored plan.",
    featured: false,
    items: [
      "Custom product scope & architecture", "Custom technology stack",
      "AI / ML / deep learning systems", "Mobile & web applications",
      "IoT & hardware integrations", "APIs & third-party services",
      "Data pipelines & automation", "Deployment & handover",
      "Tailored support & revisions"
    ]
  }
];

const extras = [
  ["Product Engineering", "From idea and architecture to a working application built around real requirements.", Code2],
  ["Web & Mobile Apps", "Responsive experiences, backend systems, integrations and deployment.", Layers3],
  ["AI & Automation", "Practical AI/ML features, workflow automation and data-driven systems.", Sparkles],
  ["Launch & Handover", "Testing, deployment guidance, source code and a clear technical handover.", Rocket]
];

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Project");

  const openContact = (plan = "Project") => {
    setSelectedPlan(plan);
    setContactOpen(true);
  };

  const whatsappMessage = encodeURIComponent("Hi! I'm interested in starting a project with Works by Fennark. Plan: " + selectedPlan + ". Let's discuss the requirements.");
  const whatsappUrl = "https://wa.me/?text=" + whatsappMessage;

  return (
    <div className="app">
      <header className="nav">
        <a className="brand" href="#top"><img src="/fennark-logo.webp" alt="Works by Fennark logo" /><span>Works <b>by Fennark</b></span></a>
        <nav><a href="#plans">Plans</a><a href="#services">What we build</a><a href="#process">Process</a><a href="#faq">FAQ</a></nav>
        <button className="navCta" onClick={() => openContact()}>Start a project <ArrowRight size={15}/></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="heroGlow glowOne"/><div className="heroGlow glowTwo"/>
          <div className="heroContent">
            <div className="pill"><Sparkles size={14}/> Independent ideas. Serious execution.</div>
            <p className="heroOverline">DIGITAL PRODUCTS · ENGINEERING · CREATIVE TECHNOLOGY</p>
            <h1>Ideas deserve<br/><em>better execution.</em></h1>
            <p className="heroCopy">From student projects to ambitious digital products, Works by Fennark turns complex ideas into thoughtful, working technology — designed, built and delivered with care.</p>
            <div className="heroActions">
              <button className="primary" onClick={() => openContact()}>Start a project <ArrowRight size={17}/></button>
              <a className="secondary" href="#plans">Explore plans</a>
            </div>
            <div className="trust"><span><ShieldCheck size={15}/> Clear scope</span><span><Code2 size={15}/> Built to work</span><span><Rocket size={15}/> Ready to ship</span></div>
          </div>
          <div className="heroFoot"><span>FEN / 001</span><span>BUILDING WHAT'S NEXT</span><span>INDEPENDENT DIGITAL STUDIO</span></div>
        </section>

        <section className="section" id="plans">
          <div className="sectionHead"><div><span className="kicker">PLANS & PRICING</span><h2>Choose your starting point.</h2></div><p>Student-focused academic support sits in its own plan. Product and business builds get a separate scope — no mixed deliverables, no confusing packages.</p></div>
          <div className="plans">
            {plans.map((plan) => <article className={`plan ${plan.featured ? "featured" : ""}`} key={plan.name}>
              {plan.featured && <div className="featuredTag">STUDENT PLAN</div>}
              <div className="planTop"><span className="eyebrow">{plan.eyebrow}</span><h3>{plan.name}</h3><p>{plan.description}</p><div className="price">{plan.price}</div>{plan.name !== "Custom" && <span className="priceNote">one-time package · final quote after scope</span>}</div>
              <div className="divider"/>
              <ul>{plan.items.map(item => <li key={item}><Check size={16}/><span>{item}</span></li>)}</ul>
              <button className={plan.featured ? "planButton bright" : "planButton"} onClick={() => openContact(plan.name)}>{plan.name === "Custom" ? "Discuss your build" : "Start with this plan"} <ArrowRight size={16}/></button>
            </article>)}
          </div>
          <p className="scopeNote">All pricing is indicative. Final scope, deliverables, timeline and quotation are confirmed before work begins.</p>
        </section>

        <section className="darkBand" id="services">
          <div className="sectionHead light"><div><span className="kicker">WHAT WE BUILD</span><h2>From first sketch<br/>to shipped product.</h2></div><p>One studio for thoughtful engineering — whether you're validating an idea, completing an academic build or launching a product.</p></div>
          <div className="extras">{extras.map(([title, text, Icon]) => <div className="extra" key={title}><div className="iconBox"><Icon size={20}/></div><h3>{title}</h3><p>{text}</p></div>)}</div>
        </section>

        <section className="section process" id="process"><div className="sectionHead"><div><span className="kicker">HOW IT WORKS</span><h2>Clear thinking.<br/>Clean delivery.</h2></div></div>
          <div className="steps">{[["01","Brief","Tell us what you're trying to build, who it's for and what success looks like."],["02","Scope","We align on features, technology, deliverables, budget and timeline."],["03","Build","The work moves through defined stages with review points and transparent updates."],["04","Ship","You receive the agreed deliverables, source code and a proper handover."]].map(([num,title,text]) => <div className="step" key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        </section>

        <section className="ctaSection"><div className="ctaCard"><div><span className="kicker">LET'S MAKE IT REAL</span><h2>Have something<br/><em>worth building?</em></h2><p>Bring the rough idea. We'll help turn it into a clear plan and a real deliverable.</p></div><button className="primary" onClick={() => openContact()}>Start a project <ArrowRight size={17}/></button></div></section>

        <section className="section faq" id="faq"><div className="sectionHead"><div><span className="kicker">FAQ</span><h2>Good questions first.</h2></div></div>
          <div className="faqGrid">
            <div><HelpCircle/><h3>What kind of projects do you take?</h3><p>Web and mobile apps, backend systems, AI/ML builds, automation, integrations and student academic projects.</p></div>
            <div><HelpCircle/><h3>What's included in the Student plan?</h3><p>Academic project development, source code, Black Book, PPT, viva Q&A, diagrams, testing material and handover — scoped up to ₹15,000.</p></div>
            <div><HelpCircle/><h3>Can I request a custom technology stack?</h3><p>Yes. Share your preferred stack and requirements. We'll confirm feasibility and scope before quoting.</p></div>
            <div><HelpCircle/><h3>How do I get started?</h3><p>Click Start a project and contact us on WhatsApp or email with a short description of what you need.</p></div>
          </div>
        </section>

        <section className="finalContact" id="contact">
          <div className="contactStamp">FEN / LET'S BUILD</div>
          <span className="kicker">HAVE AN IDEA? MAKE THE FIRST MOVE.</span>
          <h2>Your next big thing<br/>starts with a message<span>.</span></h2>
          <p>Tell us what you're planning. We'll help shape the scope, map the next steps and get the build moving.</p>
          <div className="finalContactActions">
            <button className="finalAction finalActionPrimary" onClick={() => openContact()}>Start a project <ArrowRight size={22}/></button>
            <a className="finalAction" href="https://wa.me/?text=Hi%20Works%20by%20Fennark%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer"><MessageCircle size={21}/> WhatsApp us <ExternalLink size={16}/></a>
            <a className="finalAction" href="mailto:ceo@fennark.xyz?subject=Project%20Inquiry"><Mail size={21}/> Email us <ExternalLink size={16}/></a>
          </div>
          <div className="finalContactDetails"><span>WHATSAPP <b>@rutujdhodapkar</b></span><span>EMAIL <b>ceo@fennark.xyz</b></span></div>
        </section>
      </main>

      <footer><div className="footerBrand"><img src="/fennark-logo.webp" alt="Works by Fennark logo"/><strong>Works by Fennark</strong></div><p>Independent digital studio. Built with intent.</p><div className="footerLinks"><a href="mailto:ceo@fennark.xyz">ceo@fennark.xyz</a><a href="https://github.com/rutujdhodapkar" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a></div></footer>

      {contactOpen && <div className="modalBackdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setContactOpen(false); }}>
        <section className="contactModal" role="dialog" aria-modal="true" aria-labelledby="contactTitle">
          <button className="modalClose" aria-label="Close contact dialog" onClick={() => setContactOpen(false)}><X size={19}/></button>
          <img className="modalLogo" src="/fennark-logo.webp" alt="Works by Fennark"/>
          <span className="kicker">PROJECT INQUIRY · {selectedPlan.toUpperCase()}</span>
          <h2 id="contactTitle">Let's talk details.</h2>
          <p>Reach out with your idea, requirements and timeline. We'll take it from there.</p>
          <a className="contactOption whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19}/><span><b>WhatsApp</b><small>@rutujdhodapkar</small></span><ExternalLink size={16}/></a>
          <a className="contactOption" href={`mailto:ceo@fennark.xyz?subject=${encodeURIComponent("Project inquiry — " + selectedPlan)}&body=${encodeURIComponent("Hi, I'd like to discuss a project.\nPlan: " + selectedPlan + "\n\nProject details: ")}`}><Mail size={19}/><span><b>Email</b><small>ceo@fennark.xyz</small></span><ExternalLink size={16}/></a>
          <p className="modalFoot">Works by Fennark · Let's build something useful.</p>
        </section>
      </div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
