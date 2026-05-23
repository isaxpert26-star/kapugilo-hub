import React, { useState } from 'react';
import { FamilyMember } from '../types';
import { Heart, GitCommit, GitPullRequest, GitFork, User, MessageSquare, Plus, Check } from 'lucide-react';

interface FamilyTreeViewerProps {
  members: FamilyMember[];
  onAddRelationship?: (parent: string, child: string) => void;
}

export default function FamilyTreeViewer({ members, onAddRelationship }: FamilyTreeViewerProps) {
  const [selectedParent, setSelectedParent] = useState('');
  const [selectedChild, setSelectedChild] = useState('');
  const [showConfig, setShowConfig] = useState(false);

  // Group by Generation
  const gen1 = members.filter(m => m.generation === 1); // Grandparents
  const gen2 = members.filter(m => m.generation === 2); // Parents
  const gen3 = members.filter(m => m.generation === 3); // Children

  const handleLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedParent || !selectedChild) return;
    if (onAddRelationship) {
      onAddRelationship(selectedParent, selectedChild);
      alert('Simulizi ya uhusiano imefanikiwa! Mchoro umeratibiwa upya.');
      setSelectedParent('');
      setSelectedChild('');
      setShowConfig(false);
    }
  };

  // Find spouse full name helper
  const getSpouseName = (spouseId: string | null) => {
    if (!spouseId) return null;
    const spouse = members.find(m => m.id === spouseId);
    return spouse ? spouse.fullName : null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="family_tree_view">
      
      {/* Tab Header title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-orange-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Mti wa Ukoo & Nasaba Yetu 🌳</h2>
          <p className="text-xs text-slate-500">Mchoro wa mawasiliano ya vizazi vitatu vya hapa nyuma na sasa ndani ya ukoo mkubwa wa Kapugilo.</p>
        </div>

        {onAddRelationship && (
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="border-2 border-orange-100 bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <GitPullRequest className="w-4 h-4" />
            Unganisha Uhusiano wa Ukoo 🔗
          </button>
        )}
      </div>

      {showConfig && (
        <div className="bg-white p-5 rounded-2xl border-2 border-orange-150/40 shadow-sm transition-all max-w-md text-xs space-y-3">
          <h3 className="font-extrabold text-[#1a2d42] mb-1">Panga Uhusiano: Mzazi & Mtoto</h3>
          <form onSubmit={handleLink} className="space-y-3">
            <div>
              <label className="block text-slate-600 font-bold mb-1">Chagua Nani ni Mzazi:</label>
              <select
                value={selectedParent}
                onChange={(e) => setSelectedParent(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded-xl bg-white font-semibold text-xs text-slate-700"
              >
                <option value="">-- Chagua Mzazi --</option>
                {members.filter(m => m.generation < 3).map(m => (
                  <option key={m.id} value={m.id}>{m.fullName} ({m.position})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-600 font-bold mb-1">Chagua Nani ni Mtoto wake:</label>
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded-xl bg-white font-semibold text-xs text-slate-700"
              >
                <option value="">-- Chagua Mtoto --</option>
                {members.filter(m => m.generation > 1).map(m => (
                  <option key={m.id} value={m.id}>{m.fullName} ({m.position})</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2 justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConfig(false)}
                className="bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-lg font-bold"
              >
                Ghairi
              </button>
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-1.5 rounded-lg font-black"
              >
                Thibitisha Uhusiano 🔏
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Generation Cards Stack layout resembling standard tree nodes */}
      <div className="space-y-12 relative before:absolute before:left-5 sm:before:left-1/2 before:top-8 before:bottom-8 before:w-0.5 before:bg-orange-100/50" id="tree_grid_container">
        
        {/* 1. First Generation: Grandparents */}
        <div className="space-y-4 relative" id="tree_gen_1">
          <div className="flex items-center gap-2 sm:justify-center">
            <span className="bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border-2 border-amber-200/50 px-4 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-sm">
              Kizazi cha 1: Waasisi wa Ukoo (Wazee Wakuu/Babu na Bibi) 👑
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {gen1.map((m) => {
              const spouseName = getSpouseName(m.spouseId);
              return (
                <div key={m.id} className="bg-white border-2 border-amber-200 w-72 p-5 rounded-3xl shadow-sm text-xs space-y-3 hover:translate-y-[-2px] transition-all relative z-10">
                  <div className="flex items-center gap-3">
                    <img
                      src={m.avatarUrl}
                      alt={m.fullName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-amber-400/20 shadow"
                    />
                    <div>
                      <h4 className="font-extrabold text-[#112335] text-sm leading-snug">{m.fullName}</h4>
                      <p className="text-[10px] text-amber-700 font-black bg-amber-50 px-2 py-0.5 rounded-md inline-block mt-0.5">{m.position}</p>
                    </div>
                  </div>
                  
                  {spouseName && (
                    <div className="bg-pink-50/70 p-2 rounded-xl flex items-center gap-1.5 border border-pink-100 text-pink-700 font-extrabold text-[10px]">
                      <Heart className="w-3.5 h-3.5 fill-pink-600/10 text-pink-650" />
                      <span>Orodha ya Ndoa: {spouseName} 💍</span>
                    </div>
                  )}

                  <p className="text-slate-505 italic leading-relaxed text-[11px] line-clamp-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-medium">
                    &ldquo;{m.bio}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Second Generation: Parents */}
        <div className="space-y-4 relative" id="tree_gen_2">
          <div className="flex items-center gap-2 sm:justify-center">
            <span className="bg-gradient-to-r from-sky-50 to-indigo-50 text-[#1a2e40] border-2 border-sky-100 px-4 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-sm">
              Kizazi cha 2: Wazazi na Wake/Waume zao 👪
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {gen2.map((m) => {
              const spouseName = getSpouseName(m.spouseId);
              // Find parent name
              const parent = members.find(p => p.id === m.parentId);
              return (
                <div key={m.id} className="bg-white border-2 border-sky-100 w-72 p-5 rounded-3xl shadow-sm text-xs space-y-3 hover:translate-y-[-2px] transition-all relative z-10">
                  <div className="flex items-center gap-3">
                    <img
                      src={m.avatarUrl}
                      alt={m.fullName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-sky-400/20 shadow"
                    />
                    <div>
                      <h4 className="font-extrabold text-[#112335] text-sm leading-snug">{m.fullName}</h4>
                      <p className="text-[10px] text-sky-700 font-black bg-sky-50 px-2 py-0.5 rounded-md inline-block mt-0.5">{m.position}</p>
                    </div>
                  </div>

                  {parent && (
                    <div className="bg-indigo-50 border border-indigo-100/50 p-1.5 rounded-lg text-indigo-700 font-extrabold text-[9px] inline-block">
                      Mtoto wa: {parent.fullName} 🍼
                    </div>
                  )}
                  
                  {spouseName && (
                    <div className="bg-pink-50/70 p-2 rounded-xl flex items-center gap-1.5 border border-pink-100 text-pink-700 font-extrabold text-[10px]">
                      <Heart className="w-3.5 h-3.5 fill-pink-600/10 text-pink-650" />
                      <span>Mke/Mume: {spouseName} 💍</span>
                    </div>
                  )}

                  <p className="text-slate-505 italic leading-relaxed text-[11px] line-clamp-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-medium">
                    &ldquo;{m.bio}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Third Generation: Grandchildren */}
        <div className="space-y-4 relative" id="tree_gen_3">
          <div className="flex items-center gap-2 sm:justify-center">
            <span className="bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border-2 border-emerald-250/50 px-4 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-sm">
              Kizazi cha 3: Watoto & Wajukuu wetu 👶
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {gen3.map((m) => {
              const parent = members.find(p => p.id === m.parentId);
              return (
                <div key={m.id} className="bg-white border-2 border-emerald-100 w-72 p-5 rounded-3xl shadow-sm text-xs space-y-3 hover:translate-y-[-2px] transition-all relative z-10">
                  <div className="flex items-center gap-3">
                    <img
                      src={m.avatarUrl}
                      alt={m.fullName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-400/20 shadow"
                    />
                    <div>
                      <h4 className="font-extrabold text-[#112335] text-sm leading-snug">{m.fullName}</h4>
                      <p className="text-[10px] text-emerald-700 font-black bg-emerald-50 px-2 py-0.5 rounded-md inline-block mt-0.5">{m.position}</p>
                    </div>
                  </div>

                  {parent && (
                    <div className="bg-orange-50 border border-orange-100/30 p-2 rounded-xl flex items-center gap-1.5 text-orange-700 font-extrabold text-[9px]">
                      <GitCommit className="w-3.5 h-3.5 text-orange-500" />
                      <span>Mtoto wa: {parent.fullName}</span>
                    </div>
                  )}

                  <p className="text-slate-555 italic leading-relaxed text-[11px] line-clamp-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-medium">
                    &ldquo;{m.bio}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Guide layout Footer */}
      <div className="bg-slate-50 border border-slate-205 rounded-2xl p-5 text-center text-xs text-slate-500 max-w-xl mx-auto mt-6" id="tree_helper">
        <h4 className="font-extrabold text-slate-700 mb-1">Jinsi mchoro wetu unavyoundwa au kupangwa</h4>
        <p className="leading-relaxed font-semibold text-slate-500">
          Urasimu huu unapitia namba na uhusiano wa wazazi na ndugu na kuziunganisha pamoja tangu kizazi cha kwanza hadi sasa. Wasimamizi wakuu wa kaya wanaweza kusasisha uhusiano huu moja kwa moja!
        </p>
      </div>

    </div>
  );
}
