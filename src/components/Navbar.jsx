import {useState,useEffect} from 'react';import {Menu,X} from 'lucide-react';import {motion,useScroll} from 'framer-motion';
const links=[['conferencias','Conferencias'],['c1','1 · Legal'],['c2','2 · Clan'],['c3','3 · Datos'],['c4','4 · Seguridad'],['reflexion','Reflexión']];
export default function Navbar(){const [o,setO]=useState(false);const {scrollYProgress}=useScroll();
 useEffect(()=>{document.body.style.overflow=o?'hidden':''},[o]);
 const go=id=>{setO(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};
 return <header className="nav"><motion.div className="progress" style={{scaleX:scrollYProgress}}/>
 <button className="brand" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>&lt;DevFest/&gt;</button>
 <nav className={o?'open':''}>{links.map(([id,l])=><button key={id} onClick={()=>go(id)}>{l}</button>)}</nav>
 <button className="burger" onClick={()=>setO(!o)} aria-label="Menú">{o?<X/>:<Menu/>}</button></header>}
