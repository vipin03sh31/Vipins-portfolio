"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useScroll } from "framer-motion";
import { Sun, Moon, X, Menu, FileDown, Mail, Copy, Check } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { email, github, linkedin, navigation, resume } from "./content";

export function Reveal({children, className="", delay=0}: {children:ReactNode; className?:string; delay?:number}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    viewport={{ once:true, margin:"0px 0px -5% 0px" }}
    whileInView={reduced ? undefined : {opacity:[0.3,1], y:[28,0], transition:{duration:0.65, delay, ease:[.2,.7,.2,1]}}}>
      {children}
  </motion.div>
}

export function Magnet({children, className=""}:{children:ReactNode;className?:string}) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const opts={stiffness:250,damping:22};
  const mx=useSpring(x,opts), my=useSpring(y,opts);
  const reduced=useReducedMotion();
  return <motion.div className={"inline-flex "+className} style={{x:mx,y:my}}
    onPointerMove={e=>{
      if (e.pointerType!=="mouse" || reduced) return;
      const b=e.currentTarget.getBoundingClientRect();
      x.set((e.clientX-b.left-b.width/2)*.085);
      y.set((e.clientY-b.top-b.height/2)*.16);
    }}
    onPointerLeave={()=>{x.set(0);y.set(0)}}>
    {children}
  </motion.div>
}

function ThemeToggle(){
  const [light,setLight]=useState(false);
  useEffect(()=>setLight(document.documentElement.dataset.theme==="light"),[]);
  function toggle() {
    const theme=light?"dark":"light";
    const update=()=>{
      document.documentElement.dataset.theme=theme;
      setLight(!light);
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(update);
    } else update();
    try {localStorage.setItem("vs-theme",theme)}catch{}
  }
  return <button className="theme icon-control" aria-label={light?"Switch to dark theme":"Switch to light theme"} onClick={toggle}>
    {light?<Moon size={19}/>:<Sun size={20}/>}
  </button>
}

export function Wordmark(){
  return <a className="wordmark" href="#home" aria-label="Vipin Sharma, home">Vipin Sharma<span>.</span></a>
}

export function Header(){
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState("home");
  const [scrolled,setScrolled]=useState(false);
  const {scrollYProgress}=useScroll();
  const menu=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    const sections=navigation.map(([id])=>document.getElementById(id)!);
    const sync=()=>{
      const last=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.34).pop();
      setActive(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-6 ? "contact" : last?.id??"home");
      setScrolled(window.scrollY>32);
    }
    sync(); window.addEventListener("scroll",sync,{passive:true}); window.addEventListener("resize",sync);
    return ()=>{window.removeEventListener("scroll",sync);window.removeEventListener("resize",sync)};
  },[]);
  useEffect(()=>{
    if(!open) return;
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape"){setOpen(false);menu.current?.focus()}};
    const handleResize=()=>{if(window.innerWidth>960) setOpen(false)};
    window.addEventListener("keydown",close);window.addEventListener("resize",handleResize);
    return ()=>{window.removeEventListener("keydown",close);window.removeEventListener("resize",handleResize)};
  },[open]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    {open&&<div className="nav-shade" aria-hidden onClick={()=>setOpen(false)} />}
    <header className={"topbar "+(scrolled?"scrolled ":"")+(open?"open":"")}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
      <div className="wide flex items-center justify-between">
        <div onClick={()=>setOpen(false)}><Wordmark/></div>
        <div className="actions flex items-center">
          <button ref={menu} className="menu icon-control" onClick={()=>setOpen(!open)} aria-expanded={open}
            aria-label={open?"Close navigation":"Open navigation"} aria-controls="navigation">
            {open?<X size={24}/>:<Menu size={23}/>}
          </button>
          <nav id="navigation" aria-label="Main navigation" className="items-center">
            {navigation.map(([id,label])=><a href={"#"+id} key={id} onClick={()=>setOpen(false)}
              aria-current={active===id?"location":undefined}>{label}</a>)}
          </nav>
          <ThemeToggle/>
        </div>
      </div>
      <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
    </header>
  </>
}

export function Socials(){
  return <div className="socials flex items-center">
    <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={21}/></a>
    <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={20}/></a>
    <a href={"mailto:"+email} aria-label="Email Vipin"><Mail size={22} strokeWidth={1.7}/></a>
  </div>
}

export function ResumeButton(){
  return <Magnet><a className="pill secondary" href={resume} download="Vipin-Sharma-Resume.pdf"><FileDown size={18}/> Résumé</a></Magnet>
}

export function CopyEmail(){
  const [message,setMessage]=useState("");
  useEffect(()=>{
    if(!message) return;
    const timeout=setTimeout(()=>setMessage(""),2800);
    return ()=>clearTimeout(timeout);
  },[message]);
  async function copy(){
    try {await navigator.clipboard.writeText(email);setMessage("Email copied")}
    catch{
      const label=document.getElementById("email-address");
      if(label) window.getSelection()?.selectAllChildren(label);
      setMessage("Address selected. Copy to clipboard.");
    }
  }
  return <div className="relative flex items-center gap-2 sm:gap-4">
    <a id="email-address" href={"mailto:"+email}>{email}</a>
    <button className="icon-control copy" onClick={copy} aria-label="Copy email address">
      {message==="Email copied"?<Check size={19}/>:<Copy size={18}/>}
    </button>
    <span role="status" className="copy-status">{message}</span>
  </div>
}
