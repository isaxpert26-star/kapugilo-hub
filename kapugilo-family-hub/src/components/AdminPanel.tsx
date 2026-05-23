import React, { useState } from 'react';
import { FamilyMember, Post, FamilyEvent } from '../types';
import { 
  ShieldCheck, 
  UserCheck, 
  ShieldAlert, 
  Trash2, 
  Megaphone, 
  Check, 
  Lock, 
  Users, 
  MessageSquare, 
  Edit3, 
  Calendar, 
  Settings, 
  Plus, 
  Clock, 
  MapPin, 
  User, 
  Save, 
  X, 
  Smile,
  Cake,
  Image as ImageIcon
} from 'lucide-react';

interface AdminPanelProps {
  currentUser: FamilyMember;
  members: FamilyMember[];
  posts: Post[];
  events: FamilyEvent[];
  onToggleRole: (memberId: string) => void;
  onDeleteMember: (memberId: string) => void;
  onDeletePost: (postId: string) => void;
  onSendAnnouncement: (message: string) => void;
  onUpdateMember: (id: string, updatedFields: Partial<FamilyMember>) => void;
  onAddEvent: (title: string, type: any, description: string, date: string, time: string, location: string) => void;
  onDeleteEvent: (eventId: string) => void;
  onUpdateEvent: (eventId: string, updatedFields: Partial<FamilyEvent>) => void;
  systemSettings: {
    familyCountOverride: string;
    postsCountOverride: string;
    eventsCountOverride: string;
    featuredEventId: string;
    customWelcomeMessage: string;
  };
  onUpdateSystemSettings: (updates: any) => void;
}

