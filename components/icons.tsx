

import React from 'react';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className || "w-6 h-6"}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

export const KeyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className || "w-6 h-6"}>
        <path d="M16.6 14.2c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.7-.8.9-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6s0-.3.1-.4.2-.2.4-.4c.1-.1.2-.3.3-.4.1-.2 0-.3-.1-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.3c.1.1 1.5.7 3.5 2.5 2 1.8 2 1.2 2.4 1.2.3 0 .9-.4 1.1-.7.2-.3.2-.6.1-.7-.1-.1-.2-.2-.4-.3zm5.4-7.2c-2.3-2.3-5.3-3.5-8.5-3.5-6.6 0-12 5.4-12 12 0 2.1.6 4.2 1.6 6L2 22l6.3-1.6c1.7 1 3.7 1.6 5.7 1.6h.1c6.6 0 12-5.4 12-12 .1-3.2-1.2-6.2-3.5-8.5zm-8.5 19.9c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4 1 1-3.9-.2-.4c-1-1.7-1.6-3.7-1.6-5.7 0-5.5 4.5-10 10-10 2.7 0 5.2 1 7.1 2.9s2.9 4.4 2.9 7.1-4.5 10-10 10z"/>
    </svg>
);

export const RobotIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75s.168-.75.375.75.375.336.375.75zm4.5 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75z" />
    </svg>
);

export const CreditCardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 21z" />
    </svg>
);

export const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
);

export const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
    </svg>
);

export const DashboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
);

export const AnalyticsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
);

export const SettingsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995a6.427 6.427 0 010 .255c0 .382.145.755.438.995l1.003.827c.424.35.534.954.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.437-.995a6.428 6.428 0 010-.255c0-.382-.145-.755-.437-.995l-1.004-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const HelpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
    </svg>
);

export const BellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
);

export const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const MessageIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72 3.72a1.125 1.125 0 01-1.59 0l-3.72-3.72a1.125 1.125 0 01-.582-.697 4.375 4.375 0 01-1.34-1.282c-.437-.54-.813-1.12-1.122-1.745A4.375 4.375 0 012.25 12.812V8.511c0-.884.487-1.682 1.25-2.097L5.25 5.25V5.1c0-.828.672-1.5 1.5-1.5H17.25c.828 0 1.5.672 1.5 1.5v.15l1.5 1.152z" />
    </svg>
);

export const ChatBubbleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </svg>
);

export const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-.625m3.75.625V3.375" />
    </svg>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

export const DotsVerticalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
  </svg>
);

export const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M12 12.75h.008v.008H12v-.008z" />
    </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

export const PaletteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402a3.75 3.75 0 00-5.304-5.304L4.098 14.6c-1.451 1.451-1.451 3.853 0 5.304zm1.13-1.13c-.636-.636-.636-1.67 0-2.306l6.402-6.401a1.125 1.125 0 011.59 1.59l-6.402 6.402a1.125 1.125 0 01-1.59 0zM15 5.625c.621 0 1.125.504 1.125 1.125s-.504 1.125-1.125 1.125-1.125-.504-1.125-1.125.504-1.125 1.125-1.125z" />
    </svg>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
    </svg>
);

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

export const QuestionMarkCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
  </svg>
);

export const LifebuoyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836A9 9 0 003 12a9 9 0 008.35 8.164m.002-16.328A9 9 0 0121 12a9 9 0 01-8.35 8.164m-11.65.002a9.003 9.003 0 0011.65 0m-11.65 0a9.003 9.003 0 0111.65 0m-11.65 0L3 12m8.35-8.164L12 3m0 18l-1.65-9.164M21 12l-8.35 9.164" />
    </svg>
);

export const BookOpenIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
);

export const GlobeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3.75h.008v.008H12v-.008zM3 10.5a9 9 0 1118 0 9 9 0 01-18 0z" />
    </svg>
);

export const ENIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className || "w-6 h-6"}>
        <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor" stroke="none">EN</text>
    </svg>
);

export const ESIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className || "w-6 h-6"}>
        <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor" stroke="none">ES</text>
    </svg>
);

export const ClipboardListIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
    </svg>
);

export const LightningBoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);

export const CalculatorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75v6.75m-4.5-3h9M3 6.375c0-1.036.84-1.875 1.875-1.875h14.25c1.035 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875H4.875A1.875 1.875 0 013 17.625V6.375Z" />
    </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

export const BuildingOfficeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6h1.5m-1.5 3h1.5m-1.5 3h1.5M6.75 21v-2.25a2.25 2.25 0 012.25-2.25h3a2.25 2.25 0 012.25 2.25V21m-8.25 0H12M12 21h3.75" />
    </svg>
);

