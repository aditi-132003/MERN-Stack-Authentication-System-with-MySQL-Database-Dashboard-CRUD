import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, Phone } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { register } = useContext(AuthContext);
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
            await register(formData.name, formData.email, formData.phone, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative z-10 py-12">
            <div className="card card-glow w-full max-w-md animate-slide-up border-white/80">
                <div className="text-center mb-10 mt-2">
                    <div className="bg-gradient-to-tr from-sky-400 to-violet-500 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-sky-500/30 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                        <UserPlus className="w-10 h-10 text-white transform rotate-3 hover:rotate-0 transition-transform duration-300" />
                    </div>
                    <h2 className="text-4xl font-display font-extrabold mb-3 text-slate-800">Create Account</h2>
                    <p className="text-slate-500 font-bold tracking-wide">Join the magic today.</p>
                </div>

                {error && (
                    <div className="bg-red-50 border-[1.5px] border-red-200 text-red-600 px-5 py-4 rounded-2xl mb-8 flex items-center gap-3 animate-fade-in shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                        <span className="font-bold">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-extrabold tracking-widest text-slate-700 uppercase mb-2">Full Name</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-violet-600 text-slate-400">
                                <User className="h-5 w-5" />
                            </div>
                            <input
                                name="name"
                                type="text"
                                required
                                className="input-field pl-12"
                                placeholder="John Doe"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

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
                                placeholder="you@example.com"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-extrabold tracking-widest text-slate-700 uppercase mb-2">Phone Number</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-violet-600 text-slate-400">
                                <Phone className="h-5 w-5" />
                            </div>
                            <input
                                name="phone"
                                type="tel"
                                className="input-field pl-12"
                                placeholder="+1 234 567 8900"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-extrabold tracking-widest text-slate-700 uppercase mb-2">Password</label>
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
                                Creating...
                            </span>
                        ) : 'Sign Up ✨'}
                    </button>
                </form>

                <p className="text-center mt-10 text-sm text-slate-500 font-bold">
                    Already have an account?{' '}
                    <Link to="/login" className="text-violet-600 hover:text-violet-500 transition-colors">
                        Sign in here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
