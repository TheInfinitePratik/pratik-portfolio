import React, { useEffect, useState } from 'react'
import { ArrowLeft, Download, Code2, BriefcaseBusiness, Mail, Printer } from 'lucide-react'
import { defaultContent } from './data'
import { loadPortfolioContent } from './supabase'
import './resume.css'

export default function ResumePage() {
  const [content, setContent] = useState(defaultContent)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    loadPortfolioContent().then(data => setContent(data)).finally(() => setLoading(false))
  }, [])

  const p = content.profile || defaultContent.profile
  const skills = (content.skillGroups || []).flatMap(group => group.items || [])
  const projects = (content.projects || []).filter(project => project.featured !== false)

  return <main className="resume-screen">
    <div className="resume-toolbar">
      <a href="/"><ArrowLeft size={16}/> Portfolio</a>
      <span>{loading ? 'Loading resume…' : 'Print-ready resume'}</span>
      <div>
        {p.resumeUrl && <a href={p.resumeUrl} target="_blank" rel="noreferrer"><Download size={16}/> PDF file</a>}
        <button onClick={() => window.print()}><Printer size={16}/> Save as PDF</button>
      </div>
    </div>
    <article className="resume-paper">
      <header className="resume-header">
        <div><h1>{p.name}</h1><p className="resume-role">{p.role}</p></div>
        <div className="resume-contact">
          {p.location && <span>{p.location}</span>}
          {p.email && <a href={`mailto:${p.email}`}><Mail size={13}/>{p.email}</a>}
          {p.github && <a href={p.github}><Code2 size={13}/>GitHub</a>}
          {p.linkedin && <a href={p.linkedin}><BriefcaseBusiness size={13}/>LinkedIn</a>}
        </div>
      </header>

      <section className="resume-section">
        <h2>Profile</h2>
        <p>{p.resumeIntro || p.summary}</p>
      </section>

      {content.experience?.length > 0 && <section className="resume-section">
        <h2>Experience</h2>
        {content.experience.map((item,index)=><div className="resume-entry" key={index}>
          <div><b>{item.role}</b><span>{item.period}</span></div>
          <i>{item.organization}</i>
          {item.details && <p>{item.details}</p>}
        </div>)}
      </section>}

      {content.education?.length > 0 && <section className="resume-section">
        <h2>Education</h2>
        {content.education.map((item,index)=><div className="resume-entry" key={index}>
          <div><b>{item.qualification}</b><span>{item.period}</span></div>
          <i>{item.institution}</i>
          {item.details && <p>{item.details}</p>}
        </div>)}
      </section>}

      <section className="resume-section">
        <h2>Selected projects</h2>
        {projects.map(project=><div className="resume-entry" key={project.id}>
          <div><b>{project.title}</b><span>{project.type}</span></div>
          <p>{project.description}</p>
          <small>{(project.stack || []).join(' · ')}</small>
          <div className="resume-links">
            {project.github && <a href={project.github}>GitHub</a>}
            {project.live && <a href={project.live}>Live demo</a>}
          </div>
        </div>)}
      </section>

      <section className="resume-section">
        <h2>Skills</h2>
        {content.skillGroups?.map(group=><p className="resume-skill-line" key={group.title}><b>{group.title}:</b> {(group.items || []).join(' · ')}</p>)}
      </section>

      {content.certificates?.length > 0 && <section className="resume-section">
        <h2>Certifications</h2>
        {content.certificates.map((cert,index)=><div className="resume-entry" key={cert.id || index}>
          <div><b>{cert.title}</b><span>{cert.date}</span></div>
          <i>{cert.issuer}</i>
        </div>)}
      </section>}
      <footer className="resume-footer">Pratik Mishra · Portfolio · {p.github?.replace('https://','')}</footer>
    </article>
  </main>
}
