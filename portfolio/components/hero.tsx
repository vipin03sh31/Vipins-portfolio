"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Opening } from "./opening";
import { Mail, MapPin, RotateCcw } from "lucide-react";
import { Magnet, Socials, ResumeButton } from "./interactions";

function LocalTime() {
  const [time,setTime]=useState("");
  useEffect(()=>{
    const fmt = new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata", hour:"2-digit",minute:"2-digit", hour12:false});
    const tick=()=>setTime(fmt.format(new Date()));
    tick();const timer=window.setInterval(tick,10000);
    return ()=>clearInterval(timer);
  },[]);
  return <span className="clock">{time} IST</span>;
}

function Dust(){
  const ref=useRef<HTMLCanvasElement>(null);
  const reduce=useReducedMotion();
  useEffect(()=>{
    const canvas=ref.current!;
    const ctx=canvas.getContext("2d");
    if(!ctx) return;
    let width=0,height=0,frame=0,loop=0,visible=false;
    const pointer={x:-9999,y:-9999};
    const particles=Array.from({length:420},()=>({
      x:Math.random(), y:Math.random(), z:Math.random(), phase:Math.random()*6.28, speed:0.1+Math.random()*.38
    }));
    function draw(time:number){
      if(!ctx)return;
      if(visible && !reduce)loop=requestAnimationFrame(draw);
      if(time-frame<32 && time>0)return;
      frame=time;
      const sec=time*.001;
      ctx.clearRect(0,0,width,height);
      ctx.fillStyle="white";
      const scroll=Math.min(1,scrollY/height);
      for(let i=0;i<(width<670?180:particles.length);i++){
        const p=particles[i];
        const x=p.x*width+Math.cos(sec*p.speed+p.phase)*12;
        const y=(p.y*height+height-((sec*p.speed*6)%height))%height;
        const dy=pointer.y-y,dx=pointer.x-x;
        const force=Math.max(0,1-Math.sqrt(dx*dx+dy*dy)/155);
        const size=.4+p.z*1.25+force;
        ctx.globalAlpha=Math.max(0,Math.min(.9,(.12+.17*Math.sin(p.phase+sec*p.speed*3)+p.z*.32)*(.65+force)+scroll*.25));
        ctx.fillRect(x-dx*force*.42,y-dy*force*.42,size,size);
      }
    }
    function size(){
      const dpr=Math.min(devicePixelRatio,1.75);
      width=canvas.clientWidth; height=canvas.clientHeight;
      canvas.width=width*dpr;canvas.height=height*dpr;
      ctx!.setTransform(dpr,0,0,dpr,0,0);
      if(reduce)draw(0);
    }
    const move=(e:PointerEvent)=>{pointer.x=e.clientX;pointer.y=e.clientY};
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      cancelAnimationFrame(loop);
      if(visible)draw(0);
    });
    size();observer.observe(canvas);
    window.addEventListener("resize",size);
    if(!reduce)window.addEventListener("pointermove",move,{passive:true});
    return ()=>{cancelAnimationFrame(loop);observer.disconnect();window.removeEventListener("resize",size);window.removeEventListener("pointermove",move)};
  },[reduce]);
  return <canvas className="dust" ref={ref} aria-hidden/>;
}

export function Hero(){
  const [run,setRun]=useState(0);
  const hero=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:hero,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],["0%","18%"]);
  const opacity=useTransform(scrollYProgress,[0,.85],[1,0]);
  return <section className="hero" id="home" ref={hero} aria-labelledby="hero-heading"
    onPointerMove={e=>{
      if(e.pointerType!=="mouse" || reduced)return;
      const rect=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx",((e.clientX/rect.width-.5)*18)+"px");
      e.currentTarget.style.setProperty("--my",(((e.clientY-rect.top)/rect.height-.5)*10)+"px");
    }}>
    <Opening key={run} replay={run>0}/>
    <motion.div className="scene" style={reduced?{}:{y,opacity}} aria-hidden>
      <img className="portrait" src="/images/portrait.webp" alt="" fetchPriority="high" />
    </motion.div>
    <Dust/>
    <div className="hero-copy">
      <h1 id="hero-heading">
        <span className="sr-only">Vipin Sharma, software developer </span>
        <span className="main-title silver">Portfolio</span>
      </h1>
      <div className="hero-info flex items-center justify-between">
        <div className="intro-title">
          <p>Full-Stack <em>Developer</em></p>
          <span>Python &amp; SQL Enthusiast</span>
        </div>
        <div className="hero-buttons flex items-center gap-3">
          <Magnet><a className="pill primary" href="#contact"><Mail size={18}/>Get in touch</a></Magnet>
          <ResumeButton/>
        </div>
      </div>
    </div>
    <div className="wide hero-base flex items-center justify-between">
      <div className="hero-tools flex items-center">
        <Socials/>
        <button type="button" className="replay" aria-label="Replay intro" title="Replay intro"
          onClick={()=>{
            if(window.scrollY>0) window.scrollTo({top:0,behavior:"instant"});
            setRun(v=>v+1);
          }}>
          <RotateCcw size={16}/><span>Replay intro</span>
        </button>
      </div>
      <a className="scroll-hint mono" href="#about" aria-label="Scroll to About">
        <span className="mouse" aria-hidden/> Scroll to explore
      </a>
      <div className="location flex items-center"><MapPin size={16} strokeWidth={1.7}/>Delhi, India<LocalTime/></div>
    </div>
  </section>
}
