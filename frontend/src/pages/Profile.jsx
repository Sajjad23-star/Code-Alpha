import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { UserPlus, UserMinus, Calendar, MapPin, Link as LinkIcon, Edit3 } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const Profile = () => {
    const { username } = useParams();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);
    const [followersCount, setFollowersCount] = useState(0);
    const [isTogglingFollow, setIsTogglingFollow] = useState(false);

    const fetchProfileData = async () => {
        setLoading(true);
        try {
            const [profileRes, postsRes] = await Promise.all([
                api.get(`/users/profile/${username}/`),
                api.get(`/posts/?username=${username}`)
            ]);

            const profileData = profileRes.data;
            setProfile(profileData);
            setPosts(postsRes.data.results || postsRes.data);
            setFollowersCount(profileData.followers_count);

            // In a more robust API, this would be a field like 'is_following'
            // For now, we'll check if the current user's ID is in the followers if available,
            // or just rely on the toggle response for state.
            // Since we don't have the full followers list here, we'll assume the API 
            // should ideally provide this. Let's set it based on a follow check if needed.
        } catch (err) {
            console.error('Failed to fetch profile', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfileData();
    }, [username]);

    const handleFollowToggle = async () => {
        if (isTogglingFollow) return;
        setIsTogglingFollow(true);
        try {
            const response = await api.post(`/follows/toggle/${username}/`);
            setIsFollowing(response.data.followed);
            setFollowersCount(response.data.followers_count);
        } catch (err) {
            console.error('Follow toggle failed', err);
        } finally {
            setIsTogglingFollow(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center p-20">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 border-t-2 border-t-transparent"></div>
            </div>
        );
    }

    if (!profile) return (
        <div className="text-center p-20 glass rounded-3xl mx-4 mt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">User not found</h2>
            <p className="text-slate-500">The profile you're looking for doesn't exist.</p>
        </div>
    );

    const isOwnProfile = currentUser?.username === username;

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            {/* Header Card */}
            <div className="glass rounded-[2rem] overflow-hidden mb-8 shadow-xl border border-white/20 bg-white/40 backdrop-blur-xl">
                <div className="h-48 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 relative">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
                </div>
                <div className="px-8 pb-8">
                    <div className="flex justify-between items-end -mt-16 mb-6">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-[2rem] bg-white p-1.5 shadow-2xl rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                                <div className="w-full h-full rounded-[1.6rem] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-bold text-4xl text-slate-400 border border-slate-100 overflow-hidden shadow-inner">
                                    {profile.profile_picture ? (
                                        <img src={profile.profile_picture} alt={profile.username} className="w-full h-full object-cover" />
                                    ) : (
                                        profile.username[0].toUpperCase()
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mb-2">
                            {!isOwnProfile && (
                                <button
                                    onClick={handleFollowToggle}
                                    disabled={isTogglingFollow}
                                    className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold transition-all duration-300 shadow-lg ${isFollowing
                                        ? 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:shadow-red-100 border border-slate-200 hover:border-red-100'
                                        : 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700 hover:scale-105 active:scale-95'
                                        }`}
                                >
                                    {isFollowing ? (
                                        <>
                                            <UserMinus size={20} />
                                            <span>Unfollow</span>
                                        </>
                                    ) : (
                                        <>
                                            <UserPlus size={20} />
                                            <span>Follow</span>
                                        </>
                                    )}
                                </button>
                            )}
                            {isOwnProfile && (
                                <button className="flex items-center gap-2 px-8 py-3 bg-white/80 text-slate-700 rounded-2xl font-bold hover:bg-white transition-all duration-300 border border-slate-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95">
                                    <Edit3 size={20} />
                                    <span>Edit Profile</span>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="text-3xl font-black text-slate-800 tracking-tight">{profile.username}</h2>
                            {profile.is_verified && <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px]">✓</div>}
                        </div>
                        <p className="text-blue-600 font-medium">@{profile.username}</p>
                    </div>

                    <p className="text-slate-600 mb-8 leading-relaxed max-w-2xl text-lg">
                        {profile.bio || "No bio yet. This user is keeping it mysterious."}
                    </p>

                    <div className="flex flex-wrap gap-8 items-center border-t border-slate-100 pt-6">
                        <div className="flex items-center gap-2 text-slate-400 font-medium">
                            <Calendar size={18} className="text-blue-400" />
                            <span>Joined {new Date(profile.date_joined || Date.now()).toLocaleDateString([], { month: 'long', year: 'numeric' })}</span>
                        </div>
                        <div className="flex gap-8">
                            <button className="group flex flex-col items-start translate-y-0 hover:translate-y-[-2px] transition-transform">
                                <span className="text-xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{followersCount}</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Followers</span>
                            </button>
                            <button className="group flex flex-col items-start translate-y-0 hover:translate-y-[-2px] transition-transform">
                                <span className="text-xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{profile.following_count}</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Following</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Profile Posts */}
            <div className="space-y-6">
                <div className="flex items-center justify-between mb-2 px-1">
                    <h3 className="text-2xl font-black text-slate-800">Posts</h3>
                    <div className="h-1 flex-1 mx-4 bg-slate-100 rounded-full"></div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{posts.length} Total</span>
                </div>

                {posts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {posts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 glass rounded-[2rem] border border-dashed border-slate-200">
                        <p className="text-slate-400 font-medium">This user hasn't posted anything yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;
