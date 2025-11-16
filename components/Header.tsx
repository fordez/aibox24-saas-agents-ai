
import React, { useState, useEffect, useRef } from 'react';
import { SunIcon, MoonIcon, BellIcon, UserCircleIcon, ENIcon, ESIcon, MenuIcon, SearchIcon, RobotIcon, ClipboardListIcon, DashboardIcon, AnalyticsIcon, CreditCardIcon, SettingsIcon, HelpIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
import { Agent, Prompt } from '../types';

const Header: React.FC = () => {
    const { t } = useLanguage();
    const { 
        theme, toggleTheme, 
        language, toggleLanguage, 
        navigateTo, notifications,
        toggleMobileMenu,
        agents,
        prompts,
        handleStartEditAgent,
        handleStartEditPrompt,
    } = useStore(state => ({
        theme: state.theme,
        toggleTheme: state.toggleTheme,
        language: state.language,
        toggleLanguage: state.toggleLanguage,
        navigateTo: state.navigateTo,
        notifications: state.notifications,
        toggleMobileMenu: state.toggleMobileMenu,
        agents: state.agents,
        prompts: state.prompts,
        handleStartEditAgent: state.handleStartEditAgent,
        handleStartEditPrompt: state.handleStartEditPrompt,
    }));

    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    
    const navItems = [
      { name: t('sidebar.dashboard'), icon: DashboardIcon, view: 'Dashboard' },
      { name: t('sidebar.agents'), icon: RobotIcon, view: 'Agents' },
      { name: t('sidebar.prompts'), icon: ClipboardListIcon, view: 'Prompts' },
      { name: t('sidebar.analytics'), icon: AnalyticsIcon, view: 'Analytics' },
      { name: t('sidebar.notifications'), icon: BellIcon, view: 'Notifications' },
      { name: t('sidebar.billing'), icon: CreditCardIcon, view: 'Billing' },
      { name: t('sidebar.settings'), icon: SettingsIcon, view: 'Settings' },
      { name: t('sidebar.help'), icon: HelpIcon, view: 'Help' },
    ];

    const [searchResults, setSearchResults] = useState<{ navigation: typeof navItems, agents: Agent[], prompts: Prompt[] }>({ navigation: [], agents: [], prompts: [] });
    
    const hasUnreadNotifications = notifications.some(n => !n.read);

    const profileMenuRef = useRef<HTMLDivElement>(null);
    const notificationsMenuRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);

    // Global Search Logic
    useEffect(() => {
        if (!searchQuery.trim()) {
            setIsSearchOpen(false);
            setSearchResults({ navigation: [], agents: [], prompts: [] });
            return;
        }

        const lowerCaseQuery = searchQuery.toLowerCase();
        
        const filteredNav = navItems.filter(item => 
            item.name.toLowerCase().includes(lowerCaseQuery)
        );

        const filteredAgents = agents.filter(agent =>
            agent.name.toLowerCase().includes(lowerCaseQuery) ||
            agent.description.toLowerCase().includes(lowerCaseQuery)
        );
        const filteredPrompts = prompts.filter(prompt =>
            prompt.name.toLowerCase().includes(lowerCaseQuery) ||
            prompt.description.toLowerCase().includes(lowerCaseQuery)
        );

        setSearchResults({ navigation: filteredNav, agents: filteredAgents, prompts: filteredPrompts });
        setIsSearchOpen((filteredNav.length + filteredAgents.length + filteredPrompts.length) > 0);
    }, [searchQuery, agents, prompts, language]);


    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
            if (notificationsMenuRef.current && !notificationsMenuRef.current.contains(event.target as Node)) {
                setIsNotificationsOpen(false);
            }
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    const handleNavClick = (view: string) => {
        navigateTo(view);
        setSearchQuery('');
        setIsSearchOpen(false);
    };

    const handleAgentClick = (agent: Agent) => {
        handleStartEditAgent(agent);
        setSearchQuery('');
        setIsSearchOpen(false);
    };

    const handlePromptClick = (prompt: Prompt) => {
        handleStartEditPrompt(prompt);
        setSearchQuery('');
        setIsSearchOpen(false);
    };

    return (
        <header className="fixed top-0 right-0 left-0 md:left-72 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 h-20 flex items-center justify-between px-6 z-30">
             <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={toggleMobileMenu}
                    className="md:hidden text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    aria-label="Open menu"
                >
                    <MenuIcon className="w-6 h-6" />
                </button>

                 {/* Search Bar */}
                <div ref={searchRef} className="relative hidden md:block w-full max-w-sm lg:max-w-md">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <SearchIcon className="w-5 h-5 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => { if(searchQuery.trim()) setIsSearchOpen(true); }}
                            placeholder={t('header.search.placeholder')}
                            className="block w-full bg-slate-200 dark:bg-slate-800 border border-transparent dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500 dark:placeholder-slate-400"
                        />
                    </div>
                    {isSearchOpen && (
                        <div className="absolute mt-2 w-full bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 z-50 max-h-96 overflow-y-auto animate-fade-in-down">
                            {(searchResults.navigation.length > 0 || searchResults.agents.length > 0 || searchResults.prompts.length > 0) ? (
                                <>
                                    {searchResults.navigation.length > 0 && (
                                        <div className="p-2">
                                            <h4 className="px-2 text-xs font-semibold text-slate-500 uppercase">{t('header.search.results.navigation')}</h4>
                                            <ul className="mt-1">
                                                {searchResults.navigation.map(item => (
                                                    <li key={item.view} onClick={() => handleNavClick(item.view)} className="flex items-center gap-3 px-2 py-2 text-sm text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                                                        <item.icon className="w-5 h-5 text-slate-400" />
                                                        <span>{item.name}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {searchResults.agents.length > 0 && (
                                        <div className="p-2">
                                            <h4 className="px-2 text-xs font-semibold text-slate-500 uppercase">{t('header.search.results.agents')}</h4>
                                            <ul className="mt-1">
                                                {searchResults.agents.map(agent => (
                                                    <li key={agent.id} onClick={() => handleAgentClick(agent)} className="flex items-center gap-3 px-2 py-2 text-sm text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                                                        <RobotIcon className="w-5 h-5 text-slate-400" />
                                                        <span>{agent.name}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {searchResults.prompts.length > 0 && (
                                        <div className="p-2">
                                            <h4 className="px-2 text-xs font-semibold text-slate-500 uppercase">{t('header.search.results.prompts')}</h4>
                                            <ul className="mt-1">
                                                {searchResults.prompts.map(prompt => (
                                                    <li key={prompt.id} onClick={() => handlePromptClick(prompt)} className="flex items-center gap-3 px-2 py-2 text-sm text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer">
                                                        <ClipboardListIcon className="w-5 h-5 text-slate-400" />
                                                        <span>{prompt.name}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                                    {t('header.search.results.noResults', { query: searchQuery })}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 ml-auto">
                 <button
                    onClick={toggleTheme}
                    aria-label={t('header.toggleTheme')}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {theme === 'light' ? <SunIcon className="w-6 h-6 text-yellow-500" /> : <MoonIcon className="w-6 h-6 text-indigo-400" />}
                </button>
                
                <button
                    onClick={toggleLanguage}
                    aria-label={t(language === 'en' ? 'header.switchToSpanish' : 'header.switchToEnglish')}
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {language === 'en' ? <ESIcon className="w-6 h-6" /> : <ENIcon className="w-6 h-6" />}
                </button>
                
                {/* Notifications Bell */}
                <div className="relative" ref={notificationsMenuRef}>
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        aria-label={t('header.notifications.title')}
                        className="relative p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <BellIcon className="w-6 h-6" />
                        {hasUnreadNotifications && (
                             <span className="absolute top-2 right-2 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-slate-100 dark:ring-slate-900" />
                        )}
                    </button>
                    {isNotificationsOpen && (
                         <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 animate-fade-in-down">
                            <div className="px-4 py-3 border-b dark:border-slate-700">
                                <p className="font-semibold text-slate-800 dark:text-slate-100">{t('header.notifications.title')}</p>
                            </div>
                            <ul className="divide-y divide-slate-200 dark:divide-slate-700 max-h-80 overflow-y-auto">
                                {notifications.slice(0, 3).map((notif) => (
                                    <li key={notif.id} className="flex items-start gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                        <div className={`mt-1 ${notif.color}`}>
                                            <notif.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-700 dark:text-slate-300">{notif.text}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{notif.time}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                             <div className="border-t border-slate-200 dark:border-slate-700">
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('Notifications'); setIsNotificationsOpen(false); }} className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-700/50">
                                    {t('header.notifications.viewAll')}
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Menu */}
                <div className="relative" ref={profileMenuRef}>
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        aria-label={t('header.userMenu')}
                        className="rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-900"
                    >
                       <UserCircleIcon className="w-9 h-9 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200" />
                    </button>

                    {isProfileOpen && (
                         <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-lg py-2 border border-slate-200 dark:border-slate-700 animate-fade-in-down">
                            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">John Doe</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">john.doe@example.com</p>
                            </div>
                            <nav className="py-1">
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('Settings'); setIsProfileOpen(false); }} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('header.manageAccount')}</a>
                                <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('Billing'); setIsProfileOpen(false); }} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('header.billing')}</a>
                            </nav>
                            <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>
                            <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('Dashboard'); setIsProfileOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('header.logOut')}</a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
