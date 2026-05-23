import React, { useState } from 'react';
import { FamilyMember } from '../types';
import { Search, Filter, Phone, MapPin, Cake, Calendar, Award, Edit3, Check, UserPlus, X, FileText, User, Trash2 } from 'lucide-react';

interface DirectoryProps {
  currentUser: FamilyMember;
  members: FamilyMember[];
  onUpdateMember: (id: string, updated: Partial<FamilyMember>) => void;
  onAddMember: (newMember: FamilyMember) => void;
  onDeleteMember?: (memberId: string) => void;
}

export default function Directory({
  currentUser,
  members,
  onUpdateMember,
  onAddMember,
  onDeleteMember
}: DirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [generationFilter, setGenerationFilter] = useState<string>('all');

  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const closeDetails = () => {
    setSelectedMember(null);
    setIsEditing(false);
    setShowDeleteConfirm(false);
  };

  // Edit fields
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editBday, setEditBday] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editPosition, setEditPosition] = useState('');
  const [editGender, setEditGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [editAvatar, setEditAvatar] = useState('');
  const [editResidence, setEditResidence] = useState('');
  const [editOccupation, setEditOccupation] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editMchangoStatus, setEditMchangoStatus] = useState('');
  const [editEducation, setEditEducation] = useState('');
  const [editBloodGroup, setEditBloodGroup] = useState('');

  // Add Member State
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newBday, setNewBday] = useState('');
  const [newGender, setNewGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [newPosition, setNewPosition] = useState('');
  const [newBio, setNewBio] = useState('');
  const [newGen, setNewGen] = useState<1 | 2 | 3>(2);
  const [newAvatar, setNewAvatar] = useState('');

  const startEdit = (member: FamilyMember) => {
    setSelectedMember(member);
    setEditName(member.fullName);
    setEditPhone(member.phoneNumber);
    setEditBday(member.birthday);
    setEditBio(member.bio || '');
    setEditPosition(member.position);
    setEditGender(member.gender);
    setEditAvatar(member.avatarUrl || '');
    setEditResidence(member.residence || '');
    setEditOccupation(member.occupation || '');
    setEditEmail(member.email || '');
    setEditMchangoStatus(member.mchangoStatus || '');
    setEditEducation(member.education || '');
    setEditBloodGroup(member.bloodGroup || '');
    setIsEditing(true);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;

    onUpdateMember(selectedMember.id, {
      fullName: editName,
      phoneNumber: editPhone,
      birthday: editBday,
      bio: editBio,
      position: editPosition,
      gender: editGender,
      avatarUrl: editAvatar,
      residence: editResidence,
      occupation: editOccupation,
      email: editEmail,
      mchangoStatus: editMchangoStatus,
      education: editEducation,
      bloodGroup: editBloodGroup
    });

    const updated: FamilyMember = {
      ...selectedMember,
      fullName: editName,
      phoneNumber: editPhone,
      birthday: editBday,
      bio: editBio,
      position: editPosition,
      gender: editGender,
      avatarUrl: editAvatar,
      residence: editResidence,
      occupation: editOccupation,
      email: editEmail,
      mchangoStatus: editMchangoStatus,
      education: editEducation,
      bloodGroup: editBloodGroup
    };

    setSelectedMember(updated);
    setIsEditing(false);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone || !newBday || !newPosition) {
      alert('Tafadhali jaza sehemu zote zenye nyota (*).');
      return;
    }

    const defaultAvatars = {
      Male: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      Female: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      Other: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };

    const newMember: FamilyMember = {
      id: 'm_' + Date.now(),
      fullName: newName,
      phoneNumber: newPhone,
      birthday: newBday,
      gender: newGender,
      position: newPosition,
      avatarUrl: newAvatar || defaultAvatars[newGender],
      bio: newBio || `${newName} amejiunga kwenye Wasifu wa Familia ya Kapugilo.`,
      role: 'Member',
      parentId: null,
      spouseId: null,
      generation: Number(newGen) as 1 | 2 | 3
    };

    onAddMember(newMember);
    setIsAdding(false);
    
    // Clear Form
    setNewName('');
    setNewPhone('');
    setNewBday('');
    setNewPosition('');
    setNewBio('');
    setNewAvatar('');
  };

  // Convert English months to beautiful Swahili months
  const formatSwahiliDate = (dateString: string) => {
    if (!dateString) return 'Haijawekwa';
    const dateObj = new Date(dateString);
    if (isNaN(dateObj.getTime())) return dateString; // Fallback if invalid date
    const day = dateObj.getDate();
    const monthsSwahili = [
      'Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni',
      'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba'
    ];
    return `${day} ${monthsSwahili[dateObj.getMonth()]}`;
  };

  // Filter application
  const filteredMembers = members.filter(m => {
    const sTerm = searchTerm.toLowerCase();
    const matchesSearch = m.fullName.toLowerCase().includes(sTerm) || 
                          m.position.toLowerCase().includes(sTerm) || 
                          m.phoneNumber.includes(searchTerm);
    const matchesGender = genderFilter === 'all' || m.gender === genderFilter;
    const matchesRole = roleFilter === 'all' || m.role === roleFilter;
    const matchesGen = generationFilter === 'all' || m.generation.toString() === generationFilter;

    return matchesSearch && matchesGender && matchesRole && matchesGen;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="directory_page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Orodha ya Wanafamilia 👪</h2>
          <p className="text-xs text-slate-500">Tafuta namba za simu, wasifu, uhusiano/nafasi, na siku za kuzaliwa za ndugu zetu wote wa Kapugilo.</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-gradient-to-r from-orange-500 to-rose-500 hover:opacity-95 text-white px-5 py-2.5 rounded-2xl text-xs font-black inline-flex items-center gap-2 cursor-pointer shadow-md shadow-orange-500/10 transition-all duration-150"
        >
          <UserPlus className="w-4 h-4" />
          Ongeza Mwanafamilia Mpya ➕
        </button>
      </div>

      {/* Grid: Search Controls & Member Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left side controls (Filters with vibrant styling) */}
        <div className="bg-gradient-to-b from-white to-orange-50/5 p-5 rounded-3xl border-2 border-orange-100/30 shadow-sm space-y-4 self-start text-xs">
          <div className="flex items-center gap-2 font-black text-[#1a2e40] border-b border-orange-100 pb-2 uppercase tracking-wider">
            <Filter className="w-4 h-4 text-orange-500" />
            <span>Tafuta na Chuja</span>
          </div>

          <div>
            <label className="block text-xs text-slate-600 font-bold mb-1">Tafuta Jina / Uhusiano / Simu</label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Mfano: Stephen, David..."
                className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-600 font-bold mb-1">Chuja kwa Jinsia</label>
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-450 text-xs font-bold"
            >
              <option value="all">Jinsia Zote</option>
              <option value="Male">Mwanaume</option>
              <option value="Female">Mwanamke</option>
              <option value="Other">Nyingine</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-600 font-bold mb-1">Chuja kwa Kizazi</label>
            <select
              value={generationFilter}
              onChange={(e) => setGenerationFilter(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-450 text-xs font-bold"
            >
              <option value="all">Kizazi Zote</option>
              <option value="1">Kizazi cha 1 (Babu na Bibi)</option>
              <option value="2">Kizazi cha 2 (Wazazi)</option>
              <option value="3">Kizazi cha 3 (Watoto na Wajukuu)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-600 font-bold mb-1">Chuja kwa Uwezo wa Akaunti</label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-450 text-xs font-bold"
            >
              <option value="all">Ngazi Zote</option>
              <option value="Admin">Wasimamizi (Admins)</option>
              <option value="Member">Mwanachama wa Kawaida</option>
            </select>
          </div>

          <button
            onClick={() => {
              setSearchTerm('');
              setGenderFilter('all');
              setRoleFilter('all');
              setGenerationFilter('all');
            }}
            className="w-full bg-slate-50 border border-slate-200 text-slate-600 py-2.5 rounded-xl font-extrabold hover:bg-slate-100 transition-colors cursor-pointer text-center"
          >
            Safi Vigezo Vyote (Clear)
          </button>
        </div>

        {/* Member Cards Matrix */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <div
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="bg-white rounded-3xl border-2 border-slate-50 hover:border-orange-100 shadow-sm overflow-hidden hover:shadow-md hover:translate-y-[-1px] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="p-5 text-center flex flex-col items-center">
                  <div className="relative">
                    <img
                      src={member.avatarUrl}
                      alt={member.fullName}
                      className="w-20 h-20 rounded-2xl object-cover border-4 border-slate-50 shadow-md ring-2 ring-orange-500/10"
                    />
                    {member.role === 'Admin' && (
                      <span className="absolute -top-1 -right-1 bg-gradient-to-tr from-orange-500 to-rose-550 text-white px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-wider shadow">
                        Msimamizi
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-[#1a2e40] text-sm sm:text-base mt-4 leading-tight">
                    {member.fullName}
                  </h3>
                  <span className="inline-block bg-gradient-to-r from-orange-50 to-pink-50 text-orange-600 px-3 py-1 rounded-full text-[10px] font-black mt-1.5 border border-orange-100/35">
                    {member.position}
                  </span>

                  <p className="text-slate-500 text-xs line-clamp-2 mt-3 leading-relaxed h-8 text-center font-medium">
                    {member.bio}
                  </p>
                </div>

                <div className="bg-slate-50/70 px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="flex items-center gap-1">
                    <Cake className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
                    <span>{formatSwahiliDate(member.birthday)}</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 bg-white border border-slate-200/50 px-2 py-0.5 rounded-full font-black">
                    Kizazi {member.generation}
                  </span>
                </div>
              </div>
            ))}

            {filteredMembers.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border-2 border-dashed border-orange-100/50">
                <p className="text-slate-400 font-bold text-xs">Mwanafamilia anayelingana na sifa hizo hajapatikana.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 1. Details view / Edit profile modal (Fulfilling "ruhusu pia mhusika kubadili taarifa") */}
      {selectedMember && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-tr from-[#9055ff] via-rose-500 to-orange-500 p-6 text-white text-center flex flex-col items-center relative">
              <button
                onClick={closeDetails}
                className="absolute right-4 top-4 bg-white/10 hover:bg-white/20 p-1.5 rounded-full text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <img
                src={selectedMember.avatarUrl}
                alt={selectedMember.fullName}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-white/40 shadow-xl"
              />
              <span className="mt-2 text-[10px] bg-white/20 px-3 py-0.5 rounded-full font-black uppercase tracking-widest text-white">
                Kizazi cha {selectedMember.generation}
              </span>
              <h3 className="text-lg font-black mt-2 leading-none">{selectedMember.fullName}</h3>
              <p className="text-xs text-white/90 font-bold mt-1.5 p-1 rounded bg-black/10">{selectedMember.position}</p>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {isEditing ? (
                <form onSubmit={handleUpdate} className="space-y-3.5" id="direct_edit_form_panel">
                  <div>
                    <label className="block text-xs font-bold text-slate-705 mb-1">Majina Kamili</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-705 mb-1">Namba ya Simu ya Kijamii (WhatsApp/Call)</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-705 mb-1">Nafasi / Uhusiano</label>
                      <input
                        type="text"
                        value={editPosition}
                        onChange={(e) => setEditPosition(e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-705 mb-1">Tarehe ya Kuzaliwa</label>
                      <input
                        type="date"
                        value={editBday}
                        onChange={(e) => setEditBday(e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-705 mb-1">Jinsia</label>
                      <select
                        value={editGender}
                        onChange={(e) => setEditGender(e.target.value as any)}
                        className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold"
                      >
                        <option value="Male">Mwanaume</option>
                        <option value="Female">Mwanamke</option>
                        <option value="Other">Nyingine</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-705 mb-1">Picha ya Wasifu (Upload Avatar)</label>
                      <div className="relative">
                        <input
                          type="file"
                          id="edit-avatar-file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setEditAvatar(reader.result as string);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden"
                        />
                        {!editAvatar ? (
                          <label
                            htmlFor="edit-avatar-file"
                            className="flex items-center justify-between w-full text-xs p-2 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-500 font-semibold cursor-pointer hover:bg-orange-50/10 transition-colors"
                          >
                            <span className="text-slate-400">Chagua picha...</span>
                            <User className="w-4 h-4 text-orange-500" />
                          </label>
                        ) : (
                          <div className="flex items-center justify-between p-1 border border-orange-100 rounded-xl bg-orange-50/10">
                            <div className="flex items-center gap-1.5 overflow-hidden">
                              <img
                                src={editAvatar}
                                alt="edit-preview"
                                className="w-7 h-7 rounded object-cover ring-1 ring-orange-200"
                              />
                              <span className="text-[9px] text-emerald-600 font-bold truncate">Imekamilika! ✅</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setEditAvatar('')}
                              className="text-[10px] text-rose-500 hover:text-rose-705 font-bold px-1"
                            >
                              Ondoa ❌
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-755 mb-1">Mji wa sasa unapoishi</label>
                    <input
                      type="text"
                      value={editResidence}
                      onChange={(e) => setEditResidence(e.target.value)}
                      placeholder="Mfano: Dar es Salaam, Dodoma"
                      className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-755 mb-1">Kazi au Taaluma</label>
                      <input
                        type="text"
                        value={editOccupation}
                        onChange={(e) => setEditOccupation(e.target.value)}
                        placeholder="Mfano: Mhandisi, Mfanyabiashara"
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-755 mb-1">Barua pepe (Email)</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-755 mb-1">Elimu / Chuo / Shule</label>
                      <input
                        type="text"
                        value={editEducation}
                        onChange={(e) => setEditEducation(e.target.value)}
                        placeholder="Mfano: Chuo Kikuu cha Dar es Salaam"
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-505"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-755 mb-1">Kundi la Damu (Blood Group)</label>
                      <select
                        value={editBloodGroup}
                        onChange={(e) => setEditBloodGroup(e.target.value)}
                        className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold text-slate-700"
                      >
                        <option value="">Chagua...</option>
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

                  {currentUser.role === 'Admin' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-755 mb-1">Hali ya Michango ya Ukoo (Admin Only)</label>
                      <input
                        type="text"
                        value={editMchangoStatus}
                        onChange={(e) => setEditMchangoStatus(e.target.value)}
                        placeholder="Mfano: Amekamilisha michango ya mwaka"
                        className="w-full p-2 border border-slate-200 rounded-xl font-bold bg-amber-50/20 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-755 mb-1">Wasifu Mfupi (Kukuhusu, Masomo au Kazi)</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={2}
                      className="w-full p-2 border border-slate-200 rounded-xl text-slate-800 font-medium focus:ring-2 focus:ring-orange-550"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer transition-colors"
                    >
                      Ghairi
                    </button>
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-orange-500 to-rose-550 text-white px-5 py-2 rounded-xl font-black shadow transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      Hifadhi Mabadiliko
                    </button>
                  </div>
                </form>
              ) : showDeleteConfirm ? (
                <div className="bg-rose-50/70 p-6 rounded-2xl border border-rose-200/60 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-2 text-xl font-bold">
                    ⚠️
                  </div>
                  <h4 className="text-[#1a2e40] font-black text-sm uppercase tracking-wide">Futa Ndugu / Taarifa</h4>
                  <p className="text-slate-600 font-bold leading-relaxed">
                    Je, una uhakika unataka kumfuta kabisa mwanachama <span className="text-rose-600 font-extrabold">{selectedMember.fullName}</span> kutoka kwenye jukwaa la ukoo letu? Kitendo hiki ni cha kudumu na hakirejesheki!
                  </p>
                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="bg-slate-100 border border-slate-200 hover:bg-slate-250 text-slate-705 px-4 py-2 rounded-xl font-bold transition-all cursor-pointer"
                    >
                      Hapana, Ghairi
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (onDeleteMember) {
                          onDeleteMember(selectedMember.id);
                        }
                        closeDetails();
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-xl font-black transition-all cursor-pointer shadow-md shadow-rose-600/15"
                    >
                      Ndio, Futa Kabisa
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                  <div className="bg-gradient-to-br from-slate-50 to-orange-50/20 p-4 rounded-2xl space-y-2.5 border border-orange-100/30">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Phone className="w-4.5 h-4.5 text-orange-500" />
                      <div>
                        <span className="block text-[9px] uppercase font-black text-slate-400">Namba ya Simu ya Familia:</span>
                        <span className="font-extrabold select-all text-slate-800 text-xs sm:text-sm">{selectedMember.phoneNumber}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-slate-600 border-t border-orange-100/10 pt-2.5">
                      <Calendar className="w-4.5 h-4.5 text-pink-500" />
                      <div>
                        <span className="block text-[10px] uppercase font-black text-slate-400">Sikukuu ya Kuzaliwa:</span>
                        <span className="font-extrabold text-[#1a2e40] text-xs sm:text-sm">
                          {formatSwahiliDate(selectedMember.birthday)} (Tarehe {selectedMember.birthday})
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-slate-600 border-t border-orange-100/10 pt-2.5">
                      <Award className="w-4.5 h-4.5 text-emerald-500" />
                      <div>
                        <span className="block text-[10px] uppercase font-black text-slate-400">Ngazi ya Jukwaa:</span>
                        <span className="font-black text-slate-705 uppercase tracking-wide text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100/30">
                          {selectedMember.role === 'Admin' ? 'Msimamizi Mkuu • Admin' : 'Mwanachama wa Kawaida'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic fields */}
                  {(selectedMember.residence || selectedMember.occupation || selectedMember.email || selectedMember.education || selectedMember.bloodGroup || selectedMember.mchangoStatus) && (
                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-3">
                      <span className="block text-[9px] uppercase font-black text-orange-600 tracking-wider">Taarifa Zingine Muhimu 📝</span>
                      <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                        {selectedMember.residence && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Mji Anapoishi</span>
                            <span className="text-slate-800 font-extrabold">{selectedMember.residence} 📍</span>
                          </div>
                        )}
                        {selectedMember.occupation && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Kazi / Utaalamu</span>
                            <span className="text-slate-800 font-extrabold">{selectedMember.occupation} 💼</span>
                          </div>
                        )}
                        {selectedMember.email && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Barua Pepe</span>
                            <span className="text-indigo-600 font-black truncate block select-all font-mono">{selectedMember.email}</span>
                          </div>
                        )}
                        {selectedMember.education && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Chuo / Masomo</span>
                            <span className="text-slate-800 font-bold truncate block">{selectedMember.education} 🎓</span>
                          </div>
                        )}
                        {selectedMember.bloodGroup && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Kundi la Damu</span>
                            <span className="text-rose-600 font-extrabold">{selectedMember.bloodGroup} 🩸</span>
                          </div>
                        )}
                        {selectedMember.mchangoStatus && (
                          <div className="p-2 bg-white rounded-xl border border-slate-100 col-span-2">
                            <span className="text-slate-400 font-bold block text-[8px] uppercase">Michango ya Ukoo</span>
                            <span className="text-emerald-700 font-black text-[11px] block mt-0.5">✅ {selectedMember.mchangoStatus}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="font-black text-[#1a2e40] uppercase tracking-wide text-[10px] mb-1 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-orange-500" />
                      <span>Wasifu na Maelezo</span>
                    </h4>
                    <p className="text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-100 font-medium italic">
                      &ldquo;{selectedMember.bio || 'Hajapachika wasifu wake bado.'}&rdquo;
                    </p>
                  </div>

                  {!showDeleteConfirm && (
                    <div className="flex justify-between items-center border-t border-slate-100 pt-4 mt-2">
                      <span className="text-[10px] text-slate-400 font-bold">Jinsia: {selectedMember.gender === 'Male' ? 'Mwanaume' : selectedMember.gender === 'Female' ? 'Mwanamke' : 'Nyingine'}</span>
                      <div className="flex gap-2 text-xs">
                        <button
                          onClick={closeDetails}
                          className="bg-slate-100 border border-slate-200 hover:bg-slate-150 text-slate-705 px-4 py-2 rounded-xl font-bold transition-all cursor-pointer"
                        >
                          Funga
                        </button>

                        {currentUser.role === 'Admin' && currentUser.id !== selectedMember.id && onDeleteMember && (
                          <button
                            type="button"
                            onClick={() => setShowDeleteConfirm(true)}
                            className="bg-rose-50 border border-rose-200/50 hover:bg-rose-600 hover:text-white text-rose-600 px-3.5 py-2 rounded-xl font-black transition-all cursor-pointer flex items-center gap-1.5"
                            title="Futa mwanachama"
                          >
                            <Trash2 className="w-3.5 h-3.5 animate-pulse" />
                            Futa Ndugu
                          </button>
                        )}
                        
                        {(currentUser.role === 'Admin' || currentUser.id === selectedMember.id) && (
                          <button
                            onClick={() => startEdit(selectedMember)}
                            className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-2 rounded-xl font-black shadow-md shadow-orange-500/10 hover:opacity-95 transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Badili Taarifa
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Add Family member modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 p-5 text-white flex justify-between items-center text-xs">
              <div className="flex items-center gap-1">
                <span className="p-1 rounded bg-white/20 text-md">👥</span>
                <h3 className="font-extrabold text-base">Sajili Mwanafamilia Mpya</h3>
              </div>
              <button onClick={() => setIsAdding(false)} className="text-white text-lg font-black hover:scale-110">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMember} className="p-6 space-y-4 text-xs" id="directory_add_member_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Majina Kamili *</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-orange-400" />
                  <input
                    type="text"
                    placeholder="Stephen Kapugilo Junior"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Namba ya Simu *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-orange-400" />
                  <input
                    type="text"
                    placeholder="+255 714 555 444"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-70) mb-1">Jinsia</label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold"
                  >
                    <option value="Male">Mwanaume</option>
                    <option value="Female">Mwanamke</option>
                    <option value="Other">Nyingine</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tarehe ya Kuzaliwa *</label>
                  <input
                    type="date"
                    value={newBday}
                    onChange={(e) => setNewBday(e.target.value)}
                    className="w-full p-1 border border-slate-200 rounded-xl font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nafasi / Uhusiano *</label>
                  <input
                    type="text"
                    placeholder="Mfano: Mjukuu, Mtoto, Wifi"
                    value={newPosition}
                    onChange={(e) => setNewPosition(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kizazi cha Familia</label>
                  <select
                    value={newGen}
                    onChange={(e) => setNewGen(Number(e.target.value) as any)}
                    className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold"
                  >
                    <option value={1}>1: Babu na Bibi (Patriarchs)</option>
                    <option value={2}>2: Wazazi (Parents)</option>
                    <option value={3}>3: Watoto / Wajukuu (Children)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pakia Picha ya Wasifu (Avatar File)</label>
                <div className="relative">
                  <input
                    type="file"
                    id="new-avatar-file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setNewAvatar(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  {!newAvatar ? (
                    <label
                      htmlFor="new-avatar-file"
                      className="flex items-center justify-between w-full text-xs px-3 py-2.5 border-2 border-dashed border-slate-200 rounded-xl font-semibold text-slate-550 cursor-pointer bg-slate-50/50 hover:bg-orange-50/10 transition-colors"
                    >
                      <span>Chagua picha kutoka faili zako...</span>
                      <User className="w-4 h-4 text-orange-500 animate-pulse" />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-2 border border-orange-100 rounded-xl bg-orange-50/10">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <img
                          src={newAvatar}
                          alt="New Avatar preview"
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-orange-200"
                        />
                        <span className="text-[10px] text-emerald-605 font-extrabold truncate">Picha imetayarishwa! ✅</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setNewAvatar('')}
                        className="text-xs text-rose-500 hover:text-rose-700 font-extrabold px-2 py-0.5 rounded-lg hover:bg-rose-50"
                      >
                        Ondoa ❌
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Maelezo / Wasifu Mfupi</label>
                <textarea
                  placeholder="Eleza kwa ufupi anapoishi na kazi au masomo..."
                  value={newBio}
                  onChange={(e) => setNewBio(e.target.value)}
                  rows={2}
                  className="w-full p-2 border border-slate-200 rounded-xl text-slate-750 font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-150">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer hover:bg-slate-100"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-xl font-black shadow-md shadow-orange-500/10 cursor-pointer"
                >
                  Hifadhi Mwanafamilia
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
