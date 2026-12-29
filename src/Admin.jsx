import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Check, ExternalLink, FileUp, FolderKanban, GraduationCap, LayoutDashboard, LogOut, Plus, Save, Settings2, ShieldCheck, Trash2, Upload, UserRound, Wrench } from 'lucide-react'
import { defaultContent } from './data'
import { loadPortfolioContent, supabase, supabaseConfigured, uploadPublicAsset } from './supabase'
import './admin.css'

function Field({ label, value, onChange, multiline = false, type = 'text', placeholder = '' }) {
  const shared = { value: value ?? '', onChange: (event) => onChange(event.target.value), placeholder }
  return <label className="admin-field"><span>{label}</span>{multiline ? <textarea rows={4} {...shared}/> : <input type={type} {...shared}/>}</label>
}

function updateItem(list, index, patch) {
  return list.map((item, i) => i === index ? { ...item, ...patch } : item)
}

const newProject = () => ({
  id: `project-${Date.now()}`, title: 'New project', type: 'Web project', description: '',
  stack: [], github: '', live: '', imageUrl: '', featured: true
})

const newCertificate = () => ({
  id: `certificate-${Date.now()}`, title: 'Certificate title', issuer: '', date: '',
  description: '', credentialUrl: '', fileUrl: ''
})

