import React from 'react';
import { FileText, Radio, Server, ShieldCheck } from 'lucide-react';

const ProjectCard = ({ title, description, tags, icon: Icon, delay }: { title: string, description: string, tags: string[], icon: any, delay: string }) => (
  <div 
    className="group relative bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.1)] opacity-0 animate-fade-in-up flex flex-col h-full"
    style={{ animationDelay: delay }}
  >
    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="p-5 h-full flex flex-col relative z-10">
      <div className="flex items-center gap-3 mb-3">
         <div className="p-2 bg-slate-950 rounded-lg group-hover:bg-cyan-900/20 transition-all duration-300 border border-slate-800 group-hover:border-cyan-500/20 group-hover:scale-110">
            <Icon className="text-cyan-500 transition-transform duration-300 group-hover:rotate-6" size={20} />
         </div>
         <h3 className="text-lg font-mono font-bold text-slate-100 group-hover:text-cyan-300 transition-colors duration-300">{title}</h3>
      </div>
      
      <p className="text-slate-400 text-sm mb-5 leading-relaxed flex-grow group-hover:text-slate-300 transition-colors duration-300">
        {description}
      </p>
      
      <div className="pt-4 mt-auto border-t border-slate-800/50 flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold text-cyan-600 bg-cyan-950/20 px-2 py-1 rounded border border-cyan-900/30 group-hover:border-cyan-500/20 transition-all duration-300 hover:bg-cyan-900/40 hover:text-cyan-400" style={{ transitionDelay: `${idx * 50}ms` }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default function Projects() {
  return (
    <div className="max-w-5xl mx-auto pb-12 animate-fade-in-up">
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-bold text-white font-mono mb-3">Key Projects & Initiatives</h1>
        <p className="text-slate-400 text-base max-w-2xl">
          Strategic implementation of secure infrastructure and automated systems across government and media sectors.
        </p>
      </header>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProjectCard 
          icon={FileText}
          title="Govt e-GP Tender Management"
          description="Orchestrated the technical documentation and submission process for high-value government tenders. Streamlined BOQ preparation and compliance with Public Procurement Rules (PPR)."
          tags={['Procurement', 'Documentation', 'e-GP', 'Compliance']}
          delay="100ms"
        />
        <ProjectCard 
          icon={Server}
          title="PMO Infrastructure Overhaul"
          description="Led the modernization of the Prime Minister Office IT backbone. Implemented SAN storage solutions and migrated legacy servers to virtualized Hyper-V environments for improved redundancy."
          tags={['Hyper-V', 'SAN Storage', 'Migration', 'Security']}
          delay="200ms"
        />
        <ProjectCard 
          icon={Radio}
          title="Broadcast Automation Systems"
          description="Integrated satellite communication uplinks and automated audio-visual workflows for Ekattor Media. Ensured 99.9% uptime for live broadcast transmission services."
          tags={['Satellite Comms', 'AV Systems', 'VPS', 'Uptime']}
          delay="300ms"
        />
        <ProjectCard 
          icon={ShieldCheck}
          title="Digital Forensics Framework"
          description="MSc Thesis project focused on developing a comprehensive framework for enhancing cybercrime investigations. Explored methodologies for ethical hacking and data recovery."
          tags={['Cyber Security', 'Forensics', 'Research', 'Ethical Hacking']}
          delay="400ms"
        />
      </div>
    </div>
  );
}