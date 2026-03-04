import React from 'react';

const CartDrawer = ({ isOpen, onClose, cart, onRemove }) => {
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[2500] transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>

            {/* Drawer */}
            <div className={`fixed top-0 right-0 w-full md:w-[480px] h-screen bg-white z-[3000] shadow-2xl transition-transform duration-700 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-[#FCFAF7]">
                    <h2 className="text-xl font-serif font-black tracking-tight text-gray-900">Your Selection</h2>
                    <button onClick={onClose} className="text-3xl font-light hover:text-accent-gold transition-colors">×</button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <p className="text-gray-400 font-light mb-6">Your bag is currently empty.</p>
                            <button
                                onClick={onClose}
                                className="text-xs font-bold uppercase tracking-widest border-b border-gray-900 pb-1"
                            >
                                Continue Browsing
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            {cart.map(item => (
                                <div key={item.id} className="flex gap-6 group">
                                    <div className="w-24 h-32 bg-[#F3EFEC] overflow-hidden">
                                        <img
                                            src={
                                                item.id === 1 ? 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400' :
                                                    item.id === 2 ? 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400' :
                                                        item.id === 3 ? 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400' :
                                                            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400'
                                            }
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900">{item.name}</h4>
                                            <button
                                                onClick={() => onRemove(item.id)}
                                                className="text-[10px] text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="mt-auto flex justify-between items-end">
                                            <span className="text-xs text-gray-500 font-light">Qty: {item.quantity}</span>
                                            <span className="text-sm font-serif font-bold text-accent-gold">${item.price * item.quantity}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="p-8 bg-[#FCFAF7] border-t border-gray-100">
                    <div className="flex justify-between items-end mb-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Estimated Total</span>
                        <span className="text-3xl font-serif font-black text-gray-900">${total}</span>
                    </div>
                    <button className="w-full btn-premium py-6">
                        Secure Checkout
                    </button>
                    <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-400 uppercase tracking-[0.2em]">
                        <span className="w-1 h-1 bg-accent-gold"></span>
                        Complementary Shipping on all orders
                    </div>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;
