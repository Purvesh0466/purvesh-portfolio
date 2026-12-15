import { motion } from "framer-motion";

import {
  Mail,
  ArrowDown,
  Download,
  Terminal,
  Cloud,
  Server,
  Code2,
  GitBranch,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa6";

const skills = [
  "AWS", "Docker", "Kubernetes", "Terraform",
  "Jenkins", "Ansible", "ArgoCD", "Linux",
  "Prometheus", "Grafana", "Python", "GitHub Actions"
];

const projects = [
  {
    number: "01.",
    title: "Jenkins CI/CD Pipeline",
    description:
      "Automated frontend and backend application deployment using Jenkins, GitHub, build automation and deployment workflows.",
    technologies: ["Jenkins", "GitHub", "Linux", "Java", "CI/CD"],
  },
  {
    number: "02.",
    title: "Proxmox Virtualization",
    description:
      "Virtual machine management, Linux server provisioning, resource allocation and infrastructure setup using Proxmox VE.",
    technologies: ["Proxmox", "Debian", "Ubuntu", "Linux", "Networking"],
  },
  {
    number: "03.",
    title: "Server Monitoring & Alerts",
    description:
      "Automated server health monitoring with CPU, RAM, disk, swap and system load checks with email alerts.",
    technologies: ["Bash", "Ubuntu", "Cron", "Linux", "Monitoring"],
  },
  {
    number: "04.",
    title: "Automated Database Backup",
    description:
      "MySQL and MongoDB backup automation with scheduled execution, cloud storage synchronization and retention management.",
    technologies: ["MySQL", "MongoDB", "Rclone", "Bash", "Google Drive"],
  },
  {
    number: "05.",
    title: "Nginx & SSL Configuration",
    description:
      "Application hosting using Nginx reverse proxy, domain configuration, backend routing and SSL certificate management.",
    technologies: ["Nginx", "Certbot", "SSL", "DNS", "Linux"],
  },
  {
    number: "06.",
    title: "Docker Application Deployment",
    description:
      "Containerized application deployment using Docker Compose, environment configuration and controlled service updates.",
    technologies: ["Docker", "Docker Compose", "Linux", "Git", "Deployment"],
  },
];

const experienceAreas = [
  {
    title: "Linux Server Administration",
    description:
      "Configure and maintain Linux servers, manage system services, inspect logs, troubleshoot issues and monitor server resources.",
    technologies: ["Ubuntu", "Debian", "systemd", "Bash"],
  },
  {
    title: "Application Deployment & Support",
    description:
      "Support frontend and backend deployments, configure application services, investigate deployment issues and verify application availability.",
    technologies: ["Java", "Node.js", "Nginx", "Linux"],
  },
  {
    title: "CI/CD & Automation",
    description:
      "Work with Git-based workflows and Jenkins pipelines to automate application builds and deployment processes.",
    technologies: ["Jenkins", "Git", "GitHub", "CI/CD"],
  },
  {
    title: "Infrastructure & Virtualization",
    description:
      "Provision and manage virtual machines, configure server environments and work with container-based application deployments.",
    technologies: ["Proxmox", "Docker", "Docker Compose"],
  },
  {
    title: "Backup, Monitoring & Reliability",
    description:
      "Set up scheduled database backups, monitor system health and troubleshoot infrastructure and application issues.",
    technologies: ["MySQL", "MongoDB", "Rclone", "Cron", "Bash"],
  },
  {
    title: "Web Server & Network Configuration",
    description:
      "Configure Nginx reverse proxies, domains, backend routing and SSL certificates for hosted applications.",
    technologies: ["Nginx", "Certbot", "DNS", "SSL"],
  },
];

function App() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-white overflow-hidden">

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-wider">
          PS<span className="text-blue-500">.</span>
        </h2>

        <div className="hidden md:flex gap-8 text-gray-400">
          <a href="#about" className="hover:text-blue-400">About</a>
          <a href="#skills" className="hover:text-blue-400">Skills</a>
          <a href="#experience" className="hover:text-blue-400">Experience</a>
          <a href="#projects" className="hover:text-blue-400">Projects</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
        </div>

        <a href="mailto:purveshshinde2431@gmail.com"
          className="border border-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 transition">
          Hire Me
        </a>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 font-mono mb-5">
            &lt; Hello, World! /&gt;
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            I'm <span className="text-blue-500">Purvesh</span>
            <br />
            Shinde
          </h1>

          <h2 className="text-2xl text-gray-300 mt-6">
            DevOps Engineer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-xl">
            I build, automate and manage scalable cloud infrastructure.
            Passionate about CI/CD pipelines, containerization,
            infrastructure automation and reliable deployments.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a href="#projects"
              className="bg-blue-600 px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              View Projects
            </a>

           <a
             href="/Purvesh-Shinde-Resume-Portfolio.pdf"
              download="Purvesh-Shinde-Resume-Portfolio.pdf"
              className="border border-gray-600 px-7 py-3 rounded-lg font-semibold hover:bg-gray-800 transition inline-flex items-center gap-2"
          >
            <Download size={18} />
                         Resume
            </a>
          </div>

          <div className="flex gap-6 mt-10">
            <a href="https://github.com/Purvesh0466"
              target="_blank" rel="noreferrer" aria-label="GitHub"
              className="text-gray-400 hover:text-blue-400">
              <FaGithub size={25} />
            </a>

            <a href="https://www.linkedin.com/in/purveshshinde"
              target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="text-gray-400 hover:text-blue-400">
              <FaLinkedin size={25} />
            </a>

            <a href="mailto:purveshshinde2431@gmail.com"
              aria-label="Email"
              className="text-gray-400 hover:text-blue-400">
              <Mail size={25} />
            </a>
          </div>
        </motion.div>

        {/* DevOps Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-600 blur-[120px] opacity-20" />

          <div className="relative border border-blue-900 bg-[#0d1629] rounded-2xl p-8 shadow-2xl shadow-blue-950">
            <div className="flex gap-2 mb-8">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-gray-500 text-xs ml-3">devops.sh</span>
            </div>

            <p className="text-green-400 font-mono text-sm">$ whoami</p>
            <p className="text-white font-mono mt-2">purvesh@devops-engineer</p>

            <p className="text-green-400 font-mono text-sm mt-7">$ kubectl get pods</p>
            <p className="text-gray-300 font-mono text-sm mt-2">
              NAME &nbsp;&nbsp;&nbsp;&nbsp; STATUS
            </p>
            <p className="text-blue-400 font-mono text-sm">
              backend &nbsp;&nbsp; Running
            </p>
            <p className="text-blue-400 font-mono text-sm">
              frontend &nbsp; Running
            </p>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                [Cloud, "Cloud"],
                [Server, "Infrastructure"],
                [GitBranch, "CI/CD"],
                [Terminal, "Automation"]
              ].map(([Icon, label]) => (
                <div key={label}
                  className="border border-gray-800 rounded-xl p-4 flex items-center gap-3">
                  <Icon className="text-blue-400" />
                  <span className="text-gray-300 text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
      {/* RESUME SECTION */}
<section id="resume" className="py-20 text-center">
  <h2 className="text-3xl font-bold mb-6">My Resume</h2>

  <p className="text-gray-400 mb-6">
    Download my resume to know more about my experience and skills.
  </p>

  <a
    href="/Purvesh-Shinde-Resume-Portfolio.pdf"
    download="Purvesh-Shinde-Resume-Portfolio.pdf"
    className="inline-block bg-blue-600 px-8 py-3 rounded-lg hover:bg-blue-700"
  >
    Download Resume
  </a>
</section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-800">
        <p className="text-blue-400 font-mono">01. ABOUT ME</p>
        <h2 className="text-4xl font-bold mt-4">Building Reliable Infrastructure</h2>
        <p className="text-gray-400 max-w-3xl mt-6 leading-8">
          I am a DevOps Engineer at Finabits Software Solution, working
          on cloud infrastructure, deployment automation, CI/CD pipelines
          and system operations. I enjoy solving infrastructure challenges
          and improving application delivery through automation.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-800">
        <p className="text-blue-400 font-mono">02. TECHNICAL SKILLS</p>
        <h2 className="text-4xl font-bold mt-4">My Tech Stack</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="border border-gray-800 bg-[#0d1629] p-6 rounded-xl text-center hover:border-blue-500 hover:-translate-y-1 transition"
            >
              <Code2 className="mx-auto text-blue-400 mb-3" />
              <p className="font-medium">{skill}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-800">
        <p className="text-blue-400 font-mono">03. EXPERIENCE</p>
        <h2 className="text-4xl font-bold mt-4">Professional Experience</h2>

        <div className="mt-10 border border-gray-800 bg-[#0d1629] rounded-2xl p-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold">DevOps Engineer</h3>
              <p className="text-blue-400 mt-2">Finabits Software Solution</p>
            </div>
            <span className="text-sm text-gray-500 border border-gray-700 rounded-full px-4 py-2 w-fit">
              Current Role
            </span>
          </div>

          <p className="text-gray-400 mt-6 leading-7 max-w-4xl">
            Working on infrastructure operations, application deployment,
            server administration and deployment automation. Responsibilities
            include supporting application environments, monitoring services,
            maintaining server configurations and troubleshooting deployment
            and system issues.
          </p>

          <h4 className="font-semibold mt-8 mb-4">Key Areas of Work</h4>
          <div className="grid md:grid-cols-2 gap-5">
            {experienceAreas.map((area) => (
              <div key={area.title} className="border border-gray-800 rounded-xl p-5">
                <h5 className="font-semibold text-white">{area.title}</h5>
                <p className="text-gray-400 text-sm leading-6 mt-2">
                  {area.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {area.technologies.map((technology) => (
                    <span key={technology} className="text-xs text-blue-300 bg-blue-500/10 px-3 py-1 rounded">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-800">
        <p className="text-blue-400 font-mono">04. PROJECTS</p>
        <h2 className="text-4xl font-bold mt-4">Featured Projects</h2>
        <p className="text-gray-400 mt-5 max-w-2xl">
          Hands-on DevOps projects involving cloud infrastructure,
          automation, CI/CD pipelines and server management.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project) => (
            <div key={project.title} className="border border-gray-800 rounded-xl p-6 bg-gray-900/40 hover:border-blue-500 transition">
              <div className="text-blue-400 text-2xl mb-4">{project.number}</div>
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-6">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {project.technologies.map((technology) => (
                  <span key={technology} className="text-xs text-blue-300 bg-blue-500/10 px-3 py-1 rounded">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-800 text-center">
        <p className="text-blue-400 font-mono">05. CONTACT</p>
        <h2 className="text-4xl font-bold mt-4">Let's Build Something Together</h2>
        <p className="text-gray-400 mt-5">
          Open to DevOps and Cloud Infrastructure opportunities.
        </p>
        <a href="mailto:purveshshinde2431@gmail.com"
          className="inline-block bg-blue-600 px-8 py-3 rounded-lg mt-8 hover:bg-blue-700">
          Get In Touch
        </a>
      </section>

      <footer className="text-center py-8 border-t border-gray-800 text-gray-500">
        © 2026 Purvesh Shinde. Built with React & Tailwind CSS.
      </footer>
    </main>
  );
}

export default App;

