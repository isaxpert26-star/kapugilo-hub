import React, { useState } from 'react';
import { mySqlSchema, phpDatabaseConfig, phpLoginScript, phpRegisterScript, deploymentInstructions } from '../data/serverScripts';
import { Database, FileCode, CheckCircle, Copy, FileText, Server } from 'lucide-react';

export default function DevCenter() {
  const [activeSegment, setActiveSegment] = useState<'sql' | 'php-db' | 'php-login' | 'php-register' | 'guide'>('sql');
  const [copied, setCopied] = useState(false);

  const getCode = () => {
    switch (activeSegment) {
      case 'sql': return mySqlSchema;
      case 'php-db': return phpDatabaseConfig;
      case 'php-login': return phpLoginScript;
      case 'php-register': return phpRegisterScript;
      case 'guide': return deploymentInstructions;
      default: return '';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="dev_center_page">
      <div className="border-b border-orange-100 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">🛠️ Kituo cha Maendeleo cha PHP-MySQL (Dev Center)</h2>
          <p className="text-xs text-slate-500 font-medium">Hamisha muundo wa MySQL Database na misimbo ya PHP kuzuia wadukuzi kwa ajili ya kurusha mfumo huu hewani ukitumia cPanel na Shared Hosting.</p>
        </div>
        <button
          onClick={handleCopy}
          className="bg-gradient-to-r from-orange-500 to-rose-550 border-b-2 border-orange-700 text-white px-5 py-2.5 rounded-2xl text-xs font-black inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-500/10 hover:opacity-95 transition-all"
        >
          {copied ? <CheckCircle className="w-4 h-4 animate-bounce" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Imenakiliwa vizuri! ✅' : 'Nakili Msimbo huu mwanzo'}</span>
        </button>
      </div>

      {/* Selector layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Navigation panel */}
        <div className="bg-gradient-to-b from-white to-orange-50/5 p-4 rounded-3xl border-2 border-orange-100/30 shadow-sm space-y-1.5 self-start text-xs">
          <div className="px-3 py-2 text-[10px] font-black uppercase text-[#1a2e40] tracking-widest border-b border-orange-100 mb-2">
            Zana za Programu (Artifacts)
          </div>

          <button
            onClick={() => setActiveSegment('sql')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl text-left font-black transition-colors ${
              activeSegment === 'sql' 
                ? 'bg-orange-105 bg-sky-50 text-sky-600 border border-sky-100' 
                : 'hover:bg-slate-50 text-slate-705 border-transparent'
            }`}
          >
            <Database className="w-4 h-4 text-orange-500" />
            <span>MySQL Schema (`database.sql`)</span>
          </button>

          <button
            onClick={() => setActiveSegment('php-db')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl text-left font-black transition-colors ${
              activeSegment === 'php-db' 
                ? 'bg-orange-105 bg-indigo-50 text-indigo-600 border border-indigo-100' 
                : 'hover:bg-slate-50 text-slate-705 border-transparent'
            }`}
          >
            <Server className="w-4 h-4 text-indigo-500" />
            <span>PHP DB Connect (`db.php`)</span>
          </button>

          <button
            onClick={() => setActiveSegment('php-login')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl text-left font-black transition-colors ${
              activeSegment === 'php-login' 
                ? 'bg-orange-105 bg-pink-50 text-pink-600 border border-pink-100' 
                : 'hover:bg-slate-50 text-slate-705 border-transparent'
            }`}
          >
            <FileCode className="w-4 h-4 text-pink-500" />
            <span>PHP Login Endpoint</span>
          </button>

          <button
            onClick={() => setActiveSegment('php-register')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl text-left font-black transition-colors ${
              activeSegment === 'php-register' 
                ? 'bg-orange-105 bg-purple-50 text-purple-600 border border-purple-100' 
                : 'hover:bg-slate-50 text-slate-705 border-transparent'
            }`}
          >
            <FileCode className="w-4 h-4 text-purple-500" />
            <span>PHP Register Endpoint</span>
          </button>

          <button
            onClick={() => setActiveSegment('guide')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-2xl text-left font-black transition-colors ${
              activeSegment === 'guide' 
                ? 'bg-orange-105 bg-emerald-50 text-emerald-600 border border-emerald-100' 
                : 'hover:bg-slate-50 text-slate-705 border-transparent'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-500" />
            <span>Mwongozo wa cPanel / Hosting</span>
          </button>
        </div>

        {/* Display Textarea code wrapper */}
        <div className="lg:col-span-3 bg-slate-900 rounded-3xl p-4.5 shadow-2xl border-4 border-slate-955 flex flex-col justify-between" id="code_area_wrapper">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3.5 text-xs">
            <span className="text-slate-400 font-extrabold font-mono text-[10px]">
              Kuangalia: <span className="text-sky-400 uppercase">{activeSegment} output string</span>
            </span>
            <span className="text-slate-500 text-[9px] bg-slate-800 px-2 py-0.5 rounded font-black uppercase tracking-wider">Msimbo wa UTF-8</span>
          </div>

          <textarea
            readOnly
            value={getCode()}
            className="w-full bg-slate-900 border-none outline-none text-slate-100 font-mono text-xs sm:text-[11px] leading-relaxed select-text min-h-[420px] focus:ring-0 resize-y"
          />

          <p className="text-[10px] text-slate-500 mt-3 border-t border-slate-800/80 pt-2.5 italic text-center leading-relaxed">
            Kumbuka: Misimbo yote imesafishwa kwa kutumia `PDO Parametric Binds` na `password_hash()` ili kulinda dharura na usalama, na iko tayari kuwekwa moja kwa moja kwenye cPanel au VPS yoyote ya shared hosting!
          </p>
        </div>

      </div>
    </div>
  );
}
