import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
    const getProductImage = (id) => {
        if (product.image_url) return product.image_url;
        const images = {
            1: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800',
            2: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800',
            3: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
            4: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
        };
        return images[id] || 'https://via.placeholder.com/800';
    };

    return (
        <div className="group reveal cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#F3EFEC] mb-6">
                <img
                    src={getProductImage(product.id)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart();
                    }}
                    className="absolute bottom-0 left-0 w-full bg-accent-gold text-white py-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 font-bold text-[10px] uppercase tracking-widest"
                >
                    Quick Add to Bag
                </button>
            </div>
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{product.name}</h3>
                <span className="text-sm font-serif text-accent-gold font-bold">${product.price}</span>
            </div>
            <p className="text-xs text-gray-400 font-light leading-relaxed">{product.description}</p>
        </div>
    );
};

export default ProductCard;
