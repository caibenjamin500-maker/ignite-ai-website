"use client";
import {useEffect,useState} from "react";
export default function IgniteEntrance(){
 const [active,setActive]=useState(false);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.hash)return;
  try{if(sessionStorage.getItem("ignite-intro-v1"))return;sessionStorage.setItem("ignite-intro-v1","1");}catch{}
  setActive(true);
  const timer=window.setTimeout(()=>setActive(false),2300);
  return ()=>window.clearTimeout(timer);
 },[]);
 useEffect(()=>{
  if(!active)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow="hidden";
  const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape" || e.key==="Tab")setActive(false);};
  window.addEventListener("keydown",onKey);
  return ()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",onKey);};
 },[active]);
 if(!active)return null;
 return <div className="ig-intro"><div className="ig-intro-type" aria-hidden="true"><span>Ignite</span><span>AI</span></div><div className="ig-fire" aria-hidden="true">{Array.from({length:13},(_,i)=><i key={i} style={{left:(i*9-8)+"%",animationDelay:(.82+(i%4)*.055)+"s",height:(90+(i%5)*16)+"vh"}}/>)}<img src="/ignite-logo.jpg" alt="" width="180" height="180"/></div><button className="ig-skip" onClick={()=>setActive(false)}>Skip intro</button></div>;
}
