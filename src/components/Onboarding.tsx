import { useState } from "react";
import { Mail, HelpCircle, Shield, User } from "lucide-react";
import { PilotProfile } from "../types";

interface OnboardingProps {
  onComplete: (profile: PilotProfile) => void;
}

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200", // Women professional
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200", // Men professional  
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200", // Women creative
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200", // Men tech leader
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBWob2iAn6uVB-O3Xlz7SEpWgLKPpfltXt403ZVaO1eVMmXqyNQnMI5mgnRRSK9sVT7B542k8SH0wz2qzm85FNP2o7RyfzP4fLxf_LWljBGVtzE8e1PxlqFX8YjPCSuk07M_bcV1pHHhh7JNol1WZIJOduzyIFNzaN2HbnHkz3kn23Da-bH4_ZT66HQcb0zvoniBnyhzhk6YzqVLq3USrkOdYRGYCCVvzE3RVukQ3ewiSvi6Ba2VC_Zhj1YKaGU4ay_4dhafQ-nnzw"
  );
  const [mode, setMode] = useState<"welcome" | "configure">("welcome");

  const handleContinue = () => {
    if (mode === "welcome") {
      setMode("configure");
    } else {
      onComplete({
        name: name.trim() || "Guest",
        email: email.trim() || "user@timepilot.ai",
        avatarUrl: selectedAvatar,
        isOnboarded: true,
      });
    }
  };

  const handleGoogleMockLogin = () => {
    setName("Vinothini");
    setEmail("vinothini0714@gmail.com");
    setSelectedAvatar("https://lh3.googleusercontent.com/aida-public/AB6AXuAlUQQGQx5XIYgPmJrz2Am4NZVPeflfBEwOFhY4ucRD4qyAKsTpyHKFwxfcqagdKXjbVNCKrnCxK6I6aRm3fMjFvFvN3AsoriJ9SWaL_mmw5P3YCu9BsJ8PR6vk0n4TK46L-yYvYgrhpiDQ3ug-v3wFPIiQc0o2Yo2GXHE9G2Q6NOfMSF9a40K-nhpq_05vePLz_vKVgSF5rWGoHQf4VAV6sizVvxu4hsfnT4TypbWw3yr3a3PWN2ER4gPARfaVWN69h6QPvUvmQPs");
    setMode("configure");
  };

  return (
    <div className="min-h-screen text-white antialiased flex flex-col justify-between selection:bg-[#bef264]/30 relative overflow-x-hidden bg-[#0a0a0a]">
      {/* Ambient Background Elements */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <div className="pulse-bg w-[500px] h-[500px] absolute bg-[#bef264]/5 top-[-10%] left-[-10%] blur-[100px] rounded-full"></div>
        <div className="pulse-bg w-[400px] h-[400px] absolute bg-white/5 bottom-[-5%] right-[-5%] blur-[100px] rounded-full"></div>
      </div>

      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 h-16 bg-[#0a0a0a]/80 backdrop-blur-[20px] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#bef264] font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
            explore
          </span>
          <span className="font-bold tracking-tighter text-white uppercase text-lg">TimePilot</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-white/44 tracking-widest uppercase">
          <HelpCircle className="w-4 h-4 text-[#bef264]" />
          <span>HELP CENTER</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 pt-24 pb-12 relative z-10 max-w-lg mx-auto w-full">
        {mode === "welcome" ? (
          <div className="flex flex-col items-center text-center animate-in fade-in duration-500 w-full">
            {/* Center Abstract Visual (Geometric Focus/Flow) */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Geometric Flow Visual (Simulated with CSS) */}
                <div className="w-48 h-48 border border-[#bef264]/10 rounded-full animate-[spin_25s_linear_infinite]" />
                <div className="absolute w-36 h-36 border-2 border-white/5 rounded-2xl rotate-45 animate-[spin_18s_linear_infinite_reverse]" />
                <div className="absolute w-24 h-24 border border-[#bef264]/20 border-dashed rounded-full" />
                <div className="absolute w-16 h-16 bg-[#bef264]/5 blur-lg rounded-full" />
              </div>

              {/* Theme Illustration */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_cc2HXdsHikzNBc6O89UeaPH4_RBZsnayTBkWkJyDVguxZDLyX6jPPFMx_i8vhCeeCqfjGtJayALBWmcNYXNqxYi9Ivjz-hR9f1tT0kcvP2tEQblGZVPqraiO-HGnMjxciNSQ5GcdwE_fS994IZGmrHdssIS-3MrDXhxvMOsYcEJAs5ChsTt3pCPb2mHUMMTgEd_o2LYF2FvUu5q1-kFhGWUtagkjK54VVkztCGhHFbUZ6kAAgKW_ovN2sfmuwNu7SSAoKKwRZZc"
                alt="TimePilot Core"
                className="w-40 h-40 object-contain relative z-10 select-none pointer-events-none grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>

            {/* Typography Heading & Subtext */}
            <h1 className="text-4xl sm:text-5xl font-black font-sans uppercase tracking-tighter leading-[0.95] text-white mb-4 px-2">
              TAKE CONTROL<br/>
              <span className="artistic-stroke block text-[#bef264]" style={{ WebkitTextStroke: "1px #bef264" }}>PRODUCTIVELY</span>
            </h1>
            <p className="text-sm text-white/50 mb-10 max-w-sm px-6 font-sans leading-relaxed">
              Your dashboard to organize your work, track deep focus sessions, and manage daily tasks.
            </p>

            {/* Login Options buttons */}
            <div className="space-y-4 w-full">
              <button
                onClick={handleGoogleMockLogin}
                className="w-full bg-[#111111] border border-white/10 hover:bg-[#1a1a1a] transition-all active:scale-[0.98] h-14 rounded-xl flex items-center justify-center gap-3 group px-4 cursor-pointer focus:outline-none"
              >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path d="M12 5.04c1.94 0 3.51.68 4.75 1.83l3.51-3.51C18.17 1.35 15.3 0 12 0 7.31 0 3.32 2.67 1.34 6.6l4.23 3.28C6.54 7.04 9.04 5.04 12 5.04z" fill="#EA4335" />
                  <path d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.8 2.95c2.22-2.05 3.62-5.07 3.62-8.77z" fill="#4285F4" />
                  <path d="M5.57 14.12c-.24-.72-.37-1.49-.37-2.3c0-.81.13-1.58.37-2.3L1.34 6.6C.49 8.3.01 10.15.01 12s.48 3.7 1.33 5.4l4.23-3.28z" fill="#FBBC05" />
                  <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.8-2.95c-1.08.75-2.45 1.18-4.13 1.18-3.17 0-5.85-2.15-6.81-5.04l-4.23 3.28C3.32 21.33 7.31 24 12 24z" fill="#34A853" />
                </svg>
                <span className="text-white font-sans font-medium text-sm">Continue with Google</span>
              </button>

              <button
                onClick={handleContinue}
                className="w-full bg-[#bef264] hover:bg-[#bef264]/90 transition-all text-black active:scale-[0.98] h-14 rounded-xl flex items-center justify-center gap-3 font-sans font-black text-sm tracking-widest uppercase relative group overflow-hidden cursor-pointer focus:outline-none"
              >
                <Mail className="w-5 h-5 text-black" />
                <span>Continue with Email</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full glass-card p-6 border border-white/10 shadow-2xl animate-in slide-in-from-bottom-6 duration-500">
            <h2 className="text-xl font-bold text-white font-sans mb-1 flex items-center gap-2">
              <User className="w-5 h-5 text-[#bef264]" />
              Set Up Your Profile
            </h2>
            <p className="text-xs text-white/45 mb-6">Set up your profile details to customize your experience.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#bef264] mb-2 font-bold">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Vinothini"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#bef264] transition-all font-sans placeholder:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#bef264] mb-2 font-bold">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. vinothini0714@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-950/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#bef264] transition-all font-sans placeholder:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#bef264] mb-3 font-bold">
                  Select Profile Picture
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  {/* Active Profile Avatar */}
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#bef264]">
                    <img src={selectedAvatar} alt="Profile avatar" className="w-full h-full object-cover grayscale" />
                  </div>

                  {/* Preset Avatar choice list */}
                  <div className="flex-1 grid grid-cols-5 gap-2">
                    <button
                      onClick={() =>
                        setSelectedAvatar(
                          "https://lh3.googleusercontent.com/aida-public/AB6AXuBWob2iAn6uVB-O3Xlz7SEpWgLKPpfltXt403ZVaO1eVMmXqyNQnMI5mgnRRSK9sVT7B542k8SH0wz2qzm85FNP2o7RyfzP4fLxf_LWljBGVtzE8e1PxlqFX8YjPCSuk07M_bcV1pHHhh7JNol1WZIJOduzyIFNzaN2HbnHkz3kn23Da-bH4_ZT66HQcb0zvoniBnyhzhk6YzqVLq3USrkOdYRGYCCVvzE3RVukQ3ewiSvi6Ba2VC_Zhj1YKaGU4ay_4dhafQ-nnzw"
                        )
                      }
                      className={`w-9 h-9 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        selectedAvatar.includes("aida-public/AB6AXuBW") ? "border-[#bef264] scale-105" : "border-transparent opacity-60 grayscale"
                      }`}
                    >
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWob2iAn6uVB-O3Xlz7SEpWgLKPpfltXt403ZVaO1eVMmXqyNQnMI5mgnRRSK9sVT7B542k8SH0wz2qzm85FNP2o7RyfzP4fLxf_LWljBGVtzE8e1PxlqFX8YjPCSuk07M_bcV1pHHhh7JNol1WZIJOduzyIFNzaN2HbnHkz3kn23Da-bH4_ZT66HQcb0zvoniBnyhzhk6YzqVLq3USrkOdYRGYCCVvzE3RVukQ3ewiSvi6Ba2VC_Zhj1YKaGU4ay_4dhafQ-nnzw"
                        alt="Profile Portrait"
                        className="w-full h-full object-cover"
                      />
                    </button>

                    {AVATAR_PRESETS.map((url, index) => {
                      const isSelected = selectedAvatar === url;
                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedAvatar(url)}
                          className={`w-9 h-9 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                            isSelected ? "border-[#bef264] scale-105" : "border-transparent opacity-60 grayscale hover:opacity-100"
                          }`}
                        >
                          <img src={url} alt={`Avatar preset ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full mt-6 py-3.5 bg-[#bef264] text-black font-sans text-xs font-black uppercase tracking-widest rounded-xl hover:bg-[#bef264]/90 transition-all active:scale-[0.98] cursor-pointer"
              >
                START YOUR FOCUS SESSION
              </button>
            </div>
          </div>
        )}

        {/* Secondary Trust indicators info */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[9px] text-white/30 uppercase tracking-widest">
            <div className="h-[1px] w-6 bg-white/10" />
            <span>Trusted by 50,000+ professionals</span>
            <div className="h-[1px] w-6 bg-white/10" />
          </div>
          <p className="font-mono text-[10px] text-white/40">
            Start organizing your day, avoiding distractions, and hitting your goals.
          </p>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="w-full py-6 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 bg-zinc-950/20 text-[10px] font-mono tracking-widest text-white/30 mt-auto uppercase">
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[#bef264] transition-all">Privacy Policy</a>
          <a href="#" className="hover:text-[#bef264] transition-all">Terms of Service</a>
          <a href="#" className="hover:text-[#bef264] transition-all">Contact Us</a>
        </div>
        <div>
          © 2026 TimePilot Systems. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
