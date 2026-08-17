import React, { useState } from 'react';
import { 
  Award, 
  BookOpen, 
  GraduationCap, 
  Users, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Sparkles,
  Trophy,
  Languages,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { 
  educationData, 
  leadershipData, 
  achievementsData 
} from '../data/portfolioData';

export default function LeadershipEducation() {
  const [activeTab, setActiveTab] = useState('leadership');

  return (
    <section id="leadership" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            <Award className="w-3.5 h-3.5" />
            <span>LEADERSHIP & DISTINCTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education, Leadership & Achievements
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Demonstrated track record of organizational leadership, academic honors, and nationwide scholarship recognition.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 mb-14">
          <button
            onClick={() => setActiveTab('leadership')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeTab === 'leadership'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 scale-105'
                : 'glass-panel text-slate-400 hover:text-white hover:border-white/20'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Organizational Leadership</span>
          </button>

          <button
            onClick={() => setActiveTab('education')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeTab === 'education'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 scale-105'
                : 'glass-panel text-slate-400 hover:text-white hover:border-white/20'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education & Honors</span>
          </button>
        </div>

        {/* Tab Content: Leadership */}
        {activeTab === 'leadership' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {leadershipData.map((lead, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-7 rounded-3xl space-y-5 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {lead.period}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                      <MapPin className="w-3 h-3" />
                      {lead.location}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {lead.role}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 font-semibold">
                      {lead.organization}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {lead.description}
                  </p>

                  {/* Achievements bullet */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {lead.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                        <ChevronRight className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab Content: Education & Achievements */}
        {activeTab === 'education' && (
          <div className="space-y-12 animate-fadeIn">
            
            {/* Degree Card */}
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="glass-panel p-7 sm:p-9 rounded-3xl border border-cyan-500/30 space-y-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-300">
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {edu.institution}
                        </h3>
                        <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          {edu.honors}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-cyan-400 mt-1">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                        <span>{edu.location}</span>
                        <span>•</span>
                        <span className="font-mono">{edu.period}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-left md:text-right bg-slate-900/80 p-4 rounded-2xl border border-white/5 shrink-0">
                    <span className="text-xs text-slate-400 font-mono block">Cumulative GPA</span>
                    <span className="text-2xl font-extrabold font-mono text-cyan-300">
                      {edu.gpa}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Academic Highlights:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {edu.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="bg-slate-900/60 p-4 rounded-xl border border-white/5 text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Achievements Grid */}
            <div>
              <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
                <h3 className="text-xl font-bold text-white">
                  Recognitions & Certifications
                </h3>
                <p className="text-xs text-slate-400">
                  Verified honors from national institutions and industry leaders.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {achievementsData.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-panel p-5 rounded-2xl space-y-3 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-[11px] font-mono text-cyan-400">
                        {item.issuer}
                      </p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
