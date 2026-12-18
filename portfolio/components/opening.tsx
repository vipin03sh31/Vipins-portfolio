"use client";
import { useEffect, useRef, useState } from "react";
import { FastForward } from "lucide-react";
import { particleName } from "./particle-name";
import { assemblyTime, holdTime, resolveTime } from "./portrait-particles";

const nameTime = 3650;
const duration = nameTime + assemblyTime + holdTime + resolveTime;
const greeting = "Hey Recruiters!";

function Greeting(){
  const ref = useRef<HTMLButtonElement>(null);
  const ripple = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.querySelectorAll("span").forEach((letter,i) => {
      letter.animate([
        {transform:"translateY(0)"},
        {transform:"translateY(-.32em) scale(1.1)",color:"var(--accent)",offset:.4},
        {transform:"translateY(0)"}
      ], {duration:330, delay:i*28, easing:"ease-in-out"});
    });
  };
  return <button type="button" ref={ref} className="recruiter-hello" aria-label={greeting}
    onPointerEnter={e=>{if(e.pointerType==="mouse")ripple()}} onClick={ripple}>
    {Array.from(greeting).map((letter,i)=><span key={i} aria-hidden
      style={{animationDelay:(980+i*52)+"ms"}}>{letter}</span>)}
  </button>;
}

export function Opening({replay}:{replay:boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase,setPhase] = useState<"boot"|"playing"|"assembling"|"resolving"|"leaving"|"finished">("boot");
  const leave = useRef<()=>void>(()=>{});

  const finished = phase === "finished";
  useEffect(()=>{
    if (finished) return;
    const panel = ref.current!;
    const surface = canvas.current!;
    const root = document.documentElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || (!replay && (!root.dataset.intro || scrollY > 8))) {
      setPhase("finished");
      return;
    }
    const portrait = panel.parentElement?.querySelector<HTMLImageElement>(".portrait");
    const light = new Image();
    const preparePhoto = () => {
      if(root.dataset.theme==="light" && !light.src) light.src="/images/portrait-light.webp";
    };
    preparePhoto();
    let done = false;
    let assembling = false;
    let revealTimer:number, resolveTimer:number;
    let engine: ReturnType<typeof particleName>;
    let finishTimer: number;
    let closing = false;
    const resize = () => {
      if (done || closing) return;
      if (assembling) {finish();return}
      preparePhoto();
      engine?.dispose();
      engine = particleName(surface);
      panel.toggleAttribute("data-painted", Boolean(engine));
    };
    const finish = () => {
      if (closing || done) return;
      closing = true;
      window.clearTimeout(resolveTimer);
      window.clearTimeout(revealTimer);
      if (!assembling) engine?.release();
      setPhase("leaving");
      finishTimer = window.setTimeout(()=>setPhase("finished"), 480);
    };
    const skip = () => {
      closing = true;
      setPhase("finished");
    };
    const key = (e:KeyboardEvent) => {
      if(e.key === "Escape") skip();
      if(e.key === "Enter" && document.activeElement === document.body) finish();
    };
    let down: {x:number;y:number}|undefined;
    let dragged = false;
    const move = (e:PointerEvent) => {
      if (e.type === "pointerdown") {
        down = {x:e.clientX,y:e.clientY};
        dragged = false;
      } else if (down && Math.hypot(e.clientX-down.x,e.clientY-down.y)>8) {
        dragged = true;
      }
      const rect = surface.getBoundingClientRect();
      engine?.move({x:e.clientX-rect.left, y:e.clientY-rect.top});
    };
    const clearPointer = () => { down = undefined; engine?.move(null) };
    const clickCanvas = () => { if (!dragged) finish() };
    const onScroll = () => { if (window.scrollY > 8) skip() };
    const startPortrait = () => {
      if(done || closing) return;
      const photo = root.dataset.theme === "light" ? light : portrait;
      if(!portrait || !photo || !engine?.toPortrait(photo,portrait)) {
        finish();
        return;
      }
      assembling = true;
      panel.setAttribute("data-portrait","");
      setPhase("assembling");
      resolveTimer = window.setTimeout(()=>{
        if (done || closing) return;
        setPhase("resolving");
        revealTimer = window.setTimeout(finish,resolveTime);
      },assemblyTime + holdTime);
    };
    const auto = window.setTimeout(startPortrait, nameTime);
    leave.current = finish;
    setPhase("playing");
    resize();
    if(document.fonts.status !== "loaded") document.fonts.ready.then(resize);
    if (replay) requestAnimationFrame(()=>{ if (!done) panel.querySelector<HTMLButtonElement>(".enter")?.focus({preventScroll:true}) });
    const observe = new ResizeObserver(()=> {
      if(Math.abs(surface.width - surface.clientWidth * Math.min(devicePixelRatio,2)) > 1 ||
        Math.abs(surface.height - surface.clientHeight * Math.min(devicePixelRatio,2)) > 1) resize();
    });
    observe.observe(surface);
    const themeObserver = new MutationObserver(resize);
    themeObserver.observe(root,{attributes:true,attributeFilter:["data-theme"]});
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("hashchange",skip);
    window.addEventListener("keydown",key);
    motion.addEventListener("change",skip);
    surface.addEventListener("click",clickCanvas);
    surface.addEventListener("pointermove",move);
    surface.addEventListener("pointerdown",move);
    surface.addEventListener("pointerleave",clearPointer);
    surface.addEventListener("pointercancel",clearPointer);
    return ()=>{
      done = true;
      observe.disconnect();
      themeObserver.disconnect();
      window.clearTimeout(auto);
      window.clearTimeout(resolveTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
      engine?.dispose();
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("hashchange",skip);
      window.removeEventListener("keydown",key);
      motion.removeEventListener("change",skip);
      surface.removeEventListener("click",clickCanvas);
      surface.removeEventListener("pointermove",move);
      surface.removeEventListener("pointerdown",move);
      surface.removeEventListener("pointerleave",clearPointer);
      surface.removeEventListener("pointercancel",clearPointer);
    };
  },[replay,finished]);
  if (finished) return null;

  return <div ref={ref} className={"opening "+phase} style={{"--duration": duration+"ms", "--resolve":resolveTime+"ms"} as React.CSSProperties}>
    <span className="type-fallback silver" aria-hidden>Vipin Sharma</span>
    <canvas ref={canvas} aria-hidden/>
    {(phase==="playing" || phase==="assembling") && <Greeting/>}
    <div className="intro-prompt">
      <span className="pointer-tip">Move your cursor to scatter the letters</span>
      <span className="touch-tip">Swipe to scatter the letters</span>
    </div>
    <button type="button" className="enter" onClick={()=>leave.current()}>
      <span className="intro-countdown" aria-hidden>
        <svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" pathLength="100" /></svg>
        <FastForward size={15} />
      </span>
      Enter portfolio
    </button>
  </div>;
}