export const PuzzlePieceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.354-.667.354-1.079 0-.625-.374-1.134-.94-1.134H7.843c-.566 0-.94.509-.94 1.134 0 .412.133.79.354 1.079.215.283.401.604.401.959v3.423c0 .355-.186.676-.401.959-.221.29-.354.667-.354 1.079 0 .625.374 1.134.94 1.134h3.293c.548 0 .937-.509.937-1.134 0-.412-.133-.79-.354-1.079-.215-.283-.401-.604-.401-.959V6.087zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 11.25a3.375 3.375 0 00-3.375 3.375v3.375a3.375 3.375 0 01-3.375 3.375h0" />
  </svg>
);

export const OpenAIIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className || "w-6 h-6"} viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M35.7999 15.3537C35.7999 13.9937 35.2499 12.6837 34.2299 11.6637C33.2099 10.6437 31.8999 10.0937 30.5399 10.0937C29.1799 10.0937 27.8699 10.6437 26.8499 11.6637C25.8299 12.6837 25.2799 13.9937 25.2799 15.3537C25.2799 16.7137 25.8299 18.0237 26.8499 19.0437C27.8699 20.0637 29.1799 20.6137 30.5399 20.6137C31.8999 20.6137 33.2099 20.0637 34.2299 19.0437C35.2499 18.0237 35.7999 16.7137 35.7999 15.3537ZM30.5399 18.2337C29.7499 18.2337 29.0099 17.9237 28.4699 17.3837C27.9299 16.8437 27.6199 16.1037 27.6199 15.3537C27.6199 14.6037 27.9299 13.8637 28.4699 13.3237C29.0099 12.7837 29.7499 12.4737 30.5399 12.4737C31.3299 12.4737 32.0699 12.7837 32.6099 13.3237C33.1499 13.8637 33.4599 14.6037 33.4599 15.3537C33.4599 16.1037 33.1499 16.8437 32.6099 17.3837C32.0699 17.9237 31.3299 18.2337 30.5399 18.2337Z" fill="currentColor"></path>
    <path d="M22.0001 20.4213C22.0001 19.0613 21.4501 17.7513 20.4301 16.7313C19.4101 15.7113 18.1001 15.1613 16.7401 15.1613C15.3801 15.1613 14.0701 15.7113 13.0501 16.7313C12.0301 17.7513 11.4801 19.0613 11.4801 20.4213C11.4801 21.7813 12.0301 23.0913 13.0501 24.1113C14.0701 25.1313 15.3801 25.6813 16.7401 25.6813C18.1001 25.6813 19.4101 25.1313 20.4301 24.1113C21.4501 23.0913 22.0001 21.7813 22.0001 20.4213ZM16.7401 23.3013C15.9501 23.3013 15.2101 22.9913 14.6701 22.4513C14.1301 21.9113 13.8201 21.1713 13.8201 20.4213C13.8201 19.6713 14.1301 18.9313 14.6701 18.3913C15.2101 17.8513 15.9501 17.5413 16.7401 17.5413C17.5301 17.5413 18.2701 17.8513 18.8101 18.3913C19.3501 18.9313 19.6601 19.6713 19.6601 20.4213C19.6601 21.1713 19.3501 21.9113 18.8101 22.4513C18.2701 22.9913 17.5301 23.3013 16.7401 23.3013Z" fill="currentColor"></path>
    <path d="M19.7891 11.7512L20.9291 10.0812C20.2891 9.61125 19.5791 9.25125 18.8391 9.00125L18.0691 10.8812C18.6691 11.1012 19.2491 11.4012 19.7891 11.7512Z" fill="currentColor"></path>
    <path d="M5.20011 15.3537C5.20011 16.7137 5.75011 18.0237 6.77011 19.0437C7.79011 20.0637 9.10011 20.6137 10.4601 20.6137C11.8201 20.6137 13.1301 20.0637 14.1501 19.0437C15.1701 18.0237 15.7201 16.7137 15.7201 15.3537C15.7201 13.9937 15.1701 12.6837 14.1501 11.6637C13.1301 10.6437 11.8201 10.0937 10.4601 10.0937C9.10011 10.0937 7.79011 10.6437 6.77011 11.6637C5.75011 12.6837 5.20011 13.9937 5.20011 15.3537ZM10.4601 12.4737C11.2501 12.4737 11.9901 12.7837 12.5301 13.3237C13.0701 13.8637 13.3801 14.6037 13.3801 15.3537C13.3801 16.1037 13.0701 16.8437 12.5301 17.3837C11.9901 17.9237 11.2501 18.2337 10.4601 18.2337C9.67011 18.2337 8.93011 17.9237 8.39011 17.3837C7.85011 16.8437 7.54011 16.1037 7.54011 15.3537C7.54011 14.6037 7.85011 13.8637 8.39011 13.3237C8.93011 12.7837 9.67011 12.4737 10.4601 12.4737Z" fill="currentColor"></path>
    <path d="M22.9102 9.00125C22.1702 9.25125 21.4602 9.61125 20.8202 10.0812L21.9602 11.7512C22.5002 11.4012 23.0802 11.1012 23.6802 10.8812L22.9102 9.00125Z" fill="currentColor"></path>
    <path d="M25.4201 11.7312C25.9601 12.0812 26.4601 12.4912 26.8901 12.9812L28.2701 11.9312C27.7101 11.2812 27.0601 10.7012 26.3301 10.2112L25.4201 11.7312Z" fill="currentColor"></path>
    <path d="M11.8398 29.8313L13.0198 28.5313C12.4598 28.0613 11.9798 27.6513 11.5598 27.2813L10.2198 28.5913C10.7598 29.0213 11.2898 29.4513 11.8398 29.8313Z" fill="currentColor"></path>
    <path d="M20.93 29.8113C21.47 29.4513 21.99 29.0213 22.53 28.5913L21.19 27.2813C20.77 27.6513 20.29 28.0613 19.73 28.5313L20.93 29.8113Z" fill="currentColor"></path>
    <path d="M28.2698 28.5913L26.9298 27.2813C26.5098 27.6513 26.0298 28.0613 25.4698 28.5313L26.6698 29.8313C27.2198 29.4513 27.7498 29.0213 28.2698 28.5913Z" fill="currentColor"></path>
    <path d="M34.3498 10.2112C33.6198 10.7012 32.9698 11.2812 32.4098 11.9312L33.7898 12.9812C34.2198 12.4912 34.7198 12.0812 35.2598 11.7312L34.3498 10.2112Z" fill="currentColor"></path>
    <path d="M12.98 29.8313L14.15 28.5313C13.59 28.0613 13.11 27.6513 12.69 27.2813L11.35 28.5913C11.89 29.0213 12.42 29.4513 12.98 29.8313Z" fill="currentColor"></path>
    <path d="M18.0702 29.9812L18.8402 31.8612C19.5802 31.6112 20.2902 31.2512 20.9302 30.7812L19.7902 29.1112C19.2502 29.4612 18.6702 29.7612 18.0702 29.9812Z" fill="currentColor"></path>
    <path d="M22.9099 31.8612L23.6799 29.9812C23.0799 29.7612 22.4999 29.4612 21.9599 29.1112L20.8199 30.7812C21.4599 31.2512 22.1699 31.6112 22.9099 31.8612Z" fill="currentColor"></path>
    <path d="M26.8901 27.8812L28.2701 28.9312C28.8301 28.2812 29.2901 27.5612 29.6401 26.7912L28.0401 26.2412C27.7701 26.8412 27.3801 27.3912 26.8901 27.8812Z" fill="currentColor"></path>
    <path d="M13.8299 26.2412L12.2299 26.7912C12.5799 27.5612 13.0399 28.2812 13.5999 28.9312L14.9799 27.8812C14.4899 27.3912 14.0999 26.8412 13.8299 26.2412Z" fill="currentColor"></path>
    <path d="M29.6401 14.0712C29.2901 13.3012 28.8301 12.5812 28.2701 11.9312L26.8901 12.9812C27.3801 13.4712 27.7701 14.0212 28.0401 14.6212L29.6401 14.0712Z" fill="currentColor"></path>
    <path d="M12.23 14.0712L13.83 14.6212C14.1 14.0212 14.49 13.4712 14.98 12.9812L13.6 11.9312C13.04 12.5812 12.58 13.3012 12.23 14.0712Z" fill="currentColor"></path>
  </svg>
);

