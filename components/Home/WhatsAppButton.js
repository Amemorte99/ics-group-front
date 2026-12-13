import React from 'react';
import { useI18n } from '../../lib/i18n';
import { CONTACT } from '../../lib/site';

const WhatsAppButton = () => {
    const { tx } = useI18n();
    const label = tx({ fr: 'Discuter sur WhatsApp', en: 'Chat on WhatsApp', ar: 'تواصل عبر واتساب' });
    return (
        <a className="wa" href={`https://wa.me/${CONTACT.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.4.7 4.7 1.9 6.6L3 29l7.1-2.2c1.8 1 3.8 1.5 5.9 1.5 6.9 0 12.6-5.6 12.6-12.5S22.900 3 16 3zm0 22.700c-1.900 0-3.700-.5-5.300-1.500l-.4-.2-4.200 1.300 1.400-4.100-.3-.4a10 10 0 0 1-1.600-5.300C5.600 9.900 10.300 5.300 16 5.300s10.400 4.600 10.400 10.200S21.700 25.700 16 25.700zm5.700-7.500c-.3-.2-1.800-.9-2.100-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7.100a8.200 8.200 0 0 1-4.100-3.600c-.3-.5.300-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400s-1 1-1 2.500 1.100 2.900 1.200 3.100c.2.200 2.100 3.300 5.200 4.500 1.900.8 2.700.9 3.600.7.600-.1 1.800-.7 2-1.500s.3-1.300.2-1.500-.3-.2-.6-.4z" /></svg>
            <style jsx>{`
                .wa { position: fixed; inset-inline-end: 20px; bottom: 20px; z-index: 900; width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; background: #25D366; color: #fff; box-shadow: 0 10px 28px rgba(0,0,0,.28); transition: transform .2s; }
                .wa:hover { transform: scale(1.08); }
                .wa:focus-visible { outline: 3px solid #F5A100; outline-offset: 3px; }
            `}</style>
        </a>
    );
};

export default WhatsAppButton;
