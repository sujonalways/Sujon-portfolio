import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Award,
  BriefcaseBusiness, Check, Code2, Copy, Database, Download, ExternalLink, Facebook,
  Github, GraduationCap, Globe2, Layers3, Lightbulb, Linkedin, Mail, Menu,
  Monitor, Palette, Smartphone, Sparkles, Wrench, X, ZoomIn, ZoomOut
} from "lucide-react";

// EDIT YOUR CONTENT HERE. Replace empty URLs and placeholder project data with real details.
const profile = {
  name: "Md. Sujon Uddin",
  role: "Frontend Web Developer",
  email: "sujonalways01@gmail.com", // Replace with your real email.
  whatsapp: "8801333189745", // Replace with your WhatsApp number (Bangladesh: 8801XXXXXXXXX, no + or leading 0).
  location: "Bangladesh",
  github: "https://github.com/sujonalways",
  linkedin: "https://www.linkedin.com/in/sujonalways",
  facebook: "https://www.facebook.com/mr.sujon.vai.2025"
};

const projects = [
  { title: "Ecobazar", description: "EcoBazar is a responsive e-commerce website where users can browse products, manage wishlists, and add items to their shopping cart.", stack: [ "JavaScript", "Bootstrap","jQuery"], image: "images/1.jpeg", live: "https://sujonalways.github.io/JavaScript-project-Ecobazar/", code: "https://github.com/sujonalways/JavaScript-project-Ecobazar.git" },
  { title: "Ashikur", description: "Ashikur is a responsive personal portfolio website showcasing my frontend development skills, projects, and professional journey.", stack: ["HTML", "CSS", "Bootstrap"], image: "images/2.png", live: "https://sujonalways.github.io/Ashikur-project/index.html", code: "https://github.com/sujonalways/Ashikur-project.git" },
  { title: "Project Three", description: "Showcase a practical experiment, learning project, or client project when available.", stack: ["PHP", "MySQL"], image: "", live: "", code: "" },
];

