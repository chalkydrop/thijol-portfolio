import { useEffect, useState } from 'react'

const projects = [
  { name:'DocuMind AI', category:'Generative AI / RAG', desc:'Document question-answering application using embeddings, semantic retrieval and retrieval-augmented generation.', stack:'Python · Streamlit · RAG', repo:'https://github.com/chalkydrop/Documind-AI', status:'Built project' },
  { name:'CodePulse', category:'Developer Productivity', desc:'VS Code extension concept that analyzes coding-struggle signals and presents a coding-struggle score.', stack:'VS Code Extension · JavaScript', repo:'https://github.com/chalkydrop/CodePulse', status:'Repository' },
  { name:'SkillGap AI', category:'AI / Career Tools', desc:'Resume and job-description skill-gap concept designed to identify missing skills and suggest a learning roadmap.', stack:'AI · Resume Analysis', repo:'https://github.com/chalkydrop/SkillGap', status:'Repository' },
  { name:'EarthPulse', category:'Climate Tech', desc:'Climate-awareness website presenting global and India-focused climate information, causes and solutions.', stack:'Web Development · Climate Data', repo:'https://github.com/chalkydrop/earthpulse', status:'Published project' },
  { name:'EarthPulse Map', category:'Climate Visualization', desc:'Geographic companion experience for exploring climate information through maps.', stack:'Web Mapping · Visualization', repo:'https://github.com/chalkydrop/earthpulse-map', status:'Repository' },
  { name:'Memory Map', category:'Learning Tools', desc:'Interactive concept-mapping experience for organizing ideas from study materials into connected visual notes.', stack:'React · JavaScript', repo:'https://github.com/chalkydrop/MemoryMap', status:'Repository' },
  { name:'Notification Diet', category:'Digital Wellbeing', desc:'Digital-wellbeing concept focused on notification habits and reducing distractions.', stack:'Web Development · Dashboard', repo:'https://github.com/chalkydrop/NotificationDiet', status:'Repository' },
  { name:'RoutineDNA', category:'Productivity', desc:'Personal routine and habit-related project.', stack:'Web Development', repo:'https://github.com/chalkydrop/RoutineDNA', status:'Repository' },
  { name:'Career Insight', category:'Java / Full Stack', desc:'Student career-guidance platform recommending paths from student profiles. Contribution: backend user management, recommendations and database operations.', stack:'Java · MySQL', repo:'', status:'Academic project' },
  { name:'CodeClash', category:'Learning / Full Stack', desc:'Gamified programming-learning platform in development, linking curriculum progress with village upgrades and real-time features.', stack:'Java · Spring Boot · React · PostgreSQL · WebSockets · Redis', repo:'', status:'In development' },
  { name:'Global Climate Clock', category:'Climate Tech', desc:'Animated dashboard concept presenting climate indicators in an accessible clock-style interface.', stack:'Dashboard · Data Visualization', repo:'', status:'Project work' },
  { name:'AquaShade', category:'Innovation', desc:'Innovation project showcased at MEGNAZ 2K26, receiving project and pitch competition recognition.', stack:'Prototype · Innovation', repo:'', status:'Competition project' }
]

const experience = [
  ['2026','ACTE Technologies, Velachery, Chennai','Java Full Stack Developer Trainee / Intern','Training and practical work with Java, Spring Boot, React.js, MySQL and REST APIs. Used Postman for API testing.'],
  ['2025','Brassy Academy & Consulting','Data Science Intern','Worked with data science concepts and a movie recommendation mini-project.'],
  ['2025','AK Infopark','Business Analytics Intern','Gained exposure to business analytics and data-informed problem solving.']
]

const skillGroups = {
  'Programming':['Java','Python','JavaScript','C','C++'],
  'Frontend':['React.js','HTML5','CSS3','Responsive UI'],
  'Backend':['Spring Boot','REST APIs','Java OOP'],
  'Data & Tools':['MySQL','SQL','Git','GitHub','Maven','IntelliJ IDEA','VS Code','Postman'],
  'Practices':['Data Structures & Algorithms','Agile fundamentals','Manual / Functional Testing']
}

