import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiLock, 
  FiMapPin, 
  FiShield, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiEye, 
  FiEyeOff, 
  FiArrowRight,
  FiZap
} from 'react-icons/fi';

const HIGHWAY_OPTIONS = [
  { code: 'NH-44', name: 'NH-44 (Srinagar to Kanyakumari)' },
  { code: 'NH-48', name: 'NH-48 (Delhi to Chennai via Mumbai)' },
  { code: 'NH-16', name: 'NH-16 (Kolkata to Chennai)' },
  { code: 'NH-66', name: 'NH-66 (Panvel to Kanyakumari Coast)' },
  { code: 'NH-27', name: 'NH-27 (Porbandar to Silchar Corridor)' },
  { code: 'NH-1',  name: 'NH-1 (Delhi to Amritsar / Attari)' }
];

const TOLL_GATE_OPTIONS = [
  'Kanyakumari North Toll Plaza #04',
  'Panvel Highway Gantry #01',
  'Gurgaon Express Toll Plaza #12',
  'Kolkata Coastal Toll Plaza #08',
  'Bengaluru Outer Ring Gantry #05',
  'Jaipur Highway Control Plaza #02'
];

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Login Form state
  const [loginData, setLoginData] = useState({
    email_or_phone: 'operator@nhai.gov.in',
    password: 'password123',
    toll_gate: 'Kanyakumari North Toll Plaza #04'
  });

  // Registration Form state
  const [registerData, setRegisterData] = useState({
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    email: 'operator@nhai.gov.in',
    nh_number: 'NH-44',
    toll_gate: 'Kanyakumari North Toll Plaza #04',
    password: 'password123',
    confirmPassword: 'password123'
  });

  const handleLoginSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!loginData.email_or_phone || !loginData.password) {
      setErrorMsg('Please provide your Email/Phone and Password.');
      return;
    }

    setLoading(true);
    try {
      await login(loginData);
      setSuccessMsg('Authentication verified. Access granted to NHAI Control Room.');
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!registerData.name || !registerData.email || !registerData.phone || !registerData.password) {
      setErrorMsg('Please complete all required registration fields.');
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setErrorMsg('Passwords do not match. Please check again.');
      return;
    }

    setLoading(true);
    try {
      await register({
        name: registerData.name,
        email: registerData.email,
        phone: registerData.phone,
        nh_number: registerData.nh_number,
        toll_gate: registerData.toll_gate,
        password: registerData.password
      });
      setSuccessMsg('Account registered successfully! Directing to NHAI Tactical Dashboard...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 600);
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoFillAndLogin = async () => {
    const demo = {
      email_or_phone: 'operator@nhai.gov.in',
      password: 'password123',
      toll_gate: 'Kanyakumari North Toll Plaza #04'
    };
    setLoginData(demo);
    setErrorMsg('');
    setSuccessMsg('Credentials populated! Logging in...');
    
    setLoading(true);
    try {
      await login(demo);
      setSuccessMsg('Authentication verified! Welcome to NHAI Control Room.');
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    } catch (err) {
      setErrorMsg(err.message || 'Quick login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleAutoFillAndRegister = async () => {
    const demoReg = {
      name: 'Ananya Sharma',
      phone: '+91 98123 45678',
      email: 'ananya.sharma@nhai.gov.in',
      nh_number: 'NH-48',
      toll_gate: 'Gurgaon Express Toll Plaza #12',
      password: 'password123',
      confirmPassword: 'password123'
    };
    setRegisterData(demoReg);
    setErrorMsg('');
    setSuccessMsg('Sample registration data populated! Registering...');

    setLoading(true);
    try {
      await register({
        name: demoReg.name,
        email: demoReg.email,
        phone: demoReg.phone,
        nh_number: demoReg.nh_number,
        toll_gate: demoReg.toll_gate,
        password: demoReg.password
      });
      setSuccessMsg('Operator profile created successfully! Redirecting...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 600);
    } catch (err) {
      setErrorMsg(err.message || 'Quick registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6EEE2] flex flex-col justify-center items-center p-4 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      {/* Top NHAI Header Badge */}
      <div className="mb-6 text-center max-w-md">
        <div className="inline-flex items-center gap-3 bg-[#6B4E3D] text-[#FFF8F1] px-4 py-2 rounded-lg shadow-md border border-[#5A3E2E] mb-3">
          <div className="w-8 h-8 rounded bg-[#8A634C] flex items-center justify-center font-bold text-white text-xs tracking-wider">
            NHAI
          </div>
          <div className="text-left">
            <h1 className="font-semibold text-xs tracking-wide text-white uppercase">
              National Highways Authority of India
            </h1>
            <p className="text-[11px] text-[#E9DCCF]">RoadGuardian AI Incident Intelligence System</p>
          </div>
        </div>
        <p className="text-xs text-[#6B4E3D] font-medium">
          Authorized Operator Tactical Authentication Portal
        </p>
      </div>

      {/* Main Auth Container */}
      <div className="w-full max-w-md bg-[#FCF8F2] border border-[#E3D4C4] rounded-xl shadow-xl overflow-hidden">
        {/* Tab Selector */}
        <div className="flex border-b border-[#E3D4C4] bg-[#EFE3D3]">
          <button
            type="button"
            onClick={() => { setMode('login'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-3 text-xs font-semibold tracking-wide transition-all ${
              mode === 'login'
                ? 'bg-[#FCF8F2] text-[#6B4E3D] border-b-2 border-[#6B4E3D] shadow-sm'
                : 'text-[#8A634C] hover:text-[#4B3628] hover:bg-[#E8DAC8]'
            }`}
          >
            OPERATOR LOGIN
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`flex-1 py-3 text-xs font-semibold tracking-wide transition-all ${
              mode === 'register'
                ? 'bg-[#FCF8F2] text-[#6B4E3D] border-b-2 border-[#6B4E3D] shadow-sm'
                : 'text-[#8A634C] hover:text-[#4B3628] hover:bg-[#E8DAC8]'
            }`}
          >
            REGISTER NEW OPERATOR
          </button>
        </div>

        <div className="p-6">
          {/* Status Feedback Banners */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-[#FDE8E8] border border-[#F8B4B4] text-[#9B1C1C] rounded-lg text-xs flex items-center gap-2">
              <FiAlertCircle className="shrink-0 text-base" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-[#E6F4EA] border border-[#A7F3D0] text-[#166534] rounded-lg text-xs flex items-center gap-2">
              <FiCheckCircle className="shrink-0 text-base" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                  Email or Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                    <FiMail />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. operator@nhai.gov.in or 9876543210"
                    value={loginData.email_or_phone}
                    onChange={(e) => setLoginData({ ...loginData, email_or_phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                    <FiLock />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter security password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="w-full pl-9 pr-10 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D] focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8A634C] hover:text-[#4B3628]"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                  Assigned Toll Gate / Gantry Location
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                    <FiMapPin />
                  </div>
                  <select
                    value={loginData.toll_gate}
                    onChange={(e) => setLoginData({ ...loginData, toll_gate: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                  >
                    {TOLL_GATE_OPTIONS.map((gate) => (
                      <option key={gate} value={gate}>{gate}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-[#6B4E3D] hover:bg-[#5A3E2E] text-[#FFF8F1] font-semibold text-xs rounded-lg transition-colors shadow flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Authenticating...' : 'Sign In to Control Room'}
                  {!loading && <FiArrowRight />}
                </button>

                <button
                  type="button"
                  onClick={handleAutoFillAndLogin}
                  disabled={loading}
                  className="w-full py-2 bg-[#EFE3D3] hover:bg-[#E2D2BD] text-[#6B4E3D] border border-[#D5C2B1] font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <FiZap className="text-amber-600" />
                  ⚡ Auto-Fill & Quick Sign In Immediately
                </button>
              </div>
            </form>
          ) : (
            /* REGISTRATION FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                  Full Operator Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                    <FiUser />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiPhone />
                    </div>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    Official Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiMail />
                    </div>
                    <input
                      type="email"
                      required
                      placeholder="operator@nhai.gov.in"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    National Highway (NH Number) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiShield />
                    </div>
                    <select
                      value={registerData.nh_number}
                      onChange={(e) => setRegisterData({ ...registerData, nh_number: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    >
                      {HIGHWAY_OPTIONS.map((hw) => (
                        <option key={hw.code} value={hw.code}>{hw.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    Toll Gate Station <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiMapPin />
                    </div>
                    <select
                      value={registerData.toll_gate}
                      onChange={(e) => setRegisterData({ ...registerData, toll_gate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    >
                      {TOLL_GATE_OPTIONS.map((gate) => (
                        <option key={gate} value={gate}>{gate}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiLock />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Min 6 chars"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#6B4E3D] uppercase tracking-wider mb-1">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8A634C]">
                      <FiLock />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Re-type password"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-[#D5C2B1] rounded-lg text-xs text-[#4B3628] focus:outline-none focus:ring-2 focus:ring-[#6B4E3D]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-[#6B4E3D] hover:bg-[#5A3E2E] text-[#FFF8F1] font-semibold text-xs rounded-lg transition-colors shadow flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Creating Account...' : 'Register Operator Profile'}
                  {!loading && <FiArrowRight />}
                </button>

                <button
                  type="button"
                  onClick={handleAutoFillAndRegister}
                  disabled={loading}
                  className="w-full py-2 bg-[#EFE3D3] hover:bg-[#E2D2BD] text-[#6B4E3D] border border-[#D5C2B1] font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <FiZap className="text-amber-600" />
                  ⚡ Auto-Fill & Quick Register Immediately
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Card Footer */}
        <div className="bg-[#EFE3D3] px-6 py-3 border-t border-[#E3D4C4] text-center text-[11px] text-[#8A634C]">
          NHAI Incident Command & Control Room • Secure Session
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
