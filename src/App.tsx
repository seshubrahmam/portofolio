import { Code, Mail, MapPin, Phone, Github, Linkedin, Instagram, Award, Briefcase, GraduationCap, BookOpen, ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100 relative overflow-x-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-radial from-cyan-500/5 via-transparent to-violet-500/5 pointer-events-none"></div>

      {/* Floating orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-6xl w-full">
            <div className="glass-card p-8 md:p-12 rounded-3xl border border-cyan-500/20 shadow-glow">
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500"></div>
                  <img
                    src="/Gemini_Generated_Image_eqkurueqkurueqku.png"
                    alt="Seshu Brahmam"
                    className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-slate-800 shadow-2xl"
                  />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-4">
                    <Code className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-300 font-mono">Software Developer</span>
                  </div>

                  <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
                    Seshu Brahmam Appalabattula
                  </h1>

                  <p className="text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
                    Passionate Computer Science undergraduate specializing in <span className="text-cyan-400 font-semibold">AI & Machine Learning</span>.
                    Building full-stack applications and implementing ML/DL models with expertise in <span className="text-violet-400 font-semibold">Java, Web Development</span>, and problem-solving.
                  </p>

                  <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-6">
                    <a href="tel:+917675920058" className="contact-badge">
                      <Phone className="w-4 h-4" />
                      <span>+91 76759 20058</span>
                    </a>
                    <a href="mailto:seshubrahmam69@gmail.com" className="contact-badge">
                      <Mail className="w-4 h-4" />
                      <span>seshubrahmam69@gmail.com</span>
                    </a>
                    <div className="contact-badge">
                      <MapPin className="w-4 h-4" />
                      <span>Nuzvid, Andhra Pradesh</span>
                    </div>
                  </div>

                  <div className="flex gap-4 justify-center md:justify-start">
                    <a href="https://github.com/seshubrahmam" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href="https://www.linkedin.com/in/a-seshu-brahmam-5202392a9/" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="https://www.instagram.com/__pandu162205__/" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title">
              <Code className="w-8 h-8" />
              Technical Arsenal
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SkillCard
                title="Programming"
                skills={['Java', 'Python', 'HTML', 'CSS', 'JavaScript']}
                color="cyan"
              />
              <SkillCard
                title="Frameworks"
                skills={['React.js']}
                color="violet"
              />
              <SkillCard
                title="Databases"
                skills={['MySQL', 'MongoDB']}
                color="cyan"
              />
              <SkillCard
                title="Tools"
                skills={['Figma', 'Azure', 'Git & GitHub']}
                color="violet"
              />
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title">
              <GraduationCap className="w-8 h-8" />
              Education
            </h2>

            <div className="space-y-6">
              <EducationCard
                degree="B.Tech in CSE"
                institution="NRI Institute of Technology, Agiripalli"
                period="2022 – 2025"
                score="CGPA: 7.5"
              />
              <EducationCard
                degree="Diploma in CSE"
                institution="Sir CR Reddy Polytechnic, Eluru"
                period="2019 – 2022"
                score="75.12%"
              />
              <EducationCard
                degree="SSC (10th)"
                institution="APRS Nimmakuru"
                period="2018 – 2019"
                score="GPA: 9.3"
              />
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title">
              <Briefcase className="w-8 h-8" />
              Internships
            </h2>

            <div className="space-y-6">
              <ExperienceCard
                title="Full Stack Web Development Intern"
                company="DevTown (Virtual)"
                period="Sep 2024 – Dec 2024"
                description="Developed responsive web applications using React.js, HTML, CSS, and JavaScript. Enhanced UI/UX designs using Figma and implemented interactive features."
              />
              <ExperienceCard
                title="AI & ML Internship"
                company="SmartBridge (Virtual)"
                period="Aug 2023 – Nov 2023"
                description="Built ML models for real-world datasets, including data preprocessing, model training, and evaluation. Worked on deploying AI solutions and visualizing model performance."
              />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title">
              <BookOpen className="w-8 h-8" />
              Featured Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                title="Movie Booking Application"
                description="Built a full-stack platform for browsing and booking movie tickets. Integrated 100+ movie listings with trailers, ratings, and showtimes."
                tags={['React', 'Full Stack', 'UI/UX']}
              />
              <ProjectCard
                title="Twitter Sentiment Classification"
                description="Designed models to classify tweets as Positive, Negative, or Neutral. Compared Machine Learning and Deep Learning approaches using metrics & confusion matrices."
                tags={['ML', 'Deep Learning', 'Python']}
              />
              <ProjectCard
                title="Analog Clock Component"
                description="Developed a functional analog clock using HTML, CSS, and JavaScript. Designed it as an embeddable component for websites and web applications."
                tags={['JavaScript', 'HTML', 'CSS']}
              />
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title">
              <Award className="w-8 h-8" />
              Achievements & Certifications
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AchievementCard
                title="Top Web Development Voice"
                description="Earned badge on LinkedIn for impactful posts and collaboration"
                icon={<Linkedin className="w-6 h-6" />}
              />
              <AchievementCard
                title="SPM Coordinator & Monitor"
                description="CSI College Chapter - organized and promoted tech events"
                icon={<Award className="w-6 h-6" />}
              />
              <CertificationCard title="AI & ML Externship" issuer="SmartBridge (2023)" />
              <CertificationCard title="Web Development Internship" issuer="DevTown (2023)" />
              <CertificationCard title="DSA in Java" issuer="Nerd (2024)" />
              <CertificationCard title="CCNA Cisco Networking" issuer="Cisco (2022)" />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-4 py-12 border-t border-cyan-500/20">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-400 font-mono text-sm">
              &lt;/&gt; with passion by Seshu Brahmam • {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

function SkillCard({ title, skills, color }: { title: string; skills: string[]; color: 'cyan' | 'violet' }) {
  const colorClasses = color === 'cyan'
    ? 'border-cyan-500/30 hover:border-cyan-500/50 hover:shadow-cyan-500/20'
    : 'border-violet-500/30 hover:border-violet-500/50 hover:shadow-violet-500/20';

  const badgeColor = color === 'cyan' ? 'bg-cyan-500/10 text-cyan-300' : 'bg-violet-500/10 text-violet-300';

  return (
    <div className={`glass-card p-6 rounded-2xl border ${colorClasses} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <h3 className={`text-lg font-bold mb-4 ${color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'}`}>{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className={`px-3 py-1 rounded-full text-xs font-mono ${badgeColor}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function EducationCard({ degree, institution, period, score }: { degree: string; institution: string; period: string; score: string }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30">
          <GraduationCap className="w-6 h-6 text-cyan-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-cyan-400 mb-1">{degree}</h3>
          <p className="text-gray-300 mb-2">{institution}</p>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="text-gray-400 font-mono">{period}</span>
            <span className="text-violet-400 font-semibold">{score}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExperienceCard({ title, company, period, description }: { title: string; company: string; period: string; description: string }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-violet-500/20 hover:border-violet-500/40 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30">
          <Briefcase className="w-6 h-6 text-violet-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-violet-400 mb-1">{title}</h3>
          <p className="text-cyan-400 mb-2">{company}</p>
          <p className="text-gray-400 text-sm font-mono mb-3">{period}</p>
          <p className="text-gray-300 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ title, description, tags }: { title: string; description: string; tags: string[] }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 group-hover:scale-110 transition-transform">
          <Code className="w-6 h-6 text-cyan-400" />
        </div>
        <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-cyan-400 mb-3">{title}</h3>
      <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono bg-violet-500/10 text-violet-300 border border-violet-500/30">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function AchievementCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="glass-card p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 flex items-start gap-4">
      <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-cyan-400 mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
      </div>
    </div>
  );
}

function CertificationCard({ title, issuer }: { title: string; issuer: string }) {
  return (
    <div className="glass-card p-4 rounded-xl border border-violet-500/20 hover:border-violet-500/40 transition-all duration-300 flex items-center gap-3">
      <div className="p-2 rounded-lg bg-violet-500/10">
        <Award className="w-5 h-5 text-violet-400" />
      </div>
      <div>
        <h4 className="font-semibold text-violet-400">{title}</h4>
        <p className="text-sm text-gray-400 font-mono">{issuer}</p>
      </div>
    </div>
  );
}

export default App;
