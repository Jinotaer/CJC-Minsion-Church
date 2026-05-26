import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Reset Password" />

            <div className="min-h-screen flex items-center justify-center bg-[#f7f9fe] p-4 relative overflow-hidden">
                {/* Background Gradient Blobs */}
                <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-40">
                    <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-blue-200 rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-red-200 rounded-full blur-[100px]"></div>
                </div>

                <main className="w-full max-w-[480px] mx-auto z-10">
                    {/* Glass Card */}
                    <div className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl p-6 md:p-8 shadow-[0_10px_40px_rgba(10,36,114,0.08)] transition-all duration-500">
                        {/* Brand Identity */}
                        <div className="flex flex-col items-center text-center mb-6">
                            <div className="mb-3 animate-float">
                                <ApplicationLogo className="h-14 w-14 object-contain" />
                            </div>
                            <h1 className="text-base font-semibold text-[#00114a] mb-2">
                                Create New Password
                            </h1>
                            <div className="flex items-center gap-2 px-3 py-1 bg-zinc-100 rounded-full">
                                <Shield className="h-3 w-3 text-[#00114a]" />
                                <p className="text-[12px] font-semibold text-zinc-600 uppercase tracking-wider">
                                    Password Reset
                                </p>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={submit} className="space-y-4">
                            {/* Email Field */}
                            <div className="space-y-1.5">
                                <label htmlFor="email" className="block text-xs font-semibold text-zinc-600 px-1">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full pl-10 pr-3 py-3 bg-white/50 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-[#00114a] focus:ring-2 focus:ring-[#00114a]/10 transition-all placeholder:text-zinc-400"
                                        required
                                        autoComplete="username"
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-xs text-red-600 px-1">{errors.email}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-1.5">
                                <label htmlFor="password" className="block text-xs font-semibold text-zinc-600 px-1">
                                    New Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="w-full pl-10 pr-10 py-3 bg-white/50 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-[#00114a] focus:ring-2 focus:ring-[#00114a]/10 transition-all placeholder:text-zinc-400"
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                        autoFocus
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#00114a] transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-xs text-red-600 px-1">{errors.password}</p>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div className="space-y-1.5">
                                <label htmlFor="password_confirmation" className="block text-xs font-semibold text-zinc-600 px-1">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                    <input
                                        id="password_confirmation"
                                        type={showPasswordConfirmation ? 'text' : 'password'}
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className="w-full pl-10 pr-10 py-3 bg-white/50 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:border-[#00114a] focus:ring-2 focus:ring-[#00114a]/10 transition-all placeholder:text-zinc-400"
                                        placeholder="••••••••"
                                        required
                                        autoComplete="new-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#00114a] transition-colors"
                                    >
                                        {showPasswordConfirmation ? (
                                            <EyeOff className="h-4 w-4" />
                                        ) : (
                                            <Eye className="h-4 w-4" />
                                        )}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="text-xs text-red-600 px-1">{errors.password_confirmation}</p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-gradient-to-b from-[#00114a] to-[#000c36] text-white py-3 rounded-lg text-sm font-semibold shadow-lg flex items-center justify-center gap-2 mt-4 group hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,17,74,0.25)] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span>Reset Password</span>
                                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                        {/* Footer Help */}
                        <div className="mt-5 pt-4 border-t border-zinc-200/50 text-center">
                            <p className="text-[12px] text-zinc-500">
                                Need help? Contact the{' '}
                                <a href="#" className="text-[#00114a] font-semibold hover:underline">
                                    Church IT Ministry
                                </a>
                                .
                            </p>
                        </div>
                    </div>

                    {/* System Message */}
                    <div className="mt-3 text-center">
                        <p className="text-[12px] text-zinc-500 flex items-center justify-center gap-1.5">
                            <Shield className="h-3 w-3" />
                            Secure End-to-End Encrypted Session
                        </p>
                    </div>
                </main>
            </div>

            <style jsx>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </>
    );
}