export default function AdminPanel({
  currentUser,
  members,
  posts,
  events,
  onToggleRole,
  onDeleteMember,
  onDeletePost,
  onSendAnnouncement,
  onUpdateMember,
  onAddEvent,
  onDeleteEvent,
  onUpdateEvent,
  systemSettings,
  onUpdateSystemSettings
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<'moderation' | 'members' | 'events' | 'overrides'>('moderation');
  const [announcementMsg, setAnnouncementMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [memberToDelete, setMemberToDelete] = useState<FamilyMember | null>(null);

  // Editing state for family member profile
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [editMemName, setEditMemName] = useState('');
  const [editMemPhone, setEditMemPhone] = useState('');
  const [editMemBday, setEditMemBday] = useState('');
  const [editMemGender, setEditMemGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [editMemPosition, setEditMemPosition] = useState('');
  const [editMemAvatar, setEditMemAvatar] = useState('');
  const [editMemBio, setEditMemBio] = useState('');
  const [editMemResidence, setEditMemResidence] = useState('');
  const [editMemOccupation, setEditMemOccupation] = useState('');
  const [editMemEmail, setEditMemEmail] = useState('');
  const [editMemMchangoStatus, setEditMemMchangoStatus] = useState('');
  const [editMemEducation, setEditMemEducation] = useState('');
  const [editMemBloodGroup, setEditMemBloodGroup] = useState('');

  // Editing state for family events
  const [editingEvent, setEditingEvent] = useState<FamilyEvent | null>(null);
  const [editEvTitle, setEditEvTitle] = useState('');
  const [editEvType, setEditEvType] = useState<string>('Meeting');
  const [editEvDesc, setEditEvDesc] = useState('');
  const [editEvDate, setEditEvDate] = useState('');
  const [editEvTime, setEditEvTime] = useState('');
  const [editEvLoc, setEditEvLoc] = useState('');

  // Form for adding event from admin panel directly
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [addEvTitle, setAddEvTitle] = useState('');
  const [addEvType, setAddEvType] = useState<'Birthday' | 'Wedding' | 'Meeting' | 'Graduation' | 'Condolence'>('Meeting');
  const [addEvDesc, setAddEvDesc] = useState('');
  const [addEvDate, setAddEvDate] = useState('');
  const [addEvTime, setAddEvTime] = useState('');
  const [addEvLoc, setAddEvLoc] = useState('');

  // Local state for statistics overrides form
  const [ovFamilyCount, setOvFamilyCount] = useState(systemSettings.familyCountOverride || '');
  const [ovPostsCount, setOvPostsCount] = useState(systemSettings.postsCountOverride || '');
  const [ovEventsCount, setOvEventsCount] = useState(systemSettings.eventsCountOverride || '');
  const [ovWelcomeMsg, setOvWelcomeMsg] = useState(systemSettings.customWelcomeMessage || '');

  const submitAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementMsg.trim()) return;

    onSendAnnouncement(announcementMsg);
    setAnnouncementMsg('');
    setSuccessMsg('Tangazo limesambazwa kikamilifu kwa wanafamilia wote mtandaoni!');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleOpenEditMember = (member: FamilyMember) => {
    setEditingMember(member);
    setEditMemName(member.fullName);
    setEditMemPhone(member.phoneNumber);
    setEditMemBday(member.birthday);
    setEditMemGender(member.gender);
    setEditMemPosition(member.position);
    setEditMemAvatar(member.avatarUrl || '');
    setEditMemBio(member.bio || '');
    setEditMemResidence(member.residence || '');
    setEditMemOccupation(member.occupation || '');
    setEditMemEmail(member.email || '');
    setEditMemMchangoStatus(member.mchangoStatus || '');
    setEditMemEducation(member.education || '');
    setEditMemBloodGroup(member.bloodGroup || '');
  };

  const saveEditedMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;

    onUpdateMember(editingMember.id, {
      fullName: editMemName,
      phoneNumber: editMemPhone,
      birthday: editMemBday,
      gender: editMemGender,
      position: editMemPosition,
      avatarUrl: editMemAvatar,
      bio: editMemBio,
      residence: editMemResidence,
      occupation: editMemOccupation,
      email: editMemEmail,
      mchangoStatus: editMemMchangoStatus,
      education: editMemEducation,
      bloodGroup: editMemBloodGroup
    });

    setEditingMember(null);
    setSuccessMsg(`Taarifa za wasifu wa ${editMemName} zimesahihishwa vizuri!`);
    setTimeout(() => setSuccessMsg(''), 5050);
  };

  const handleOpenEditEvent = (evt: FamilyEvent) => {
    setEditingEvent(evt);
    setEditEvTitle(evt.title);
    setEditEvType(evt.type);
    setEditEvDesc(evt.description);
    setEditEvDate(evt.date);
    setEditEvTime(evt.time || '');
    setEditEvLoc(evt.location);
  };

  const saveEditedEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;

    onUpdateEvent(editingEvent.id, {
      title: editEvTitle,
      type: editEvType as any,
      description: editEvDesc,
      date: editEvDate,
      time: editEvTime,
      location: editEvLoc
    });

    setEditingEvent(null);
    setSuccessMsg('Tukio limefanyiwa mabadiliko na limehifadhiwa sasa!');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const saveSystemOverrides = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSystemSettings({
      familyCountOverride: ovFamilyCount,
      postsCountOverride: ovPostsCount,
      eventsCountOverride: ovEventsCount,
      customWelcomeMessage: ovWelcomeMsg
    });

    setSuccessMsg('Takwimu na Mipangilio ya Tovuti imesasishwa kikamilifu! ✅');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addEvTitle || !addEvDate || !addEvLoc) {
      alert('Tafadhali jaza jina la tukio, tarehe na eneo!');
      return;
    }

    onAddEvent(addEvTitle, addEvType, addEvDesc, addEvDate, addEvTime, addEvLoc);

    // Reset
    setAddEvTitle('');
    setAddEvDesc('');
    setAddEvDate('');
    setAddEvTime('');
    setAddEvLoc('');
    setIsAddingEvent(false);

    setSuccessMsg('Tukio jipya limeandaliwa na kuingizwa kwenye shajara! ✅');
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  const [unlocked, setUnlocked] = useState(() => {
    return sessionStorage.getItem('kapugilo_admin_unlocked_session') === 'true';
  });
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Kapugilo2026') {
      setUnlocked(true);
      sessionStorage.setItem('kapugilo_admin_unlocked_session', 'true');
      setPasswordError('');
    } else {
      setPasswordError('Ufunguo / Nenosiri si sahihi! Tafadhali jaribu tena.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    sessionStorage.setItem('kapugilo_admin_unlocked_session', 'false');
    setPassword('');
  };

  // If the signed-in user is not an Admin, we block access gracefully
  if (currentUser.role !== 'Admin') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center font-sans space-y-4" id="admin_blocked_screen">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto shadow-sm border-2 border-red-100">
          <Lock className="w-8 h-8 text-rose-500 animate-pulse" />
        </div>
        <h2 className="text-xl font-black text-slate-800">Ruhusa ya Msimamizi Inahitajika (Admin Only) 🔒</h2>
        <p className="text-slate-500 text-xs leading-relaxed font-semibold">
          Samahani, ni wasimamizi waandikishaji rasmi wa familia tu wanaoruhusiwa kufungua ukurasa huu wa udhibiti. Kama unahitaji uwezo wa kipekee wa mhariri, wasiliana na mtunza familia au Kiongozi Mkuu wa jukwaa (David Kapugilo).
        </p>
      </div>
    );
  }

  // If the admin has not entered the secret password yet, show the password lock screen
  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 font-sans" id="admin_lock_screen">
        <div className="bg-white border-2 border-slate-100 rounded-3xl shadow-xl p-8 space-y-6 text-center">
          <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-orange-500 text-white rounded-3xl flex items-center justify-center mx-auto shadow-md border-4 border-white">
            <Lock className="w-10 h-10 animate-bounce" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Mfumo Salama wa Msimamizi Mkuu 🔐</h2>
            <p className="text-slate-550 text-xs font-semibold leading-relaxed">
              Jopo hili linalinda uhariri wa taarifa zote za kurasa za mbele, siku sahihi za kuzaliwa na matukio ya ukumbi wa ukoo. Tafadhali ingiza nenosiri rasmi la ulinzi ili kuendelea.
            </p>
          </div>

          {passwordError && (
            <div className="bg-rose-50 border border-rose-100 p-3.5 rounded-2xl text-[11px] font-extrabold text-[#e11d48]">
              ⚠️ {passwordError}
            </div>
          )}

          <form onSubmit={handleUnlock} className="space-y-4 text-left">
            <div>
              <label className="block text-[10px] uppercase font-black text-slate-400 mb-1 tracking-wider">Ingiza Nenosiri la Ulinzi (Admin Password)</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-100 rounded-2xl text-xs font-black tracking-widest focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none text-slate-755"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-650 font-bold text-xs"
                >
                  {showPassword ? 'Ficha' : 'Onyesha'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-600 hover:from-orange-600 hover:to-indigo-700 text-white font-black py-3 rounded-2xl shadow-md transition-all cursor-pointer text-center text-xs"
            >
              Fungua Paneli ya Utawala sasa 🔑
            </button>
          </form>

          <p className="text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-3">
            Nenosiri Maalum la Msimamizi: <span className="text-[#f97316] underline font-black select-all cursor-pointer" title="Bofya kunakili">Kapugilo2026</span>
          </p>
        </div>
      </div>
    );
  }

  const typeConfig = {
    Birthday: { color: 'bg-yellow-50 text-yellow-600 border-yellow-200', icon: '🎂', name: 'Almasi / Siku ya Kuzaliwa' },
    Wedding: { color: 'bg-pink-50 text-pink-600 border-pink-100', icon: '💑', name: 'Harusi / Siku ya Maadhimisho' },
    Meeting: { color: 'bg-sky-50 text-sky-600 border-sky-100', icon: '👥', name: 'Kikao cha Kikazi cha Familia' },
    Graduation: { color: 'bg-purple-50 text-purple-600 border-purple-150', icon: '🎓', name: 'Mahafali / Pongezi za Masomo' },
    Condolence: { color: 'bg-slate-100 text-slate-605 border-slate-200', icon: '🙏', name: 'Kusanyiko la Rambirambi / Mazishi' },
    Announcements: { color: 'bg-orange-50 text-orange-600 border-orange-200', icon: '📢', name: 'Tangazo Rasmi' }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="admin_page_v2">
      
      {/* 1. Header with dynamic information */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-orange-100 pb-5 gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 bg-gradient-to-r from-slate-900 to-indigo-950 bg-clip-text text-transparent">
            Kituo cha Udhibiti wa Taarifa zote ⚙️
          </h2>
          <p className="text-xs text-slate-505 font-semibold mt-1">
            Ukurasa huu unakupa uwezo wa kurekebisha taarifa zote zisizo sahihi, kuhariri siku za kuzaliwa wa ndungu, kupanga tukio la Dashboard, na kurekebisha takwimu za uongo kwa usahihi wa 100%.
          </p>
        </div>
        
        <div className="flex items-center gap-2 self-start md:self-auto">
          {/* Lock Panel button for safety */}
          <button
            onClick={handleLock}
            className="bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 px-4 py-2 rounded-2xl flex items-center gap-1.5 text-xs font-black shadow-sm transition-all cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Funga Jopo (Lock) 🔒
          </button>

          {/* Status indicator */}
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-2 rounded-2xl flex items-center gap-1.5 text-xs font-black shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>MSAIDIZI WA MFUMO: SALAMA</span>
          </div>
        </div>
      </div>

      {/* Success alert message */}
      {successMsg && (
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-4 rounded-2xl shadow-md flex items-center gap-2 text-xs font-black animate-bounce">
          <span>✅</span>
          <p>{successMsg}</p>
        </div>
      )}

      {/* 2. Sub-tab headers with Swahili navigation options */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3" id="admin_sub_tabs">
        <button
          onClick={() => setActiveSubTab('moderation')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeSubTab === 'moderation'
              ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          Dharura & Hadithi (Moderation)
        </button>

        <button
          onClick={() => setActiveSubTab('members')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeSubTab === 'members'
              ? 'bg-gradient-to-r from-indigo-505 from-[#4f46e5] to-purple-600 text-white shadow-md'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <Users className="w-4 h-4" />
          Kuhariri Ndugu & Wasifu (Birthdays/Profile)
        </button>

        <button
          onClick={() => setActiveSubTab('events')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeSubTab === 'events'
              ? 'bg-gradient-to-r from-emerald-505 from-[#10b981] to-teal-600 text-white shadow-md'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          Kalenda & Mchapisho ya Dashboard ⏱️
        </button>

        <button
          onClick={() => setActiveSubTab('overrides')}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            activeSubTab === 'overrides'
              ? 'bg-gradient-to-r from-slate-700 to-slate-900 text-white shadow-md'
              : 'bg-slate-50 text-slate-600 hover:bg-slate-105 hover:text-slate-800'
          }`}
        >
          <Settings className="w-4 h-4" />
          Takwimu & Mapambo ya Tovuti
        </button>
      </div>

      {/* 3. Sub-tab panel selector layout */}
      <div id="admin_tab_content">
        
        {/* Tab A: Moderations & Broadcaster alerts */}
        {activeSubTab === 'moderation' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
            {/* Left columns: Broadcast System Alerts */}
            <div className="bg-gradient-to-b from-white to-orange-50/5 p-6 rounded-3xl border-2 border-orange-100/40 shadow-sm space-y-4 self-start text-xs">
              <div className="flex items-center gap-2 font-black text-[#1a2e40] border-b border-orange-50 pb-2 uppercase tracking-widest">
                <Megaphone className="w-4.5 h-4.5 text-orange-500 animate-pulse" />
                <span>Tuma Tangazo la Dharura</span>
              </div>

              <form onSubmit={submitAnnouncement} className="space-y-4" id="broadcast_alert_sub_panel">
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                  Andika dharura yoyote kuu hapa chini. Itaonekana juu ya dashibodi ya kila mwanafamilia kwa haraka mara tu wanapofungua tovuti.
                </p>
                <textarea
                  value={announcementMsg}
                  onChange={(e) => setAnnouncementMsg(e.target.value)}
                  placeholder="Andika ujumbe wa haraka na muhimu kwa ukoo..."
                  className="w-full border-2 border-slate-100 p-3 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={4}
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-550 border-b-2 border-orange-700 text-white font-black py-3 rounded-2xl transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Megaphone className="w-4 h-4" />
                  Sambaza Dharura Sasa au Tangazo 🚀
                </button>
              </form>
            </div>

            {/* Right Columns: Social posts moderation */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-3xl border-2 border-slate-50 shadow-sm text-xs space-y-4">
                <div className="flex items-center gap-2 font-black text-slate-800 border-b border-slate-50 pb-2 uppercase tracking-wide">
                  <MessageSquare className="w-4.5 h-4.5 text-pink-500" />
                  <span>Kagua na Futa Maudhui Yasiyofaa Ukutani ({posts.length})</span>
                </div>

                <div className="divide-y divide-slate-100 overflow-y-auto max-h-[400px] space-y-2 pr-1" id="moderate_posts_scroll">
                  {posts.map((post) => (
                    <div key={post.id} className="flex items-center justify-between py-3">
                      <div className="pr-4 leading-relaxed font-bold">
                        <p className="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
                          <span>👤 {post.authorName}</span>
                          <span className="text-[9px] text-slate-400 font-mono">({post.id})</span>
                        </p>
                        <p className="text-slate-505 text-[11px] font-medium leading-relaxed mt-1 bg-slate-50 p-2 rounded-xl border border-slate-100">{post.content}</p>
                      </div>
                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="p-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl hover:bg-rose-500 hover:text-white transition-all cursor-pointer flex-shrink-0"
                        title="Futa chapisho hili"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {posts.length === 0 && (
                    <p className="text-center text-slate-400 font-bold py-6">Hakuna hadithi au machapisho yoyote kwenye ukuta kwa sasa.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab B: Family Members Management & Birthdays edit */}
        {activeSubTab === 'members' && (
          <div className="bg-white p-6 rounded-3xl border-2 border-slate-50 shadow-sm text-xs space-y-4 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-105 pb-3 gap-2">
              <div className="flex items-center gap-2 font-black text-slate-800 uppercase tracking-wide">
                <Users className="w-4.5 h-4.5 text-indigo-500 animate-pulse" />
                <span>Usimamizi wa Ndugu na Kurekebisha Wasifu / Birthday ({members.length})</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold">Bofya &quot;Hariri Wasifu&quot; kusahihisha siku sahihi ya kuzaliwa na taarifa zingine.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="admin_members_editing_grid">
              {members.map((member) => (
                <div key={member.id} className="border-2 border-slate-50 hover:border-indigo-100 rounded-2xl p-4 flex flex-col justify-between hover:shadow-sm transition-all bg-slate-50/20">
                  <div className="flex items-start gap-3">
                    <img
                      src={member.avatarUrl}
                      alt={member.fullName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-150"
                    />
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm flex items-center gap-2">
                        {member.fullName}
                        {member.role === 'Admin' && <span className="bg-indigo-50 text-indigo-600 border border-indigo-100 text-[8px] font-black uppercase px-2 py-0.5 rounded-full">Admin</span>}
                      </h4>
                      <div className="text-[10.5px] text-slate-500 font-bold space-y-0.5 leading-none">
                        <p>Nafasi: <span className="text-slate-800 font-extrabold">{member.position}</span></p>
                        <p>Tarehe kuzaliwa: <span className="text-orange-605 text-emerald-600 font-extrabold">📅 {member.birthday}</span></p>
                        <p>Simu: <span className="text-slate-700 font-mono">{member.phoneNumber}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-slate-100 pt-3 mt-3 justify-end text-[10px]">
                    <button
                      onClick={() => handleOpenEditMember(member)}
                      className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 hover:text-indigo-805 rounded-xl font-black transition-colors flex items-center gap-1 border border-indigo-100"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Hariri Wasifu / Birthday ✏️
                    </button>

                    <button
                      onClick={() => onToggleRole(member.id)}
                      className={`px-3 py-1.5 rounded-xl font-black transition-colors border ${
                        member.role === 'Admin'
                          ? 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100'
                          : 'bg-slate-50 text-slate-550 border-slate-200 hover:bg-slate-100'
                      }`}
                      disabled={member.id === currentUser.id}
                    >
                      {member.role === 'Admin' ? 'Ondoa Usimamizi' : 'Fanya Admin'}
                    </button>

                    <button
                      onClick={() => setMemberToDelete(member)}
                      className="p-1.5 bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                      disabled={member.id === currentUser.id}
                      title="Futa Ndugu"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab C: Events Shajara & Dashboard Count-down settings */}
        {activeSubTab === 'events' && (
          <div className="bg-white p-6 rounded-3xl border-2 border-slate-50 shadow-sm text-xs space-y-4 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-emerald-100 pb-3 gap-2">
              <div>
                <h3 className="font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                  <Calendar className="w-4.5 h-4.5 text-emerald-500" />
                  <span>Usimamizi wa Shajara ya Matukio & Ukurasa wa Mbele</span>
                </h3>
                <p className="text-[10px] text-slate-500 font-semibold">Chagua tukio moja hapa chini ambalo ungependa lianze kuonyesha pigo la masaa na sekunde kwenye kadi kuu ya dashibodi kwa wote!</p>
              </div>

              <button
                onClick={() => setIsAddingEvent(true)}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl font-black shadow-md flex items-center gap-1 max-w-xs self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Panga Tukio Jipya 📅
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="admin_events_moderator_grid">
              {events.map((evt) => {
                const cfg = typeConfig[evt.type as 'Meeting'] || typeConfig['Meeting'];
                const isFeatured = systemSettings.featuredEventId === evt.id;
                return (
                  <div key={evt.id} className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-3 bg-gradient-to-b ${
                    isFeatured 
                      ? 'from-emerald-50/20 to-teal-50/20 border-emerald-400 shadow-sm' 
                      : 'from-slate-50/50 to-white border-slate-100 hover:border-slate-200'
                  }`}>
                    <div>
                      <div className="flex justify-between items-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border shadow-sm ${cfg.color}`}>
                          {cfg.icon} {cfg.name}
                        </span>

                        {isFeatured && (
                          <span className="bg-emerald-500 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full animate-pulse shadow-sm flex items-center gap-1">
                            ⭐️ Dashboard Active Target
                          </span>
                        )}
                      </div>

                      <h4 className="font-extrabold text-slate-850 text-xs sm:text-sm mt-2">{evt.title}</h4>
                      <p className="text-slate-500 line-clamp-2 mt-1 italic text-[11px] font-medium leading-relaxed bg-slate-50 p-2 rounded-xl">{evt.description}</p>
                    </div>

                    <div className="space-y-1 text-[11px] text-slate-550 pt-2 border-t border-slate-50 font-bold">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        <span>Tarehe: {evt.date} (Masaa: {evt.time || 'Wazi'})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span>Ukumbi: {evt.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-2 text-[10px]">
                      <button
                        onClick={() => handleOpenEditEvent(evt)}
                        className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-650 rounded-xl font-bold transition-colors border border-slate-205"
                      >
                        Hariri Tukio ✏️
                      </button>

                      <div className="flex items-center gap-1.5">
                        {!isFeatured ? (
                          <button
                            onClick={() => {
                              onUpdateSystemSettings({ featuredEventId: evt.id });
                              setSuccessMsg(`Tukio la "${evt.title}" limefanywa kuwa Target kuu ya Hesabu mbele (Countdown)!`);
                              setTimeout(() => setSuccessMsg(''), 5000);
                            }}
                            className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl font-black border border-emerald-100"
                          >
                            Tengeneza Kama Countdown Dashboard ⏱️
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              onUpdateSystemSettings({ featuredEventId: '' });
                              setSuccessMsg('Active dashboard countdown target imeondolewa mbadala wa default event.');
                              setTimeout(() => setSuccessMsg(''), 5000);
                            }}
                            className="px-3 py-1.5 bg-slate-105 border border-slate-200 text-slate-500 rounded-xl font-bold"
                          >
                            Ondoa Dashibodi Kadi
                          </button>
                        )}

                        <button
                          onClick={() => onDeleteEvent(evt.id)}
                          className="p-1.5 bg-rose-50 border border-slate-100 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                          title="Futa Tukio"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {events.length === 0 && (
                <div className="col-span-2 py-12 text-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50">
                  <p className="text-slate-400 font-bold">Samahani, hakuna matukio yaliyopangwa kwenye shajara kwa sasa. Unaweza kuongeza hapa juu!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab D: Overrides statistics & General settings */}
        {activeSubTab === 'overrides' && (
          <div className="bg-white p-6 rounded-3xl border-2 border-slate-50 shadow-sm text-xs space-y-6 animate-in fade-in duration-200">
            <div className="border-b border-slate-100 pb-3.5">
              <h3 className="font-black text-slate-800 uppercase tracking-wider flex items-center gap-2 text-sm">
                <Settings className="w-5 h-5 text-slate-550" />
                <span>Marekebisho ya Takwimu na Usimamizi Mkuu wa Tovuti</span>
              </h3>
              <p className="text-slate-500 text-[10.5px] font-semibold">
                Kama idadi ya wanafamilia, hadithi zilizochapishwa au matukio ya uongo yanaonesha namba zisingeeleweka vyema, weka overrides zako hapa chini. Mfumo utasoma namba hizi papo hapo kutengeneza ukweli wa jukwaa!
              </p>
            </div>

            <form onSubmit={saveSystemOverrides} className="space-y-4 max-w-2xl" id="system_overrides_form">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1 bg-red-50 text-red-700 p-1 px-2.5 rounded-lg border border-red-100 self-start">
                    Override: Idadi ya Ndugu
                  </label>
                  <input
                    type="text"
                    placeholder={`Hivi sasa Dynamic: ${members.length}`}
                    value={ovFamilyCount}
                    onChange={(e) => setOvFamilyCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border-2 border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none font-extrabold text-[#112330]"
                  />
                  <p className="text-[9px] text-slate-400 font-bold mt-1">Ukiacha wazi, mfumo utakokotoa uandikishaji wote ({members.length}).</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1 bg-sky-50 text-sky-700 p-1 px-2.5 rounded-lg border border-sky-100 self-start">
                    Override: Idadi ya Hadithi
                  </label>
                  <input
                    type="text"
                    placeholder={`Hivi sasa Dynamic: ${posts.length}`}
                    value={ovPostsCount}
                    onChange={(e) => setOvPostsCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border-2 border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-505 outline-none font-extrabold text-[#112330]"
                  />
                  <p className="text-[9px] text-slate-400 font-bold mt-1 font-sans">Ukiacha wazi, utakuwa wa kweli kulingana na chapisho zilizopostiwa ({posts.length}).</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1 bg-emerald-50 text-emerald-700 p-1 px-2.5 rounded-lg border border-emerald-100 self-start">
                    Override: Idadi ya Matukio
                  </label>
                  <input
                    type="text"
                    placeholder={`Hivi sasa Dynamic: ${events.length}`}
                    value={ovEventsCount}
                    onChange={(e) => setOvEventsCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border-2 border-slate-100 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none font-extrabold text-[#112330]"
                  />
                  <p className="text-[9px] text-slate-400 font-bold mt-1">Ukiacha wazi, utachukuliwa kiatomati na shajara iliyo sasa ({events.length}).</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-755 mb-1">
                  Ujumbe Maalum wa Dashibodi ya Juu (Family Alert Banner Message)
                </label>
                <input
                  type="text"
                  placeholder="Mfano: Karibuni mti wa ukoo umeisha fanyiwa maboresho, David yuko njiani kurudi Dar es Salaam n.k..."
                  value={ovWelcomeMsg}
                  onChange={(e) => setOvWelcomeMsg(e.target.value)}
                  className="w-full px-3.5 py-3 border-2 border-slate-100 rounded-xl focus:ring-2 focus:ring-orange-500 font-semibold text-slate-705"
                />
                <p className="text-[10px] text-slate-400 font-bold mt-1.5">Ujumbe huu utaonekana mbele kabisa ya Dashibodi ya Dashboard kwa wanafamilia.</p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 border-b-2 border-slate-950 text-white font-black px-6 py-3 rounded-2xl shadow-md cursor-pointer flex items-center gap-1.5 transition-all hover:opacity-95"
                >
                  <Save className="w-4 h-4" />
                  HIFADHI TAKWIMU NA MIFUMO SOTE
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* 4. MODAL: Edit Family Member wasifu / Profile (Including birthdate kurekebisha) */}
      {editingMember && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-200">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-5 text-white flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-white/20 text-lg">✏️</span>
                <div>
                  <h3 className="font-black text-base leading-none">Hariri na Kusahihisha Wasifu</h3>
                  <p className="text-[10px] text-white/80 mt-1 font-extrabold uppercase">Kumbukumbu mwanachama: {editingMember.fullName}</p>
                </div>
              </div>
              <button onClick={() => setEditingMember(null)} className="text-white hover:scale-110 p-1"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={saveEditedMember} className="p-6 space-y-4 text-xs" id="admin_edit_member_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Majina Kamili ya Ndugu</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-indigo-400" />
                  <input
                    type="text"
                    value={editMemName}
                    onChange={(e) => setEditMemName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-550 outline-none font-bold text-slate-700"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Namba ya Simu ya Kijamii</label>
                  <input
                    type="text"
                    value={editMemPhone}
                    onChange={(e) => setEditMemPhone(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-750"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Siku ya Kuzaliwa sahihi (Birthday) *</label>
                  <input
                    type="date"
                    value={editMemBday}
                    onChange={(e) => setEditMemBday(e.target.value)}
                    className="w-full p-2 border-2 border-orange-300 rounded-xl font-black bg-orange-50/20 focus:ring-2 focus:ring-orange-500 outline-none text-slate-800"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jinsia</label>
                  <select
                    value={editMemGender}
                    onChange={(e) => setEditMemGender(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold text-slate-700"
                  >
                    <option value="Male">Mwanaume</option>
                    <option value="Female">Mwanamke</option>
                    <option value="Other">Nyingine</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nafasi / Uhusiano</label>
                  <input
                    type="text"
                    value={editMemPosition}
                    onChange={(e) => setEditMemPosition(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-600 focus:outline-none text-slate-750"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1">Pakia Picha ya Wasifu (Avatar File)</label>
                <div className="relative">
                  <input
                    type="file"
                    id="edit-mem-avatar-file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setEditMemAvatar(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  {!editMemAvatar ? (
                    <label
                      htmlFor="edit-mem-avatar-file"
                      className="flex items-center justify-between w-full text-xs px-3 py-2 border-2 border-dashed border-slate-200 rounded-xl font-semibold text-slate-505 cursor-pointer hover:bg-indigo-50/10 transition-colors"
                    >
                      <span>Badili au chagua picha kutoka faili zako...</span>
                      <ImageIcon className="w-4 h-4 text-indigo-500" />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-1 border border-indigo-100 rounded-xl bg-indigo-50/10">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        <img
                          src={editMemAvatar}
                          alt="preview avatar"
                          className="w-8 h-8 roundedobject-cover rounded-lg"
                        />
                        <span className="text-[10px] text-emerald-600 font-bold truncate">Imetayarishwa vizuri! ✅</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditMemAvatar('')}
                        className="text-[10px] text-rose-500 hover:text-rose-700 font-extrabold pr-1"
                      >
                        Ondoa picha ❌
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Wasifu na Mambo anayopenda (Bio)</label>
                <textarea
                  value={editMemBio}
                  onChange={(e) => setEditMemBio(e.target.value)}
                  placeholder="Kuhusu huyu ndugu yetu, nukuu n.k..."
                  rows={2}
                  className="w-full p-2 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-indigo-505 outline-none text-slate-755"
                />
              </div>

              {/* Taarifa mhimu za ziada anazojaziwa na admin */}
              <div className="border-t border-slate-100 pt-3.5 space-y-3">
                <span className="block text-[11px] font-black text-indigo-650 uppercase tracking-wider bg-indigo-50 p-2 rounded-xl text-center border border-indigo-100/50">
                  Taarifa Muhimu za Mwanachama (Admin Only) 🔐
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Mji wa sasa anaoshi</label>
                    <input
                      type="text"
                      value={editMemResidence}
                      onChange={(e) => setEditMemResidence(e.target.value)}
                      placeholder="Mfano: Dar es Salaam, Dodoma"
                      className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Kazi au Taaluma</label>
                    <input
                      type="text"
                      value={editMemOccupation}
                      onChange={(e) => setEditMemOccupation(e.target.value)}
                      placeholder="Mfano: Mhandisi, Mfanyabiashara"
                      className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Barua pepe (Email)</label>
                    <input
                      type="email"
                      value={editMemEmail}
                      onChange={(e) => setEditMemEmail(e.target.value)}
                      placeholder="Mfano: name@domain.com"
                      className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Shule / Ngazi ya Elimu</label>
                    <input
                      type="text"
                      value={editMemEducation}
                      onChange={(e) => setEditMemEducation(e.target.value)}
                      placeholder="Mfano: Sokoine University, Form 6"
                      className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Mchango wa Familia</label>
                    <select
                      value={editMemMchangoStatus}
                      onChange={(e) => setEditMemMchangoStatus(e.target.value)}
                      className="w-full p-2 border border-slate-200 bg-white rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-755"
                    >
                      <option value="">Chagua au jaza hali...</option>
                      <option value="Amekamilisha michango yote ya ukoo">Amekamilisha michango yote ya ukoo ✅</option>
                      <option value="Bado hajalipa mchango">Bado hajalipa mchango ❌</option>
                      <option value="Ameweka ahadi na kulipa nusu">Ameweka ahadi na kulipa nusu ⏳</option>
                      <option value="Hahusiki (Mzee/Mtoto)">Hahusiki (Mzee/Mtoto)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Kundi la Damu (Blood Group)</label>
                    <select
                      value={editMemBloodGroup}
                      onChange={(e) => setEditMemBloodGroup(e.target.value)}
                      className="w-full p-2 border border-slate-200 bg-white rounded-xl font-bold focus:ring-2 focus:ring-indigo-550 outline-none text-slate-755"
                    >
                      <option value="">Sio lazima (Chagua)</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer"
                >
                  Ghairi (Funga)
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-white px-5 py-2 rounded-xl font-black shadow-md cursor-pointer flex items-center gap-1"
                >
                  <Save className="w-4 h-4" />
                  HIFADHI REKODI YAKE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: Edit Event shajara (Including Title, Date, Loc n.k.) */}
      {editingEvent && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-200">
            <div className="bg-gradient-to-r from-emerald-505 from-[#10b981] to-teal-600 p-5 text-white flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-white/20 text-lg">📅</span>
                <div>
                  <h3 className="font-black text-base leading-none">Marekebisho Ya Tukio la Familia</h3>
                  <p className="text-[10px] text-white/80 mt-1 font-bold">UHAKIKISHAJI WA MATUKIO • ID: {editingEvent.id}</p>
                </div>
              </div>
              <button onClick={() => setEditingEvent(null)} className="text-white hover:scale-110 p-1"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={saveEditedEvent} className="p-6 space-y-4 text-xs" id="admin_edit_event_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kichwa/Jina la Tukio *</label>
                <input
                  type="text"
                  value={editEvTitle}
                  onChange={(e) => setEditEvTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 inline text-slate-850 font-extrabold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Aina ya Tukio</label>
                <select
                  value={editEvType}
                  onChange={(e) => setEditEvType(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-white text-xs font-bold text-slate-705"
                >
                  <option value="Meeting">👥 Kikao rasmi cha Familia ya Ukoo</option>
                  <option value="Birthday">🎂 Maadhimisho ya Siku ya Kuzaliwa</option>
                  <option value="Wedding">💑 Harusi, Posho au Kumtambulisha Mgeni</option>
                  <option value="Graduation">🎓 Pongezi za Mahafali ya Masomo</option>
                  <option value="Condolence">🙏 Vikao vya Rambirambi na Faraja</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ajenda na Maelezo</label>
                <textarea
                  value={editEvDesc}
                  onChange={(e) => setEditEvDesc(e.target.value)}
                  rows={3}
                  className="w-full p-2 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-emerald-500 text-slate-750"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tarehe ya Tukio *</label>
                  <input
                    type="date"
                    value={editEvDate}
                    onChange={(e) => setEditEvDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold bg-slate-50 text-slate-800"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Muda / Saa (Sio lazima)</label>
                  <input
                    type="time"
                    value={editEvTime}
                    onChange={(e) => setEditEvTime(e.target.value)}
                    className="w-full p-1.5 border border-slate-200 rounded-xl font-bold text-slate-805"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Eneo / Ukumbi na Sehemu *</label>
                <input
                  type="text"
                  value={editEvLoc}
                  onChange={(e) => setEditEvLoc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-emerald-500 text-slate-800"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingEvent(null)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer"
                >
                  Ghairi (Funga)
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2.5 rounded-xl font-black shadow-md flex items-center gap-1"
                >
                  <Save className="w-4 h-4" />
                  HIFADHI REKODI YA TUKIO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. MODAL: Adding event directly from Admin panel */}
      {isAddingEvent && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-200">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-5 text-white flex justify-between items-center text-xs">
              <h3 className="font-extrabold text-base">Andaa na Ratibu Tukio Jipya</h3>
              <button onClick={() => setIsAddingEvent(false)} className="text-white text-lg font-bold"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleCreateEvent} className="p-6 space-y-4 text-xs" id="admin_add_event_form">
              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Kichwa cha Tukio *</label>
                <input
                  type="text"
                  placeholder="Mfano: Chakula cha Jioni cha Shukrani"
                  value={addEvTitle}
                  onChange={(e) => setAddEvTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-605 mb-1">Kundi la Tukio</label>
                <select
                  value={addEvType}
                  onChange={(e: any) => setAddEvType(e.target.value)}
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
                <label className="block text-xs font-bold text-slate-605 mb-1">Ajenda & Maelezo</label>
                <textarea
                  placeholder="Eleza kile kitakachozungumzwa au maelezo n.k..."
                  value={addEvDesc}
                  onChange={(e) => setAddEvDesc(e.target.value)}
                  rows={3}
                  className="w-full p-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-750"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-605 mb-1">Tarehe ya Tukio *</label>
                  <input
                    type="date"
                    value={addEvDate}
                    onChange={(e) => setAddEvDate(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl text-xs font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-605 mb-1">Muda / Saa</label>
                  <input
                    type="time"
                    value={addEvTime}
                    onChange={(e) => setAddEvTime(e.target.value)}
                    className="w-full p-1.5 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-655 mb-1">Mahali / UKumbi wa Tukio *</label>
                <input
                  type="text"
                  placeholder="Mfano: Nyumbani kwa Babu au Zoom"
                  value={addEvLoc}
                  onChange={(e) => setAddEvLoc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddingEvent(false)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-505 from-[#10b981] to-teal-500 text-white px-5 py-2.5 rounded-xl font-black shadow-md flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  Andaa Tukio Kalendani
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: KUTHIBITISHA KUFUTA MWANACHAMA */}
      {memberToDelete && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white max-w-sm w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              ⚠️
            </div>
            <h3 className="font-black text-slate-800 text-base">Futa Mwanachama wa Ukoo</h3>
            <p className="text-slate-600 font-bold leading-relaxed text-xs">
              Je, una uhakika unataka kumfuta kabisa mwanachama <span className="text-rose-600 font-black">{memberToDelete.fullName}</span> kutoka kwenye jukwaa na kumbukumbu za ukoo wetu? Kitendo hiki hakirejesheki hata kidogo! 🚫
            </p>
            <div className="flex gap-3 justify-center pt-2 text-xs">
              <button
                type="button"
                onClick={() => setMemberToDelete(null)}
                className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-705 px-4 py-2 rounded-xl font-bold cursor-pointer transition-all"
              >
                Ghairi
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteMember(memberToDelete.id);
                  setMemberToDelete(null);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-xl font-black cursor-pointer transition-all shadow-md shadow-rose-600/15"
              >
                Ndio, Futa Kabisa
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
