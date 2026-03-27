import React, { useState, useEffect } from "react";
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';

const FloatingParticles = () => {
  const particles = Array.from({ length: 40 });
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((_, i) => {
        const size = Math.random() * 5 + 2; 
        return (
           <motion.div
             key={i}
             className="absolute rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] mix-blend-screen"
             style={{
               width: size,
               height: size,
               top: `${Math.random() * 100}%`,
               left: `${Math.random() * 100}%`,
             }}
             animate={{
               y: [0, Math.random() * 200 - 100],
               x: [0, Math.random() * 200 - 100],
               opacity: [0, 0.7, 0],
               scale: [0.5, 1.5, 0.5],
             }}
             transition={{
               duration: Math.random() * 10 + 15,
               repeat: Infinity,
               ease: "linear",
             }}
           />
        );
      })}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Handle Navbar Background on Scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["home", "about", "education", "skills", "projects", "achievements", "certificates", "contact"];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 150) {
          setActiveTab(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Education", id: "education" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Achievements", id: "achievements" },
    { name: "Certificates", id: "certificates" },
    { name: "Contact", id: "contact" }
  ];

  const allSkills = [
    { name: "React.js", icon: "⚛️" },
    { name: "JavaScript", icon: "💛" },
    { name: "Tailwind CSS", icon: "🌊" },
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "Framer Motion", icon: "✨" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express.js", icon: "🚂" },
    { name: "Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "REST APIs", icon: "🔗" },
    { name: "WebSockets", icon: "⚡" },
    { name: "MongoDB", icon: "🍃" },
    { name: "SQL", icon: "🗄️" },
    { name: "Git", icon: "🐙" },
    { name: "GitHub", icon: "🐈" },
    { name: "Figma", icon: "🖌️" },
    { name: "Postman", icon: "🚀" },
    { name: "C++", icon: "⚙️" }
  ];

  const row1 = allSkills.slice(0, 10);
  const row2 = allSkills.slice(10, 19);

  return (
    <div className="bg-[#050505] text-white min-h-screen font-sans relative overflow-x-hidden pt-20">

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-white/10 shadow-lg py-3' : 'bg-transparent py-5'}`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-wider hover:opacity-80 transition">
            PORTFOLIO.
          </a>

          <div className="hidden lg:flex gap-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-sm font-medium transition-all hover:text-blue-400 ${activeTab === link.id ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-gray-300'}`}
                onClick={() => setActiveTab(link.id)}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact">
              <button className="bg-white/10 hover:bg-white hover:text-black border border-white/20 px-6 py-2 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Hire Me
              </button>
            </a>
          </div>
        </div>
      </motion.nav>

      {/* STATIC AMBIENT BLOBS */}
      <div className="fixed top-0 -left-4 w-96 h-96 bg-blue-600/30 rounded-full mix-blend-multiply filter blur-[128px] animate-blob pointer-events-none z-0"></div>
      <div className="fixed top-20 -right-4 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000 pointer-events-none z-0"></div>
      <div className="fixed -bottom-8 left-1/3 w-96 h-96 bg-cyan-600/30 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-4000 pointer-events-none z-0"></div>

      {/* TECH GRID & PARTICLES */}
      <div className="animated-grid"></div>
      <FloatingParticles />

      <div className="relative z-10 container mx-auto px-6 max-w-7xl">

        {/* HERO */}
        <motion.section id="home" className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20 py-24 md:py-32 min-h-[90vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>

          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.p className="text-blue-500 font-bold mb-4 tracking-widest uppercase text-sm border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 rounded-full" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Available for new opportunities
            </motion.p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter mb-6 text-white drop-shadow-2xl">
              Hello, I'm <br className="md:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-600 block mt-2 pb-4">
                <TypeAnimation key={Date.now()} sequence={['Aryan Patidar', 2000, 'A Full Stack Developer', 2000, 'A Problem Solver', 2000, 'A UI/UX Designer & Developer ', 2000]} wrapper="span" cursor={true} repeat={Infinity} />
              </span>
            </h1>

            <motion.p className="mt-4 text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl font-light" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              I architect, design, and build modern web applications and AI-driven platforms. I turn complex problems into robust, user-friendly, and beautifully crafted software solutions.
            </motion.p>

            <motion.div className="mt-10 flex flex-col sm:flex-row gap-5" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}>
              <a href="#projects">
                <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 px-10 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:-translate-y-1 transition-all duration-300 text-lg">
                  Explore My Projects
                </button>
              </a>
              <a href="#contact">
                <button className="w-full sm:w-auto bg-white/5 border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black hover:-translate-y-1 transition-all duration-300 text-lg">
                  Let's Connect
                </button>
              </a>
            </motion.div>
          </div>

          {/* Profile Image Section */}
          <motion.div
            className="flex-1 flex justify-center lg:justify-end shrink-0 w-full max-w-sm md:max-w-md lg:max-w-lg mb-10 lg:mb-0 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Ambient glowing effect behind the image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 blur-[80px] opacity-30 transform scale-90 -z-10 rounded-full animate-pulse"></div>

            {/* Profile Image Card */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-[3rem] overflow-hidden border-2 border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group bg-[#0a0a0a]">
              {/* Subtle glass overlay on hover */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>

              <img
                src="/Photo.jpg"
                alt="Aryan Patidar Profile"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </div>
          </motion.div>

        </motion.section>

        {/* ABOUT */}
        <motion.section id="about" className="py-20" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-[40px] p-8 md:p-14 hover:shadow-[0_0_40px_rgba(59,130,246,0.1)] transition-all duration-500">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">About Me</h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                I am a highly motivated and detail-oriented <strong className="text-white">Software Developer</strong> with a fervent passion for crafting impactful digital products. My technical expertise spans across robust Full-Stack Web Development, incorporating sophisticated React frontends seamlessly integrated with Node.js and scalable MongoDB backends.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                On the backend, I leverage <strong className="text-white">Java and Object-Oriented Programming</strong> principles to build efficient and logical core architectures. Whether it is deploying competitive auction platforms, or engineering sophisticated AI MCQ Solver algorithms, my goal is always to deliver code that is clean, scalable, and highly performant.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-3xl flex flex-col justify-center text-center hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all">
                <span className="text-4xl font-black text-blue-400 mb-2">1+</span>
                <span className="text-gray-300 text-sm uppercase tracking-widest font-bold">Years Practice</span>
              </div>
              <div className="bg-purple-900/20 border border-purple-500/30 p-6 rounded-3xl flex flex-col justify-center text-center hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all">
                <span className="text-4xl font-black text-purple-400 mb-2">10+</span>
                <span className="text-gray-300 text-sm uppercase tracking-widest font-bold">Projects Built</span>
              </div>
              <div className="bg-indigo-900/20 border border-indigo-500/30 p-6 rounded-3xl flex flex-col justify-center text-center col-span-2 hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all">
                <span className="text-3xl font-black text-indigo-400 mb-2">LPU Scholar</span>
                <span className="text-gray-300 text-sm uppercase tracking-widest font-bold">Pursuing High Academic Excellence</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* EDUCATION */}
        <motion.section id="education" className="py-24" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Education</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">My academic journey and qualifications.</p>
          </div>

          <div className="max-w-4xl mx-auto relative pl-4 md:pl-0">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500/50 via-teal-500/50 to-transparent transform md:-translate-x-1/2 rounded-full"></div>

            {[
              { title: "B.Tech in Computer Science and Engineering", inst: "Lovely Professional University, Punjab", date: "2023 – 2027", score: "CGPA: 7.00", location: "Phagwara, Punjab" },
              { title: "CBSE (Class XII)", inst: "Ben’s Public School", date: "2022 – 2023", score: "Percentage: 61.8%", location: "Khandwa, Madhya Pradesh" },
              { title: "CBSE (Class X)", inst: "Sophia Convent School", date: "2020 – 2021", score: "Percentage: 77%", location: "Khandwa, Madhya Pradesh" }
            ].map((edu, idx) => (
              <motion.div key={idx} className={`relative flex items-center md:odd:flex-row-reverse group mb-12 last:mb-0`} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.2 }}>
                <div className="absolute left-2 md:left-1/2 w-4 h-4 rounded-full bg-emerald-500 transform -translate-x-1/2 ring-4 ring-black z-10 group-hover:scale-150 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.8)] transition-all duration-300"></div>

                <div className="ml-10 md:ml-0 md:w-1/2 w-full md:px-10">
                  <div className={`p-8 bg-emerald-900/10 border border-emerald-500/20 rounded-[30px] hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-2 shadow-lg hover:shadow-[0_15px_40px_rgba(16,185,129,0.15)] relative backdrop-blur-md`}>
                    <span className="text-emerald-400 font-bold text-sm tracking-widest uppercase mb-2 block">{edu.date}</span>
                    <h3 className="text-2xl font-black text-white mb-2 leading-tight">{edu.title}</h3>
                    <h4 className="text-lg text-gray-300 mb-6 font-medium">{edu.inst}</h4>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-4 py-1.5 rounded-full text-sm font-bold shadow-[0_0_10px_rgba(16,185,129,0.2)]">{edu.score}</span>
                      <span className="bg-white/5 text-gray-300 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2">📍 {edu.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section id="skills" className="py-24 overflow-hidden relative" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="container mx-auto px-6 max-w-7xl mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-4">
              <span className="w-10 h-1 bg-cyan-400 rounded-full"></span> Technical Skills
            </h2>
          </div>

          <div className="flex flex-col gap-6 relative w-full pause-on-hover">
            {/* Fade masks for smooth edges */}
            <div className="absolute top-0 left-0 w-24 md:w-48 h-full bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-24 md:w-48 h-full bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>

            {/* Row 1 */}
            <div className="flex w-max animate-marquee gap-6">
              {[...row1, ...row1].map((skill, index) => (
                <div key={index} className="flex items-center gap-3 bg-[#0a0a0a] border border-white/5 px-6 py-4 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all cursor-default text-lg min-w-max">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-gray-200">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div className="flex w-max animate-marquee-reverse gap-6">
              {[...row2, ...row2].map((skill, index) => (
                <div key={index} className="flex items-center gap-3 bg-[#0a0a0a] border border-white/5 px-6 py-4 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all cursor-default text-lg min-w-max">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-gray-200">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* PROJECTS */}
        <motion.section id="projects" className="py-24" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Featured <span className="text-blue-500">Projects</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Detailed case studies of applications I've engineered from the ground up.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {[
              { title: "Online Auction Platform", icon: "💎", color: "from-blue-600/40", border: "hover:border-blue-500/40", shadow: "hover:shadow-blue-500/10", tag: "Full-Stack Web", desc: "A high-performance real-time bidding system architected with Node.js, Express, and WebSockets. Enabled live concurrent bidding across distributed clients securely tied to a MongoDB database." },
              { title: "AI MCQ Solver", icon: "🧠", color: "from-purple-600/40", border: "hover:border-purple-500/40", shadow: "hover:shadow-purple-500/10", tag: "Artificial Intelligence", desc: "Built an intelligent tool parsing complex multiple-choice questions natively, utilizing deep contextual mapping and algorithmic deduction paths to output accurate subject-matter solutions." },
              { title: "Java Snake Engine", icon: "🕹️", color: "from-green-600/40", border: "hover:border-green-500/40", shadow: "hover:shadow-green-500/10", tag: "Software Engine", desc: "Developed a logic-heavy engine recreating the classic Snake mechanic. Structured rigorously with Object-Oriented design, featuring customized swing UI, spatial grid calculations, and collision mapping." }
            ].map((proj, i) => (
              <motion.div
                key={i} whileHover={{ y: -12 }}
                className={`bg-[#0a0a0a] border border-white/10 p-2 rounded-[30px] shadow-2xl transition-all duration-500 flex flex-col h-full group ${proj.border} ${proj.shadow}`}
              >
                <div className={`h-60 rounded-[26px] bg-gradient-to-br ${proj.color} to-black flex items-center justify-center overflow-hidden relative`}>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                  <span className="text-7xl drop-shadow-2xl group-hover:scale-125 transition-transform duration-500 relative z-10">{proj.icon}</span>
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-4 py-1.5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider text-white">
                    {proj.tag}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{proj.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {proj.desc}
                  </p>
                  <a href="https://github.com/Aryanpatidar1" target="_blank" rel="noreferrer" className="mt-6">
                    <button className="flex items-center justify-between w-full text-sm font-bold text-white bg-white/5 hover:bg-blue-600 px-6 py-3.5 rounded-2xl transition-all duration-300">
                      View Source Code <span className="text-lg leading-none">→</span>
                    </button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ACHIEVEMENTS */}
        <motion.section id="achievements" className="py-24" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Milestones & <span className="text-purple-500">Achievements</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Highlighting core accomplishments, rigorous training, and professional growth.</p>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">

            {/* Achievement 1 */}
            <div className="bg-gradient-to-r from-purple-900/20 to-black border border-purple-500/20 rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center group hover:border-purple-500/50 transition-colors duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-purple-500/20 rounded-2xl border border-purple-500/30 flex items-center justify-center rotate-3 group-hover:-rotate-3 transition-transform duration-500">
                <span className="text-5xl md:text-6xl">🏆</span>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Mastering Java for Application Development</h3>
                <p className="inline-block bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-4">
                  Lovely Professional University (Jul 2025)
                </p>
                <p className="text-gray-300 leading-relaxed text-sm border-l-2 border-purple-500/50 pl-4 py-1text-left">
                  Successfully completed rigorous training focused on architectural design and building highly responsive UIs with React.js bridged seamlessly to strong object-oriented backends via Node and WebSockets.
                </p>
                <div className="mt-5 text-center md:text-left">
                  <a href="/cert4.pdf" target="_blank" rel="noopener noreferrer" title="View Document">
                    <span className="text-purple-400 hover:text-white font-bold text-sm tracking-wide transition-colors">View Associated Document →</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Achievement 2 */}
            <div className="bg-gradient-to-r from-blue-900/20 to-black border border-blue-500/20 rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center group hover:border-blue-500/50 transition-colors duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-blue-500/20 rounded-2xl border border-blue-500/30 flex items-center justify-center -rotate-3 group-hover:rotate-3 transition-transform duration-500">
                <span className="text-5xl md:text-6xl">🌟</span>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Advanced Problem Solving & Open Source</h3>
                <p className="inline-block bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
                  Continuous Technical Commitment
                </p>
                <p className="text-gray-300 leading-relaxed text-sm border-l-2 border-blue-500/50 pl-4 py-1 text-left">
                  Consistent dedication to engineering solutions for complex data structures and algorithmic challenges. Regularly refining applications, pushing optimized code updates to GitHub, and architecting robust logical frameworks for autonomous applications.
                </p>
                <div className="mt-5 text-center md:text-left">
                  <a href="https://github.com/Aryanpatidar1" target="_blank" rel="noopener noreferrer">
                    <span className="text-blue-400 hover:text-white font-bold text-sm tracking-wide transition-colors">View GitHub Graph →</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Achievement 3 */}
            <div className="bg-gradient-to-r from-green-900/20 to-black border border-green-500/20 rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center group hover:border-green-500/50 transition-colors duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-green-500/20 rounded-2xl border border-green-500/30 flex items-center justify-center rotate-3 group-hover:-rotate-3 transition-transform duration-500">
                <span className="text-5xl md:text-6xl">💻</span>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Solved 200+ Questions on Various Platforms</h3>
                <p className="inline-block bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30 text-green-300 text-xs font-bold uppercase tracking-wider mb-4">
                  LeetCode & GeeksForGeeks (Jun' 25)
                </p>
                <p className="text-gray-300 leading-relaxed text-sm border-l-2 border-green-500/50 pl-4 py-1 text-left">
                  Solved 200+ coding problems on platforms like LeetCode and GeeksforGeeks, focusing heavily on Data Structures and Algorithms (DSA) to build strong problem-solving fundamentals.
                </p>
                <div className="mt-5 text-center md:text-left">
                  <a href="https://leetcode.com/" target="_blank" rel="noopener noreferrer">
                    <span className="text-green-400 hover:text-white font-bold text-sm tracking-wide transition-colors">View LeetCode Profile →</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Achievement 4 */}
            <div className="bg-gradient-to-r from-indigo-900/20 to-black border border-indigo-500/20 rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center group hover:border-indigo-500/50 transition-colors duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-indigo-500/20 rounded-2xl border border-indigo-500/30 flex items-center justify-center -rotate-3 group-hover:rotate-3 transition-transform duration-500">
                <span className="text-5xl md:text-6xl">⭐</span>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Achieved 4-Star Rating in C++</h3>
                <p className="inline-block bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4">
                  HackerRank (Feb' 25)
                </p>
                <p className="text-gray-300 leading-relaxed text-sm border-l-2 border-indigo-500/50 pl-4 py-1 text-left">
                  Showcased high proficiency in C++ and advanced problem solving by achieving a prestigious 4-star rating, demonstrating a strong grasp of core language features and standard template libraries.
                </p>
              </div>
            </div>

          </div>
        </motion.section>

        {/* CERTIFICATES */}
        <motion.section id="certificates" className="py-24" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Certificates</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Verified credentials demonstrating my commitment to theoretical and practical knowledge.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { title: "Privacy & Security in OSN", source: "IIT Hyderabad", icon: "🛡️", doc: "/cert1.pdf" },
              { title: "ChatGPT Made It Easy", source: "Udemy Bootcamp", icon: "💬", doc: "/cert2.pdf" },
              { title: "Mastering Generative AI", source: "Udemy Bootcamp", icon: "💡", doc: "/cert3.pdf" }
            ].map((cert, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-[#0a0a0a] border border-white/10 p-2 rounded-3xl shadow-xl hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300 group"
              >
                <div className="h-40 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-white/5 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden group-hover:border-blue-500/50 transition-colors duration-300">
                  <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-500"></div>
                  <span className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-500">{cert.icon}</span>
                  <p className="text-xs text-blue-400 uppercase tracking-widest font-bold mb-2 relative z-10">{cert.source}</p>
                  <h3 className="text-sm font-bold text-white relative z-10">{cert.title}</h3>
                </div>

                <div className="mt-2 text-center p-2">
                  <a href={cert.doc} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                    <button className="w-full py-3 text-sm font-bold text-gray-300 bg-white/5 border border-white/10 rounded-xl hover:bg-white hover:text-black transition-all duration-300 shadow-md">
                      Verify Credential
                    </button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section id="contact" className="py-24" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="bg-gradient-to-br from-blue-900/40 via-black to-purple-900/40 border-2 border-white/5 rounded-[40px] p-12 md:p-20 text-center max-w-5xl mx-auto backdrop-blur-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
            {/* Ambient glows */}
            <div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] group-hover:bg-purple-500/30 transition-colors duration-1000 pointer-events-none"></div>
            <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] group-hover:bg-blue-500/30 transition-colors duration-1000 pointer-events-none"></div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 relative z-10 text-white leading-tight">Let's Build <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Something Great</span></h2>
            <p className="text-gray-400 mb-12 text-xl max-w-2xl mx-auto relative z-10 font-light">
              I am currently open to exciting new opportunities, collaborations, and discussions about the future of tech. Feel free to reach out anytime!
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center gap-6 relative z-10 w-full max-w-3xl mx-auto">
              <a href="tel:+916266629499" className="flex items-center justify-center gap-4 bg-white/5 hover:bg-blue-600 px-8 py-5 rounded-2xl border border-white/10 hover:border-transparent transition-all shadow-xl w-full flex-1">
                <span className="text-3xl">📱</span>
                <span className="text-white font-bold text-lg">626 662 9499</span>
              </a>

              <a href="mailto:aryanpatidar467952@gmail.com" className="flex items-center justify-center gap-4 bg-white/5 hover:bg-purple-600 px-8 py-5 rounded-2xl border border-white/10 hover:border-transparent transition-all shadow-xl w-full flex-1">
                <span className="text-3xl">✉️</span>
                <span className="text-white font-bold text-lg">Email Me</span>
              </a>
            </div>

            <div className="mt-16 relative z-10">
              <a href="https://github.com/Aryanpatidar1" target="_blank" rel="noreferrer">
                <button className="bg-white text-black font-extrabold px-12 py-5 rounded-full hover:scale-105 shadow-[0_10px_30px_rgba(255,255,255,0.2)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.5)] transition-all duration-300 flex items-center justify-center gap-3 mx-auto text-lg">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                  Find Me on GitHub
                </button>
              </a>
            </div>
          </div>
        </motion.section>

        {/* FOOTER */}
        <footer className="py-10 text-center border-t border-white/10 mt-10">
          <p className="text-gray-500 text-sm font-medium">© {new Date().getFullYear()} Aryan Patidar. Handcrafted with React & Framer Motion.</p>
        </footer>
      </div>
    </div>
  );
}