export default function AdminPage() {
  const [session, setSession] = useState(null)
  const [authStatus, setAuthStatus] = useState(supabaseConfigured ? 'checking' : 'config')
  const [content, setContent] = useState(defaultContent)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState('')
  const [tab, setTab] = useState('overview')

  useEffect(() => {
    if (!supabase) return
    let alive = true
    supabase.auth.getSession().then(({ data }) => {
      if (alive) setSession(data.session)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })
    return () => {
      alive = false
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    let alive = true
    async function verifyAdmin() {
      if (!supabase) return
      if (!session) {
        setAuthStatus('signed-out')
        setContent(defaultContent)
        return
      }
      setAuthStatus('checking')
      setError('')
      const { data: access, error: accessError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()
      if (!alive) return
      if (accessError || !access) {
        await supabase.auth.signOut()
        if (alive) {
          setAuthStatus('denied')
          setError('This account is not on the admin allowlist. Add its user ID to public.admin_users in Supabase before signing in.')
        }
        return
      }
      const published = await loadPortfolioContent()
      if (alive) {
        setContent(published)
        setAuthStatus('ready')
      }
    }
    verifyAdmin()
    return () => { alive = false }
  }, [session])

  const setProfile = (key, value) => setContent(current => ({
    ...current, profile: { ...current.profile, [key]: value }
  }))

  const handleLogin = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
    if (loginError) setError(loginError.message)
    setBusy(false)
  }

  const handleSave = async () => {
    setBusy(true)
    setSaved('')
    setError('')
    const { error: saveError } = await supabase.from('site_content').upsert({
      id: 1,
      content,
      updated_at: new Date().toISOString()
    })
    if (saveError) setError(saveError.message)
    else setSaved('Published. Your public portfolio will now show these changes.')
    setBusy(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setSession(null)
    setAuthStatus('signed-out')
  }

  const uploadTo = async (file, folder) => {
    if (!file) return ''
    setBusy(true)
    setError('')
    try {
      const url = await uploadPublicAsset(file, folder)
      setSaved('Upload complete. Save changes to publish the new asset link.')
      return url
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed.')
      return ''
    } finally {
      setBusy(false)
    }
  }

  const menu = [
    { id: 'overview', label: 'Profile', icon: UserRound },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'skills', label: 'Skills', icon: Wrench },
    { id: 'certificates', label: 'Certificates', icon: GraduationCap },
    { id: 'resume', label: 'Resume', icon: FileUp }
  ]

  if (authStatus === 'config') {
    return <div className="admin-shell"><div className="admin-gate">
      <a className="admin-back" href="/"><ArrowLeft size={16}/> Back to portfolio</a>
      <div className="admin-lock"><Settings2 size={26}/></div>
      <span className="admin-kicker">ONE-TIME SETUP REQUIRED</span>
      <h1>Connect your<br/><em>content studio.</em></h1>
      <p>The admin interface is built, but it needs a Supabase project to provide secure sign-in, saved content and file uploads. A browser-only password would not protect your website.</p>
      <ol>
        <li>Create a free Supabase project.</li>
        <li>Run <code>supabase/schema.sql</code> in its SQL Editor.</li>
        <li>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to Vercel and redeploy.</li>
        <li>Create your admin login in Supabase Auth, then add its user UUID to <code>public.admin_users</code> using the SQL comments in the schema file.</li>
      </ol>
      <a className="admin-primary-link" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Open Supabase <ExternalLink size={15}/></a>
      <p className="admin-footnote">Never add a Supabase service-role key to frontend environment variables.</p>
    </div></div>
  }

  if (authStatus === 'checking') {
    return <div className="admin-shell"><div className="admin-loading"><span className="admin-spinner"/><p>Checking secure admin access…</p></div></div>
  }

  if (authStatus === 'signed-out' || authStatus === 'denied') {
    return <div className="admin-shell"><div className="admin-gate">
      <a className="admin-back" href="/"><ArrowLeft size={16}/> Back to portfolio</a>
      <div className="admin-lock"><ShieldCheck size={26}/></div>
      <span className="admin-kicker">PRATIK MISHRA / CONTENT STUDIO</span>
      <h1>Welcome<br/><em>back.</em></h1>
      <p>Sign in with the admin account that has been allowlisted in Supabase.</p>
      {error && <div className="admin-alert">{error}</div>}
      <form className="admin-login" onSubmit={handleLogin}>
        <Field label="Email address" type="email" value={email} onChange={setEmail} placeholder="you@example.com"/>
        <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="Your admin password"/>
        <button className="admin-save" type="submit" disabled={busy || !email || !password}>{busy ? 'Signing in…' : 'Sign in securely'} <ShieldCheck size={17}/></button>
      </form>
      <p className="admin-footnote">No public sign-up. Only an account you explicitly add to the admin allowlist can edit this site.</p>
    </div></div>
  }

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <a className="admin-wordmark" href="/"><span className="admin-wordmark-icon">P.</span><span>PRATIK<span>/</span><small>CONTENT STUDIO</small></span></a>
      <div className="admin-side-label">WORKSPACE</div>
      <nav className="admin-menu">
        {menu.map(item => {
          const Icon = item.icon
          return <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => setTab(item.id)}><Icon size={17}/>{item.label}</button>
        })}
      </nav>
      <div className="admin-side-bottom">
        <div className="admin-user-chip"><span>{(session?.user?.email || 'P').slice(0,1).toUpperCase()}</span><div><b>Admin access</b><small>{session?.user?.email}</small></div></div>
        <button className="admin-logout" onClick={handleLogout}><LogOut size={16}/> Sign out</button>
        <a className="admin-public-link" href="/" target="_blank" rel="noreferrer">View live portfolio <ExternalLink size={14}/></a>
      </div>
    </aside>

    <main className="admin-main">
      <header className="admin-topbar">
        <div><span className="admin-kicker">CONTENT MANAGEMENT</span><h1>{menu.find(item => item.id === tab)?.label}</h1></div>
        <div className="admin-top-actions"><span className="admin-secure"><span/> Secure session</span><button className="admin-save" onClick={handleSave} disabled={busy}><Save size={16}/>{busy ? 'Saving…' : 'Save & publish'}</button></div>
      </header>

      {error && <div className="admin-alert">{error}</div>}
      {saved && <div className="admin-success"><Check size={16}/>{saved}</div>}

      {tab === 'overview' && <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Profile and contact</h2><p>These details appear in your hero, about and contact sections.</p></div><UserRound size={20}/></div>
        <div className="admin-form-grid">
          {[
            ['name','Full name'],['role','Professional title'],['location','Location'],['availability','Availability note'],
            ['email','Public email'],['github','GitHub URL'],['linkedin','LinkedIn URL']
          ].map(([key,label]) => <Field key={key} label={label} value={content.profile?.[key]} onChange={value => setProfile(key,value)}/>)}
          <div className="admin-form-full"><Field label="Hero headline" value={content.profile?.headline} onChange={value => setProfile('headline',value)}/></div>
          <div className="admin-form-full"><Field label="Short introduction" multiline value={content.profile?.summary} onChange={value => setProfile('summary',value)}/></div>
          <div className="admin-form-full"><Field label="About me" multiline value={content.profile?.about} onChange={value => setProfile('about',value)}/></div>
        </div>
      </section>}

      {tab === 'projects' && <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Featured projects</h2><p>Edit the work cards, links and technology tags shown on your homepage.</p></div><button className="admin-add" onClick={() => setContent(c => ({...c,projects:[...(c.projects || []),newProject()]}))}><Plus size={16}/> Add project</button></div>
        <div className="admin-editor-list">
          {(content.projects || []).map((project,index) => <details className="admin-editor-card" key={project.id || index} open={index === 0}>
            <summary><span className="admin-order">{String(index+1).padStart(2,'0')}</span><b>{project.title || 'Untitled project'}</b><span className="admin-expand">Edit details</span></summary>
            <div className="admin-form-grid">
              {['title','type','github','live','imageUrl'].map(key => <Field key={key} label={key === 'imageUrl' ? 'Image URL (optional)' : key[0].toUpperCase()+key.slice(1)} value={project[key]} onChange={value => setContent(c => ({...c,projects:updateItem(c.projects,index,{[key]:value})}))}/>)}
              <div className="admin-form-full"><Field label="Description" multiline value={project.description} onChange={value => setContent(c => ({...c,projects:updateItem(c.projects,index,{description:value})}))}/></div>
              <div className="admin-form-full"><Field label="Technologies (comma separated)" value={(project.stack || []).join(', ')} onChange={value => setContent(c => ({...c,projects:updateItem(c.projects,index,{stack:value.split(',').map(s=>s.trim()).filter(Boolean)})}))}/></div>
              <label className="admin-check"><input type="checkbox" checked={project.featured !== false} onChange={e => setContent(c => ({...c,projects:updateItem(c.projects,index,{featured:e.target.checked})}))}/> Show on homepage</label>
              <button className="admin-remove" onClick={() => setContent(c => ({...c,projects:c.projects.filter((_,i)=>i!==index)}))}><Trash2 size={15}/> Remove project</button>
            </div>
          </details>)}
        </div>
      </section>}

      {tab === 'skills' && <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Skills and toolkit</h2><p>Keep skill names accurate. Group related skills together for a cleaner public layout.</p></div><Wrench size={20}/></div>
        <div className="admin-editor-list">
          {(content.skillGroups || []).map((group,index) => <div className="admin-editor-card" key={group.title+index}>
            <div className="admin-form-grid">
              <Field label="Group name" value={group.title} onChange={value => setContent(c=>({...c,skillGroups:updateItem(c.skillGroups,index,{title:value})}))}/>
              <Field label="Skills (comma separated)" value={(group.items || []).join(', ')} onChange={value => setContent(c=>({...c,skillGroups:updateItem(c.skillGroups,index,{items:value.split(',').map(s=>s.trim()).filter(Boolean)})}))}/>
              <button className="admin-remove" onClick={()=>setContent(c=>({...c,skillGroups:c.skillGroups.filter((_,i)=>i!==index)}))}><Trash2 size={15}/> Remove group</button>
            </div>
          </div>)}
          <button className="admin-add" onClick={()=>setContent(c=>({...c,skillGroups:[...(c.skillGroups||[]),{title:'New skill group',items:[]}]}))}><Plus size={16}/> Add skill group</button>
        </div>
      </section>}

      {tab === 'certificates' && <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Certificates and credentials</h2><p>Add only credentials you have actually earned. Upload a scan or link to the issuer’s verification page.</p></div><button className="admin-add" onClick={()=>setContent(c=>({...c,certificates:[...(c.certificates||[]),newCertificate()]}))}><Plus size={16}/> Add certificate</button></div>
        <div className="admin-editor-list">
          {(content.certificates || []).map((cert,index) => <div className="admin-editor-card" key={cert.id || index}>
            <div className="admin-form-grid">
              {['title','issuer','date','credentialUrl'].map(key=><Field key={key} label={key === 'credentialUrl' ? 'Verification URL' : key[0].toUpperCase()+key.slice(1)} value={cert[key]} onChange={value=>setContent(c=>({...c,certificates:updateItem(c.certificates,index,{[key]:value})}))}/>)}
              <div className="admin-form-full"><Field label="What this certificate covers" multiline value={cert.description} onChange={value=>setContent(c=>({...c,certificates:updateItem(c.certificates,index,{description:value})}))}/></div>
              <div className="admin-form-full admin-upload-row">
                <Field label="Certificate file URL" value={cert.fileUrl} onChange={value=>setContent(c=>({...c,certificates:updateItem(c.certificates,index,{fileUrl:value})}))}/>
                <label className="admin-upload"><Upload size={15}/> Upload PDF or image<input type="file" accept=".pdf,image/*" onChange={async e=>{const url=await uploadTo(e.target.files?.[0],'certificates');if(url)setContent(c=>({...c,certificates:updateItem(c.certificates,index,{fileUrl:url})}))}}/></label>
              </div>
              <button className="admin-remove" onClick={()=>setContent(c=>({...c,certificates:c.certificates.filter((_,i)=>i!==index)}))}><Trash2 size={15}/> Remove certificate</button>
            </div>
          </div>)}
          {(!content.certificates || content.certificates.length===0) && <div className="admin-empty">No certificates added yet. Upload your real certificates here and they will appear on your public portfolio.</div>}
        </div>
      </section>}

      {tab === 'resume' && <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Resume details</h2><p>Manage the short profile summary and the sections used on your printable resume page.</p></div><FileUp size={20}/></div>
        <Field label="Resume summary" multiline value={content.profile?.resumeIntro} onChange={value=>setProfile('resumeIntro',value)}/>
        <div className="admin-form-full admin-upload-row">
          <Field label="Resume PDF URL" value={content.profile?.resumeUrl} onChange={value=>setProfile('resumeUrl',value)}/>
          <label className="admin-upload"><Upload size={15}/> Upload resume PDF<input type="file" accept="application/pdf" onChange={async e=>{const url=await uploadTo(e.target.files?.[0],'resume');if(url)setProfile('resumeUrl',url)}}/></label>
        </div>
        <div className="admin-json-section">
          <label className="admin-field"><span>Education entries (JSON array)</span><textarea rows={6} value={JSON.stringify(content.education || [],null,2)} onChange={e=>{try{setContent(c=>({...c,education:JSON.parse(e.target.value)}))}catch{}}}/></label>
          <label className="admin-field"><span>Experience entries (JSON array)</span><textarea rows={6} value={JSON.stringify(content.experience || [],null,2)} onChange={e=>{try{setContent(c=>({...c,experience:JSON.parse(e.target.value)}))}catch{}}}/></label>
          <p className="admin-hint">Each education item: <code>{"{ "qualification": "...", "institution": "...", "period": "..." }"}</code>. Each experience item: <code>{"{ "role": "...", "organization": "...", "period": "...", "details": "..." }"}</code>.</p>
        </div>
        <a className="admin-resume-preview" href="/resume" target="_blank" rel="noreferrer">Preview printable resume <ExternalLink size={15}/></a>
      </section>}

      <footer className="admin-main-footer"><span>Changes are saved to your connected content database.</span><button className="admin-save" onClick={handleSave} disabled={busy}><Save size={16}/>{busy ? 'Saving…' : 'Save & publish'}</button></footer>
    </main>
  </div>
}
