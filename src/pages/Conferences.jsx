import {useState} from 'react';import {motion} from 'framer-motion';import {Shield,Terminal,Bot,Scale,AlertTriangle,CheckCircle2} from 'lucide-react';
import {conferences as C} from '../data/conferences.js';import Gallery from '../components/Gallery.jsx';import Reveal from '../components/Reveal.jsx';
const Head=({c})=><Reveal><span className="num">0{c.n}</span><h2>{c.title}</h2><p className="topic">{c.topic}</p></Reveal>;
export function ConferenceOne(){const c=C[0];return <section id={c.id} data-theme={c.theme} className="conf"><Head c={c}/>
 <Reveal><p className="lead">La IA transforma cómo creamos productos, documentos y soluciones, pero cada entrega sigue teniendo un responsable legal: nosotros.</p></Reveal>
 <div className="cases">{c.cases.map(k=><Reveal key={k.name} className="card"><Scale/><h3>{k.name}</h3><small>{k.court}</small>
  {[['¿Qué ocurrió?',k.what],['¿Cómo intervino la IA?',k.ai],['¿Cuál fue el error?',k.error],['¿Consecuencias?',k.result],['Enseñanza',k.lesson]].map(([a,b])=><p key={a}><b>{a}</b> {b}</p>)}
  <a href={k.src} target="_blank" rel="noreferrer">Fuente ↗</a></Reveal>)}</div>
 <blockquote className="quote">“{c.quote}”</blockquote><Gallery photos={c.photos} label="Conferencia 1"/></section>}
export function ConferenceTwo(){const c=C[1];const [a,setA]=useState(0);const [ph,setPh]=useState(0);const team=[[0,1],[0,1],[1,4],[1,2],[2,4],[3,4]][ph].map(i=>c.agents[i].r);
 return <section id={c.id} data-theme={c.theme} className="conf"><div className="aura"/><Head c={c}/>
 <div className="cases">{c.info.map(([t,d])=><Reveal key={t} className="card"><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
 <h3 className="sub">El clan</h3><div className="clan">{c.agents.map((g,i)=><motion.button key={g.r} whileHover={{y:-8,scale:1.03}} className={`agent ${a===i?'on':''}`} onClick={()=>setA(i)}><span className="kanji">{g.s}</span><b>Agente {g.r}</b></motion.button>)}</div>
 <motion.p key={a} initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="lead"><Bot/> {c.agents[a].d}</motion.p>
 <h3 className="sub">Expansión de dominio: el SDLC</h3><div className="sdlc">{c.sdlc.map((s,i)=><button key={s} className={ph===i?'on':''} onClick={()=>setPh(i)}>{s}</button>)}</div>
 <p className="lead">En <b>{c.sdlc[ph]}</b> colaboran: {team.join(' + ')}.</p>
 <Gallery photos={c.photos} label="Conferencia 2"/></section>}
export function ConferenceThree(){const c=C[2];const [s,setS]=useState(0);const max=Math.max(...c.demo.map(d=>d[1]));const top=[...c.demo].sort((a,b)=>b[1]-a[1])[0][0];
 return <section id={c.id} data-theme={c.theme} className="conf"><Head c={c}/><Reveal><p className="lead">{c.intro}</p></Reveal>
 <div className="flow">{c.steps.map(([t],i)=><button key={t} className={s===i?'on':s>i?'done':''} onClick={()=>setS(i)}><b>{i+1}</b>{t}</button>)}</div>
 <p className="lead"><Terminal/> {c.steps[s][1]}</p>
 <div className="dash"><span className="tag">DATOS FICTICIOS · DEMOSTRACIÓN</span>{s>=2?c.demo.map(([n,v])=><div key={n} className="bar"><span>{n}</span><motion.i initial={{width:0}} animate={{width:`${v/max*100}%`}}/><em>{v}</em></div>):<p>Avanza al paso 3 para consultar los datos…</p>}
 {s>=4&&<p className="out">Conclusión (demo): {top} lidera; Sur requiere atención.</p>}</div>
 <Gallery photos={c.photos} label="Conferencia 3"/></section>}
export function ConferenceFour(){const c=C[3];const [f,setF]=useState({});const n=Object.keys(f).length;
 return <section id={c.id} data-theme={c.theme} className="conf"><Head c={c}/>
 <Reveal><p className="lead">La IA acelera el desarrollo, pero el código generado puede introducir vulnerabilidades si nadie lo revisa.</p></Reveal>
 <h3 className="sub">¿Qué tan segura es una aplicación creada con IA?</h3><p>Marca los riesgos que ya revisaste: <b className="score">{n}/{c.risks.length}</b> cubiertos</p>
 <div className="scan"><i style={{width:`${n/c.risks.length*100}%`}}/></div>
 <div className="cases">{c.risks.map((r,i)=><div key={r.t} className={`card ${f[i]?'ok':''}`}><h3>{f[i]?<CheckCircle2/>:<AlertTriangle/>} {r.t}</h3><code>{r.bad}</code><p><b>Riesgo:</b> {r.why}</p><p><b>Prevención:</b> {r.fix}</p>
  <button onClick={()=>setF(x=>{const y={...x};if(y[i])delete y[i];else y[i]=1;return y})}>{f[i]?'Revisado ✓':'Marcar como revisado'}</button></div>)}</div>
 <blockquote className="quote"><Shield/> “{c.quote}”</blockquote><Gallery photos={c.photos} label="Conferencia 4"/></section>}
