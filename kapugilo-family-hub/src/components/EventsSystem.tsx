import React, { useState } from 'react';
import { FamilyMember, FamilyEvent } from '../types';
import { Calendar, Plus, Clock, MapPin, Tag, Cake, ArrowRight, ShieldCheck, Check, X } from 'lucide-react';

interface EventsSystemProps {
  currentUser: FamilyMember;
  events: FamilyEvent[];
  onAddEvent: (title: string, type: any, description: string, date: string, time: string, location: string) => void;
}

export default function EventsSystem({
  currentUser,
  events,
  onAddEvent
}: EventsSystemProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Birthday' | 'Wedding' | 'Meeting' | 'Graduation' | 'Condolence'>('Meeting');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !location) {
      alert('Tafadhali jaza sehemu zote zenye nyota (*): Kichwa, Tarehe, na Eneo.');
      return;
    }

    onAddEvent(title, type, description, date, time, location);
    
    // Reset
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
    setLocation('');
    setIsAdding(false);
  };

  const typeConfig = {
    Birthday: { color: 'bg-yellow-50 text-yellow-605 border-yellow-200', icon: '🎂', name: 'Almasi / Siku ya Kuzaliwa' },
    Wedding: { color: 'bg-pink-50 text-pink-600 border-pink-100', icon: '💑', name: 'Harusi / Siku ya Maadhimisho' },
    Meeting: { color: 'bg-sky-50 text-sky-600 border-sky-100', icon: '👥', name: 'Kikao cha Kikazi cha Familia' },
    Graduation: { color: 'bg-purple-50 text-purple-600 border-purple-150', icon: '🎓', name: 'Mahafali / Pongezi za Masomo' },
    Condolence: { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: '🙏', name: 'Kusanyiko la Rambirambi / Mazishi' }
  };

  const formatSwahiliDate = (dateString: string) => {
    if (!dateString) return 'Haijawekwa';
    const dateObj = new Date(dateString);
    if (isNaN(dateObj.getTime())) return dateString; // Fallback
    const day = dateObj.getDate();
    const monthsSwahili = [
      'Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni',
      'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba'
    ];
    const weekdaySwahili = [
      'Jumapili', 'Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi'
    ];
    return `${weekdaySwahili[dateObj.getDay()]}, ${day} ${monthsSwahili[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="events_page">
      
      {/* 1. Header label */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-orange-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Shajara ya Matukio & Vikao 📅</h2>
          <p className="text-xs text-slate-500">Andaa, uratibu na ufuatilie matukio, karamu za chakula cha jioni, mikutano, na tarehe za siku za kuzaliwa wa ukoo.</p>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="bg-gradient-to-r from-orange-500 to-rose-500 border-b-2 border-orange-700 hover:opacity-95 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-md shadow-orange-500/10 cursor-pointer inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Panga Tukio Jipya ➕
        </button>
      </div>

      {/* Grid: Main Calendar layout & Event details cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calendar visual reference placeholder */}
        <div className="bg-white p-5 rounded-3xl border-2 border-[#fff2ee] shadow-sm text-xs space-y-4 self-start">
          <div className="flex items-center gap-2 font-black text-slate-800 border-b border-orange-50 pb-2.5 uppercase tracking-wide">
            <Calendar className="w-4.5 h-4.5 text-orange-500" />
            <span>Kuhusu Shajara ya Kapugilo</span>
          </div>

          <div className="bg-orange-50/20 p-4 rounded-2xl text-left space-y-2 border border-orange-100/30">
            <h4 className="font-extrabold text-[#112335] text-xs">Mradi wa Kidijitali ✨</h4>
            <p className="text-slate-500 leading-relaxed font-medium">
              Katika matoleo yajayo, mfumo utaruhusu usawazishaji (Syncing) ya matukio yetu moja kwa moja na kalenda za simu za kila mwanafamilia kwa urahisi wa taarifa!
            </p>
          </div>

          {/* Direct Birthday reminder quick box */}
          <div className="bg-pink-50/20 p-4 rounded-2xl border border-pink-100/30 text-xs flex gap-3">
            <Cake className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5 animate-bounce" />
            <div>
              <h4 className="font-extrabold text-[#ec4899]">Siku za Kuzaliwa Moja kwa Moja</h4>
              <p className="text-slate-500 leading-relaxed font-semibold mt-0.5">
                Mfumo unasoma kiatomati (Automatically) wasifu na tarehe za kuzaliwa za kila mwanafamilia na kuziweka kwenye dashibodi bila kuandika upya matukio ya kila mwaka!
              </p>
            </div>
          </div>
        </div>

        {/* Family Scheduled appointments list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-black text-slate-755 text-xs sm:text-sm uppercase tracking-widest border-b border-slate-100 pb-2">Matukio Yaliyosajiliwa Kalendani</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="meetings_cards_matrix">
            {events.map((event) => {
              const cfg = typeConfig[event.type as 'Meeting'] || typeConfig['Meeting'];
              return (
                <div key={event.id} className="bg-white p-5 rounded-3xl border-2 border-slate-50 hover:border-orange-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3.5 text-xs">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wide border shadow-sm ${cfg.color}`}>
                        {cfg.icon} {cfg.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold font-mono">KITAMBUZI: {event.id}</span>
                    </div>

                    <h4 className="font-black text-[#112333] text-sm leading-snug">{event.title}</h4>
                    <p className="text-slate-500 italic mt-1.5 font-medium leading-relaxed bg-slate-50/50 p-2.5 rounded-xl">{event.description}</p>
                  </div>

                  <div className="space-y-2 border-t border-slate-50 pt-3.5 text-[11px] text-slate-500 font-bold">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-orange-500 hover:scale-105 transition-transform" />
                      <span className="text-slate-700">
                        {formatSwahiliDate(event.date)} {event.time ? ` saa ${event.time}` : ''}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-rose-555 text-rose-500" />
                      <span className="text-[#1a2e40] font-black">{event.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {events.length === 0 && (
            <div className="bg-white py-16 text-center rounded-3xl border border-dashed border-slate-205">
              <p className="text-slate-400 font-bold">Haijapangwa matunzio yoyote kwa sasa.</p>
            </div>
          )}
        </div>

      </div>

      {/* 2. Create gathering Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-200">
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-5 text-white flex justify-between items-center text-xs">
              <h3 className="font-extrabold text-base">Andaa na Ratibu Tukio la Familia</h3>
              <button onClick={() => setIsAdding(false)} className="text-white text-lg font-bold"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs" id="add_event_dialog_form">
              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Kichwa cha Tukio *</label>
                <input
                  type="text"
                  placeholder="Mfano: Chakula cha Jioni cha Shukrani"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Kundi / Kundi la Tukio</label>
                <select
                  value={type}
                  onChange={(e: any) => setType(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white text-xs font-bold"
                >
                  <option value="Meeting">👥 Kikao rasmi cha Familia ya Ukoo</option>
                  <option value="Birthday">🎂 Maadhimisho ya Siku ya Kuzaliwa</option>
                  <option value="Wedding">💑 Harusi, Posho au Kumtambulisha Mgeni</option>
                  <option value="Graduation">🎓 Pongezi za Mahafali ya Masomo</option>
                  <option value="Condolence">🙏 Vikao vya Rambirambi na Faraja</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Ajenda & Maelezo Mazuri ya Tukio</label>
                <textarea
                  placeholder="Eleza kile kitakachozungumzwa au mavazi rasmi (dress code), mchango n.k..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full p-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-750"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-605 mb-1">Tarehe ya Tukio *</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl text-xs font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-605 mb-1">Muda / Saa (Sio lazima)</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-1.5 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-655 mb-1">Mahali / UKumbi wa Tukio *</label>
                <input
                  type="text"
                  placeholder="Mfano: Nyumbani kwa Babu, Dar es Salaam au Zoom"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  Ghairi (Funga)
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2.5 rounded-xl font-black shadow-md shadow-orange-500/10 cursor-pointer flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  Hifadhi Kalendani
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
