import { Header, Socials, ResumeButton, CopyEmail, Wordmark, Reveal } from "../components/interactions";
import { Hero } from "../components/hero";
import { Projects } from "../components/projects";
import { Skills } from "../components/skills";
import { email, github, linkedin } from "../components/content";
import { Phone, GraduationCap, BriefcaseBusiness, Users, Trophy } from "lucide-react";

function About(){
  return <section id="about" aria-labelledby="about-heading" className="wrap block-section split about grid">
    <Reveal><p className="mono category">About me</p><h2 className="silver" id="about-heading">Intro</h2></Reveal>
    <Reveal className="about-copy" delay={.08}>
      <p>I’m Vipin Sharma, a software developer studying Electronics Engineering (VLSI) at MAIT in Delhi.</p>
      <p>I like solving everyday problems with software. I’ve built web apps that help people book doctor appointments and keep track of family prescriptions. I also use Python and SQL to explore data and build practical desktop tools.</p>
    </Reveal>
  </section>
}

function Experience(){
  return <section id="experience" aria-labelledby="experience-label" className="wrap block-section split grid">
    <Reveal><h2 className="display" id="experience-label">Experience<span>.</span></h2></Reveal>
    <Reveal className="timeline" delay={.08}>
      <div className="marker"><BriefcaseBusiness size={21}/></div>
      <p className="mono category">June 2025 – July 2025 · Remote</p>
      <h3>Python Programming Intern</h3>
      <h4>Cantilever Technologies</h4>
      <p>I built an Expense Tracker with Tkinter and SQLite3 and a Contact Book with Python file handling and database integration.</p>
      <ul className="bullets">
        <li>Implemented database operations to create, read, update and delete records.</li>
        <li>Added expense filters and CSV export, along with input validation and exception handling.</li>
        <li>Used Git and GitHub for version control.</li>
      </ul>
    </Reveal>
  </section>
}

function Education(){
  return <section id="education" aria-labelledby="education-label" className="wrap block-section">
    <div className="split grid">
      <Reveal><h2 id="education-label" className="display">Education<span>.</span></h2></Reveal>
      <Reveal className="timeline" delay={.07}>
        <div className="marker"><GraduationCap size={23}/></div>
        <p className="mono category">Expected August 2027 · Delhi, India</p>
        <h3>B.Tech in Electronics Engineering (VLSI)</h3>
        <h4>Maharaja Agrasen Institute of Technology, G.G.S.I.P.U.</h4>
        <p className="grade">CGPA <strong>8.2 / 10</strong></p>
        <p>My coursework includes Statistics, Statistical Modelling &amp; Data Analytics, Artificial Intelligence, Artificial Neural Networks, and Data Structures &amp; Algorithms.</p>
      </Reveal>
    </div>
    <section className="leadership" id="achievements" aria-labelledby="lead-label">
      <Reveal><h2 className="display" id="lead-label">Leadership &amp;<br/>achievements<span>.</span></h2></Reveal>
      <div className="grid md:grid-cols-2 gap-9 md:gap-16">
        <Reveal className="role">
          <Trophy aria-hidden size={28}/><h3>Basketball team captain</h3>
          <p>I led training and game strategy for the MAIT basketball team, working with teammates on communication and coordination.</p>
        </Reveal>
        <Reveal className="role" delay={.08}>
          <Users aria-hidden size={28}/><h3>IOSD Society executive member</h3>
          <p>I worked with fellow members of MAIT’s IOSD Society to organise technical events and workshops.</p>
        </Reveal>
      </div>
    </section>
  </section>
}

function Contact(){
  return <section id="contact" aria-labelledby="contact-heading">
    <Reveal className="wrap">
      <p className="mono category">Contact</p>
      <h2 className="silver" id="contact-heading">Let’s talk.</h2>
      <div className="contact-info flex flex-wrap items-center justify-between">
        <CopyEmail/>
        <div className="flex flex-wrap items-center gap-6">
          <a href="tel:+919057974301" className="flex items-center gap-2"><Phone size={17}/> +91 90579 74301</a>
          <ResumeButton/>
        </div>
      </div>
    </Reveal>
    <footer className="wide flex items-center justify-between flex-wrap gap-6">
      <Wordmark/><Socials/><a href="#home" className="mono">Back to top</a>
    </footer>
  </section>
}

export default function Page(){
  const schema = {
    "@context":"https://schema.org", "@type":"Person", name:"Vipin Sharma",
    jobTitle:"Software Developer", email, sameAs:[github,linkedin],
    affiliation:{"@type":"CollegeOrUniversity",name:"Maharaja Agrasen Institute of Technology"},
    knowsAbout:["Full-stack development","Python","SQL","Data analytics"]
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <Header/>
    <main id="main">
      <Hero/>
      <About/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Education/>
      <Contact/>
    </main>
  </>;
}