export const GeminiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3.75C11.3787 3.75 10.8354 4.29333 10.8354 4.91458V11.25H4.5C3.87875 11.25 3.33542 11.7933 3.33542 12.4146C3.33542 13.0358 3.87875 13.5792 4.5 13.5792H10.8354V19.9146C10.8354 20.5358 11.3787 21.0792 12 21.0792C12.6212 21.0792 13.1646 20.5358 13.1646 19.9146V13.5792H19.5C20.1212 13.5792 20.6646 13.0358 20.6646 12.4146C20.6646 11.7933 20.1212 11.25 19.5 11.25H13.1646V4.91458C13.1646 4.29333 12.6212 3.75 12 3.75Z" fill="#8E83E4"/>
        <path d="M19.5 3.75C18.8788 3.75 18.3354 4.29333 18.3354 4.91458V7.33542H15.75C15.1288 7.33542 14.5854 7.87875 14.5854 8.5C14.5854 9.12125 15.1288 9.66458 15.75 9.66458H18.3354V12.0854C18.3354 12.7067 18.8788 13.25 19.5 13.25C20.1212 13.25 20.6646 12.7067 20.6646 12.0854V9.66458H23.25C23.8712 9.66458 24.4146 9.12125 24.4146 8.5C24.4146 7.87875 23.8712 7.33542 23.25 7.33542H20.6646V4.91458C20.6646 4.29333 20.1212 3.75 19.5 3.75Z" fill="url(#gemini_paint0_linear_10_13)"/>
        <defs>
            <linearGradient id="gemini_paint0_linear_10_13" x1="14.5854" y1="8.5" x2="24.4146" y2="8.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#63D4FF"/>
            <stop offset="1" stopColor="#8E83E4"/>
            </linearGradient>
        </defs>
    </svg>
);

export const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const ExportIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);
