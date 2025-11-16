

import React from 'react';
import {
  RobotIcon,
  DashboardIcon,
  AnalyticsIcon,
  CreditCardIcon,
  SettingsIcon,
  HelpIcon,
  ClipboardListIcon,
  BellIcon,
  XIcon,
} from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';

const Sidebar: React.FC = () => {
  const { t } = useLanguage();
  const { 
    navigateTo, 
    viewHistory, 
    appName, 
    appLogo: AppLogo,
    isMobileMenuOpen,
    toggleMobileMenu
  } = useStore(state => ({
    navigateTo: state.navigateTo,
    viewHistory: state.viewHistory,
    appName: state.appName,
    appLogo: state.appLogo,
    isMobileMenuOpen: state.isMobileMenuOpen,
    toggleMobileMenu: state.toggleMobileMenu,
  }));
  const activeView = viewHistory[viewHistory.length - 1];

  const navItems = [
    { name: 'Dashboard', icon: DashboardIcon, label: t('sidebar.dashboard'), color: 'text-sky-500 dark:text-sky-400' },
    { name: 'Agents', icon: RobotIcon, label: t('sidebar.agents'), color: 'text-green-500 dark:text-green-400' },
    { name: 'Prompts', icon: ClipboardListIcon, label: t('sidebar.prompts'), color: 'text-amber-500 dark:text-amber-400' },
    { name: 'Analytics', icon: AnalyticsIcon, label: t('sidebar.analytics'), color: 'text-indigo-500 dark:text-indigo-400' },
    { name: 'Notifications', icon: BellIcon, label: t('sidebar.notifications'), color: 'text-rose-500 dark:text-rose-400' },
    { name: 'Billing', icon: CreditCardIcon, label: t('sidebar.billing'), color: 'text-teal-500 dark:text-teal-400' },
    { name: 'Settings', icon: SettingsIcon, label: t('sidebar.settings'), color: 'text-slate-500 dark:text-slate-400' },
    { name: 'Help', icon: HelpIcon, label: t('sidebar.help'), color: 'text-blue-500 dark:text-blue-400' },
  ];
  
  const handleNavigation = (view: string) => {
      navigateTo(view);
      if (isMobileMenuOpen) {
          toggleMobileMenu();
      }
  }

  return (
    <>
      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden" 
          onClick={toggleMobileMenu}
          aria-hidden="true"
        ></div>
      )}

      <aside className={`fixed top-0 left-0 h-full z-40 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col p-6
        transform transition-transform duration-300 ease-in-out md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-md">
                    <AppLogo className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                    {appName}
                </h2>
            </div>
            <button onClick={toggleMobileMenu} className="md:hidden p-1 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white">
                <XIcon className="w-6 h-6" />
                <span className="sr-only">Close menu</span>
            </button>
        </div>
      <nav>
        <ul>
          {navItems.map((item) => {
            const isActive = item.name === activeView;
            return (
              <li key={item.name} className="mb-2">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.name);
                  }}
                  className={`flex items-center gap-4 p-2.5 rounded-lg transition-colors duration-200 w-full text-left ${
                    isActive
                      ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-200 dark:hover:bg-blue-500/20'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <span className="font-medium">
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto text-xs text-slate-500 dark:text-slate-400">
        <p>{t('sidebar.copyright', { year: new Date().getFullYear() })}</p>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;