const skillGroups = [
  { title: "Frontend", icon: Code2, color: "blue", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS", "React"] },
  { title: "Backend", icon: Layers3, color: "violet", items: ["PHP", "Laravel"] },
  { title: "Database", icon: Database, color: "teal", items: ["MySQL", "Database Design", "CRUD Operations"] },
  { title: "Tools", icon: Wrench, color: "purple", items: ["Git", "GitHub", "VS Code"] }
];

const services = [
  { icon: Globe2, title: "Website Development", text: "Building modern, functional, and user-friendly websites tailored to your business needs." },
  { icon: Monitor, title: "Responsive Web Design", text: "Creating responsive website layouts that work smoothly across desktops, tablets, and mobile devices." },
  { icon: Palette, title: "Landing Page Design", text: "Designing clean and engaging landing pages that present your products and services professionally." },
  { icon: Wrench, title: "Website Customization", text: "Customizing existing website layouts, improving user interfaces, and fixing frontend issues." }
];

const certificates = [
  {
    id: "nsda-web-design-level-3",
    image: "images/nsda-certificate.jpg",
    imageAlt: "Original National Skills Certificate for Web Design and Development for Freelancing, Level 3",
    name: "National Skills Certificate",
    title: "Web Design and Development for Freelancing",
    organization: "National Skills Development Authority (NSDA)",
    level: "Level 3",
    framework: "Bangladesh National Qualification Framework (BNQF)",
    institute: "Creative IT Institute",
    description: "Completed professional training and assessment in Web Design and Development for Freelancing, covering essential technical and workplace skills.",
    competencies: [
      { name: "Communication with Clients", type: "workplace" },
      { name: "Workplace Interaction in English", type: "workplace" },
      { name: "Ethical Standards in ICT Workplace", type: "workplace" },
      { name: "Creating and Editing Websites using HTML", type: "technical" },
      { name: "Designing Styles with CSS and CSS Frameworks", type: "technical" },
      { name: "Developing Websites using JavaScript", type: "technical" },
      { name: "Operating Office Application Software", type: "workplace" },
      { name: "Setting Up a Web Design Environment", type: "technical" },
      { name: "Using Image Editing Software", type: "technical" },
      { name: "Working in a Self-directed Team", type: "workplace" }
    ],
    metadata: { certificateNumber: "", registrationNumber: "", issueDate: "", validUntil: "", trainingDuration: "" }
  }
];

const aboutCards = [
  { icon: Code2, title: "Clean Code", text: "Writing organized and maintainable code.", color: "blue" },
  { icon: Smartphone, title: "Responsive Design", text: "Creating interfaces that work across different devices.", color: "lavender" },
  { icon: Database, title: "Database", text: "Working with relational databases and data.", color: "teal" },
  { icon: Lightbulb, title: "Problem Solving", text: "Breaking complex problems into practical solutions.", color: "yellow" }
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }}>{children}</div>;
}

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (event) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${-y * 4}deg`);
    el.style.setProperty("--ry", `${x * 5}deg`);
  };
  const reset = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };
  return <div ref={ref} onMouseMove={onMove} onMouseLeave={reset} className={`tilt-card ${className}`}>{children}</div>;
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return <div className="section-heading">
    <span className="eyebrow"><span />{eyebrow}</span>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </div>;
}

function SocialLinks({ compact = false }) {
  return <div className={`social-links ${compact ? "compact" : ""}`}>
    <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
    <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
    <a href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formMessage, setFormMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef(null);
  const [unavailableCertificates, setUnavailableCertificates] = useState([]);

  const navItems = ["Home", "About", "Skills", "Projects", "Services", "Contact"];
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "+" || event.key === "=") setZoom((z) => Math.min(2.5, z + 0.2));
      if (event.key === "-") setZoom((z) => Math.max(0.6, z - 0.2));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen]);

  useEffect(() => {
    return () => clearTimeout(copyTimerRef.current);
  }, []);

  const copyEmail = async () => {
    const showCopiedMessage = () => {
      setCopiedEmail(true);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    };

    try {
      await navigator.clipboard.writeText(profile.email);
      showCopiedMessage();
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showCopiedMessage();
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Sujon, I saw your portfolio and want to talk.")}`;

  const openCertificate = (certificate) => {
    setActiveCertificate(certificate);
    setZoom(1);
    setLightboxOpen(true);
  };
  const closeLightbox = () => { setLightboxOpen(false); setZoom(1); };

  const submitContact = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || "Portfolio enquiry");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    if (!profile.email || profile.email.includes("example.com")) {
      setFormMessage("Please add your real email address in src/App.jsx before using the contact form.");
      return;
    }
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormMessage("Your email app should open with the message ready to send.");
  };

  return <div className="site-shell">
    <header className="navbar">
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
        <span className="brand-mark ">S<span></span></span><span>Sujon Uddin</span>
      </a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>{item}</a>)}
        <a className="mobile-hire" href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}>Hire Me <ArrowUpRight size={15}/></a>
      </nav>
      <a className="button button-small nav-cta" href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}>Hire Me <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"/> Open to opportunities</div>
            <p className="hello">Hello, I'm</p>
            <h1>{profile.name}<span className="name-period"></span></h1>
            <h2>Frontend <span className="gradient-text">Web Developer</span></h2>
            <p className="hero-description">I build modern, responsive, and user-friendly websites with clean code and creative ideas.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo("projects")}>View My Projects <ArrowUpRight size={17}/></button>
              <button className="button button-ghost" onClick={() => scrollTo("contact")}>Contact Me <ArrowRight size={17}/></button>
            </div>
            <div className="hero-social"><span>Find me on</span><SocialLinks/></div>
          </div>
          <div className="hero-visual">
            <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
            <div className="profile-frame">
              {/* Replace this visual placeholder with your portrait: /images/profile.jpg */}
              <div className="profile-placeholder"><img className="z-10" src="images/profile.jpg" alt="" /></div>
            </div>
            <div className="floating-badge badge-top"><span className="badge-icon"><Code2 size={16}/></span><span><b>Frontend</b><small>Developer</small></span></div>
            <div className="floating-badge badge-bottom"><span className="badge-icon violet"><Sparkles size={16}/></span><span><b>JavaScript</b><small>Developer</small></span></div>
            <div className="hero-visual-caption"><span className="caption-line"/> Building thoughtful digital experiences</div>
          </div>
        </div>
        <button className="scroll-cue" onClick={() => scrollTo("about")} aria-label="Scroll to About section">
          <span className="mouse-shape"><span className="mouse-dot"/></span>
          <span>Scroll to Explore</span>
        </button>
        <div className="hero-bottom-glow"/>
      </section>

      <section className="section-wrap section-space" id="about">
        <div className="about-grid">
          <Reveal className="about-copy">
            <span className="eyebrow"><span/> About Me</span>
            <h2>Building ideas into <span className="gradient-text">real solutions.</span></h2>
            <p>I'm a Web Developer passionate about creating useful, responsive, and user-friendly applications.</p>
            <p>I enjoy learning new technologies, solving programming problems, and turning ideas into functional projects.</p>
            <p>My goal is to build practical digital solutions while continuously improving my development skills.</p>
            <button className="button button-primary about-button" onClick={() => scrollTo("contact")}>Contact Me <ArrowUpRight size={17}/></button>
          </Reveal>
          <div className="about-cards">
            {aboutCards.map((card, i) => <Reveal key={card.title} delay={i * 90}><TiltCard className="glass-card about-card">
              <div className={`icon-tile ${card.color}`}><card.icon size={22}/></div>
              <h3>{card.title}</h3><p>{card.text}</p>
              <ArrowUpRight className="card-arrow" size={17}/>
            </TiltCard></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-wrap section-space" id="skills">
        <SectionHeading eyebrow="My Skills" title={<>Technologies I <span className="gradient-text">Work With</span></>} subtitle="A growing toolkit built through learning, experimentation, and real projects."/>
        <div className="skills-grid">
          {skillGroups.map((group, i) => <Reveal key={group.title} delay={i * 80}><TiltCard className="glass-card skill-card">
            <div className={`skill-heading ${group.color}`}><span className="icon-tile"><group.icon size={21}/></span><h3>{group.title}</h3></div>
            <div className="skill-list">{group.items.map((item) => <span className="skill-chip" key={item}><span className="chip-dot"/>{item}</span>)}</div>
          </TiltCard></Reveal>)}
        </div>
      </section>

      <section className="section-wrap section-space" id="projects">
        <SectionHeading eyebrow="My Projects" title={<>Some Things I've <span className="gradient-text">Built</span></>} subtitle="Here are some of my recent projects and practical experiments."/>
        <div className="projects-grid">
          {projects.map((project, i) => <Reveal key={project.title} delay={i * 90}><TiltCard className="glass-card project-card">
            <div className="project-image">
              {project.image ? <img src={project.image} alt={`${project.title} preview`}/> : <div className="project-placeholder"><Code2 size={34}/><span>PROJECT PREVIEW</span></div>}
              <span className="project-number">0{i + 1}</span>
            </div>
            <div className="project-content"><h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={14}/></a> : <span className="disabled-link">Live Demo <ExternalLink size={14}/></span>}
                {project.code ? <a href={project.code} target="_blank" rel="noreferrer">GitHub Code <Github size={14}/></a> : <span className="disabled-link">GitHub Code <Github size={14}/></span>}
              </div>
            </div>
          </TiltCard></Reveal>)}
        </div>
        {/* <p className="editor-note"><Sparkles size={14}/> Project cards are editable placeholders. Add only projects and URLs you can verify.</p> */}
      </section>

      <section className="section-wrap section-space" id="services">
        <SectionHeading eyebrow="What I Do" title={<>Services I Can <span className="gradient-text">Help You With</span></>} subtitle="Practical web development solutions focused on creating modern, responsive, and user-friendly digital experiences."/>
        <div className="services-grid">
          {services.map((service, i) => <Reveal key={service.title} delay={i * 80}><TiltCard className="glass-card service-card">
            <div className="service-icon"><service.icon size={23}/></div>
            <span className="service-index">0{i + 1}</span>
            <h3>{service.title}</h3><p>{service.text}</p><div className="service-bottom"><span>Explore service</span><ArrowUpRight size={17}/></div>
          </TiltCard></Reveal>)}
        </div>
      </section>

      <section className="section-wrap section-space" id="education">
        <SectionHeading eyebrow="My Education" title={<>Education & <span className="gradient-text">Professional Training</span></>} subtitle="My academic background and professional training in web development."/>
        <div className="education-grid">
          <Reveal><div className="glass-card education-card">
            <div className="education-top"><span className="education-icon"><GraduationCap size={23}/></span><span className="status-badge">In Progress</span></div>
            <span className="card-kicker">Academic Education</span><h3>Bachelor of Arts (BA)</h3>
            <p className="institution">College / Institution Name <span className="edit-tag">Editable</span></p>
            <p>Currently pursuing my Degree in Bachelor of Arts while developing my technical skills and building a career in web development.</p>
            <div className="education-meta"><span><span className="meta-dot"/> Currently Pursuing</span><span>Institution name to be updated</span></div>
          </div></Reveal>
          <Reveal delay={100}><div className="glass-card education-card">
            <div className="education-top"><span className="education-icon violet"><Code2 size={23}/></span><span className="status-badge training">Professional Training</span></div>
            <span className="card-kicker">Professional Training</span><h3>Diploma in Web Development</h3>
            <p className="institution">Creative IT Institute</p>
            <p>Professional web development training focused on frontend and backend technologies, practical projects, and real-world website development.</p>
            <div className="education-tags">{["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "Laravel"].map(x => <span key={x}>{x}</span>)}</div>
            <div className="education-meta"><span><span className="meta-dot"/> Course status: <b>Update me</b></span></div>
          </div></Reveal>
        </div>

        <Reveal className="professional-certifications">
          <div className="professional-cert-heading">
            <span className="eyebrow"><span/> Professional Certification</span>
            <h3>Professional <span className="gradient-text">Certification</span></h3>
            <p>Recognizing my professional training and skills in Web Design and Development.</p>
          </div>
          <div className="certificate-collection">
            {certificates.map((certificate) => {
              const missingImage = unavailableCertificates.includes(certificate.id);
              const metadata = [
                ["Certificate Number", certificate.metadata.certificateNumber],
                ["Registration Number", certificate.metadata.registrationNumber],
                ["Issue Date", certificate.metadata.issueDate],
                ["Valid Until", certificate.metadata.validUntil],
                ["Training Duration", certificate.metadata.trainingDuration]
              ].filter(([, value]) => Boolean(value && value.trim()));
              return <article className="professional-certificate glass-card" key={certificate.id}>
                <div className="professional-certificate-preview">
                  <button className="professional-certificate-image" type="button"
                    onClick={() => openCertificate(certificate)}
                    aria-label={`View ${certificate.name}: ${certificate.title}`}>
                    {!missingImage
                      ? <img src={certificate.image} alt={certificate.imageAlt} loading="lazy" decoding="async"
                          onError={() => setUnavailableCertificates((current) => current.includes(certificate.id) ? current : [...current, certificate.id])}/>
                      : <div className="professional-certificate-placeholder">
                          <div className="professional-certificate-placeholder-inner">
                            <Award size={38}/><span>OFFICIAL CERTIFICATE</span>
                            <strong>{certificate.name}</strong>
                            <small>Place the original image at {certificate.image}</small>
                          </div>
                        </div>}
                    <span className="professional-view-certificate"><ZoomIn size={15}/> View Certificate</span>
                  </button>
                  <div className="professional-image-caption"><span>Original certificate</span><span>Portrait · Full image</span></div>
                </div>
                <div className="professional-certificate-info">
                  <span className="card-kicker">{certificate.name}</span>
                  <h4>{certificate.title}</h4>
                  <p className="professional-issuer">{certificate.organization}</p>
                  <div className="professional-credential-tags"><span>{certificate.level}</span><span>NSDA</span><span>BNQF</span></div>
                  <p className="professional-certificate-description">{certificate.description}</p>
                  <div className="professional-facts">
                    <div><small>Qualification Level</small><b>{certificate.level}</b></div>
                    <div><small>Framework</small><b>{certificate.framework}</b></div>
                    <div><small>Training Institute</small><b>{certificate.institute}</b></div>
                  </div>
                  <div className="professional-competencies">
                    <div className="professional-competencies-heading"><span>What I Learned</span><small>{certificate.competencies.length} competencies</small></div>
                    <div className="professional-competency-list">
                      {certificate.competencies.map((competency, index) => <div className={`professional-competency ${competency.type === "technical" ? "technical" : ""}`} key={`${certificate.id}-${index}`}>
                        <Check size={14}/><span>{competency.name}</span>
                      </div>)}
                    </div>
                  </div>
                  {metadata.length > 0 && <div className="professional-certificate-metadata">
                    {metadata.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}
                  </div>}
                </div>
              </article>;
            })}
          </div>
        </Reveal>
      </section>

      <section className="section-wrap section-space contact-section" id="contact">
        <div className="contact-glow"/>
        <SectionHeading eyebrow="Get In Touch" title={<>Let's Work <span className="gradient-text">Together</span></>} subtitle="Have a project in mind or want to work together? Feel free to contact me."/>
        <div className="contact-grid">
          <Reveal><div className="contact-info glass-card">
            <span className="card-kicker">Contact Information</span><h3>Let's start a conversation.</h3><p>I'm interested in learning, collaborating, and exploring practical web development opportunities.</p>
            <div className="contact-detail">
              <span className="contact-icon"><Mail size={18}/></span>
              <span><small>Email address</small><b>{profile.email}</b></span>
              <button type="button" className={`copy-email-button ${copiedEmail ? "is-copied" : ""}`} onClick={copyEmail} aria-label="Copy email address">
                {copiedEmail ? <><Check size={14}/> Copied!</> : <Copy size={15}/>}
              </button>
            </div>
            <div className="contact-detail"><span className="contact-icon"><Globe2 size={18}/></span><span><small>Location</small><b>{profile.location}</b></span></div>
            <div className="contact-social"><span>Connect with me</span><SocialLinks compact/></div>
          </div></Reveal>
          <Reveal delay={100}><form className="glass-card contact-form" onSubmit={submitContact}>
            <div className="form-row"><label>Full Name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Your name"/></label><label>Email Address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label></div>
            <label>Subject<input required value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} placeholder="How can I help?"/></label>
            <label>Message<textarea required rows="5" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me a little about your project..."/></label>
            <button className="button button-primary submit-button" type="submit">Send Message <ArrowUpRight size={17}/></button>
            {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            <p className="form-footnote">This form opens your email application; it does not send data to a server.</p>
          </form></Reveal>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-main"><a className="brand" href="#home" onClick={(e) => {e.preventDefault();scrollTo("home");}}><span className="brand-mark ">S<span></span></span><span>Sujon Uddin</span></a><p>Building thoughtful, responsive, and user-friendly web experiences.</p><SocialLinks compact/></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Md. Sujon Uddin. All rights reserved.</span><button onClick={() => scrollTo("home")}>Back to top <ArrowUp size={15}/></button></div>
    </footer>

    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sujon on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.49.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z"/>
      </svg>
    </a>

    {lightboxOpen && activeCertificate && <div className="lightbox professional-certificate-lightbox" role="dialog" aria-modal="true" aria-label={`${activeCertificate.name} image viewer`} onMouseDown={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
      <div className="lightbox-toolbar"><span><Award size={17}/> {activeCertificate.name}</span><div className="zoom-controls">
        <button onClick={() => setZoom(z => Math.max(0.6, z - 0.2))} aria-label="Zoom out"><ZoomOut/></button><span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(z => Math.min(3, z + 0.2))} aria-label="Zoom in"><ZoomIn/></button>
        <button className="lightbox-close" onClick={closeLightbox} aria-label="Close certificate viewer"><X/></button>
      </div></div>
      <div className="lightbox-stage professional-certificate-lightbox-stage" onDoubleClick={() => setZoom(z => z === 1 ? 1.6 : 1)}>
        {!unavailableCertificates.includes(activeCertificate.id)
          ? <img src={activeCertificate.image} alt={activeCertificate.imageAlt} style={{ transform: `scale(${zoom})` }}
              onError={() => setUnavailableCertificates((current) => current.includes(activeCertificate.id) ? current : [...current, activeCertificate.id])}/>
          : <div className="lightbox-placeholder"><Award size={48}/><h3>Original certificate image not added yet</h3><p>Add the real image at <code>public/images/nsda-certificate.jpg</code>.</p></div>}
      </div>
      <p className="lightbox-hint">Use + / − or the controls to zoom · Scroll to pan when enlarged · Press Esc to close · Double-click to toggle zoom</p>
    </div>}
  </div>;
}

export default App;