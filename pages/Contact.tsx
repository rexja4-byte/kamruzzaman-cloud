import React from 'react';
import { Mail, Linkedin, MapPin, MessageSquare, Github, Twitter, Facebook, ExternalLink } from 'lucide-react';

const ContactItem = ({ icon: Icon, label, value, href, delay }: { icon: any, label: string, value: string, href: string, delay: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center gap-4 p-4 bg-slate-900/40 border border-slate-800 rounded-lg hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-300 group opacity-0 animate-fade-in-up hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(34,211,238,0.1)]"
    style={{ animationDelay: delay }}
  >
    <div className="h-10 w-10 bg-slate-950 rounded-lg flex items-center justify-center group-hover:bg-cyan-900/10 transition-colors duration-300 border border-slate-800 group-hover:border-cyan-500/20 group-hover:scale-110">
      <Icon className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300" size={20} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] text-slate-500 font-mono uppercase mb-1 tracking-wider group-hover:text-cyan-500/70 transition-colors">{label}</p>
      <p className="text-slate-200 font-medium text-sm group-hover:text-cyan-300 transition-colors truncate duration-300">{value}</p>
    </div>
    <ExternalLink className="text-slate-600 group-hover:text-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1" size={14} />
  </a>
);

const SocialButton = ({ icon: Icon, href, label, delay, colorClass = "hover:text-cyan-400" }: { icon: any, href: string, label: string, delay: string, colorClass?: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="group relative flex items-center justify-center w-12 h-12 bg-slate-900/40 border border-slate-800 rounded-xl hover:bg-slate-800/60 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-900/10 transition-all duration-300 opacity-0 animate-fade-in-up hover:-translate-y-2 hover:scale-110"
    style={{ animationDelay: delay }}
  >
    <Icon className={`text-slate-400 transition-colors duration-300 ${colorClass}`} size={20} />
    <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono text-cyan-500 whitespace-nowrap pointer-events-none transform translate-y-2 group-hover:translate-y-0 duration-300">
      {label}
    </span>
  </a>
);

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto pb-12 animate-fade-in-up">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white font-mono mb-3">Get in Touch</h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
          Available for infrastructure consultancy, cloud architecture reviews, and senior engineering roles.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Contact Info Column */}
        <div className="space-y-6">
          <div className="grid gap-3">
            <ContactItem 
              icon={Mail} 
              label="Primary Email" 
              value="info@zaman.com.bd" 
              href="mailto:info@zaman.com.bd" 
              delay="100ms"
            />
            <ContactItem 
              icon={Mail} 
              label="Secondary Email" 
              value="zaman.pmo@gmail.com" 
              href="mailto:zaman.pmo@gmail.com" 
              delay="150ms"
            />
            <ContactItem 
              icon={MapPin} 
              label="Location" 
              value="Dhaka, Bangladesh" 
              href="https://maps.google.com/?q=Dhaka,Bangladesh" 
              delay="200ms"
            />
          </div>

          {/* Social Profiles Section */}
          <div className="pt-2">
            <h3 className="text-xs font-mono text-slate-500 mb-4 flex items-center gap-2 opacity-0 animate-fade-in-up uppercase tracking-wider" style={{ animationDelay: '250ms' }}>
              <span className="h-px w-6 bg-slate-800"></span>
              Social Profiles
              <span className="h-px flex-1 bg-slate-800"></span>
            </h3>
            <div className="flex justify-between gap-3">
              <SocialButton 
                icon={Linkedin} 
                href="https://www.linkedin.com/in/zamanpmo" 
                label="LinkedIn" 
                delay="300ms"
                colorClass="group-hover:text-[#0077b5]"
              />
              <SocialButton 
                icon={Github} 
                href="#" 
                label="GitHub" 
                delay="350ms"
                colorClass="group-hover:text-white"
              />
              <SocialButton 
                icon={Twitter} 
                href="#" 
                label="Twitter" 
                delay="400ms"
                colorClass="group-hover:text-[#1DA1F2]"
              />
              <SocialButton 
                icon={Facebook} 
                href="#" 
                label="Facebook" 
                delay="450ms"
                colorClass="group-hover:text-[#4267B2]"
              />
            </div>
          </div>
        </div>

        {/* Message Form Column */}
        <div 
          className="p-6 bg-slate-900/40 border border-slate-800 rounded-xl opacity-0 animate-fade-in-up h-full flex flex-col backdrop-blur-sm hover:border-cyan-500/20 transition-all duration-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.05)]"
          style={{ animationDelay: '500ms' }}
        >
            <div className="text-center mb-5 group">
              <MessageSquare className="mx-auto text-cyan-500 mb-2 animate-pulse-slow group-hover:scale-110 transition-transform duration-300" size={24} />
              <h3 className="text-white font-bold text-base">Send a Message</h3>
            </div>
            
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
               <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1.5 ml-1 uppercase tracking-wide">Name</label>
                  <input type="text" className="w-full bg-slate-950/50 border border-slate-800 rounded-lg p-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-slate-900/80 transition-all duration-300 placeholder:text-slate-700 focus:shadow-[0_0_10px_rgba(34,211,238,0.1)]" placeholder="Your Name" />
               </div>
               <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1.5 ml-1 uppercase tracking-wide">Subject</label>
                  <input type="text" className="w-full bg-slate-950/50 border border-slate-800 rounded-lg p-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-slate-900/80 transition-all duration-300 placeholder:text-slate-700 focus:shadow-[0_0_10px_rgba(34,211,238,0.1)]" placeholder="Project Inquiry..." />
               </div>
               <div>
                  <label className="block text-[10px] font-mono text-slate-500 mb-1.5 ml-1 uppercase tracking-wide">Message</label>
                  <textarea rows={4} className="w-full bg-slate-950/50 border border-slate-800 rounded-lg p-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-slate-900/80 transition-all duration-300 resize-none placeholder:text-slate-700 focus:shadow-[0_0_10px_rgba(34,211,238,0.1)]" placeholder="How can I assist you?" />
               </div>
               <button className="w-full mt-2 bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white font-mono font-bold py-2.5 rounded-lg transition-all duration-300 shadow-lg shadow-cyan-900/20 hover:shadow-cyan-500/40 hover:scale-[1.02] flex items-center justify-center gap-2 text-sm active:scale-95">
                  <Mail size={16} className="animate-pulse" /> Send Message
               </button>
            </form>
        </div>
      </div>
    </div>
  );
}