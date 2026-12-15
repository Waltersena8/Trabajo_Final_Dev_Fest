import { motion } from 'framer-motion'; import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar.jsx'; import Reveal from './components/Reveal.jsx'; import { conferences, finalQuote } from './data/conferences.js';
import { ConferenceOne, ConferenceTwo, ConferenceThree, ConferenceFour } from './pages/Conferences.jsx';
const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
export default function App() {
    return <>
        <Navbar />
        <section className="hero"><div className="orbs" /><motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9 }}>
            <p className="mono">// Universidad de La Sabana</p><h1>DEVFEST<br /><span>UNIVERSIDAD DE LA SABANA</span></h1>
            <p className="sub">Cuatro conferencias. Cuatro perspectivas. Una nueva forma de entender la tecnología.</p>
            <p>Esta es nuestra bitácora de lo que vivimos, aprendimos y cuestionamos en el DevFest.</p>
            <div className="btns"><button onClick={() => go('conferencias')}>Explorar conferencias</button><button className="ghost" onClick={() => go('reflexion')}>Nuestra experiencia</button></div></motion.div></section>
        <section id="conferencias" className="list"><h2>Las cuatro conferencias</h2><div className="cards">
            {conferences.map(c => <Reveal key={c.id}><motion.button whileHover={{ y: -8 }} data-theme={c.theme} className="ccard" onClick={() => go(c.id)}><span className="num">0{c.n}</span><h3>{c.title}</h3><p>{c.short}</p><small>{c.topic}</small><b>Explorar →</b></motion.button></Reveal>)}</div></section>
        <ConferenceOne /><ConferenceTwo /><ConferenceThree /><ConferenceFour />
        <section id="reflexion" className="final"><Reveal><h2>Reflexión final</h2>
            <p className="lead">La IA transforma cómo desarrollamos, trabajamos y resolvemos problemas. Usarla no significa dejar de pensar, aprender o asumir responsabilidades.</p>
            <ul><li><b>01</b> La IA necesita supervisión y responsabilidad legal.</li><li><b>02</b> Los agentes pueden transformar los procesos de desarrollo.</li><li><b>03</b> Podemos construir herramientas inteligentes que analicen información.</li><li><b>04</b> La velocidad nunca debe estar por encima de la seguridad.</li></ul>
            <blockquote className="quote big">“{finalQuote}”</blockquote></Reveal></section>
        <footer><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp /> Volver al inicio</button><p>DevFest · Universidad de La Sabana</p></footer></>
}
