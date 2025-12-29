import React from 'react';
import { Award, Network, Server, Cloud } from 'lucide-react';

interface SkillItem {
  name: string;
  level: number; // 0 to 100
}

const SkillCard = ({ title, items, icon: Icon, delay }: { title: string, items: SkillItem[], icon: any, delay: string }) => (
  <div 
    className="bg-slate-800/30 border border-slate-700/60 p-6 rounded-xl hover:bg-slate-800/50 transition-colors opacity-0 animate-fade-in-up flex flex-col h-full"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-3">
      <Icon className="text-cyan-400" size={20} />
      <h3 className="font-mono font-bold text-slate-100">{title}</h3>
    </div>
    
    <div className="space-y-5 flex-grow">
      {items.map((item, index) => (
        <div key={item.name} className="group">
          <div className="flex justify-between items-end mb-1.5">
            <span className="text-sm font-medium text-slate-300 group-hover:text-cyan-200 transition-colors">
              {item.name}
            </span>
            <span className="text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
              {item.level}%
            </span>
          </div>
          <div className="w-full bg-slate-950/50 rounded-full h-2 border border-slate-800 overflow-hidden">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-cyan-900 to-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all duration-1000 ease-out"
              style={{ width: `${item.level}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Skills() {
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
    <div className="max-w-5xl mx-auto pb-12 animate-fade-in-up">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-white font-mono mb-4">Technical Proficiency</h1>
        <p className="text-slate-400 max-w-2xl">
          Comprehensive expertise in enterprise network architecture, cloud administration, and secure server management.
        </p>
      </header>

      {/* Certifications - Highlighted */}
      <section className="mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-yellow-500" />
          <h2 className="text-xl font-bold text-white">Certifications</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col p-4 bg-gradient-to-br from-slate-900 to-slate-800/50 border border-slate-700 rounded-lg opacity-0 animate-fade-in-up hover:border-yellow-500/30 transition-colors" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center mb-2">
              <div className="h-2 w-2 bg-yellow-500 rounded-full mr-3 shadow-[0_0_8px_rgba(234,179,8,0.5)]"></div>
              <span className="text-slate-100 font-bold font-mono">CompTIA A+</span>
            </div>
            <span className="text-slate-400 text-xs ml-5">Valid till Dec 2027</span>
          </div>

          <div className="flex flex-col p-4 bg-gradient-to-br from-slate-900 to-slate-800/50 border border-slate-700 rounded-lg opacity-0 animate-fade-in-up hover:border-blue-500/30 transition-colors" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center mb-2">
              <div className="h-2 w-2 bg-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
              <span className="text-slate-100 font-bold font-mono">Azure Administrator</span>
            </div>
            <span className="text-slate-400 text-xs ml-5">Microsoft Certified (Associate)</span>
          </div>

          <div className="flex flex-col p-4 bg-gradient-to-br from-slate-900 to-slate-800/50 border border-slate-700 rounded-lg opacity-0 animate-fade-in-up hover:border-slate-500/30 transition-colors" style={{ animationDelay: '350ms' }}>
             <div className="flex items-center mb-2">
              <div className="h-2 w-2 bg-slate-500 rounded-full mr-3"></div>
              <span className="text-slate-100 font-bold font-mono">Windows Server Hybrid</span>
            </div>
            <span className="text-slate-400 text-xs ml-5">Administrator Associate</span>
          </div>
        </div>
      </section>

      {/* Technical Stack Grid */}
      <section className="opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <h2 className="text-xl font-bold text-white mb-6">Tech Stack & Proficiency</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkillCard 
            icon={Network}
            title="Network Admin" 
            items={networkSkills} 
            delay="400ms"
          />
          <SkillCard 
            icon={Server}
            title="Systems & Virtualization" 
            items={systemSkills} 
            delay="500ms"
          />
          <SkillCard 
            icon={Cloud}
            title="Cloud & Security" 
            items={cloudSkills} 
            delay="600ms"
          />
        </div>
      </section>
    </div>
  );
}