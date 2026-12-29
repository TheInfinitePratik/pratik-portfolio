import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Code2, Download,
  ExternalLink, BriefcaseBusiness, Mail, Menu, MousePointer2, Sparkles, X
} from 'lucide-react'
import { defaultContent } from './data'
import { loadPortfolioContent } from './supabase'
import AdminPage from './Admin'
import ResumePage from './Resume'
import './style.css'

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div
    className={className}
    initial={{ opacity: 0, y: 38, scale: .985, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
    viewport={{ once: true, amount: 0.14 }}
    transition={{ duration: .82, delay, ease: [.2, .75, .2, 1] }}
  >{children}</motion.div>
}

function PortfolioApp() {
  const [content, setContent] = useState(defaultContent)
  const [menuOpen, setMenuOpen] = useState(false)
  const [time, setTime] = useState(new Date())
  const [introVisible, setIntroVisible] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    loadPortfolioContent().then(setContent)
    const clock = setInterval(() => setTime(new Date()), 30000)
    return () => clearInterval(clock)
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setIntroVisible(false), reducedMotion ? 120 : 1050)
    return () => window.clearTimeout(timer)
  }, [])

  const profile = content.profile || defaultContent.profile
  const projects = (content.projects || []).filter(project => project.featured !== false)
  const skills = content.skillGroups || []
  const certificates = content.certificates || []
  const clockText = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(time)

  return <div className="portfolio">
    <AnimatePresence>
      {introVisible && <motion.div
        className="intro-loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -14, transition: { duration: .42, ease: [.7, 0, .3, 1] } }}
        aria-label="Loading Pratik's portfolio"
      >
        <div className="intro-loader-inner">
          <div className="intro-brand"><span className="intro-mark">P.</span><span>PRATIK<span>/</span></span></div>
          <div className="intro-caption"><span>INITIALIZING DIGITAL SPACE</span><span>2026 / DELHI, IN</span></div>
          <div className="intro-progress"><span/></div>
          <div className="intro-footer"><span>DESIGN</span><i/> <span>DEVELOP</span><i/> <span>DEPLOY</span></div>
        </div>
        <div className="intro-orb intro-orb-one"/><div className="intro-orb intro-orb-two"/>
      </motion.div>}
    </AnimatePresence>
    <motion.div className="scroll-progress" style={{ scaleX: progress }}/>
    <header className="site-nav site-wrap">
      <a href="#home" className="wordmark"><span className="wordmark-icon">P.</span><span>PRATIK<span className="wordmark-slash">/</span></span></a>
      <nav className={menuOpen ? 'nav-menu is-open' : 'nav-menu'}>
        {[['Work','#work'],['About','#about'],['Skills','#skills'],['Credentials','#credentials'],['Contact','#contact']].map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-actions"><span className="clock-indicator"><i/> {clockText} IST</span><a className="nav-contact" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a></div>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero-section site-wrap">
        <div className="hero-overline"><span><i/> INDEPENDENT DEVELOPER / INDIA</span><span>PORTFOLIO — 2026</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <motion.p className="hero-greeting" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.1}}>HEY, I'M {profile.name?.toUpperCase() || 'PRATIK'} <Sparkles size={17}/></motion.p>
            <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.2}}>I BUILD<br/><em>DIGITAL</em><br/>EXPERIENCES<span>.</span></motion.h1>
            <motion.p className="hero-intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>{profile.headline}</motion.p>
            <motion.div className="hero-ctas" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.85}}>
              <a className="button-primary" href="#work">Explore my work <ArrowDown size={16}/></a>
              <a className="button-secondary" href="/resume" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16}/></a>
            </motion.div>
            <div className="hero-location"><span>{profile.location || 'Delhi, India'}</span><span>·</span><span>{profile.availability || 'Open to opportunities'}</span></div>
          </div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.88,rotate:-7}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1,delay:.3,ease:'easeOut'}}>
            <div className="art-grid"/>
            <div className="art-orbit orbit-one"/>
            <div className="art-orbit orbit-two"/>
            <div className="art-orbit orbit-three"/>
            <div className="hero-sphere"><div className="sphere-gloss"/><div className="sphere-shade"/></div>
            <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
            <div className="art-label art-label-top">DESIGN THINKING <span>+</span> CODE</div>
            <div className="art-label art-label-bottom">BUILT WITH CURIOSITY / 001</div>
            <div className="art-coordinate">28°36' N<br/>77°12' E</div>
            <div className="tech-chip"><span/> REACT / NODE / UI</div>
            <div className="tech-terminal" aria-label="Development terminal preview">
              <div className="terminal-top">
                <span className="terminal-lights"><i/><i/><i/></span>
                <span>pratik@workspace</span>
                <span className="terminal-live">LIVE</span>
              </div>
              <div className="terminal-body">
                <p><b>❯</b> npm run build</p>
                <p className="terminal-muted">vite · production build</p>
                <p className="terminal-success"><CheckCircle2 size={13}/> build completed successfully</p>
                <div className="terminal-meter"><span/></div>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="hero-bottomline"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>DESIGN-LED DEVELOPMENT</span><span>© 2026</span></div>
      </section>

      <section className="proof-strip">
        <div className="site-wrap proof-grid">
          <div><strong>{content.stats?.publicRepos ?? 14}<sup>+</sup></strong><span>PUBLIC REPOSITORIES</span></div>
          <div><strong>{projects.length.toString().padStart(2,'0')}</strong><span>FEATURED BUILDS</span></div>
          <div><strong>01</strong><span>CURIOUS MINDSET</span></div>
          <a href={profile.github} target="_blank" rel="noreferrer">SEE THE CODE <ArrowUpRight size={15}/></a>
        </div>
      </section>

      <div className="tech-marquee" aria-label="Technologies">
        <div className="tech-marquee-track">
          {['REACT', 'JAVASCRIPT', 'NEXT.JS', 'NODE.JS', 'EXPRESS', 'MONGODB', 'UI ENGINEERING', 'RESPONSIVE DESIGN'].map((item) => <span key={item}>{item}<i>✳</i></span>)}
          {['REACT', 'JAVASCRIPT', 'NEXT.JS', 'NODE.JS', 'EXPRESS', 'MONGODB', 'UI ENGINEERING', 'RESPONSIVE DESIGN'].map((item) => <span key={item + '-copy'}>{item}<i>✳</i></span>)}
        </div>
      </div>

      <section id="work" className="work-section site-wrap section-space">
        <div className="section-heading">
          <div><span className="eyebrow">01 / SELECTED WORK</span><h2>Built, tested<br/><em>and learned from.</em></h2></div>
          <p>Some projects start as a small idea. Others solve a practical problem. Here are a few builds from my learning journey.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project,index)=><Reveal key={project.id || project.title} delay={(index%2)*.08} className="project-card">
            <a className="project-visual" href={project.live || project.github || '#'} target={project.live || project.github ? '_blank' : undefined} rel="noreferrer">
              {project.imageUrl ? <img src={project.imageUrl} alt={project.title}/> : <div className={`visual-art visual-${project.id || 'default'}`}>
                <div className="visual-index">BUILD / {String(index+1).padStart(2,'0')}</div>
                <div className="visual-shape shape-a"/><div className="visual-shape shape-b"/>
                <div className="visual-title">{project.id === 'buykart' ? 'BUY<br/>BETTER.' : project.id === 'digital-agency' ? 'MAKE<br/>IT MATTER.' : project.id === 'admin-auth' ? 'ACCESS<br/>CONTROL.' : project.id === 'image-converter' ? 'IMAGE<br/>TOOLS.' : project.id === 'rock-paper-scissors' ? 'PLAY<br/>SMART.' : project.id === 'calculator' ? 'KEEP<br/>COUNT.' : project.title}</div>
                <div className="visual-footer">{project.type || 'WEB PROJECT'} <ArrowUpRight size={16}/></div>
              </div>}
              <span className="project-open"><ArrowUpRight size={18}/></span>
            </a>
            <div className="project-details">
              <div className="project-kind"><span>{String(index+1).padStart(2,'0')} / {project.type}</span><span>SELECTED BUILD</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{(project.stack || []).map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE <Code2 size={14}/></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">LIVE PROJECT <ExternalLink size={14}/></a>}</div>
            </div>
          </Reveal>)}
        </div>
        <div className="work-footer"><span>MORE EXPERIMENTS, MORE TO LEARN.</span><a href={profile.github} target="_blank" rel="noreferrer">VIEW ALL GITHUB REPOSITORIES <ArrowUpRight size={15}/></a></div>
      </section>

      <section id="about" className="about-section section-space">
        <div className="site-wrap about-layout">
          <div className="about-title"><span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span><h2>Curious by<br/>nature.<br/><em>Builder by choice.</em></h2><div className="about-stamp"><MousePointer2 size={20}/><span>LEARN<br/>BY DOING</span></div></div>
          <div className="about-text"><p className="about-lead">{profile.summary}</p><p>{profile.about}</p>
            <div className="about-principles">
              <div><span>01</span><b>Think from the user’s side</b><small>Make the interface clear before making it clever.</small></div>
              <div><span>02</span><b>Care about the details</b><small>Responsive layouts, clean structure and useful interactions.</small></div>
              <div><span>03</span><b>Keep learning by shipping</b><small>Build, test, accept feedback and improve the next version.</small></div>
            </div>
            <a className="text-link" href="/resume" target="_blank" rel="noreferrer">OPEN MY RESUME <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="why-section section-space site-wrap">
        <div className="section-heading"><div><span className="eyebrow">03 / WHY WORK WITH ME</span><h2>More than<br/><em>just a screen.</em></h2></div><p>I bring a practical builder’s mindset: understand the goal, make the experience useful, and take ownership of the details.</p></div>
        <div className="why-grid">
          <Reveal><span className="why-no">01</span><CheckCircle2/><h3>I finish what I start.</h3><p>I learn by taking ideas from a blank page to a working website, then refining them through iteration.</p></Reveal>
          <Reveal delay={.08}><span className="why-no">02</span><Code2/><h3>Design-aware code.</h3><p>I pay attention to hierarchy, spacing, responsiveness and interaction, not just whether the page renders.</p></Reveal>
          <Reveal delay={.16}><span className="why-no">03</span><Sparkles/><h3>Curious and coachable.</h3><p>I’m comfortable learning unfamiliar tools, asking better questions and improving from feedback.</p></Reveal>
        </div>
      </section>

      <section id="skills" className="skills-section section-space">
        <div className="site-wrap">
          <div className="section-heading"><div><span className="eyebrow">04 / SKILLS & TOOLKIT</span><h2>Tools for<br/><em>turning ideas real.</em></h2></div><p>Skills I use in projects and technologies I’m actively exploring. I prefer showing the actual tools over claiming expertise I haven’t earned.</p></div>
          <div className="skills-layout">
            <div className="skills-note"><div className="skills-icon"><Code2 size={25}/></div><h3>Build. Break.<br/>Understand.<br/><em>Improve.</em></h3><p>A growing toolkit shaped by practical projects and steady learning.</p></div>
            <div className="skills-groups">{skills.map((group,index)=><Reveal key={group.title} delay={index*.08} className="skill-group"><div className="skill-group-heading"><span>{String(index+1).padStart(2,'0')}</span><h3>{group.title}</h3></div><div className="skill-pills">{(group.items || []).map(skill=><span key={skill}>{skill}</span>)}</div></Reveal>)}</div>
          </div>
        </div>
      </section>

      <section className="statement-section"><div className="site-wrap statement-inner"><span className="eyebrow">THE WORKING PRINCIPLE</span><p>GOOD IDEAS<br/>DESERVE <em>GOOD</em><br/><span>EXECUTION.</span></p><span className="statement-star">✳</span><span className="statement-foot">LESS TALK. MORE BUILDING.</span></div></section>

      <section id="credentials" className="credentials-section section-space site-wrap">
        <div className="section-heading"><div><span className="eyebrow">05 / CERTIFICATES & PROOF</span><h2>Keep the<br/><em>receipts.</em></h2></div><p>Credentials belong here with the issuer, date and a link to the actual certificate or verification page.</p></div>
        {certificates.length ? <div className="credentials-grid">{certificates.map((cert,index)=><Reveal key={cert.id || index} className="credential-card"><span className="credential-icon"><CheckCircle2 size={21}/></span><span className="credential-date">{cert.date || 'DATE NOT ADDED'}</span><h3>{cert.title}</h3><p>{cert.issuer}</p>{cert.description && <small>{cert.description}</small>}<div>{cert.fileUrl && <a href={cert.fileUrl} target="_blank" rel="noreferrer">VIEW CERTIFICATE <ExternalLink size={14}/></a>}{cert.credentialUrl && <a href={cert.credentialUrl} target="_blank" rel="noreferrer">VERIFY CREDENTIAL <ArrowUpRight size={14}/></a>}</div></Reveal>)}</div> : <div className="credentials-empty"><div><span className="credential-icon"><CheckCircle2 size={21}/></span><h3>Your credentials, properly presented.</h3><p>No certificates have been published yet. Upload your actual certificate files or verification links from the admin portal and they will appear here.</p><a href="/admin">OPEN CERTIFICATE MANAGER <ArrowUpRight size={15}/></a></div><span className="credentials-index">CREDENTIALS / 000</span></div>}
      </section>

      <section className="resume-cta-section"><div className="site-wrap resume-cta"><div><span className="eyebrow">A CLEARER VIEW OF MY JOURNEY</span><h2>Want the<br/><em>one-page version?</em></h2><p>Open the printable resume with selected projects, skills and credentials.</p></div><a href="/resume" target="_blank" rel="noreferrer" className="resume-button">VIEW / PRINT RESUME <Download size={17}/></a></div></section>

      <section id="contact" className="contact-section site-wrap section-space">
        <div className="contact-top"><span className="eyebrow">06 / HAVE SOMETHING IN MIND?</span><span className="contact-aside">INTERNSHIPS · FREELANCE · COLLABORATIONS</span></div>
        <h2>LET'S BUILD<br/><em>WHAT'S NEXT.</em></h2>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={24}/></a>
        <div className="contact-bottom"><span>GOOD CONVERSATIONS START WITH A HELLO.</span><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16}/> GITHUB</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16}/> LINKEDIN</a><a href={`mailto:${profile.email}`}><Mail size={16}/> EMAIL</a></div></div>
      </section>
    </main>
    <footer className="site-footer site-wrap"><a href="#home" className="wordmark"><span className="wordmark-icon">P.</span><span>PRATIK<span className="wordmark-slash">/</span></span></a><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><a href="/admin" className="admin-footer-link">ADMIN ↗</a><a href="#home">BACK TO TOP ↑</a><span>© 2026 {profile.name?.toUpperCase()}</span></footer>
  </div>
}

const path = window.location.pathname.replace(/\/$/, '') || '/'
const app = path === '/admin' ? <AdminPage/> : path === '/resume' ? <ResumePage/> : <PortfolioApp/>
createRoot(document.getElementById('root')).render(app)
