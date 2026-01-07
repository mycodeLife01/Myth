import React from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate register -> workspace
    navigate('/workspace');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased overflow-x-hidden min-h-screen flex flex-col relative text-[#0d121b] dark:text-white transition-colors duration-300">
      {/* Background Blobs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] animate-blob delay-2000 mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-[120px] animate-blob delay-4000 mix-blend-multiply dark:mix-blend-screen"></div>
      </div>

      <header className="relative z-10 w-full px-6 py-5 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 select-none cursor-pointer" onClick={() => navigate('/')}>
            <h2 className="text-xl font-bold tracking-tight text-[#0d121b] dark:text-white">Myth</h2>
        </div>
        <div className="flex items-center gap-3 md:gap-4">
            <button 
                onClick={() => navigate('/')}
                className="px-5 py-2.5 bg-transparent hover:bg-slate-200/50 text-slate-900 dark:text-white text-sm font-bold rounded-lg transition-all duration-200"
            >
                Back to Home
            </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 w-full max-w-[1200px] mx-auto">
        <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/50 dark:border-slate-800 rounded-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)] p-8 md:p-10 animate-fade-in-up">
            <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Create an account</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Enter your details to get started with Myth</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="email">Email</label>
                    <input 
                        className="block w-full rounded-xl border-slate-200 bg-white/50 dark:bg-slate-800/50 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-black focus:ring-black dark:focus:border-white dark:focus:ring-white dark:border-slate-700 transition-all shadow-sm"
                        id="email" name="email" placeholder="name@company.com" type="email" required
                    />
                </div>
                <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="password">Password</label>
                    <input 
                        className="block w-full rounded-xl border-slate-200 bg-white/50 dark:bg-slate-800/50 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-black focus:ring-black dark:focus:border-white dark:focus:ring-white dark:border-slate-700 transition-all shadow-sm"
                        id="password" name="password" placeholder="••••••••" type="password" required
                    />
                </div>
                <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="confirm_password">Confirm Password</label>
                    <input 
                        className="block w-full rounded-xl border-slate-200 bg-white/50 dark:bg-slate-800/50 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-black focus:ring-black dark:focus:border-white dark:focus:ring-white dark:border-slate-700 transition-all shadow-sm"
                        id="confirm_password" name="confirm_password" placeholder="••••••••" type="password" required
                    />
                </div>
                <div className="pt-2">
                    <button 
                        className="group flex w-full items-center justify-center gap-2 h-12 bg-black hover:bg-gray-800 text-white text-base font-bold rounded-xl transition-all shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/25 active:scale-[0.98]"
                        type="submit"
                    >
                        <span>Register</span>
                        <span className="material-symbols-outlined text-[18px]">person_add</span>
                    </button>
                </div>
            </form>
            <div className="mt-8 text-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Already have an account?
                    <button 
                        onClick={() => navigate('/signin')}
                        className="ml-1 font-bold text-black dark:text-white hover:underline decoration-2 underline-offset-4"
                    >
                        Sign In
                    </button>
                </p>
            </div>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;