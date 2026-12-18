import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Github, Linkedin, Radio, Workflow } from 'lucide-react';
import { notes, profile, projects, type Project } from './content';
import { caseStudies, articleGuides, type Detail } from './details';
import './portfolio.css';

const Tetris = lazy(() => import('./games/tetris/Tetris'));
const nav = [['Work','/projects'],['Writing','/articles'],['About','/about']] as const;

function Frame() {
  const location = useLocation();
  useEffect(() => {
    const title = location.pathname === '/' ? '' :
      location.pathname.startsWith('/projects') ? 'Work | ' :
      /^\/(articles|blogs?|writing)(\/|$)/.test(location.pathname) ? 'Writing | ' : '';
    document.title = title + 'Deepansh Gupta · Software Engineer';
    if (location.hash === '#selected-work') document.getElementById('selected-work')?.scrollIntoView();
    else if (!location.hash) window.scrollTo(0,0);
  },[location.pathname,location.hash]);

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header"><div className="shell head-inner">
      <Link className="brand" to="/" aria-label="devacius home"><span className="brand-mark"><Code2 size={19}/></span><span>devacius<span className="accent">.</span></span></Link>
      <nav aria-label="Primary navigation">{nav.map(([label,to]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav>
      <a className="head-link" href={profile.github} aria-label="GitHub profile"><Github size={18}/><span>GitHub</span><ArrowUpRight size={14}/></a>
    </div></header>
    <main id="main-content" className="shell" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/projects" element={<Work/>}/>
        <Route path="/projects/:id" element={<ProjectPage/>}/>
        {['/articles','/blogs','/writing'].map(path => <Route key={path} path={path} element={<Writing/>}/>)}
        {['/articles/:id','/blog/:id','/blogs/:id'].map(path => <Route key={path} path={path} element={<NotePage/>}/>)}
        {['/about','/hire','/use','/photos'].map(path => <Route key={path} path={path} element={<About/>}/>)}
        <Route path="/games" element={<PageLead label="SIDE PROJECT" title="Playground" description="An old browser game, still here for a quick break."><Link className="btn primary" to="/tetris">Play Tetris <ArrowRight size={17}/></Link></PageLead>}/>
        <Route path="/tetris" element={<Suspense fallback={<p>Loading Tetris…</p>}><Tetris/></Suspense>}/>
        <Route path="*" element={<Missing to="/" label="Go to home"/>}/>
      </Routes>
    </main>
    <footer className="site-footer"><div className="shell footer-inner">
      <div><Link to="/" className="footer-brand">devacius<span className="accent">.</span></Link><p>{profile.name} · Bengaluru, India</p></div>
      <div className="footer-links"><Link to="/games">Playground</Link><a href={profile.github}>GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin}>LinkedIn <ArrowUpRight size={13}/></a></div>
    </div></footer>
  </>;
}

function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow"><span className="signal-dot"/> DEEPANSH GUPTA <span className="eyebrow-divider"/> BENGALURU, IN</p>
        <h1>Software that<br className="wide-break"/> <em>gets work done.</em></h1>
        <p className="hero-intro">I build full-stack products and applied AI systems, from document workflows to realtime voice and the checks that make agents more reliable.</p>
        <div className="actions"><a href="#selected-work" className="btn primary">Explore my work <ArrowDown size={17}/></a><a className="btn secondary" href={profile.github}>GitHub <ArrowUpRight size={16}/></a></div>
      </div>
      <div className="diagram" aria-hidden="true">
        <div className="diagram-top"><span><Workflow size={17}/> SYSTEM SKETCH</span><span className="diagram-live">01 / 01</span></div>
        <div className="diagram-grid">
          <div className="diagram-node node-1"><span>01</span><strong>Understand</strong><small>documents · voice · context</small></div>
          <div className="connector"/>
          <div className="diagram-node node-2"><span>02</span><strong>Act</strong><small>agents · APIs · workflows</small></div>
          <div className="connector"/>
          <div className="diagram-node node-3"><span>03</span><strong>Verify</strong><small>evals · traces · human review</small></div>
        </div>
        <div className="diagram-bottom"><Radio size={15}/> DESIGN FOR THE OUTCOME</div>
      </div>
    </section>
    <section id="selected-work" className="section-block"><SectionLead label="01 / WORK" title="Selected work" to="/projects" link="All projects"/><div className="project-grid">{[...projects.slice(2,4),...projects.slice(0,2)].map(p=><ProjectCard key={p.id} p={p} i={projects.indexOf(p)}/>)}</div></section>
    <section className="section-block evidence"><SectionLead label="02 / CAPABILITIES" title="What I bring" to="/about" link="About me"/>
      <div className="evidence-grid">
        <div><h3>Applied AI</h3><p>Document extraction, validated model actions and regression testing.</p><Link className="text-link" to="/projects/document-ai">Document AI <ArrowRight size={15}/></Link></div>
        <div><h3>Forward deployed engineering</h3><p>Build around a workflow, then prove it works end to end in a live demo.</p><Link className="text-link" to="/projects/realtime-voice">Voice interface <ArrowRight size={15}/></Link></div>
        <div><h3>Technical product</h3><p>Define what should be automated and where humans still own decisions.</p><Link className="text-link" to="/projects/slack-handoffs">Agent handoffs <ArrowRight size={15}/></Link></div>
        <div><h3>Software engineering</h3><p>Async job design, indexed retrieval and data structures practice.</p><div className="evidence-links"><Link className="text-link" to="/articles/report-jobs-that-survive-retries">System design <ArrowRight size={15}/></Link><Link className="text-link" to="/projects/desktop-search-engine">Search index <ArrowRight size={15}/></Link><a className="text-link" href={profile.leetcode}>LeetCode <ArrowUpRight size={15}/></a></div></div>
      </div>
    </section>
    <section className="section-block home-notes"><SectionLead label="03 / WRITING" title="Engineering notes" to="/articles" link="All notes"/><div className="note-list">{notes.map((n,i)=><NoteCard key={n.id} n={n} i={i}/>)}</div></section>
  </>;
}

function PageLead({label,title,description,children}: {label:string;title:string;description:string;children?:React.ReactNode}) {
  return <header className="page-lead"><p className="eyebrow"><span className="signal-dot"/>{label}</p><h1>{title}<span className="accent">.</span></h1><p className="page-intro">{description}</p>{children}</header>;
}
function SectionLead({label,title,to,link}: {label:string;title:string;to:string;link:string}) {
  return <div className="section-lead"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div><Link className="text-link" to={to}>{link}<ArrowRight size={16}/></Link></div>;
}
function ProjectCard({p,i}: {p:Project;i:number}) {
  return <Link className={`project-card ${p.type === 'Now' ? 'live-card' : ''}`} to={`/projects/${p.id}`} aria-label={p.title}>
    <div className="card-meta"><span className="card-num">{String(i+1).padStart(2,'0')} / {p.type === 'Now' ? 'CURRENT' : 'BUILT'}</span><span className="status"><span/>{p.status}</span></div>
    <h3>{p.title}</h3><p>{p.outcome}</p>
    <div className="card-bottom"><ul className="tags">{p.tags.map(t=><li key={t}>{t}</li>)}</ul><span className="card-arrow" aria-hidden="true"><ArrowUpRight size={19}/></span></div>
  </Link>;
}
function Work() {
  const [filter,setFilter] = useState<'All' | Project['type']>('All');
  const matching = filter === 'All' ? projects : projects.filter(p=>p.type===filter);
  return <section className="page-block">
    <PageLead label="01 / WORK" title="Projects" description="What I’m working on now, alongside selected systems and tools I’ve built."/>
    <div className="filter-row"><div className="filters" role="group" aria-label="Filter projects">{(['All','Now','Built'] as const).map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f === 'Now' ? 'Working on' : f}</button>)}</div><p aria-live="polite">{matching.length} {matching.length===1?'project':'projects'}</p></div>
    <div className="project-grid">{matching.map(p=><ProjectCard key={p.id} p={p} i={projects.indexOf(p)}/>)}</div>
  </section>;
}
function ProjectPage() {
  const {id} = useParams();
  const p = projects.find(x=>x.id===id);
  if(!p) return <Missing to="/projects" label="Back to projects"/>;
  return <div className="read-page">
    <Link className="text-link" to="/projects"><ArrowLeft size={16}/> All projects</Link>
    <PageLead label={p.status.toUpperCase()} title={p.title} description={p.summary}/>
    <DetailBody detail={caseStudies[p.id]} extra={<><ul className="tags" aria-label="Technologies and topics">{p.tags.map(t=><li key={t}>{t}</li>)}</ul>{p.url && <a className="btn secondary source-link" href={p.url}>View source on GitHub <ArrowUpRight size={17}/></a>}</>}/>
  </div>;
}
function NoteCard({n,i}: {n:typeof notes[number];i:number}) {
  return <Link className="note-card" to={`/articles/${n.id}`} aria-label={n.title}><span className="note-number">{String(i+1).padStart(2,'0')}</span><div><p className="eyebrow">{n.topic}</p><h3>{n.title}</h3><p>{n.summary}</p></div><ArrowUpRight className="note-arrow" size={21} aria-hidden="true"/></Link>;
}
function Writing() {
  return <section className="page-block"><PageLead label="03 / WRITING" title="Engineering notes" description="Short notes on building and testing useful software."/>
    <div className="note-list">{notes.map((n,i)=><NoteCard key={n.id} n={n} i={i}/>)}</div>
    <p className="writing-out"><a className="text-link" href={profile.medium}>More writing on Medium <ArrowUpRight size={16}/></a></p>
  </section>;
}
function NotePage() {
  const {id} = useParams();
  const n = notes.find(x=>x.id===id);
  if(!n) return <Missing to="/articles" label="Back to writing" description="This older article link isn’t in the current archive. Browse the engineering notes or visit Medium for more writing." medium/>;
  return <div className="read-page"><Link className="text-link" to="/articles"><ArrowLeft size={16}/> All notes</Link>
    <PageLead label={`ENGINEERING NOTE / ${n.topic.toUpperCase()}`} title={n.title} description={n.summary}/>
    <DetailBody detail={articleGuides[n.id]} />
  </div>;
}
function Emphasis({text}: {text:string}) {
  return <>{text.split('**').map((part,i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</>;
}

function DetailBody({detail,extra}: {detail:Detail;extra?:React.ReactNode}) {
  return <article className="detail-content">
    <section className="detail-highlight" aria-label="At a glance">
      <p className="eyebrow">At a glance</p>
      <p className="detail-pull"><Emphasis text={detail.takeaway}/></p>
      <dl className="detail-facts">{detail.facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <div className="detail-layout">
      <div className="read-body detail-sections">
        {detail.sections.map(section => <section className="detail-section" id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map(text => <p key={text}><Emphasis text={text}/></p>)}
          {!!section.bullets?.length && <ul className="detail-bullets">{section.bullets.map(text => <li key={text}><Emphasis text={text}/></li>)}</ul>}
          {section.example && <aside className="detail-example"><p className="eyebrow">{section.example.label}</p><p><Emphasis text={section.example.text}/></p></aside>}
        </section>)}
        {!!detail.references?.length && <section className="detail-section" id="further-reading"><h2>Further reading</h2><ul className="detail-bullets">{detail.references.map(([label,url]) => <li key={url}><a className="detail-reference" href={url}>{label} <ArrowUpRight size={14} aria-hidden="true"/></a></li>)}</ul></section>}
        {extra && <div className="detail-extra">{extra}</div>}
      </div>
      <nav className="detail-toc" aria-label="On this page"><span className="eyebrow">On this page</span>{detail.sections.map(section => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}{!!detail.references?.length && <a href="#further-reading">Further reading</a>}</nav>
    </div>
  </article>;
}

function About() {
  return <section className="page-block about"><PageLead label="04 / ABOUT" title="Deepansh Gupta" description="Software engineer based in Bengaluru, working across full-stack product engineering and applied AI."/>
    <article className="read-body"><h2>What I build</h2><p>I like taking a workflow apart, finding the thing that makes it slow or unreliable, and carrying the fix through to something people can use. Recent work spans document processing, realtime voice, and ways to test agent behavior before it changes in production.</p><div className="actions"><a className="btn primary" href={profile.linkedin}><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a><a className="btn secondary" href={profile.github}><Github size={17}/> GitHub <ArrowUpRight size={15}/></a></div></article>
  </section>;
}
function Missing({to,label,description='This page doesn’t exist.',medium}: {to:string;label:string;description?:string;medium?:boolean}) {
  return <section className="page-block"><PageLead label="404 / NOT FOUND" title="Page not found" description={description}/><div className="actions"><Link className="btn primary" to={to}><ArrowLeft size={16}/>{label}</Link>{medium && <a className="btn secondary" href={profile.medium}>Visit Medium <ArrowUpRight size={16}/></a>}</div></section>;
}

export default function App() { return <BrowserRouter><Frame/></BrowserRouter>; }
