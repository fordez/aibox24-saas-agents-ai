
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
import { ArrowLeftIcon, BellIcon } from './icons';

const NotificationsPage: React.FC = () => {
    const { t } = useLanguage();
    const { 
        goBack, 
        viewHistory,
        notifications,
        notificationFilter,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        setNotificationFilter
    } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
        notifications: state.notifications,
        notificationFilter: state.notificationFilter,
        markNotificationAsRead: state.markNotificationAsRead,
        markAllNotificationsAsRead: state.markAllNotificationsAsRead,
        setNotificationFilter: state.setNotificationFilter,
    }));
    const canGoBack = viewHistory.length > 1;

    const filteredNotifications = notifications.filter(n => notificationFilter === 'all' || !n.read);

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-4xl mx-auto">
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
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('notifications.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{t('notifications.description')}</p>
                    </div>
                </header>
                
                <main className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg">
                    <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2">
                            <button onClick={() => setNotificationFilter('all')} className={`px-3 py-1.5 text-sm font-semibold rounded-md ${notificationFilter === 'all' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>{t('notifications.filter.all')}</button>
                            <button onClick={() => setNotificationFilter('unread')} className={`px-3 py-1.5 text-sm font-semibold rounded-md ${notificationFilter === 'unread' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>{t('notifications.filter.unread')}</button>
                        </div>
                        <button onClick={markAllNotificationsAsRead} className="mt-4 sm:mt-0 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500">{t('notifications.markAllAsRead')}</button>
                    </div>
                    {filteredNotifications.length > 0 ? (
                        <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                            {filteredNotifications.map(notif => (
                                <li key={notif.id} onClick={() => markNotificationAsRead(notif.id)} className="flex items-start gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer">
                                    <div className={`mt-1 ${notif.color}`}>
                                        <notif.icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-slate-700 dark:text-slate-300">{notif.text}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{notif.time}</p>
                                    </div>
                                    {!notif.read && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center p-12">
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700 mb-4">
                               <BellIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{t('notifications.empty.title')}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('notifications.empty.description')}</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default NotificationsPage;