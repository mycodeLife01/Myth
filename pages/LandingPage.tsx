import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased overflow-x-hidden min-h-screen flex flex-col relative text-[#0d121b] dark:text-white transition-colors duration-300">
      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] animate-blob delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-[120px] animate-blob delay-4000 mix-blend-multiply dark:mix-blend-screen"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 w-full px-6 py-5 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 select-none cursor-pointer">
            <h2 className="text-xl font-bold tracking-tight text-[#0d121b] dark:text-white">Myth</h2>
        </div>
        <div className="flex items-center gap-3 md:gap-4">
            <button 
                onClick={() => navigate('/signin')}
                className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
            >
                Sign In
            </button>
            <button 
                onClick={() => navigate('/register')}
                className="px-5 py-2.5 bg-black hover:bg-gray-800 active:scale-95 text-white text-sm font-bold rounded-lg transition-all duration-200 shadow-md shadow-black/20"
            >
                Register
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 w-full max-w-[1200px] mx-auto text-center">
        <div className="flex flex-col items-center gap-8 max-w-4xl animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1]">
                Know <span className="text-gradient">whatever</span><br />you want
            </h1>
            <h2 className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl font-normal leading-relaxed">
                Empowered by our greatest model to be your best assistant. Instant answers, deep context, limitless
                knowledge.
            </h2>
            <div className="flex justify-center mt-6 w-full sm:w-auto">
                <button 
                    onClick={() => navigate('/register')}
                    className="group flex items-center justify-center gap-2 h-14 px-8 bg-black hover:bg-gray-800 text-white text-lg font-bold rounded-xl transition-all shadow-lg shadow-black/25 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-0.5 w-full sm:w-auto"
                >
                    <span>Get Started</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform text-[20px]">arrow_forward</span>
                </button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;