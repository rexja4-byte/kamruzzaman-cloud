import React from 'react';
import { Shield, Server, Cloud, Activity, ArrowRight, Cpu, Settings, Clock, CheckCircle, Database, Zap, Mail, Layers, Code, Lock, Search, FileText, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const ParticleBackground = () => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;
    let particles: {x: number, y: number, vx: number, vy: number, size: number}[] = [];
    let animationFrameId: number;
    let resizeObserver: ResizeObserver;

    const initParticles = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      
      particles = [];
      const particleCount = Math.floor((width * height) / 15000); // Responsive density
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5,
        });
      }
    };

    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.4)'; // Slate-400
        ctx.fill();

        // Connect to mouse
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const connectDistance = 150;

        if (distance < connectDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.2 * (1 - distance / connectDistance)})`; // Cyan-400
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Use ResizeObserver for accurate sizing within parent
    if (canvas.parentElement) {
       resizeObserver = new ResizeObserver(() => {
          initParticles();
       });
       resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener('mousemove', handleMouseMove);
    
    initParticles();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

const PrincipleCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: string }) => (
  <div 
    className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-5 rounded-xl hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] group opacity-0 animate-fade-in-up flex flex-col h-full"
    style={{ animationDelay: delay }}
  >
    <div className="w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center mb-3 group-hover:bg-slate-900 transition-all duration-500 border border-slate-800 group-hover:border-cyan-500/30 group-hover:scale-110">
      <Icon className="text-cyan-500 transition-transform duration-500 group-hover:rotate-6" size={20} />
    </div>
    <h3 className="text-base font-mono font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors duration-300">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const ServiceCard = ({ icon: Icon, title, features, delay }: { icon: any, title: string, features: string[], delay: string }) => (
  <div 
    className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 p-6 rounded-xl hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] group opacity-0 animate-fade-in-up hover:-translate-y-1"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-center gap-3 mb-4">
        <Icon className="text-cyan-400 transition-transform duration-500 group-hover:scale-110 group-hover:text-cyan-300" size={24} />
        <h3 className="text-lg font-mono font-bold text-white group-hover:text-cyan-100 transition-colors">{title}</h3>
    </div>
    <ul className="space-y-2">
        {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300 transform group-hover:translate-x-1" style={{ transitionDelay: `${idx * 50}ms` }}>
                <span className="mt-1.5 w-1 h-1 bg-cyan-500 rounded-full flex-shrink-0 group-hover:shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-shadow"></span>
                <span>{feature}</span>
            </li>
        ))}
    </ul>
  </div>
);

const WorkflowStep = ({ number, title, description, isLast = false }: { number: string, title: string, description: string, isLast?: boolean }) => (
    <div className="relative flex-1 opacity-0 animate-fade-in-up group" style={{ animationDelay: `${parseInt(number) * 150}ms` }}>
        <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 font-mono font-bold text-sm z-10 transition-all duration-500 group-hover:scale-110 group-hover:bg-cyan-900 group-hover:border-cyan-400 group-hover:shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                {number}
            </div>
            {!isLast && <div className="h-px bg-slate-800 flex-grow ml-4 hidden md:block group-hover:bg-slate-700 transition-colors"></div>}
        </div>
        <h4 className="text-white font-bold mb-2 text-sm group-hover:text-cyan-400 transition-colors duration-300">{title}</h4>
        <p className="text-slate-400 text-xs leading-relaxed max-w-[200px] group-hover:text-slate-300 transition-colors">{description}</p>
    </div>
);

const FeaturedProject = ({ title, category, description, link }: { title: string, category: string, description: string, link: string }) => (
    <Link to={link} className="block group opacity-0 animate-fade-in-up hover:scale-[1.02] transition-transform duration-500">
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] h-full flex flex-col relative overflow-hidden">
             {/* Hover Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 group-hover:border-cyan-500/20 group-hover:bg-cyan-950/20 transition-all duration-500 group-hover:scale-110">
                        <Terminal className="text-cyan-500 transition-transform duration-500 group-hover:rotate-12" size={20} />
                    </div>
                    <ArrowRight className="text-slate-600 group-hover:text-cyan-400 transition-all duration-300 transform group-hover:translate-x-1" size={20} />
                </div>
                <div className="mb-auto">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">{title}</h3>
                    <p className="text-xs font-mono text-cyan-600 mb-3 uppercase tracking-wider">{category}</p>
                    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{description}</p>
                </div>
            </div>
        </div>
    </Link>
);

const StatItem = ({ label, value, icon: Icon, delay }: { label: string, value: string, icon: any, delay: string }) => (
    <div className="flex items-center gap-3 p-4 bg-slate-900/40 rounded-lg border border-slate-800 opacity-0 animate-fade-in-up hover:bg-slate-800/60 transition-all duration-500 hover:shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:-translate-y-1 group" style={{ animationDelay: delay }}>
        <div className="p-2.5 bg-cyan-950/30 rounded-full text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300">
            <Icon size={20} />
        </div>
        <div>
            <div className="text-xl font-mono font-bold text-white group-hover:text-cyan-100 transition-colors">{value}</div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider group-hover:text-cyan-500/70 transition-colors">{label}</div>
        </div>
    </div>
);

export default function Home() {
  return (
    <div className="relative flex flex-col gap-20 pb-12">
      {/* Animated Background Layers */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
         {/* Moving Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] animate-grid-flow"></div>
         
         {/* Ambient Glows */}
         <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
         <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
         
         {/* Interactive Particles */}
         <ParticleBackground />
      </div>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 py-8 md:py-12 animate-fade-in-up">
        <div className="flex-shrink-0 relative animate-float group cursor-default">
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full -z-10 animate-pulse-slow group-hover:bg-cyan-500/30 transition-colors duration-500"></div>
          <img 
            src="https://kamruzzaman.cloud/me.jpeg" 
            alt="Kamruzzaman" 
            className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-slate-800/80 shadow-[0_0_30px_rgba(34,211,238,0.15)] object-cover group-hover:border-cyan-500/50 transition-colors duration-500"
          />
          {/* Animated Tech Badge */}
          <div className="absolute -bottom-1 -right-1 md:bottom-2 md:right-2 bg-slate-900 p-2.5 rounded-2xl border border-slate-700 shadow-glow flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Cpu className="text-cyan-400 animate-pulse" size={24} />
          </div>
        </div>
        
        <div className="text-center md:text-left space-y-5 max-w-2xl">
          <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/30 text-cyan-300 text-[10px] font-mono mb-3 animate-fade-in hover:bg-cyan-900/50 transition-colors cursor-default">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                  Available for Consultancy
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
                Kamruzzaman
              </h1>
              <h2 className="text-lg md:text-xl font-mono text-cyan-400 flex items-center justify-center md:justify-start gap-2">
                <Settings className="animate-spin-slow text-cyan-500" size={20} />
                IT Infrastructure Engineer
              </h2>
          </div>
          
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            A certified <span className="text-cyan-100 font-medium">IT Professional</span> with 10+ years of experience managing complex <span className="text-cyan-100 font-medium">Government & Broadcast</span> infrastructure. Specializing in Cloud Solutions, Virtualization, and Network Security.
          </p>
          
          <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3">
             <Link to="/projects" className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 px-5 py-2.5 rounded-md font-mono text-sm border border-cyan-500/50 transition-all flex items-center gap-2 hover:scale-105 active:scale-95 hover:shadow-glow group">
                View Projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </Link>
             <Link to="/contact" className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-5 py-2.5 rounded-md font-mono text-sm border border-slate-700 transition-all hover:scale-105 active:scale-95 hover:text-white">
                Contact Me
             </Link>
          </div>
        </div>
      </section>

      {/* Impact at a Glance Section */}
      <section className="max-w-5xl mx-auto w-full">
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <StatItem label="Experience" value="10+ Years" icon={Clock} delay="100ms" />
            <StatItem label="Uptime Goal" value="99.9%" icon={CheckCircle} delay="200ms" />
            <StatItem label="Virtual Machines" value="500+" icon={Database} delay="300ms" />
            <StatItem label="Response Time" value="<15 Mins" icon={Zap} delay="400ms" />
         </div>
      </section>

      {/* Services Section - NEW */}
      <section>
        <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h2 className="text-2xl font-mono font-bold text-white">Services Offered</h2>
          <div className="h-px bg-slate-800 flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceCard 
                icon={Search}
                title="Infrastructure Audits"
                features={['Security Vulnerability Assessment', 'Performance Bottleneck Analysis', 'Compliance Verification']}
                delay="300ms"
            />
            <ServiceCard 
                icon={Cloud}
                title="Cloud Migration"
                features={['On-Premise to Azure/AWS', 'Hybrid Cloud Architecture', 'Cost Optimization Strategies']}
                delay="400ms"
            />
             <ServiceCard 
                icon={Lock}
                title="Network Hardening"
                features={['Firewall Policy Design', 'Zero Trust Implementation', 'VPN & Remote Access Security']}
                delay="500ms"
            />
        </div>
      </section>

      {/* Core Competencies - Refined */}
      <section>
        <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <h2 className="text-2xl font-mono font-bold text-white">Core Principles</h2>
          <div className="h-px bg-slate-800 flex-grow"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <PrincipleCard 
            icon={Shield} 
            title="Privacy First" 
            description="Prioritizing data protection and user privacy in every architectural decision and system deployment." 
            delay="300ms"
          />
          <PrincipleCard 
            icon={Server} 
            title="Local First" 
            description="Optimizing for on-device processing and edge computing to ensure speed and reduce latency." 
            delay="400ms"
          />
          <PrincipleCard 
            icon={Layers} 
            title="Maintainable" 
            description="Building modular, well-documented systems that are easy to scale and troubleshoot long-term." 
            delay="500ms"
          />
           <PrincipleCard 
            icon={Code} 
            title="Automated" 
            description="Reducing manual toil through scripting, CI/CD pipelines, and Infrastructure as Code." 
            delay="600ms"
          />
        </div>
      </section>

      {/* Workflow Process - NEW */}
      <section className="py-8">
        <div className="flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up">
            <h2 className="text-2xl font-mono font-bold text-white">Workflow</h2>
             <div className="h-px bg-slate-800 flex-grow"></div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 justify-between">
            <WorkflowStep 
                number="01" 
                title="Discovery" 
                description="Understanding business requirements and assessing current infrastructure limitations." 
            />
            <WorkflowStep 
                number="02" 
                title="Strategy" 
                description="Designing secure, scalable architectures tailored to specific operational goals." 
            />
             <WorkflowStep 
                number="03" 
                title="Implementation" 
                description="Executing the migration or deployment with minimal downtime and maximum security." 
            />
             <WorkflowStep 
                number="04" 
                title="Support" 
                description="Continuous monitoring, documentation handover, and knowledge transfer." 
                isLast={true}
            />
        </div>
      </section>

      {/* Featured Projects Preview - NEW */}
      <section>
         <div className="flex items-center justify-between mb-8 opacity-0 animate-fade-in-up">
            <div className="flex items-center gap-4">
                 <h2 className="text-2xl font-mono font-bold text-white">Featured Work</h2>
                 <div className="h-px bg-slate-800 w-12 md:w-32"></div>
            </div>
            <Link to="/projects" className="text-cyan-400 text-sm font-mono flex items-center gap-1 hover:text-cyan-300 transition-colors group">
                All Projects <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeaturedProject 
                title="Govt e-GP Tender Management" 
                category="Procurement System"
                description="Orchestrated the technical documentation and submission process for high-value government tenders, ensuring full compliance with Public Procurement Rules."
                link="/projects"
            />
            <FeaturedProject 
                title="PMO Infrastructure Overhaul" 
                category="Infrastructure Modernization"
                description="Led the modernization of the Prime Minister Office IT backbone, implementing SAN storage and migrating legacy servers to virtualized Hyper-V environments."
                link="/projects"
            />
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="relative mt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
         <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 to-blue-900/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-700"></div>
         <div className="relative bg-slate-900/40 border border-slate-800 rounded-2xl p-10 text-center overflow-hidden hover:border-cyan-500/20 transition-colors duration-500">
            {/* Background pattern inside CTA */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">Ready to optimize your infrastructure?</h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto text-base relative z-10">
               Whether you need a secure cloud migration, virtualization strategy, or reliable network architecture, I'm here to help you build resilient systems.
            </p>
            <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-4">
               <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-lg font-mono font-bold transition-all shadow-lg shadow-cyan-900/40 hover:shadow-cyan-500/30 hover:scale-105 active:scale-95">
                  <Mail size={18} /> Get in Touch
               </Link>
               <Link to="/projects" className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-lg font-mono font-bold transition-all border border-slate-700 hover:border-slate-600 hover:scale-105 active:scale-95">
                  <FileText size={18} /> View Case Studies
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}