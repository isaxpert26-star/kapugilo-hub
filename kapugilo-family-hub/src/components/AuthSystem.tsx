import React, { useState } from 'react';
import { FamilyMember } from '../types';
import { LogIn, UserPlus, Shield, Heart, Key, Phone, User, Check, AlertCircle } from 'lucide-react';

interface AuthSystemProps {
  members: FamilyMember[];
  onLoginSuccess: (member: FamilyMember) => void;
  onRegisterMember: (newMember: Omit<FamilyMember, 'id'>) => FamilyMember;
}

export default function AuthSystem({ members, onLoginSuccess, onRegisterMember }: AuthSystemProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [parentId, setParentId] = useState('');
  
  // Forgot Password Pin
  const [isForgot, setIsForgot] = useState(false);
  const [resetPhone, setResetPhone] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phoneNumber || !password) {
      setError('Tafadhali jaza sehemu zote mbili.');
      return;
    }

    // Clean phone number spacing
    const cleanPhone = phoneNumber.replace(/\s+/g, '');
    const found = members.find(m => {
      const dbPhone = m.phoneNumber.replace(/\s+/g, '');
      return dbPhone.endsWith(cleanPhone) || cleanPhone.endsWith(dbPhone);
    });

    if (found) {
      onLoginSuccess(found);
    } else {
      setError('Mwanachama wa familia mwenye namba hii ya simu hajapatikana. Wasiliana na msimamizi wako au jaribu namba hizi za majaribio: "+255 712 111 222" (David) au "+255 711 000 001" (Babu Stephen).');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!fullName || !phoneNumber || !birthday || !position) {
      setError('Majina, Namba ya Simu, Tarehe ya Kuzaliwa, na Nafasi ni lazima ili ujisajili.');
      return;
    }

    // Assign generation based on selected relation or position
    let generation: 1 | 2 | 3 = 2; // Default is parents layer
    const posLower = position.toLowerCase();
    if (posLower.includes('babu') || posLower.includes('bibi') || posLower.includes('grand') || posLower.includes('patriarch') || posLower.includes('matriarch')) {
      generation = 1;
    } else if (posLower.includes('mtoto') || posLower.includes('mjukuu') || posLower.includes('son') || posLower.includes('daughter') || posLower.includes('junior') || posLower.includes('mwana')) {
      generation = 3;
    }

    const defaultAvatars = {
      Male: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      Female: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      Other: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    };

    const freshMember = onRegisterMember({
      fullName,
      phoneNumber,
      birthday,
      gender,
      position,
      avatarUrl: avatarUrl || defaultAvatars[gender],
      bio: bio || `Mwanafamilia wa ukoo wa KAPUGILO. Nafasi yake: ${position}.`,
      role: 'Member',
      parentId: parentId || null,
      spouseId: null,
      generation
    });

    setSuccess('Hongera sana! Usajili wa familia umekamilika kikamilifu. Unajiunga kwenye mfumo sasa hivi... 🎉');
    
    setTimeout(() => {
      onLoginSuccess(freshMember);
    }, 1200);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetPhone) {
      setResetMessage('Tafadhali weka namba yako ya simu uliyojisajili nayo.');
      return;
    }
    const cleanPhone = resetPhone.replace(/\s+/g, '');
    const found = members.find(m => m.phoneNumber.replace(/\s+/g, '').endsWith(cleanPhone));
    if (found) {
      setResetMessage(`Imefanikiwa! Nambari ya siri ya majaribio (PIN) imesimulika na kutumwa kwenda kwa ${found.fullName} (${found.phoneNumber}). [Neno la siri: Unaweza kuandika herufi au namba yoyote kuingia sasa]`);
    } else {
      setResetMessage('Namba hii ya simu haijasajiliwa na mwanafamilia yeyote. Tafadhali thibitisha namba yako.');
    }
  };

  const loadDemoUser = (phone: string) => {
    const found = members.find(m => m.phoneNumber.includes(phone));
    if (found) {
      onLoginSuccess(found);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff7f5] via-[#f0f9ff] to-[#f5f3ff] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans" id="auth_container">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo nzuri yenye herufi za KP */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-tr from-[#ea580c] via-rose-550 via-[#f43f5e] to-indigo-600 text-white shadow-2xl shadow-orange-500/20 mb-6 border-4 border-white font-serif text-3xl font-black tracking-tighter" id="logo_icon_kp">
          KP
        </div>
        <h2 className="text-3xl font-black tracking-tight text-slate-800 uppercase" id="auth_header_title">
          KAPUGILO FAMILY
        </h2>
        <p className="mt-2 text-sm text-[#3b4b5e] font-semibold max-w-xs mx-auto leading-relaxed">
          Karibu kwenye mtandao rasmi na salama wa Familia ya <span className="text-orange-600 font-extrabold">KAPUGILO</span>. Ingia au Jisajili kuona wasifu wa ndugu yako, picha za ukumbusho na matukio yetu muhimu hivi karibuni!
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/95 backdrop-blur-sm py-8 px-4 shadow-xl shadow-[#ea580c]/5 rounded-3xl sm:px-10 border border-orange-100/40" id="auth_card">
          
          {error && (
            <div className="mb-4 bg-rose-50 text-rose-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs border border-rose-100" id="auth_error">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500 mt-0.5" />
              <span className="font-semibold">{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 bg-emerald-50 text-emerald-800 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs border border-emerald-100" id="auth_success">
              <Check className="w-5 h-5 flex-shrink-0 text-emerald-500 mt-0.5" />
              <span className="font-semibold">{success}</span>
            </div>
          )}

          {isForgot ? (
            <form onSubmit={handleForgotPassword} className="space-y-4" id="forgot_password_form">
              <h3 className="text-lg font-black text-slate-800 border-b border-orange-50 pb-2 flex items-center gap-2">
                <span className="p-1 rounded bg-amber-50 text-amber-500">🔑</span> Rejesha Nenosiri la Kuingia
              </h3>
              <p className="text-xs text-[#526071] leading-relaxed">
                Weka namba yako ya simu uliyojisajili nayo hapa chini. Tutatuma nambari ya siri ya majaribio papo hapo kwenye skrini yako.
              </p>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Namba ya Simu Kijamii</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-orange-400" />
                  <input
                    type="text"
                    placeholder="+255 712 111 222"
                    value={resetPhone}
                    onChange={(e) => setResetPhone(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-xs font-bold"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3 rounded-2xl text-xs font-extrabold shadow-md shadow-orange-500/10 transition-all duration-150 cursor-pointer"
              >
                Tuma Nambari ya Siri (PIN)
              </button>
              {resetMessage && (
                <p className="text-xs text-orange-850 mt-2 bg-gradient-to-r from-orange-50 to-amber-50 p-3 rounded-2xl border border-orange-100 font-bold leading-relaxed">{resetMessage}</p>
              )}
              <div className="text-center mt-3">
                <button
                  type="button"
                  onClick={() => { setIsForgot(false); setResetMessage(''); }}
                  className="text-xs text-orange-600 font-extrabold hover:underline"
                >
                  Rudi Nyuma Kuingia
                </button>
              </div>
            </form>
          ) : isLogin ? (
            <form onSubmit={handleLogin} className="space-y-5" id="login_form">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 mb-1">Namba ya Simu ya Familia</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4.5 h-4.5 text-orange-500/70" />
                  <input
                    id="login_phone"
                    type="text"
                    placeholder="+255 712 111 222"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-550 focus:border-transparent text-xs font-extrabold text-[#112335]"
                    required
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                  Majaribio: <strong className="text-orange-600">+255 712 111 222</strong> (David - Admin) au <strong className="text-orange-600">+255 711 000 001</strong> (Babu)
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-extrabold text-slate-700">Nenosiri / PIN</label>
                  <button
                    type="button"
                    onClick={() => setIsForgot(true)}
                    className="text-xs text-orange-600 hover:underline font-extrabold"
                    id="btn_forgot_pwd"
                  >
                    Umesahau Nenosiri?
                  </button>
                </div>
                <div className="relative">
                  <Key className="absolute left-3 top-3 w-4.5 h-4.5 text-orange-500/70" />
                  <input
                    id="login_password"
                    type="password"
                    placeholder="Weka nenosiri lolote..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-xs font-extrabold text-[#112335]"
                    required
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                  Andika neno lolote la siri (hata &quot;123456&quot;) ili kuingia kwa sasa.
                </p>
              </div>

              <button
                id="btn_submit_login"
                type="submit"
                className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 hover:opacity-95 text-white py-3 rounded-2xl text-xs font-black shadow-lg shadow-orange-500/15 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                INGIA KWENYE JUKWAA
              </button>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-orange-100"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                  <span className="bg-white px-3 text-orange-500 font-black">Njia za Mkato (Majaribio)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <button
                  type="button"
                  onClick={() => loadDemoUser('+255 712 111 222')}
                  className="px-3 py-2 bg-sky-50 hover:bg-sky-100 border border-sky-100 rounded-xl text-[11px] text-sky-700 hover:text-sky-800 font-extrabold cursor-pointer transition-colors"
                >
                  ⚡ David (Admin)
                </button>
                <button
                  type="button"
                  onClick={() => loadDemoUser('+255 711 000 001')}
                  className="px-3 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-100 rounded-xl text-[11px] text-amber-700 hover:text-amber-800 font-extrabold cursor-pointer transition-colors"
                >
                  ⚡ Stephen (Babu)
                </button>
              </div>

              <div className="text-center mt-5 pt-3 border-t border-slate-100">
                <button
                  id="toggle_to_register"
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-orange-600 hover:underline font-bold"
                >
                  <UserPlus className="w-4 h-4 text-orange-500" />
                  Je, wewe ni mwanachama mpya? Jisajili Hapa
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4" id="register_form">
              <h3 className="text-sm font-black text-[#1a2e40] uppercase border-b border-rose-100 pb-2">
                Omba Kujiunga na Jukwaa
              </h3>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Majina Yako Kamili</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4.5 h-4.5 text-[#ec4899]" />
                  <input
                    type="text"
                    placeholder="Mfano: Elizabeth Kapugilo"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Namba ya Simu</label>
                  <input
                    type="text"
                    placeholder="+255 713 ..."
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Katibu ya Kuzaliwa</label>
                  <input
                    type="date"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jinsia</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-2.5 py-2.5 border border-slate-200 rounded-2xl bg-white focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-bold"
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
                    placeholder="Mfano: Mtoto wa Kwanza, Mjukuu"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full h-10 px-3 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pakia Picha ya Wasifu (Avatar File - Sio Lazima)</label>
                <div className="relative">
                  <input
                    type="file"
                    id="register-avatar-file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setAvatarUrl(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  {!avatarUrl ? (
                    <label
                      htmlFor="register-avatar-file"
                      className="flex items-center justify-between w-full text-xs px-3.5 py-3 border-2 border-dashed border-slate-200 rounded-2xl font-semibold text-slate-500 cursor-pointer bg-slate-50/50 hover:bg-[#ec4899]/5 hover:border-[#ec4899]/40 transition-all"
                    >
                      <span className="text-slate-400">Bofya kuchagua picha kutoka kifaa chako...</span>
                      <Phone className="w-4 h-4 text-[#ec4899] rotate-45" />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-2 border border-[#ec4899]/30 rounded-2xl bg-[#ec4899]/5">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <img
                          src={avatarUrl}
                          alt="Register preview avatar"
                          className="w-8 h-8 rounded-lg object-cover ring-1 ring-[#ec4899]/30"
                        />
                        <span className="text-[10px] text-emerald-600 font-bold truncate">Imetayarishwa vyema! ✅</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAvatarUrl('')}
                        className="text-xs text-[#ec4899] hover:text-[#db2777] font-extrabold px-2 py-1 rounded-xl hover:bg-[#ec4899]/10 transition-colors"
                      >
                        Ondoa ❌
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Wasifu Mfupi (Ukitaka)</label>
                <textarea
                  placeholder="Eleza kwa ufupi unapoishi, kazi au masomo na mambo unayopenda..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#ec4899] text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer"
                >
                  Rudi Kuingia
                </button>
                <button
                  type="submit"
                  className="w-full bg-[#ec4899] hover:bg-[#db2777] text-white py-2.5 rounded-2xl text-xs font-black shadow-md shadow-pink-500/10 transition-all cursor-pointer"
                >
                  Jisajili Sasa
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 flex justify-center items-center gap-1.5 text-center text-xs text-slate-400 font-semibold">
            <Shield className="w-3.5 h-3.5 text-orange-400" />
            <span>Mawasiliano na Hifadhi yetu inamilikiwa na Familia 🔒</span>
          </div>

        </div>
      </div>
    </div>
  );
}
