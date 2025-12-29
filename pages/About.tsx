import React from 'react';
import { User, Briefcase, GraduationCap, Award, Network, Server, Cloud, Target, Shield, Zap } from 'lucide-react';

// --- Types & Components ---
interface SkillItem {
  name: string;
  level: number; // 0 to 100
}

const SkillCard = ({ title, items, icon: Icon, delay }: { title: string, items: SkillItem[], icon: any, delay: string }) => (
  <div 
    className="bg-slate-800/30 border border-slate-700/60 p-6 rounded-xl hover:bg-slate-800/50 transition-all duration-500 opacity-0 animate-fade-in-up flex flex-col h-full hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] group"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-3">
      <Icon className="text-cyan-400 group-hover:scale-110 transition-transform duration-500" size={20} />
      <h3 className="font-mono font-bold text-slate-100 group-hover:text-cyan-200 transition-colors">{title}</h3>
    </div>
    
    <div className="space-y-5 flex-grow">
      {items.map((item, index) => (
        <div key={item.name} className="group/item">
          <div className="flex justify-between items-end mb-1.5">
            <span className="text-sm font-medium text-slate-300 group-hover/item:text-cyan-200 transition-colors">
              {item.name}
            </span>
            <span className="text-xs font-mono text-slate-500 group-hover/item:text-cyan-400 transition-colors">
              {item.level}%
            </span>
          </div>
          <div className="w-full bg-slate-950/50 rounded-full h-2 border border-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-cyan-900 to-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all duration-1000 ease-out group-hover/item:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
              style={{ width: `${item.level}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const StrategyCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-5 bg-slate-900/40 border border-slate-800 rounded-lg hover:border-cyan-500/30 transition-all duration-300 h-full hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] group">
    <Icon className="text-cyan-500 mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" size={28} />
    <h3 className="text-white font-bold mb-2 group-hover:text-cyan-200 transition-colors">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </div>
);

const CertCard = ({ title, issuer, date, id, description, skills, iconColor, delay }: { title: string, issuer: string, date: string, id: string, description: string, skills: string[], iconColor: string, delay: string }) => (
  <div 
    className="group relative p-6 bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-500 opacity-0 animate-fade-in-up hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] h-full flex flex-col"
    style={{ animationDelay: delay }}
  >
    {/* Decorative background glow */}
    <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${iconColor}`}></div>
    
    <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
             <div>
                <h3 className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors text-lg leading-tight duration-300">{title}</h3>
                <p className="text-xs font-mono text-cyan-500 mt-1">{issuer}</p>
             </div>
             <div className={`p-2 rounded-lg ${iconColor.replace('bg-', 'bg-opacity-10 bg-')} group-hover:scale-110 transition-transform duration-300`}>
                 <Award className={`${iconColor.replace('bg-', 'text-')} opacity-80 group-hover:opacity-100 transition-opacity`} size={24} />
             </div>
        </div>
        
        <div className="mb-6 flex-grow">
             <p className="text-[10px] text-slate-500 font-mono mb-3 uppercase tracking-wide border-b border-slate-800 pb-2">Issued: {date} <span className="mx-1 text-slate-700">|</span> ID: {id}</p>
             <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                {description}
             </p>
        </div>

        <div className="mt-auto pt-3 flex flex-wrap gap-1.5">
            {skills.map(skill => (
                <span key={skill} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-500 group-hover:text-cyan-400 group-hover:border-cyan-900/40 transition-colors">
                    {skill}
                </span>
            ))}
        </div>
    </div>
  </div>
);

export default function About() {
  // Data definitions
  const networkSkills: SkillItem[] = [
    { name: 'LAN/WAN Design', level: 95 },
    { name: 'Firewall Management', level: 90 },
    { name: 'Cisco VPN / IPsec', level: 85 },
    { name: 'DNS / DHCP', level: 92 },
    { name: 'Network Security', level: 88 },
  ];

  const systemSkills: SkillItem[] = [
    { name: 'Windows Server', level: 96 },
    { name: 'VMware & Hyper-V', level: 92 },
    { name: 'Linux / UNIX', level: 80 },
    { name: 'SAN Storage / RAID', level: 85 },
    { name: 'LTO Backup Solutions', level: 90 },
  ];

  const cloudSkills: SkillItem[] = [
    { name: 'Microsoft Azure', level: 88 },
    { name: 'VPS Hosting', level: 90 },
    { name: 'AWS (Basic)', level: 75 },
    { name: 'Data Encryption', level: 85 },
    { name: 'Disaster Recovery', level: 82 },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-20 pb-12 animate-fade-in-up">
      {/* Header Section */}
      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-white font-mono flex items-center gap-3">
          <User className="text-cyan-400 animate-pulse-slow" /> About Me
        </h1>
        <div className="h-1 w-20 bg-cyan-500 rounded-full"></div>
      </header>

      {/* Snapshot */}
      <section className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm opacity-0 animate-fade-in-up hover:border-cyan-500/20 transition-all duration-500 hover:shadow-[0_0_30px_rgba(34,211,238,0.05)]" style={{ animationDelay: '100ms' }}>
        <h2 className="text-xl font-mono font-semibold text-cyan-300 mb-4">Professional Summary</h2>
        <p className="text-slate-300 text-lg leading-relaxed">
          I am a results-driven IT Infrastructure Engineer with over a decade of experience designing and managing mission-critical systems for high-profile organizations in Bangladesh, including the <span className="text-white font-medium">Prime Minister Office</span> and <span className="text-white font-medium">Star Tech & Engineering</span>. 
          <br /><br />
          My expertise lies in modernizing legacy infrastructure, securing sensitive government networks, and optimizing cloud operations. I combine deep technical knowledge in virtualization (VMware/Hyper-V) and network security with strategic leadership to deliver reliable, scalable, and cost-effective IT solutions.
        </p>
      </section>

      {/* Strategic Focus */}
      <section className="opacity-0 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
         <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Target className="text-cyan-400" size={20} /> Strategic Focus
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StrategyCard 
               icon={Server}
               title="Infrastructure Modernization"
               description="Transitioning physical data centers to virtualized and hybrid-cloud environments to reduce footprint and energy costs while boosting redundancy."
            />
            <StrategyCard 
               icon={Shield}
               title="Security & Compliance"
               description="Implementing Zero Trust architecture, rigorous firewall policies, and secure VPNs to protect sensitive government data against modern cyber threats."
            />
            <StrategyCard 
               icon={Zap}
               title="Operational Efficiency"
               description="Streamlining IT workflows through automation, proactive monitoring, and detailed documentation to minimize downtime and accelerate incident response."
            />
         </div>
      </section>

      {/* Centralized Certifications Section */}
      <section className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-slate-800/50 rounded-full mb-4 ring-1 ring-slate-700 shadow-glow">
                <Award className="text-yellow-500" size={28} />
            </div>
            <h2 className="text-3xl font-bold text-white font-mono">Professional Certifications</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
                Validated expertise in industry-leading platforms and security standards.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CertCard 
                title="Azure Administrator Associate"
                issuer="Microsoft"
                date="2023"
                id="AZ-104"
                description="Expertise in implementing, managing, and monitoring organization’s Microsoft Azure environment including identity, governance, storage, compute, and virtual networks."
                skills={['Identity', 'Storage', 'Compute', 'VNETs']}
                iconColor="bg-blue-500"
                delay="250ms"
            />
            
            <CertCard 
                title="Windows Server Hybrid Admin"
                issuer="Microsoft"
                date="2022"
                id="AZ-800"
                description="Advanced competency in configuring and managing Windows Server workloads across on-premises, hybrid, and cloud environments."
                skills={['Hybrid Identity', 'Hyper-V', 'Active Directory']}
                iconColor="bg-indigo-500"
                delay="350ms"
            />

            <CertCard 
                title="CompTIA A+ CE"
                issuer="CompTIA"
                date="2021"
                id="COMP-A+"
                description="Comprehensive foundation in IT operations, including hardware troubleshooting, operating systems, software troubleshooting, and security best practices."
                skills={['Hardware', 'OS', 'Security', 'Troubleshooting']}
                iconColor="bg-yellow-500"
                delay="450ms"
            />
        </div>
      </section>

      {/* Experience & Education Grid */}
      <div className="grid md:grid-cols-2 gap-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        {/* Simplified Experience */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <Briefcase className="text-cyan-400" size={24} />
            <h2 className="text-2xl font-bold text-white">Experience</h2>
          </div>
          
          <div className="pl-4 border-l-2 border-slate-800 space-y-10">
            {/* Star Tech */}
             <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.5)] group-hover:scale-125 transition-transform duration-300"></span>
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">Consultant & IT Support Specialist</h3>
              <p className="text-cyan-400 font-mono text-sm mt-1">Star Tech & Engineering Ltd</p>
              <p className="text-slate-500 text-xs font-mono uppercase tracking-wide mt-1 mb-3">Jan 2025 – Present</p>
              <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                Spearheading technical consultancy for e-GP tender processes and enterprise hardware infrastructure planning.
              </p>
            </div>

            {/* PMO */}
            <div className="relative group">
              <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-slate-700 group-hover:bg-cyan-500 transition-colors duration-300"></span>
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">Maintenance Engineer</h3>
              <p className="text-cyan-400 font-mono text-sm mt-1">Prime Minister Office (PMO)</p>
               <p className="text-slate-500 text-xs font-mono uppercase tracking-wide mt-1 mb-3">Nov 2017 – Oct 2024</p>
               <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                Managed mission-critical IT infrastructure, ensuring high availability for SAN storage, virtualization clusters, and secure government networks.
              </p>
            </div>

            {/* Ekattor Media */}
            <div className="relative group">
               <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-slate-700 group-hover:bg-cyan-500 transition-colors duration-300"></span>
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">Maintenance Engineer</h3>
              <p className="text-cyan-400 font-mono text-sm mt-1">Ekattor Media Limited</p>
               <p className="text-slate-500 text-xs font-mono uppercase tracking-wide mt-1 mb-3">Sep 2013 – Nov 2017</p>
               <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                Oversaw 24/7 broadcast IT operations, satellite uplink systems, and automated playout workflows.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-8">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
                <GraduationCap className="text-cyan-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Education</h2>
            </div>
             <div className="pl-4 border-l-2 border-slate-800 space-y-10">
                <div className="relative group">
                   <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-slate-700 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">MSc in Information Systems Security</h3>
                  <p className="text-cyan-400 font-mono text-sm mt-1">Bangladesh University of Professionals</p>
                  <p className="text-slate-500 text-xs mt-1 italic">Graduated: 2017</p>
                </div>
                <div className="relative group">
                   <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-slate-700 group-hover:bg-cyan-400 transition-colors duration-300"></span>
                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-cyan-300 transition-colors">BEng (Electrical & Electronic)</h3>
                  <p className="text-cyan-400 font-mono text-sm mt-1">Stamford University Bangladesh</p>
                  <p className="text-slate-500 text-xs mt-1">Graduated: 2008</p>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-slate-900/40 rounded-xl border border-slate-800 hover:border-cyan-500/20 transition-all duration-300 hover:shadow-glow">
                 <h3 className="text-sm font-mono font-bold text-slate-400 mb-4 uppercase tracking-wider">Professional Memberships</h3>
                 <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-center gap-2 hover:text-cyan-200 transition-colors">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        Associate Member, Bangladesh Computer Society (BCS)
                    </li>
                    <li className="flex items-center gap-2 hover:text-cyan-200 transition-colors">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        Member, The Institution of Engineers, Bangladesh (IEB)
                    </li>
                 </ul>
              </div>
        </section>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-800 w-full"></div>

      {/* Technical Stack */}
      <section className="opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
        <h2 className="text-xl font-bold text-white mb-6">Tech Stack & Proficiency</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCard 
            icon={Network}
            title="Network Admin" 
            items={networkSkills} 
            delay="600ms"
          />
          <SkillCard 
            icon={Server}
            title="Systems & Virtualization" 
            items={systemSkills} 
            delay="700ms"
          />
          <SkillCard 
            icon={Cloud}
            title="Cloud & Security" 
            items={cloudSkills} 
            delay="800ms"
          />
        </div>
      </section>
    </div>
  );
}