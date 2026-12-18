"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Database, Plus } from "lucide-react";
import { SiPython, SiJavascript, SiReact, SiNodedotjs, SiMongodb, SiMysql, SiPandas, SiNumpy, SiGit, SiSqlite, SiExpress, SiFastapi, SiCplusplus, SiGithub, SiNextdotjs, SiRedis } from "react-icons/si";
import { groups } from "./content";
import { Reveal } from "./interactions";

const logoRows=[
  [["Python",SiPython],["SQL",Database],["React.js",SiReact],["JavaScript",SiJavascript],["Node.js",SiNodedotjs],["MongoDB",SiMongodb],["Pandas",SiPandas],["C++",SiCplusplus],["Git",SiGit]],
  [["MySQL",SiMysql],["Next.js",SiNextdotjs],["SQLite3",SiSqlite],["GitHub",SiGithub],["NumPy",SiNumpy],["FastAPI",SiFastapi],["Express.js",SiExpress],["Redis",SiRedis]]
] as const;
export function Skills(){
  const [expanded,setExpanded]=useState<number[]>([0]);
  const [paused,setPaused]=useState(false);
  const reduce=useReducedMotion();
  function toggle(i:number){
    setExpanded(old=>old.includes(i)?old.filter(v=>v!==i):[...old,i]);
  }
  return <section id="skills" className="block-section" aria-labelledby="skills-heading">
    <Reveal className="wrap flex items-end justify-between">
      <h2 id="skills-heading" className="display">Technical<br/>arsenal<span>.</span></h2>
      <button className="icon-control pause" aria-label={(paused?"Play":"Pause")+" technology animation"} onClick={()=>setPaused(!paused)}>
        {paused?<Play size={17}/>:<Pause size={17}/>}
      </button>
    </Reveal>
    <div className={"ribbons "+(paused?"paused":"")} aria-hidden>
      {logoRows.map((row,i)=><div className="ribbon" key={i}>
        {[0,1,2].map(rep=><div className="flex items-center" key={rep}>
          {row.map(([name,Icon])=><span key={name}><Icon size={25}/>{name}</span>)}
        </div>)}
      </div>)}
    </div>
    <div className="wrap">
      {groups.map(([label,items],i)=>{
        const active=expanded.includes(i);
        return <div className="skill" key={label}>
          <h3>
            <button className="flex items-center justify-between w-full" aria-expanded={active}
              aria-controls={"skills-"+i} onClick={()=>toggle(i)}>
              {label}<Plus size={26} strokeWidth={1.6}/>
            </button>
          </h3>
          <motion.div className="overflow-hidden" id={"skills-"+i} aria-hidden={!active} initial={false}
            animate={{height:active?"auto":0,opacity:active?1:0}} transition={{duration:reduce?0:.28}}>
            <ul className="flex flex-wrap">{items.map(skill=><li key={skill}>{skill}</li>)}</ul>
          </motion.div>
        </div>
      })}
    </div>
  </section>
}
