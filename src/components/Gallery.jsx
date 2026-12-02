import {useState,useEffect,useCallback} from 'react';import {X,ChevronLeft,ChevronRight} from 'lucide-react';
export default function Gallery({photos,label}){
 const [open,setOpen]=useState(null);const [bad,setBad]=useState({});
 const go=useCallback(d=>setOpen(o=>(o+d+photos.length)%photos.length),[photos.length]);
 useEffect(()=>{if(open===null)return;const k=e=>{if(e.key==='Escape')setOpen(null);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[open,go]);
 const Img=({i})=>bad[i]?<div className="ph"><span>Foto {i+1}</span><small>{photos[i]}</small></div>:<img src={photos[i]} alt={`${label} – foto ${i+1}`} loading="lazy" onError={()=>setBad(b=>({...b,[i]:1}))}/>;
 let t0=0;
 return <><div className="gallery">{photos.map((_,i)=><button key={i} className={`g g${i}`} onClick={()=>setOpen(i)} aria-label={`Abrir foto ${i+1}`}><Img i={i}/></button>)}</div>
 {open!==null&&<div className="lightbox" role="dialog" aria-modal="true" onTouchStart={e=>{t0=e.touches[0].clientX}} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-t0;if(Math.abs(d)>50)go(d<0?1:-1)}} onClick={()=>setOpen(null)}>
  <button className="lb-btn x" onClick={()=>setOpen(null)} aria-label="Cerrar"><X/></button>
  <button className="lb-btn l" onClick={e=>{e.stopPropagation();go(-1)}} aria-label="Anterior"><ChevronLeft/></button>
  <div onClick={e=>e.stopPropagation()} className="lb-img"><Img i={open}/><p>{open+1} / {photos.length}</p></div>
  <button className="lb-btn r" onClick={e=>{e.stopPropagation();go(1)}} aria-label="Siguiente"><ChevronRight/></button></div>}</>;
}
