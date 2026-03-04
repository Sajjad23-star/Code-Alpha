import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post: initialPost }) => {
    const [post, setPost] = useState(initialPost);
    const { user } = useAuth();
    const [isLiking, setIsLiking] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [isSubmittingComment, setIsSubmittingComment] = useState(false);
    const [loadingComments, setLoadingComments] = useState(false);

    const handleLike = async () => {
        if (!user || isLiking) return;
        setIsLiking(true);

        const wasLiked = post.is_liked;
        setPost({
            ...post,
            is_liked: !wasLiked,
            likes_count: wasLiked ? post.likes_count - 1 : post.likes_count + 1
        });

        try {
            const response = await api.post(`/likes/toggle/${post.id}/`);
            setPost({
                ...post,
                is_liked: response.data.liked,
                likes_count: response.data.likes_count
            });
        } catch (err) {
            setPost(post);
            console.error('Like failed', err);
        } finally {
            setIsLiking(false);
        }
    };

    const fetchComments = async () => {
        if (!showComments) {
            setLoadingComments(true);
            try {
                const response = await api.get(`/comments/?post_id=${post.id}`);
                setComments(response.data.results || response.data);
            } catch (err) {
                console.error('Failed to fetch comments', err);
            } finally {
                setLoadingComments(false);
            }
        }
        setShowComments(!showComments);
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || isSubmittingComment) return;

        setIsSubmittingComment(true);
        try {
            const response = await api.post('/comments/', {
                post: post.id,
                content: newComment
            });
            setComments([...comments, response.data]);
            setNewComment('');
            setPost({
                ...post,
                comments_count: post.comments_count + 1
            });
        } catch (err) {
            console.error('Comment submission failed', err);
        } finally {
            setIsSubmittingComment(false);
        }
    };

    const formattedDate = new Date(post.created_at).toLocaleDateString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="glass rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-white/20 bg-white/40 backdrop-blur-md group">
            {/* Post Header */}
            <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center font-bold text-blue-600 border border-white/40 shadow-sm overflow-hidden group-hover:scale-105 transition-transform">
                        {post.author.profile_picture ? (
                            <img src={post.author.profile_picture} alt={post.author.username} className="w-full h-full object-cover" />
                        ) : (
                            post.author.username[0].toUpperCase()
                        )}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 leading-none hover:text-blue-600 cursor-pointer transition-colors">{post.author.username}</h4>
                        <span className="text-xs font-medium text-slate-400">{formattedDate}</span>
                    </div>
                </div>
                <button className="text-slate-300 hover:text-slate-600 p-2 hover:bg-slate-100/50 rounded-xl transition-all">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Post Content */}
            <p className="text-slate-700 leading-relaxed mb-5 whitespace-pre-wrap text-[15px]">
                {post.content}
            </p>

            {post.image && (
                <div className="rounded-2xl overflow-hidden mb-5 border border-white/40 shadow-inner bg-slate-100 group-hover:shadow-md transition-shadow">
                    <img src={post.image} alt="Post content" className="w-full h-auto max-h-[500px] object-cover" />
                </div>
            )}

            {/* Post Actions */}
            <div className="flex items-center gap-6 pt-4 border-t border-slate-200/50">
                <button
                    onClick={handleLike}
                    disabled={!user}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all ${post.is_liked 
                        ? 'bg-red-50 text-red-500 font-bold' 
                        : 'text-slate-500 hover:bg-slate-100/50 hover:text-red-500'
                    }`}
                >
                    <Heart size={21} fill={post.is_liked ? 'currentColor' : 'none'} className={isLiking ? 'scale-125' : ''} />
                    <span className="text-sm">{post.likes_count}</span>
                </button>

                <button 
                    onClick={fetchComments}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all ${showComments 
                        ? 'bg-blue-50 text-blue-600 font-bold' 
                        : 'text-slate-500 hover:bg-slate-100/50 hover:text-blue-500'
                    }`}
                >
                    <MessageCircle size={21} />
                    <span className="text-sm">{post.comments_count}</span>
                </button>

                <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-slate-500 hover:bg-slate-100/50 hover:text-green-500 transition-all ml-auto">
                    <Share2 size={21} />
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="mt-5 space-y-4 pt-5 border-t border-slate-200/50 animate-in fade-in slide-in-from-top-2 duration-300">
                    {loadingComments ? (
                        <div className="flex justify-center py-4">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <>
                            {comments.length > 0 ? (
                                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {comments.map((comment) => (
                                        <div key={comment.id} className="flex gap-3 items-start group/comment">
                                            <div className="w-8 h-8 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-400 border border-white">
                                                {comment.author.profile_picture ? (
                                                    <img src={comment.author.profile_picture} alt="" className="w-full h-full object-cover rounded-xl" />
                                                ) : (
                                                    comment.author.username[0].toUpperCase()
                                                )}
                                            </div>
                                            <div className="flex-1 bg-slate-50/80 p-3 rounded-2xl rounded-tl-none border border-slate-100/50">
                                                <div className="flex justify-between items-center mb-1">
                                                    <span className="text-xs font-bold text-slate-800">{comment.author.username}</span>
                                                    <span className="text-[10px] text-slate-400">{new Date(comment.created_at).toLocaleDateString()}</span>
                                                </div>
                                                <p className="text-sm text-slate-600 leading-snug">{comment.content}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center text-sm text-slate-400 py-2">No comments yet. Start the conversation!</p>
                            )}

                            {user && (
                                <form onSubmit={handleCommentSubmit} className="flex gap-2 items-center mt-2 p-1.5 bg-slate-50/50 rounded-2xl border border-slate-100 focus-within:border-blue-200 focus-within:ring-2 focus-within:ring-blue-100/20 transition-all">
                                    <input
                                        type="text"
                                        placeholder="Add a comment..."
                                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-1.5 px-3"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        disabled={isSubmittingComment}
                                    />
                                    <button
                                        type="submit"
                                        disabled={!newComment.trim() || isSubmittingComment}
                                        className="p-2 text-blue-600 hover:bg-blue-100 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 transition-all rounded-xl"
                                    >
                                        <Send size={18} />
                                    </button>
                                </form>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default PostCard;
