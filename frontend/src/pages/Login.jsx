import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogIn, Mail, Lock } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('color-blobs', 'color-blobs-2');
        return () => document.body.classList.remove('color-blobs', 'color-blobs-2');
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        try {
            await login(formData.email, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
            <div className="card card-glow w-full max-w-md animate-slide-up border-white/80 pb-10">
                <div className="text-center mb-10 mt-4">
                    <div className="bg-gradient-to-tr from-violet-500 to-fuchsia-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-fuchsia-500/30 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                        <LogIn className="w-10 h-10 text-white transform -rotate-3 hover:rotate-0 transition-transform duration-300" />
                    </div>
                    <h2 className="text-4xl font-display font-extrabold mb-3 text-slate-800">Welcome Back</h2>
                    <p className="text-slate-500 font-bold tracking-wide">Sign in to your account</p>
                </div>

                {error && (
                    <div className="bg-red-50 border-[1.5px] border-red-200 text-red-600 px-5 py-4 rounded-2xl mb-8 flex items-center gap-3 animate-fade-in shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                        <span className="font-bold">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-extrabold tracking-widest text-slate-700 uppercase mb-2">Email Address</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-violet-600 text-slate-400">
                                <Mail className="h-5 w-5" />
                            </div>
                            <input
                                name="email"
                                type="email"
                                required
                                className="input-field pl-12"
                                placeholder="name@example.com"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-sm font-extrabold tracking-widest text-slate-700 uppercase">Password</label>
                            <Link to="/forgot-password" className="text-sm text-fuchsia-600 hover:text-fuchsia-500 font-bold transition-colors">
                                Forgot?
                            </Link>
                        </div>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-violet-600 text-slate-400">
                                <Lock className="h-5 w-5" />
                            </div>
                            <input
                                name="password"
                                type="password"
                                required
                                className="input-field pl-12"
                                placeholder="••••••••"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary w-full mt-10 text-lg"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Signing in...
                            </span>
                        ) : 'Sign In ✨'}
                    </button>
                </form>

                <p className="text-center mt-10 text-sm text-slate-500 font-bold">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-violet-600 hover:text-violet-500 transition-colors">
                        Sign up here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
