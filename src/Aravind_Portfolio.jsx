import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Aravind Bommena</h1>
          <p className="text-sm text-gray-600">
            Computer Science • Software Developer • ML & Quantum Enthusiast
          </p>
        </div>
        <nav className="space-x-4 text-sm">
          <a href="#about" className="hover:underline">
            About
          </a>
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#experience" className="hover:underline">
            Experience
          </a>
          <a href="#contact" className="hover:underline">
            Contact
          </a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-20">
        {/* Hero */}
        <section className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Hi, I’m Aravind 👋</h2>
              <p className="mt-3 text-gray-700">
                I build user-friendly web apps and experiment with machine
                learning and quantum-enhanced solutions. I’m currently studying
                Computer Science at B V Raju Institute of Technology and
                undergoing BFSI domain training.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="mailto:aravindaravind04740@gmail.com"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
                >
                  Email me
                </a>
                <a
                  href="https://github.com/Avi04740"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border rounded-lg text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bommena-aravind-510057247/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border rounded-lg text-sm"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-6 md:mt-0 md:ml-6 flex-shrink-0">
              <div className="w-36 h-36 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="bg-white rounded-2xl shadow-sm p-6 mb-8"
        >
          <h3 className="text-xl font-semibold">About Me</h3>
          <p className="mt-3 text-gray-700">
            I’m a motivated Computer Science student (2021–2025) with hands-on
            experience building web apps and machine learning systems. I enjoy
            turning complex problems into simple, usable products. My core
            skills include Java, SQL, and front-end development (HTML, CSS,
            JavaScript). I’m also exploring quantum-enhanced image processing
            and BFSI (banking) domains.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-600">Education</h4>
              <p className="text-sm mt-1">
                B.E. in Computer Science — B V Raju Institute of Technology
                (2021–2025)
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-600">
                Certifications
              </h4>
              <ul className="text-sm mt-1 list-disc list-inside text-gray-700">
                <li>Java Fundamentals by Oracle</li>
                <li>Machine Learning Basics by VOIS</li>
                <li>Intro to Game Dev using Scratch</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="bg-white rounded-2xl shadow-sm p-6 mb-8"
        >
          <h3 className="text-xl font-semibold">Selected Projects</h3>

          <div className="mt-4 space-y-4">
            <article className="p-4 border rounded-lg">
              <h4 className="font-medium">
                Quantum-Enhanced Image Processing
              </h4>
              <p className="text-sm mt-1 text-gray-700">
                Built a hybrid quantum-classical pipeline using amplitude
                encoding and hybrid quantum neural networks to improve image
                classification efficiency.
              </p>
              <p className="text-xs mt-2 text-gray-500">
                Feb 2024 — Jul 2024
              </p>
            </article>

            <article className="p-4 border rounded-lg">
              <h4 className="font-medium">MediMeet</h4>
              <p className="text-sm mt-1 text-gray-700">
                Developed a web app to connect patients and doctors with
                scheduling and availability features, focusing on accessibility
                and a simple UI.
              </p>
              <p className="text-xs mt-2 text-gray-500">Jan 2023 — Jun 2023</p>
            </article>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="bg-white rounded-2xl shadow-sm p-6 mb-8"
        >
          <h3 className="text-xl font-semibold">Training & Experience</h3>
          <div className="mt-4 space-y-3 text-sm text-gray-700">
            <div>
              <strong className="block">BFSI Consortium Training</strong>
              <p className="mt-1 text-gray-700">
                In-depth training covering savings, loans, insurance, mutual
                funds, and digital banking solutions. Participated in case
                studies and simulations related to banking operations and
                financial products.
              </p>
            </div>

            <div>
              <strong className="block">Other Experience</strong>
              <p className="mt-1">
                Competitive coding practice on LeetCode and CodeChef. Built
                small games and prototypes using Scratch and Java.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <h3 className="text-xl font-semibold">Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Java",
              "SQL",
              "HTML",
              "CSS",
              "JavaScript",
              "Machine Learning",
              "Quantum ML",
              "BFSI Domain Knowledge",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full border text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold">Contact</h3>
          <p className="mt-3 text-gray-700">
            I’m open to internships and junior developer roles. Reach out at{" "}
            <a
              href="mailto:aravindaravind04740@gmail.com"
              className="text-blue-600 underline"
            >
              aravindaravind04740@gmail.com
            </a>{" "}
            or check my GitHub and LinkedIn for more.
          </p>

          <div className="mt-4 text-sm text-gray-600">
            <p>
              <strong>Links</strong>
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>
                <a
                  href="https://github.com/Avi04740"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/bommena-aravind-510057247/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://leetcode.com/u/aravindbommena/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LeetCode
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto p-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Aravind Bommena — Built with care.
      </footer>
    </div>
  );
}