const pages = [['home','Home','01'],['about','About','02'],['projects','Projects','03'],['experience','Experience','04'],['skills','Skills','05'],['recognition','Recognition','06'],['contact','Contact','07']]
const line = 'border-black/15 dark:border-white/15'
const muted = 'text-zinc-500 dark:text-zinc-400'
const button = 'inline-flex items-center rounded-full border border-black/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-widest transition hover:bg-black hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-black'

function ProjectCard({p,i}) {
  return <article className="group flex min-h-[270px] flex-col justify-between border border-black/15 bg-white p-6 transition hover:-translate-y-1 dark:border-white/15 dark:bg-[#202020]">
    <div><div className="flex justify-between text-[10px] text-zinc-500"><span>{String(i+1).padStart(2,'0')}</span><span>{p.status}</span></div><p className="mt-8 text-[9px] uppercase tracking-widest text-zinc-500">{p.category}</p><h3 className="mt-3 font-display text-3xl font-semibold tracking-tight">{p.name}</h3><p className="mt-4 text-sm leading-7 text-zinc-500 dark:text-zinc-400">{p.desc}</p></div>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3"><span className="text-[9px] uppercase tracking-wider text-zinc-500">{p.stack}</span>{p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" className="text-[10px] font-semibold uppercase underline underline-offset-4">GitHub ↗</a> : <span className="text-[9px] text-zinc-500">Repository link to be added</span>}</div>
  </article>
}

