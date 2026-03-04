import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, User as UserIcon, LogOut, Bell, Search, PlusSquare } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 glass border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                    Socially
                </Link>

                {user && (
                    <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl">
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent pl-9 pr-4 py-1.5 text-sm outline-none w-64 focus:w-80 transition-all rounded-lg"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-2 md:gap-4">
                    {user ? (
                        <>
                            <Link to="/" title="Home" className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                                <Home size={24} />
                            </Link>
                            <button title="Notifications" className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
                                <Bell size={24} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            </button>
                            <Link to={`/profile/${user.username}`} title="Profile" className="flex items-center gap-2 p-1 pl-1 pr-3 hover:bg-slate-100 rounded-full transition-colors border border-transparent hover:border-slate-200">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs shadow-sm">
                                    {user.profile_picture ? (
                                        <img src={user.profile_picture} alt={user.username} className="w-full h-full object-cover rounded-full" />
                                    ) : (
                                        user.username[0].toUpperCase()
                                    )}
                                </div>
                                <span className="text-sm font-semibold text-slate-700 hidden sm:inline">{user.username}</span>
                            </Link>
                            <button
                                onClick={logout}
                                title="Logout"
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            >
                                <LogOut size={22} />
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-3">
                            <Link to="/login" className="px-4 py-2 text-slate-600 font-semibold hover:text-blue-600 transition-colors">
                                Log In
                            </Link>
                            <Link to="/register" className="btn-primary">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Nav */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-slate-200 h-16 flex items-center justify-around px-4 z-50">
                <Link to="/" className="text-slate-600"><Home size={26} /></Link>
                <button className="text-slate-600"><Search size={26} /></button>
                <button className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200 -mt-8 border-4 border-slate-50"><PlusSquare size={28} /></button>
                <button className="text-slate-600"><Bell size={26} /></button>
                {user && <Link to={`/profile/${user.username}`} className="text-slate-600"><UserIcon size={26} /></Link>}
            </div>
        </nav>
    );
};

export default Navbar;
