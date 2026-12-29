import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, ArrowDown, Sparkles, Code2, Palette, Monitor, ExternalLink } from 'lucide-react'
import './style.css'

const projects = [
  { n:'01', title:'Digital Agency', type:'WEB DESIGN / DEVELOPMENT', desc:'A modern digital presence for a creative studio, focused on clarity, movement and conversion.', tags:['Next.js','React','UI Design'], tone:'project-one', url:'https://github.com/TheInfinitePratik/digital-agency-nextjs' },
  { n:'02', title:'Admin Dashboard', type:'PRODUCT / FRONTEND', desc:'A clean admin experience with thoughtful layouts, reusable components and practical workflows.', tags:['React','Dashboard','UX'], tone:'project-two', url:'https://github.com/TheInfinitePratik/admin-auth' },
  { n:'03', title:'Creative Experiments', type:'INTERACTIVE / EXPLORATION', desc:'A playground for motion, visual systems and small ideas that make the web feel alive.', tags:['Motion','Creative Code','Experiments'], tone:'project-three', url:'https://github.com/TheInfinitePratik' }
]
const skills = ['HTML & CSS','JavaScript','React','Next.js','UI / UX Design','Figma','Canva','Video Editing','Git & GitHub','Responsive Design']

function App(){
  const [menu,setMenu] = useState(false)
  const [time,setTime] = useState(new Date())
  const { scrollYProgress } = useScroll()
  const scale = useTransform(scrollYProgress,[0,1],[0,1])
  useEffect(()=>{const t=setInterval(()=>setTime(new Date()),1000);return()=>clearInterval(t)},[])
  const clock = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(time)
  return <div className="app">
    <motion.div className="scroll-progress" style={{scaleX:scale}} />
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRATIK<span className="brand-muted">/</span></span></a>
      <nav className={menu?'nav-links open':'nav-links'}>
        <a href="#work" onClick={()=>setMenu(false)}>Work</a><a href="#about" onClick={()=>setMenu(false)}>About</a><a href="#skills" onClick={()=>setMenu(false)}>Skills</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a>
      </nav>
      <div className="nav-right"><span className="live-dot"/><span className="clock">{clock} IST</span><a className="availability" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a></div>
      <button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero wrap">
        <div className="hero-top"><span className="eyebrow"><span className="eyebrow-line"/> PORTFOLIO / 2026</span><span className="hero-index">INDEPENDENT CREATIVE DEVELOPER</span></div>
        <div className="hero-main">
          <div className="hero-copy">
            <motion.p className="hello" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.15}}>HEY, I'M PRATIK <span>✳</span></motion.p>
            <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.25}}>I BUILD<br/><em>DIGITAL</em><br/>EXPERIENCES<span className="period">.</span></motion.h1>
            <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.7}}>
              <p>Creative developer turning ideas into<br/>distinctive, useful and memorable websites.</p>
              <a className="round-link" href="#work" aria-label="Explore work"><ArrowDown size={20}/></a>
            </motion.div>
          </div>
          <motion.div className="orb-scene" initial={{opacity:0,scale:.8,rotate:-15}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.35,ease:'easeOut'}}>
            <div className="orb-grid"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orb"><div className="orb-shine"/></div><div className="orb-cross">✳</div><div className="orb-caption">DIGITAL<br/>CRAFT / 001</div>
          </motion.div>
        </div>
        <div className="hero-foot"><span>BASED IN INDIA · AVAILABLE WORLDWIDE</span><span>SCROLL TO EXPLORE ↓</span><span>© 2026</span></div>
      </section>

      <section id="work" className="work section wrap">
        <div className="section-head"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Things I've<br/><em>put into the world.</em></h2></div><p className="section-note">A selection of digital work,<br/>ideas and ongoing explorations.</p></div>
        <div className="project-list">{projects.map((p,i)=><motion.a href={p.url} target="_blank" rel="noreferrer" className="project" key={p.n} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:i*.08}}>
          <div className={'project-art '+p.tone}><div className="art-top"><span>PRJ / {p.n}</span><span>↗</span></div>{i===0?<div className="agency-art"><b>MAKE<br/><i>IT</i> MATTER.</b><span>CREATIVE STUDIO — 2026</span><div className="art-ring"/></div>:i===1?<div className="dashboard-art"><div className="dash-side"></div><div className="dash-content"><div/><div/><div/><div/><div/></div></div>:<div className="experiment-art"><div className="exp-circle"/><b>FORM<br/>FOLLOWS<br/><i>FEELING.</i></b></div>}</div>
          <div className="project-info"><div className="project-meta"><span>{p.n} / {p.type}</span><ArrowUpRight size={20}/></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
        </motion.a>)}</div>
        <div className="work-cta"><span>MORE IN THE WORKS.</span><a href="https://github.com/TheInfinitePratik" target="_blank" rel="noreferrer">EXPLORE GITHUB <ArrowUpRight size={15}/></a></div>
      </section>

      <section id="about" className="about section">
        <div className="wrap about-grid"><div><span className="eyebrow">02 / A LITTLE ABOUT ME</span><h2>Curiosity<br/>turned into<br/><em>craft.</em></h2></div>
          <div className="about-copy"><p className="about-lead">I’m Pratik, a developer and creative thinker who enjoys making the digital world feel a little more human.</p><p>I care about the details: how a page flows, how an interaction feels, and how design and technology come together to solve a real problem. I'm constantly learning, building and improving one project at a time.</p><div className="about-facts"><div><span>01</span><b>DESIGN MINDED</b><small>Thoughtful visual experiences</small></div><div><span>02</span><b>ALWAYS LEARNING</b><small>Curiosity over comfort</small></div><div><span>03</span><b>BUILT WITH INTENT</b><small>Purpose behind every pixel</small></div></div></div>
        </div>
      </section>

      <section id="skills" className="skills section wrap"><div className="section-head"><div><span className="eyebrow">03 / THE TOOLKIT</span><h2>My current<br/><em>ingredients.</em></h2></div><p className="section-note">A growing set of tools<br/>for ideas worth building.</p></div>
        <div className="skill-layout"><div className="skill-intro"><div className="skill-icon"><Code2 size={26}/></div><h3>Design meets<br/>development.</h3><p>From the first sketch to the final interaction, I like being involved in the whole process.</p></div><div className="skill-cloud">{skills.map((s,i)=><motion.span key={s} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.035}}>{s}<sup>{String(i+1).padStart(2,'0')}</sup></motion.span>)}</div></div>
      </section>

      <section className="manifesto"><div className="wrap"><span className="eyebrow">A NOTE TO SELF</span><p>GOOD WORK IS<br/>NEVER <em>FINISHED.</em><br/>IT JUST GETS<br/><span>BETTER.</span></p><span className="manifesto-star">✳</span></div></section>

      <section id="contact" className="contact section wrap"><div className="contact-top"><span className="eyebrow">04 / HAVE A GOOD ONE IN MIND?</span><span className="contact-aside">OPEN TO COLLABORATIONS<br/>AND INTERESTING IDEAS.</span></div><h2>LET'S MAKE<br/><em>SOMETHING.</em></h2><a className="contact-mail" href="https://github.com/TheInfinitePratik" target="_blank" rel="noreferrer">LET’S CONNECT ON GITHUB <ArrowUpRight/></a><div className="contact-bottom"><span>DON'T BE A STRANGER.</span><div className="socials"><a href="https://github.com/TheInfinitePratik" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN</a><a href="https://github.com/TheInfinitePratik" target="_blank" rel="noreferrer"><Mail size={17}/> CONTACT</a></div></div></section>
    </main>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRATIK<span className="brand-muted">/</span></span></a><span>DESIGNED & BUILT WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 PRATIK MISHRA</span></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App />)