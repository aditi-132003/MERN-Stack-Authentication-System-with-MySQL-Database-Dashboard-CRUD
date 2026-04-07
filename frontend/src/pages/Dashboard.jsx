import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Plus, Edit2, Trash2, CheckCircle2, Clock, ListTodo, Activity, Crown } from 'lucide-react';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, completed: 0 });
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ id: null, title: '', description: '', status: 'pending' });

    useEffect(() => {
        fetchData();
        // Add animated background blobs to body when Dashboard mounts
        document.body.classList.add('color-blobs', 'color-blobs-2');
        return () => document.body.classList.remove('color-blobs', 'color-blobs-2');
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, itemsRes] = await Promise.all([
                api.get('/items/stats/dashboard'),
                api.get('/items')
            ]);
            setStats(statsRes.data);
            setItems(itemsRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setFormData({ id: item.id, title: item.title, description: item.description, status: item.status });
        } else {
            setFormData({ id: null, title: '', description: '', status: 'pending' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (formData.id) {
                await api.put(`/items/${formData.id}`, formData);
            } else {
                await api.post('/items', formData);
            }
            await fetchData();
            setIsModalOpen(false);
        } catch (error) {
            console.error('Error saving item', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await api.delete(`/items/${id}`);
                await fetchData();
            } catch (error) {
                console.error('Error deleting item', error);
            }
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.put(`/items/${id}`, { status: newStatus });
            await fetchData();
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-white border-t-primary-500 rounded-full animate-spin drop-shadow-xl"></div>
            </div>
        );
    }

    const statCards = [
        { title: 'Total Elements', value: stats.total, icon: ListTodo, color: 'text-violet-500', bg: 'bg-violet-100', outline: 'ring-violet-200' },
        { title: 'Active', value: stats.active, icon: Activity, color: 'text-sky-500', bg: 'bg-sky-100', outline: 'ring-sky-200' },
        { title: 'Pending', value: stats.pending, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-100', outline: 'ring-amber-200' },
        { title: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-100', outline: 'ring-emerald-200' },
    ];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'active': return 'text-sky-700 bg-sky-100 ring-sky-300';
            case 'pending': return 'text-amber-700 bg-amber-100 ring-amber-300';
            case 'completed': return 'text-emerald-700 bg-emerald-100 ring-emerald-300';
            default: return 'text-slate-600 bg-slate-100 ring-slate-300';
        }
    };

    return (
        <div className="min-h-screen flex flex-col relative z-10 font-sans">
            
            {/* Playful Floating Navbar */}
            <nav className="w-full px-4 sm:px-8 pt-6 pb-2 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto h-20 card card-glow rounded-[2rem] flex items-center justify-between px-6 md:px-10 py-0 shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-white/80">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/30 transform -rotate-6">
                            <Crown className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-display font-extrabold text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-700 to-fuchsia-600">MagicBoard</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-sm font-bold text-slate-800">{user?.name}</span>
                        </div>
                        <div className="h-10 w-px bg-slate-200/60 hidden sm:block"></div>
                        <button 
                            onClick={logout} 
                            className="text-sm font-bold text-slate-500 hover:text-pink-600 transition-colors flex items-center gap-2 group bg-white/50 px-4 py-2 rounded-xl hover:bg-white/80"
                        >
                            <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Log Out
                        </button>
                    </div>
                </div>
            </nav>

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12 relative">
                
                {/* Header Section */}
                <div className="mb-10 pl-2">
                    <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-800 mb-3 drop-shadow-sm">Welcome back, {user?.name.split(' ')[0]}! ✨</h1>
                    <p className="text-slate-600 text-lg font-medium">Let's see what amazing things you have in your pipeline today.</p>
                </div>

                {/* Vibrant Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="card card-glow p-8 flex flex-col justify-between overflow-hidden group border-white/60">
                                <div className="flex flex-col gap-6 relative z-10">
                                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${stat.bg} ${stat.outline} ring-4 ring-inset shadow-inner transition-transform group-hover:scale-110 duration-500 group-hover:rotate-3`}>
                                        <Icon className={`w-8 h-8 ${stat.color}`} />
                                    </div>
                                    <div>
                                        <div className="text-5xl font-display font-extrabold text-slate-800 tracking-tight drop-shadow-sm">{stat.value}</div>
                                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-2">{stat.title}</h3>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Main Table Interface */}
                <div className="card p-0 overflow-hidden flex flex-col border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
                    <div className="p-8 border-b border-white/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white/40">
                        <div>
                            <h2 className="text-2xl font-display font-bold text-slate-800">Your Inventory</h2>
                            <p className="text-slate-500 mt-1 font-medium">Manage and organize all your colorful assets.</p>
                        </div>
                        <button onClick={() => handleOpenModal()} className="btn-primary flex items-center gap-2 whitespace-nowrap text-lg">
                            <Plus className="w-6 h-6 border-2 border-white rounded-full p-0.5" />
                            Create New Item
                        </button>
                    </div>

                    <div className="overflow-x-auto w-full bg-white/20">
                        <table className="w-full text-left border-collapse min-w-[700px]">
                            <thead>
                                <tr>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest bg-white/40 backdrop-blur-md">Item Title</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest bg-white/40 backdrop-blur-md">Details</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest bg-white/40 backdrop-blur-md w-48">Current Status</th>
                                    <th className="py-5 px-8 text-xs font-bold text-slate-400 uppercase tracking-widest text-right bg-white/40 backdrop-blur-md">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/40">
                                {items.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-24 text-center">
                                            <div className="flex flex-col items-center justify-center gap-4">
                                                <div className="w-20 h-20 bg-white/50 rounded-full flex items-center justify-center mb-2">
                                                    <ListTodo className="w-10 h-10 text-slate-400" />
                                                </div>
                                                <p className="text-slate-500 font-medium text-lg">Looks empty here. Create your first item!</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : items.map((item) => (
                                    <tr key={item.id} className="hover:bg-white/40 transition-colors group">
                                        <td className="py-6 px-8">
                                            <span className="font-bold text-slate-800 text-lg">{item.title}</span>
                                        </td>
                                        <td className="py-6 px-8">
                                            <p className="text-sm font-medium text-slate-500 max-w-[280px] truncate">{item.description || '—'}</p>
                                        </td>
                                        <td className="py-6 px-8">
                                            <select 
                                                value={item.status}
                                                onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                                className={`text-xs font-extrabold uppercase tracking-widest px-4 py-2 rounded-xl outline-none cursor-pointer appearance-none transition-all ring-2 ring-inset custom-select ${getStatusStyle(item.status)}`}
                                            >
                                                <option value="active" className="bg-white text-sky-700">ACTIVE</option>
                                                <option value="pending" className="bg-white text-amber-700">PENDING</option>
                                                <option value="completed" className="bg-white text-emerald-700">COMPLETED</option>
                                            </select>
                                        </td>
                                        <td className="py-6 px-8 text-right">
                                            <div className="flex justify-end gap-3 opacity-70 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => handleOpenModal(item)} 
                                                    className="p-2.5 text-violet-600 bg-violet-100 hover:bg-violet-200 rounded-xl transition-all hover:scale-110 hover:-translate-y-1 shadow-sm"
                                                    title="Edit Item"
                                                >
                                                    <Edit2 className="w-5 h-5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(item.id)} 
                                                    className="p-2.5 text-pink-600 bg-pink-100 hover:bg-pink-200 rounded-xl transition-all hover:scale-110 hover:-translate-y-1 shadow-sm"
                                                    title="Delete Item"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            {/* Vibrant Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-lg">
                    <div className="card border-white/80 p-0 w-full max-w-lg mb-[10vh] animate-slide-up shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                        <div className="px-8 py-6 bg-gradient-to-r from-violet-100 to-pink-100 border-b border-white/50">
                            <h2 className="text-2xl font-display font-extrabold text-slate-800">
                                {formData.id ? 'Edit Your Item' : 'Create Something New'}
                            </h2>
                            <p className="text-sm font-medium text-slate-600 mt-1">Make it awesome!</p>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6 bg-white/40">
                            <div>
                                <label className="block text-sm font-extrabold tracking-wider text-slate-700 uppercase mb-2">Item Title</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    value={formData.title}
                                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                                    placeholder="Enter a catchy title..."
                                />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-extrabold tracking-wider text-slate-700 uppercase mb-2">Description</label>
                                <textarea
                                    className="input-field min-h-[120px] resize-none"
                                    value={formData.description}
                                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                                    placeholder="What is this item all about?..."
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-extrabold tracking-wider text-slate-700 uppercase mb-2">Current Status</label>
                                <select
                                    className="input-field font-bold text-slate-600 cursor-pointer"
                                    value={formData.status}
                                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                                >
                                    <option value="pending">⏳ Pending</option>
                                    <option value="active">🚀 Active</option>
                                    <option value="completed">✅ Completed</option>
                                </select>
                            </div>

                            <div className="pt-6 mt-4 flex items-center justify-end gap-4">
                                <button 
                                    type="button" 
                                    onClick={() => setIsModalOpen(false)} 
                                    className="btn-secondary"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    className="btn-primary"
                                >
                                    {formData.id ? 'Update Item' : 'Create Item ✨'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
