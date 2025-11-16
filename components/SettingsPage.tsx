

import React, { useEffect } from 'react';
import { UserCircleIcon, PaletteIcon, BellIcon, ShieldCheckIcon, ArrowLeftIcon, PuzzlePieceIcon, OpenAIIcon, GeminiIcon, PlusIcon } from './icons';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
import { ApiCredential } from '../types';
import ToggleSwitch from './ToggleSwitch';

interface SettingsPageProps {}

const SettingsPage: React.FC<SettingsPageProps> = () => {
  const { t } = useLanguage();
  const { goBack, viewHistory, activeSettingsTab, setActiveSettingsTab } = useStore(state => ({
    goBack: state.goBack,
    viewHistory: state.viewHistory,
    activeSettingsTab: state.activeSettingsTab,
    setActiveSettingsTab: state.setActiveSettingsTab,
  }));
  const canGoBack = viewHistory.length > 1;

  useEffect(() => {
    // Reset the active tab to default when leaving the settings page.
    return () => {
        setActiveSettingsTab('Profile');
    }
  }, [setActiveSettingsTab]);

  const tabs = [
    { id: 'Profile', name: t('settings.nav.profile'), icon: UserCircleIcon },
    { id: 'Appearance', name: t('settings.nav.appearance'), icon: PaletteIcon },
    { id: 'Integrations', name: t('settings.nav.integrations'), icon: PuzzlePieceIcon },
    { id: 'Notifications', name: t('settings.nav.notifications'), icon: BellIcon },
    { id: 'Security', name: t('settings.nav.security'), icon: ShieldCheckIcon },
  ];

  const renderContent = () => {
    switch (activeSettingsTab) {
      case 'Profile':
        return <ProfileSection />;
      case 'Appearance':
        return <AppearanceSection />;
       case 'Integrations':
        return <IntegrationsSection />;
      case 'Notifications':
        return <NotificationsSection />;
      case 'Security':
        return <SecuritySection />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <header className="flex items-center gap-4 mb-8">
            {canGoBack && (
                <button
                    onClick={goBack}
                    aria-label="Go back"
                    className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
            )}
            <div>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('settings.title')}</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-2">{t('settings.description')}</p>
            </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <aside className="md:col-span-1">
            <nav className="flex flex-col space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSettingsTab(tab.id)}
                  className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors ${
                    activeSettingsTab === tab.id
                      ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </aside>

          <div className="md:col-span-3">
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 sm:p-8 min-h-[400px]">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const ProfileSection: React.FC = () => {
    const { t } = useLanguage();
    return (
    <div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">{t('settings.profile.title')}</h3>
        <form className="space-y-6">
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.profile.name')}</label>
                <input type="text" id="fullName" defaultValue="John Doe" className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.profile.email')}</label>
                <input type="email" id="email" defaultValue="john.doe@example.com" className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
             <div className="flex justify-end pt-2">
                <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-800">{t('settings.profile.save')}</button>
            </div>
        </form>
    </div>
    )
};

const AppearanceSection: React.FC = () => {
    const { t } = useLanguage();
    const { theme: currentTheme, setTheme, language: currentLanguage, setLanguage } = useStore(state => ({
        theme: state.theme,
        setTheme: state.setTheme,
        language: state.language,
        setLanguage: state.setLanguage,
    }));
    return (
    <div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">{t('settings.appearance.title')}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">{t('settings.appearance.description')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div onClick={() => setTheme('light')} className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${currentTheme === 'light' ? 'border-blue-500 ring-2 ring-blue-500' : 'border-slate-300 dark:border-slate-600'}`}>
                <div className="w-full h-24 bg-slate-100 border border-slate-200 rounded-md flex items-center justify-center">
                    <span className="font-semibold text-slate-800">{t('settings.appearance.light')}</span>
                </div>
            </div>
            <div onClick={() => setTheme('dark')} className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${currentTheme === 'dark' ? 'border-blue-500 ring-2 ring-blue-500' : 'border-slate-300 dark:border-slate-600'}`}>
                <div className="w-full h-24 bg-slate-900 border border-slate-700 rounded-md flex items-center justify-center">
                    <span className="font-semibold text-slate-200">{t('settings.appearance.dark')}</span>
                </div>
            </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{t('settings.appearance.language.title')}</h4>
             <div className="flex space-x-4">
                <button 
                    onClick={() => setLanguage('en')}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                        currentLanguage === 'en'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                >
                    {t('settings.appearance.language.english')}
                </button>
                <button 
                    onClick={() => setLanguage('es')}
                    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                        currentLanguage === 'es'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                >
                    {t('settings.appearance.language.spanish')}
                </button>
            </div>
        </div>
    </div>
    )
};

const IntegrationsSection: React.FC = () => {
    const { t } = useLanguage();
    const { apiCredentials, setEditingCredential, handleCredentialDeleteRequest } = useStore(state => ({
        apiCredentials: state.apiCredentials,
        setEditingCredential: state.setEditingCredential,
        handleCredentialDeleteRequest: state.handleCredentialDeleteRequest,
    }));

    return (
        <div>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{t('settings.integrations.title')}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{t('settings.integrations.description')}</p>
                </div>
                <button onClick={() => setEditingCredential({})} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600">
                    <PlusIcon className="w-4 h-4" />
                    {t('settings.integrations.add')}
                </button>
            </div>
            <div className="mt-6 flow-root">
                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                        <table className="min-w-full divide-y divide-slate-300 dark:divide-slate-700">
                            <thead>
                                <tr>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100 sm:pl-0">{t('settings.integrations.table.name')}</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">{t('settings.integrations.table.provider')}</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">{t('settings.integrations.table.model')}</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">{t('settings.integrations.table.apiKey')}</th>
                                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0"><span className="sr-only">{t('settings.integrations.table.actions')}</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {apiCredentials.map((cred) => (
                                    <tr key={cred.id}>
                                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 dark:text-slate-100 sm:pl-0">{cred.name}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400">
                                            <div className="flex items-center gap-2">
                                                {cred.provider === 'OpenAI' ? <OpenAIIcon className="w-5 h-5" /> : <GeminiIcon className="w-5 h-5" />}
                                                {cred.provider}
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{cred.model}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 dark:text-slate-400 font-mono">••••••••{cred.apiKey.slice(-4)}</td>
                                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                                            <button onClick={() => setEditingCredential(cred)} className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">{t('settings.integrations.actions.edit')}<span className="sr-only">, {cred.name}</span></button>
                                            <button onClick={() => handleCredentialDeleteRequest(cred.id)} className="ml-4 text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">{t('settings.integrations.actions.delete')}<span className="sr-only">, {cred.name}</span></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {apiCredentials.length === 0 && (
                             <div className="text-center py-12">
                                <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{t('settings.integrations.empty.title')}</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('settings.integrations.empty.description')}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const NotificationsSection: React.FC = () => {
    const { t } = useLanguage();
    const { notificationSettings, setNotificationSetting } = useStore(state => ({
        notificationSettings: state.notificationSettings,
        setNotificationSetting: state.setNotificationSetting,
    }));
    
    return (
        <div>
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">{t('settings.notifications.title')}</h3>
            <ul className="space-y-6">
                <li className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{t('settings.notifications.weekly.title')}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t('settings.notifications.weekly.description')}</p>
                    </div>
                    <ToggleSwitch 
                        enabled={notificationSettings.weeklyReports} 
                        setEnabled={(value) => setNotificationSetting('weeklyReports', value)} 
                    />
                </li>
                <li className="flex items-center justify-between">
                    <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{t('settings.notifications.performance.title')}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t('settings.notifications.performance.description')}</p>
                    </div>
                    <ToggleSwitch 
                        enabled={notificationSettings.performanceAlerts} 
                        setEnabled={(value) => setNotificationSetting('performanceAlerts', value)} 
                    />
                </li>
            </ul>
        </div>
    );
};

const SecuritySection: React.FC = () => {
    const { t } = useLanguage();
    return (
    <div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">{t('settings.security.title')}</h3>
        <form className="space-y-6">
            <div>
                <label htmlFor="currentPassword"  className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.security.currentPassword')}</label>
                <input type="password" id="currentPassword"  className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
             <div>
                <label htmlFor="newPassword"  className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.security.newPassword')}</label>
                <input type="password" id="newPassword"  className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
             <div>
                <label htmlFor="confirmPassword"  className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.security.confirmPassword')}</label>
                <input type="password" id="confirmPassword"  className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div className="flex justify-end pt-2">
                <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-800">{t('settings.security.updatePassword')}</button>
            </div>
        </form>
    </div>
    )
};

export default SettingsPage;