function App() {
  const [page,setPage] = useState(window.location.hash.slice(1) || 'home')
  const [dark,setDark] = useState(false)
  const [menu,setMenu] = useState(false)
  const [chat,setChat] = useState(false)
  const [messages,setMessages] = useState([{role:'assistant',content:'Hello! I’m Thijol’s portfolio assistant. Ask me about her education, skills, experience, projects, patents or achievements.'}])
  const [question,setQuestion] = useState('')
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')

  useEffect(() => {
    const sync = () => { const p = window.location.hash.slice(1); setPage(pages.some(x=>x[0]===p)?p:'home'); setMenu(false) }
    window.addEventListener('hashchange',sync)
    return () => window.removeEventListener('hashchange',sync)
  },[])

  async function ask(q) {
    const value = q || question
    if (!value.trim() || busy) return
    const next = [...messages,{role:'user',content:value.trim()}]
    setMessages(next); setQuestion(''); setBusy(true); setError('')
    try {
      const response = await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next.slice(-10)})})
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Assistant unavailable')
      setMessages(current=>[...current,{role:'assistant',content:data.reply}])
    } catch(e) { setError(e.message || 'Please try again.') }
    finally { setBusy(false) }
  }

  const intro = (n,label,title,desc) => <div className="mb-14 grid gap-6 md:grid-cols-[.55fr_1.45fr]"><p className={'text-[10px] font-semibold uppercase tracking-widest '+muted}>{n} / {label}</p><div><h1 className="font-display text-5xl font-semibold leading-none tracking-[-.07em] sm:text-7xl">{title}</h1>{desc && <p className={'mt-6 max-w-2xl text-sm leading-7 '+muted}>{desc}</p>}</div></div>

  const home = <div className="space-y-24">
    <section className="grid min-h-[68vh] items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
      <div><p className={'mb-6 text-[10px] font-semibold uppercase tracking-[.22em] '+muted}>Java Full Stack Developer · AI & Data Science</p><h1 className="font-display text-[clamp(4.5rem,12vw,10rem)] font-semibold leading-[.78] tracking-[-.1em]">THIJOL<br/><span className={muted}>MERI. M</span></h1><p className={'mt-9 max-w-lg text-sm leading-7 '+muted}>Creating ideas. Engineering the future. I build thoughtful software experiences across full-stack development and applied AI.</p><div className="mt-9 flex flex-wrap gap-3"><a className={button} href="#projects">Explore projects ↗</a><a className={button} href="#contact">Work with me</a></div></div>
      <div className="mx-auto w-full max-w-[390px] lg:ml-auto"><div className={'relative border p-3 '+line}><span className="absolute -left-2 -top-2 h-8 w-8 border-l-2 border-t-2 border-current"/><span className="absolute -right-2 -top-2 h-8 w-8 border-r-2 border-t-2 border-current"/><span className="absolute -bottom-2 -left-2 h-8 w-8 border-b-2 border-l-2 border-current"/><span className="absolute -bottom-2 -right-2 h-8 w-8 border-b-2 border-r-2 border-current"/><img src="/images/profile.jpg" alt="Thijol Meri M" className="aspect-square w-full object-cover grayscale"/><p className={'mt-3 text-[9px] uppercase tracking-widest '+muted}>Portrait / Thijol Meri M</p></div></div>
    </section>
    <section className="grid gap-8 bg-[#171717] p-8 text-white dark:bg-[#f4f4ef] dark:text-black sm:p-12 md:grid-cols-2"><p className="text-[10px] uppercase tracking-widest opacity-60">A little about my approach</p><div><h2 className="font-display text-3xl font-semibold tracking-tight">Mind for innovation. A passion for development.</h2><p className="mt-5 text-sm leading-7 opacity-70">B.Tech (Hons.) Artificial Intelligence & Data Science student with a focus on Java, Spring Boot, React.js, REST APIs and MySQL, alongside an academic foundation in AI.</p><a href="#about" className="mt-7 inline-block text-[10px] uppercase underline underline-offset-4">More about me ↗</a></div></section>
    <section><div className="mb-8 flex items-end justify-between"><div><p className={'text-[10px] uppercase tracking-widest '+muted}>Selected work</p><h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">A few things I’ve built.</h2></div><a href="#projects" className={'text-[10px] uppercase tracking-widest '+muted}>All projects ↗</a></div><div className="grid gap-4 md:grid-cols-2">{projects.slice(0,4).map((p,i)=><ProjectCard key={p.name} p={p} i={i}/>)}</div></section>
  </div>

  let content
  if(page==='home') content=home
  else if(page==='about') content=<>{intro('01','About me',<>Curious by nature.<br/>Building through practice.</>,'Final-year B.Tech (Hons.) Artificial Intelligence & Data Science student at Arunachala College of Engineering for Women, Anna University. Expected graduation: 2027. CGPA: 8.78/10. Primary career direction: Java Full Stack Development.') }<div className="grid gap-8 md:grid-cols-3">{[['8.78/10','Current CGPA'],['2027','Expected graduation'],['AI & DS','Degree']].map(([v,l])=><div key={l} className={'border-t pt-5 '+line}><p className="font-display text-4xl font-semibold">{v}</p><p className={'mt-2 text-[10px] uppercase tracking-widest '+muted}>{l}</p></div>)}</div><div className="mt-14 grid gap-8 border-t border-black/15 pt-8 dark:border-white/15 md:grid-cols-2"><div><h2 className="font-display text-2xl font-semibold">What drives me</h2><p className={'mt-4 text-sm leading-7 '+muted}>I enjoy taking ideas from concept to working applications—understanding a problem, designing the flow, implementing features and refining the experience.</p></div><div><h2 className="font-display text-2xl font-semibold">Career direction</h2><p className={'mt-4 text-sm leading-7 '+muted}>Seeking entry-level Java Full Stack and software engineering opportunities, with interest in AI-enabled products.</p></div></div></>
  else if(page==='projects') content=<>{intro('02','Selected work',<>Projects built<br/>with curiosity.</>,'A collection of software, AI, climate-tech, learning and innovation projects. Follow the repository links to explore available source code.')}<div className="grid gap-4 md:grid-cols-2">{projects.map((p,i)=><ProjectCard key={p.name} p={p} i={i}/>)}</div></>
  else if(page==='experience') content=<>{intro('03','Experience',<>Learning by<br/>doing the work.</>,'Internship and training experiences that helped build practical foundations in software development, data science and analytics.')}<div className="space-y-8">{experience.map(([year,company,role,desc])=><article key={company} className={'grid gap-4 border-t pt-6 '+line+' md:grid-cols-[100px_1fr_1fr]'}><span className={'text-sm '+muted}>{year}</span><div><h2 className="font-display text-2xl font-semibold">{company}</h2><p className={'mt-2 text-[10px] uppercase tracking-widest '+muted}>{role}</p></div><p className={'text-sm leading-7 '+muted}>{desc}</p></article>)}</div><div className={'mt-16 border p-6 '+line}><p className="text-[10px] uppercase tracking-widest">Professional practice</p><p className="mt-4 text-sm leading-7">Postman API testing · Manual / functional testing · Git and GitHub · Agile fundamentals. No professional cloud or containerization experience is claimed.</p></div></>
  else if(page==='skills') content=<>{intro('04','Technical skills',<>Tools I use.<br/>Concepts I apply.</>,'A practical skills overview, grounded in technologies and concepts studied or used in projects and training.')}<div className="grid gap-10 md:grid-cols-2">{Object.entries(skillGroups).map(([group,items])=><div key={group} className={'border-t pt-5 '+line}><h2 className={'text-[10px] font-semibold uppercase tracking-widest '+muted}>{group}</h2><div className="mt-5 flex flex-wrap gap-2">{items.map(s=><span key={s} className={'border px-4 py-3 text-sm '+line}>{s}</span>)}</div></div>)}</div></>
  else if(page==='recognition') content=<>{intro('05','Recognition & research',<>Ideas, research<br/>and recognition.</>,'Patent applications, publications, project showcases and competition experiences.')}<div className="grid gap-10 md:grid-cols-3">{[['Patent / innovation work',['HealthMate — application 202441083013, filed 30 October 2024','AquaCom — application 202541037934, filed 9 May 2025','Perceiva — smart walking stick concept']],['Publications',['Biodegradable Smart Packaging','AI-Based Student Digital Twin']],['Awards & showcases',['WITS Hackathon Winner — 2025','Thiran 2K25 Pitch Fest Winner','Pitch-A-Model Winner — SYNERGY 2K25','AXELYRA V2.5 — First Prize','MEGNAZ 2K26 Paper Presentation & Project Expo','AVENORA 2K24 Presentation']]].map(([title,items])=><div key={title} className={'border-t pt-5 '+line}><h2 className="font-display text-2xl font-semibold">{title}</h2><ul className="mt-6 space-y-4">{items.map(item=><li key={item} className={'text-sm leading-7 '+muted}>{item}</li>)}</ul></div>)}</div><p className={'mt-10 text-xs leading-6 '+muted}>Patent and publication details are summarized for portfolio display. Full document links can be added when available.</p></>
  else content=<>{intro('06','Contact',<>Let’s build<br/>something meaningful.</>,'Interested in entry-level software engineering opportunities, Java Full Stack roles, internships and collaborations. I’d love to hear from you.')}<div className={'grid gap-8 border-t pt-8 '+line+' md:grid-cols-2'}><div><p className={'text-[10px] uppercase tracking-widest '+muted}>Email</p><a className="mt-3 inline-block text-xl underline underline-offset-4" href="mailto:mthijolsheril@gmail.com">mthijolsheril@gmail.com ↗</a></div><div><p className={'text-[10px] uppercase tracking-widest '+muted}>Find me online</p><div className="mt-3 flex gap-5 text-sm"><a href="https://github.com/chalkydrop" target="_blank" rel="noreferrer" className="underline">GitHub ↗</a><a href="https://www.linkedin.com/in/thijol-meri-m-26142630a" target="_blank" rel="noreferrer" className="underline">LinkedIn ↗</a></div></div></div></>

  return <main className={(dark ? "dark " : "") + "min-h-screen bg-[#f2f2ee] text-[#111] transition-colors dark:bg-[#171717] dark:text-[#f4f4ef]"}>
    <aside className={'fixed inset-y-0 left-0 z-30 hidden w-[245px] flex-col justify-between border-r p-8 dark:border-white/15 lg:flex '+line}><div><a href="#home" className="font-display text-3xl font-bold tracking-tight">TM.</a><p className={'mt-2 text-[9px] uppercase tracking-widest '+muted}>Personal portfolio</p></div><nav className="space-y-6">{pages.map(([id,label,num])=><a key={id} href={'#'+id} className={'flex justify-between text-[10px] font-semibold uppercase tracking-widest '+(page===id?'opacity-100':'opacity-45 hover:opacity-100')}><span>{label}</span><span>{num}</span></a>)}</nav><div className="space-y-4"><button onClick={()=>setDark(v=>!v)} className={'border px-4 py-2 text-[9px] uppercase tracking-widest '+line}>{dark?'Light mode':'Dark mode'}</button><p className={'text-[9px] uppercase tracking-widest '+muted}>Chennai · India</p><a href="https://github.com/chalkydrop" target="_blank" rel="noreferrer" className={'block text-[9px] uppercase tracking-widest '+muted}>GitHub ↗</a></div></aside>
    <header className={'sticky top-0 z-30 flex items-center justify-between border-b bg-[#f2f2ee]/90 px-5 py-4 backdrop-blur dark:bg-[#171717]/90 lg:hidden '+line}><a href="#home" className="font-display text-2xl font-bold">TM.</a><div className="flex gap-4"><button onClick={()=>setDark(v=>!v)}>{dark?'☼':'◐'}</button><button onClick={()=>setMenu(v=>!v)} className="text-[10px] uppercase tracking-widest">{menu?'Close':'Menu'}</button></div></header>
    {menu&&<nav className={'fixed inset-x-0 top-14 z-20 border-b bg-white p-6 dark:bg-[#202020] lg:hidden '+line}>{pages.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)} className="block py-3 text-xs uppercase tracking-widest">{label}</a>)}</nav>}
    <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-8 sm:px-10 lg:ml-[245px] lg:px-16 lg:pt-12"><div className={'mb-12 flex justify-between border-b pb-4 text-[9px] uppercase tracking-widest '+line}><span>Thijol Meri M / Portfolio</span><span className={muted}>{pages.find(p=>p[0]===page)?.[1]||'Home'} · 2026</span></div><div key={page} className="page-enter min-h-[65vh]">{content}</div><footer className={'mt-24 flex justify-between gap-3 border-t pt-5 text-[9px] uppercase tracking-widest '+line}><span>© {new Date().getFullYear()} Thijol Meri M</span><span>Built with React + Vite</span></footer></div>
    <button onClick={()=>setChat(v=>!v)} className="fixed bottom-6 right-6 z-40 rounded-full bg-[#171717] px-5 py-4 text-[10px] font-semibold uppercase tracking-widest text-white shadow-2xl dark:bg-white dark:text-black">✳ Ask my AI</button>
    {chat&&<section className={'fixed bottom-24 right-4 z-50 flex h-[min(600px,72vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden border bg-white shadow-2xl dark:bg-[#202020] '+line}><div className="flex justify-between bg-[#171717] p-4 text-white dark:bg-white dark:text-black"><div><p className="text-xs font-semibold">Thijol’s Portfolio Assistant</p><p className="mt-1 text-[9px] opacity-60">Ask about skills, work and projects</p></div><button onClick={()=>setChat(false)}>✕</button></div><div className="flex-1 space-y-3 overflow-y-auto p-4">{messages.map((m,i)=><div key={i} className={'max-w-[90%] whitespace-pre-wrap rounded-xl p-3 text-xs leading-6 '+(m.role==='user'?'ml-auto bg-black text-white dark:bg-white dark:text-black':'bg-black/5 dark:bg-white/10')}>{m.content}</div>)}{busy&&<p className="text-xs text-zinc-500">Thinking…</p>}{error&&<p className="text-xs text-red-500">{error}</p>}</div><div className="border-t border-black/10 p-3 dark:border-white/10"><div className="mb-3 flex flex-wrap gap-2">{['What are her strongest skills?','Tell me about DocuMind AI','What roles is she seeking?'].map(q=><button key={q} onClick={()=>ask(q)} className="rounded-full border border-black/15 px-2 py-1 text-[9px] dark:border-white/15">{q}</button>)}</div><form onSubmit={e=>{e.preventDefault();ask()}} className="flex gap-2"><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about Thijol…" className="min-w-0 flex-1 border border-black/15 bg-transparent px-3 py-2 text-xs outline-none dark:border-white/15"/><button disabled={busy||!question.trim()} className="bg-black px-4 text-xs text-white disabled:opacity-40 dark:bg-white dark:text-black">Send</button></form></div></section>}
  </main>
}
export default App
