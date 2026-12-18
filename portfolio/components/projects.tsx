"use client";
import {useRef, useState, useEffect} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { X, Globe, Plus, Maximize2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {projects,type Project} from "./content";
import {Reveal} from "./interactions";

function Actions({project}:{project:Project}){
  return <div className="project-links flex items-center flex-wrap">
    {project.demo&&<a href={project.demo} target="_blank" rel="noopener noreferrer"><Globe size={18}/>Live demo</a>}
    <a href={project.repo} target="_blank" rel="noopener noreferrer"><FaGithub size={18}/>GitHub</a>
  </div>;
}

function Preview({project,open}:{project:Project;open:()=>void}){
  const x=useMotionValue(0),y=useMotionValue(0);
  const cursorX=useSpring(x,{stiffness:400,damping:30});
  const cursorY=useSpring(y,{stiffness:400,damping:30});
  const reduce=useReducedMotion();
  return <button className={"project-shot "+project.id} aria-label={"View "+project.title+" project"} onClick={open}
    onPointerMove={e=>{
      if (reduce||e.pointerType!=="mouse")return;
      const rect=e.currentTarget.getBoundingClientRect();
      x.set(e.clientX-rect.left);y.set(e.clientY-rect.top);
    }}>
    <span className="screen">
      <span className="screen-bar"><i/><i/><i/><span>{project.id==="python"?"expensetracker.py":project.id==="analytics"?"monthly_revenue.png":new URL(project.demo!).hostname}</span></span>
      <span className="screen-image"><img src={project.image} alt={project.alt} loading="lazy"/></span>
    </span>
    <span className="zoom"><Maximize2 size={15}/></span>
    {!reduce&&<motion.span aria-hidden className="preview-cursor" style={{x:cursorX,y:cursorY}}><span>View</span></motion.span>}
  </button>
}

function ProjectDetail({project,dismiss}:{project:Project;dismiss:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const reduce=useReducedMotion();
  useEffect(()=>{
    const el=dialog.current!;
    const oldOverflow=document.documentElement.style.overflow;
    el.showModal();
    document.documentElement.style.overflow="hidden";
    return ()=>{el.close(); document.documentElement.style.overflow=oldOverflow};
  },[]);
  return <dialog className="project-modal" ref={dialog} aria-labelledby="project-title"
    onClick={e=>{if(e.target===e.currentTarget)dismiss()}} onCancel={dismiss}>
    <motion.div className="modal-surface" initial={reduce?false:{opacity:0,y:40}} animate={{y:0,opacity:1}} transition={{duration:.35,ease:"easeOut"}}>
      <div className="modal-top flex justify-between items-center">
        <span className="mono">{project.type}</span><button onClick={dismiss} aria-label="Close project" className="icon-control"><X size={22}/></button>
      </div>
      <div className="modal-body">
        <h3 id="project-title">{project.title}</h3>
        <p>{project.description}</p>
        <figure><img src={project.image} alt={project.alt}/>{project.id==="python"&&<figcaption>Expense Tracker · SQLite setup in expensetracker.py</figcaption>}</figure>
        {project.details.map(text=><p key={text}>{text}</p>)}
        <ul className="tech flex flex-wrap">{project.stack.map(item=><li key={item}>{item}</li>)}</ul>
        <Actions project={project}/>
      </div>
    </motion.div>
  </dialog>
}

export function Projects(){
  const [selected,setSelected]=useState<Project|null>(null);
  return <section id="projects" className="wrap block-section" aria-labelledby="projects-label">
    <Reveal><h2 className="display text-balance" id="projects-label">Featured<br/>projects<span>.</span></h2></Reveal>
    <div className="work">
      {projects.map(project=>{
        const open=()=>setSelected(project);
        return <Reveal className="row-wrap" key={project.id}>
          <article className="project grid items-center">
            <Preview project={project} open={open}/>
            <div className="project-meta">
              <div className="mono category">{project.type}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tech flex flex-wrap">{project.stack.slice(0,6).map(tech=><li key={tech}>{tech}</li>)}</ul>
              <div className="flex items-center flex-wrap project-actions">
                <button className="more" onClick={open} aria-label={"Details for "+project.title}><Plus size={17}/> Details</button>
                <Actions project={project}/>
              </div>
            </div>
          </article>
        </Reveal>
      })}
    </div>
    {selected&&<ProjectDetail project={selected} dismiss={()=>setSelected(null)}/>}
  </section>;
}
