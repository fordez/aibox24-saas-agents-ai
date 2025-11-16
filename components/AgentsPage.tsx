

import React from 'react';
import { Agent } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { PlusIcon, ArrowLeftIcon } from './icons';
import { useStore } from '../store/store';

const AgentCard: React.FC<{ agent: Agent, onEdit: (agent: Agent) => void }> = ({ agent, onEdit }) => {
    const { t } = useLanguage();
    const { bitrix24Bots } = useStore(state => ({ bitrix24Bots: state.bitrix24Bots }));
    
    const statusClass = agent.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-400' : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    const statusText = agent.status === 'Active' ? t('agents.card.status.active') : t('agents.card.status.inactive');
    
    const associatedBot = bitrix24Bots.find(b => b.id === agent.bitrix24BotId);

    return (
        <button
            onClick={() => onEdit(agent)}
            className="w-full text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
        >
            <div className="p-5 flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{agent.name}</h3>
                </div>
                 <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{agent.description}</p>
                 <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-600">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('agents.card.associatedBot')}:</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{associatedBot?.name || 'Unknown Bot'}</p>
                 </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 px-5 py-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <div className="text-sm">
                    <span className="font-medium text-slate-500 dark:text-slate-400">{t('agents.card.conversations')}:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 ml-2">{agent.conversationCount24h}</span>
                </div>
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClass}`}>
                    {statusText}
                </div>
            </div>
        </button>
    );
};

const AgentsPage: React.FC = () => {
    const { t } = useLanguage();
    const { goBack, viewHistory, navigateTo, agents, handleStartEditAgent } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
        navigateTo: state.navigateTo,
        agents: state.agents,
        handleStartEditAgent: state.handleStartEditAgent,
    }));
    const canGoBack = viewHistory.length > 1;

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-7xl mx-auto">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                     <div className="flex items-center gap-4">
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
                            <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('agents.title')}</h1>
                            <p className="text-slate-600 dark:text-slate-400 mt-2">{t('agents.description')}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigateTo('CreateAgent')}
                        className="mt-4 sm:mt-0 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        {t('agents.button.new')}
                    </button>
                </header>

                <main>
                    {agents.length > 0 ? (
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {agents.map(agent => (
                                <AgentCard key={agent.id} agent={agent} onEdit={handleStartEditAgent} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
                            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">No agents found</h3>
                            <p className="text-slate-500 dark:text-slate-400 mt-2">Get started by creating your first AI agent.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default AgentsPage;