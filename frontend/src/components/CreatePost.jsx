import { useState, useRef } from 'react';
import { Send, Image as ImageIcon, X } from 'lucide-react';
import api from '../services/api';

const CreatePost = ({ onPostCreated }) => {
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim() && !image) return;

        setLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('content', content);
        if (image) {
            formData.append('image', image);
        }

        try {
            const response = await api.post('/posts/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setContent('');
            removeImage();
            if (onPostCreated) onPostCreated(response.data);
        } catch (err) {
            setError('Failed to create post. Please try again.');
            console.error('Post creation failed', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass rounded-3xl p-6 shadow-sm border border-white/20 bg-white/40 backdrop-blur-md">
            <form onSubmit={handleSubmit}>
                <textarea
                    className="w-full bg-transparent border-none focus:ring-0 text-slate-700 placeholder-slate-400 resize-none text-lg min-h-[100px] mb-2"
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    disabled={loading}
                />

                {imagePreview && (
                    <div className="relative mb-4 inline-block group">
                        <img
                            src={imagePreview}
                            alt="Preview"
                            className="max-h-64 rounded-2xl border border-white/40 shadow-sm object-cover"
                        />
                        <button
                            type="button"
                            onClick={removeImage}
                            className="absolute top-2 right-2 p-1.5 bg-slate-900/50 text-white rounded-full hover:bg-red-500 transition-all backdrop-blur-sm"
                        >
                            <X size={16} />
                        </button>
                    </div>
                )}

                {error && <p className="text-red-500 text-sm mb-3 font-medium bg-red-50 p-2 rounded-xl border border-red-100">{error}</p>}

                <div className="flex justify-between items-center pt-4 border-t border-slate-200/50">
                    <div className="flex gap-2">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                        />
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="p-2.5 text-slate-500 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all border border-transparent hover:border-blue-100"
                            title="Add Image"
                            disabled={loading}
                        >
                            <ImageIcon size={22} />
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || (!content.trim() && !image)}
                        className="btn-primary flex items-center gap-2 px-8 py-2.5 rounded-2xl shadow-lg shadow-blue-200 disabled:opacity-50 disabled:shadow-none hover:translate-y-[-2px] active:translate-y-[0px] transition-all"
                    >
                        {loading ? 'Posting...' : (
                            <>
                                <span className="font-bold">Post</span>
                                <Send size={18} />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreatePost;
