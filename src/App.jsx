import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import profile from "./assets/profile.jpg";
import './index.css'
function App() {
  const [menuOpen, setMenuOpen] = useState(false);


  // 🔥 ADVANCED CURSOR (ADD HERE)
  useEffect(() => {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");

    const moveCursor = (e) => {
      if (dot && ring) {
        // dot = exact position
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";

        // ring = slightly delayed for smooth effect
        ring.style.left = e.clientX + "px";
        ring.style.top = e.clientY + "px";
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);
useEffect(() => {
  const ring = document.getElementById("cursor-ring");
  const hoverElements = document.querySelectorAll("a, button"); // ✅ ADD THIS

  hoverElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      ring.style.transform = "translate(-50%, -50%) scale(1.6)";
    });

    el.addEventListener("mouseleave", () => {
      ring.style.transform = "translate(-50%, -50%) scale(1)";
    });
  });
}, []);

  // 🖱 CURSOR GLOW
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    const moveGlow = (e) => {
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  // 🧲 MAGNETIC CURSOR EFFECT
useEffect(() => {
  const links = document.querySelectorAll("a, button");

  links.forEach((el) => {
    const move = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;
    };

    const leave = () => {
      el.style.transform = "translate(0,0) scale(1)";
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);

    // ✅ CLEANUP (VERY IMPORTANT)
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  });
}, []);

  // 🔥 SCROLL REVEAL
  useEffect(() => {
    const sections = document.querySelectorAll(".hidden-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">

     {/* 🔥 CUSTOM CURSOR */}
<div id="cursor-dot"></div>
<div id="cursor-ring"></div>

      {/* LIGHTS */}
      <div className="lamp lamp1"></div>
      <div className="lamp lamp2"></div>
      <div className="lamp lamp3"></div>

      {/* PARTICLES */}
      <div className="particles"></div>

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-6 md:px-20 py-4 bg-black/30 backdrop-blur-md border-b border-white/10 z-50">

        <h1 className="text-xl font-bold text-blue-400">Saisri</h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          {["Home", "Services", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-white transition">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed top-16 right-5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-5 z-50">
          {["Home", "Services", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block py-2 text-gray-300 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      {/* ================= HERO ================= */}
      <section id="home" className="hidden-section pt-32 min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20">

        <div className="md:w-1/2 text-center md:text-left">

          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm <br />
            <span className="text-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.9)]">
              Kanchukommula Saisri 😊
            </span>
          </h1>

          <TypeAnimation
            sequence={[
              "AIML Student 🤖", 1500,
              "Gen AI Enthusiast 🚀", 1500,
              "Web Developer 🌐", 1500,
            ]}
            speed={50}
            repeat={Infinity}
            className="text-xl text-gray-400 my-4"
          />

          <div className="flex gap-4 mt-8 justify-center md:justify-start">

            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition shadow-lg"
            >
              Download CV 📃
            </a>

            <a
  href="https://github.com/saisri2025"
  target="_blank"
  rel="noreferrer"
  className="px-7 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition inline-block"
>
  View Work 👀💻
</a>

          </div>
        </div>

        <div className="md:w-1/2 flex justify-center mt-10">
          <div className="p-[3px] rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            <img src={profile} className="w-80 rounded-full border-4 border-black" alt="profile" />
          </div>
        </div>

      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="hidden-section py-20 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">Services 👍🙎‍♀️😎</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Java & Python Development",
            "Machine Learning",
            "SQL & MongoDB",
            "MERN Stack",
            "Git & GitHub"
          ].map((item) => (
            <div key={item} className="p-[2px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
              <div className="p-6 rounded-xl bg-black border border-white/10 backdrop-blur-xl hover:scale-105 transition">
                {item}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="hidden-section py-20 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">Projects 💻✅</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "AI Chatbot", desc: "Built using NLP" },
            { title: "Portfolio Website", desc: "React + Tailwind" }
          ].map((proj) => (
            <div key={proj.title} className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-105 transition">

              <h3 className="font-bold mb-2">{proj.title}</h3>
              <p className="text-gray-400">{proj.desc}</p>

              <a href="https://github.com/saisri2025" target="_blank" rel="noreferrer" className="text-blue-400 mt-4 inline-block hover:underline">
                Read more ➡️
              </a>

            </div>
          ))}
        </div>
      </section>

      {/* ================= HIRE ================= */}
      <section className="hidden-section bg-gradient-to-r from-purple-600 to-blue-600 py-10 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Want to work with me?</h2>
          <p className="text-gray-200">Always feel free to catch up me or hire me 🤝😊👀</p> 
        </div>

        <a href="#contact" className="bg-white text-black px-6 py-3 rounded-xl mt-4 md:mt-0 hover:scale-105 transition">
          Hire Me 😊🤝
        </a>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="hidden-section py-20 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">Contact Me 📞</h2>

        <form className="max-w-3xl mx-auto grid gap-4">

          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" className="p-3 bg-white/5 border border-white/10 rounded-lg" />
            <input type="email" placeholder="Email" className="p-3 bg-white/5 border border-white/10 rounded-lg" />
          </div>

          <input type="text" placeholder="Phone Number" className="p-3 bg-white/5 border border-white/10 rounded-lg" />

          <textarea placeholder="Message" rows="5" className="p-3 bg-white/5 border border-white/10 rounded-lg"></textarea>

          <button className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-xl hover:scale-105 transition">
            Submit Message ☑️
          </button>

        </form>
      </section>

    </div>
  );
}

export default App;