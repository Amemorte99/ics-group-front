import React, { useEffect, useRef, useState } from 'react';

// Fait apparaître son contenu (fondu + glissement) quand il entre dans l'écran.
const Reveal = ({ children, delay = 0, as: Tag = 'div', className = '', from = 'up' }) => {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); return undefined; }
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setShown(true); io.disconnect(); }
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag ref={ref} className={`rv rv-${from} ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
            <style jsx global>{`
                .rv { opacity: 0; transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
                .rv-up { transform: translateY(34px); }
                .rv-left { transform: translateX(-40px); }
                .rv-right { transform: translateX(40px); }
                .rv-zoom { transform: scale(.92); }
                .rv.in { opacity: 1; transform: none; }
                @media (prefers-reduced-motion: reduce) { .rv { opacity: 1; transform: none; transition: none; } }
            `}</style>
        </Tag>
    );
};

export default Reveal;
