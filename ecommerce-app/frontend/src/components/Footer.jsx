import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#F8F6F3] border-t border-gray-100 pt-24 pb-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <h2 className="text-2xl font-serif font-black tracking-tighter text-accent-gold mb-8">LUXE.</h2>
                        <p className="text-sm text-gray-500 font-light leading-relaxed max-w-xs">
                            Dedicated to the pursuit of aesthetic perfection and the curation of objects that stand the test of time.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-900 mb-8 font-sans">Experience</h4>
                        <ul className="space-y-4">
                            <li><a href="#timepieces" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Fine Timepieces</a></li>
                            <li><a href="#leather" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Leather Archives</a></li>
                            <li><a href="#bespoke" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Bespoke Services</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-900 mb-8 font-sans">The House</h4>
                        <ul className="space-y-4">
                            <li><a href="#about" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Our Philosophy</a></li>
                            <li><a href="#sustainability" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Craftsmanship</a></li>
                            <li><a href="#contact" className="text-xs text-gray-500 font-light hover:text-accent-gold transition-colors">Private Atelier</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-900 mb-8 font-sans">Newsletter</h4>
                        <p className="text-xs text-gray-500 font-light mb-6 leading-relaxed">Join the registry for prioritized access to new launches.</p>
                        <div className="flex border-b border-gray-300 pb-2 group focus-within:border-accent-gold transition-all duration-500">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-transparent border-none w-full text-xs font-light focus:outline-none placeholder:text-gray-300 uppercase tracking-widest"
                            />
                            <button className="text-[10px] font-bold uppercase tracking-widest hover:text-accent-gold transition-colors">Subscribe</button>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em]">
                        &copy; 2026 LUXE COLLECTIVE. LONDON & TOKYO.
                    </p>
                    <div className="flex gap-8 text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em]">
                        <a href="#privacy" className="hover:text-gray-900 transition-colors">Privacy</a>
                        <a href="#terms" className="hover:text-gray-900 transition-colors">Terms</a>
                        <a href="#accessibility" className="hover:text-gray-900 transition-colors">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
