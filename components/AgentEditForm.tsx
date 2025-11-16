

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeftIcon, CheckIcon, SearchIcon, KeyIcon, RobotIcon, PlusIcon, ChevronDownIcon } from './icons';
import { Agent } from '../types';
import { useStore } from '../store/store';
import ToggleSwitch from './ToggleSwitch';

interface AgentEditFormProps {}

const PanelSection: React.FC<{
  title: string;
  icon: React.ReactElement<{ className?: string }>;
  isComplete: boolean;
  children: React.ReactNode;
}> = ({ title, icon, isComplete, children }) => {
  const { t } = useLanguage();
  return (
    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg shadow-slate-900/5 dark:shadow-black/20 overflow-hidden transition-all duration-300">
      <div className="flex items-center justify-between p-4 sm:p-5 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
            <div className="text-blue-600 dark:text-blue-400">{React.cloneElement(icon, { className: 'w-6 h-6' })}</div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
        </div>
        {isComplete && (
            <div className="flex items-center gap-2 text-green-400 animate-fade-in">
                <CheckIcon className="w-5 h-5" />
                <span className="text-sm font-medium hidden sm:inline">{t('onboarding.panel.completed')}</span>
            </div>
        )}
      </div>
      <div className="p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
};


const AgentEditForm: React.FC<AgentEditFormProps> = () => {
    const { t } = useLanguage();
    const { 
        goBack, handleSaveAgent, handleAgentDeleteRequest, editingAgent, 
        prompts, navigateTo, bitrix24Bots, apiCredentials, setActiveSettingsTab
    } = useStore(state => ({
        goBack: state.goBack,
        handleSaveAgent: state.handleSaveAgent,
        handleAgentDeleteRequest: state.handleAgentDeleteRequest,
        editingAgent: state.editingAgent,
        prompts: state.prompts,
        navigateTo: state.navigateTo,
        bitrix24Bots: state.bitrix24Bots,
        apiCredentials: state.apiCredentials,
        setActiveSettingsTab: state.setActiveSettingsTab,
    }));
    
    const [credentialId, setCredentialId] = useState('');
    const [bitrix24BotSelection, setBitrix24BotSelection] = useState('');
    const [agentName, setAgentName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedPromptIds, setSelectedPromptIds] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [status, setStatus] = useState<'Active' | 'Inactive'>('Inactive');


    useEffect(() => {
        if (editingAgent) {
            setCredentialId(editingAgent.credentialId);
            setBitrix24BotSelection(editingAgent.bitrix24BotId);
            setAgentName(editingAgent.name);
            setDescription(editingAgent.description);
            setSelectedPromptIds(editingAgent.selectedPromptIds);
            setStatus(editingAgent.status);
        }
    }, [editingAgent]);
    
    const selectedBot = bitrix24Bots.find(b => b.id === bitrix24BotSelection);

    if (!editingAgent) {
        return null;
    }

    const handlePromptSelection = (promptId: string) => {
        const newSelection = selectedPromptIds.includes(promptId)
            ? selectedPromptIds.filter(id => id !== promptId)
            : [...selectedPromptIds, promptId];
        setSelectedPromptIds(newSelection);
    };
    
    const handleManageCredentials = () => {
        setActiveSettingsTab('Integrations');
        navigateTo('Settings');
    };

    const handleSave = () => {
        handleSaveAgent({
            id: editingAgent.id,
            credentialId,
            bitrix24BotId: bitrix24BotSelection,
            name: agentName,
            description,
            selectedPromptIds,
            status,
        });
    };

    const filteredPrompts = prompts.filter(prompt =>
        prompt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const isConfigComplete = agentName.trim() !== '' && description.trim() !== '' && selectedPromptIds.length > 0 && bitrix24BotSelection !== '' && credentialId !== '';

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
             <style>{`
                .dark select option {
                    background: #1e293b; /* slate-800 */
                    color: #e2e8f0; /* slate-200 */
                }
            `}</style>
            <div className="w-full max-w-4xl mx-auto">
                 <header className="flex items-center gap-4 mb-8 relative justify-center">
                    <button onClick={goBack} aria-label="Go back" className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('agents.edit.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{t('agents.edit.description')}</p>
                    </div>
                </header>

                <main className="space-y-6">
                    <PanelSection title={t('onboarding.panel.connect')} icon={<KeyIcon />} isComplete={!!credentialId}>
                        <div>
                            <label htmlFor="credential-id" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                            {t('agents.edit.credentials.label')}
                            </label>
                            <div className="mt-1 flex items-center gap-3">
                                <div className="relative flex-grow">
                                    <select
                                        id="credential-id"
                                        value={credentialId}
                                        onChange={(e) => setCredentialId(e.target.value)}
                                        className="appearance-none block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 pl-3 pr-10 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
                                    >
                                        <option value="" disabled>{t('onboarding.credential.placeholder')}</option>
                                        {apiCredentials.map(cred => (
                                            <option key={cred.id} value={cred.id}>{cred.name} ({cred.provider} - {cred.model})</option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                                        <ChevronDownIcon className="h-4 w-4" />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleManageCredentials}
                                    className="px-4 py-2 text-sm font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 whitespace-nowrap"
                                >
                                    {t('onboarding.credential.manage')}
                                </button>
                            </div>
                        </div>
                    </PanelSection>
                    
                    <PanelSection title={t('onboarding.panel.configure')} icon={<RobotIcon />} isComplete={isConfigComplete}>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('agents.edit.status.label')}</label>
                                <div className="mt-2 flex items-center gap-4">
                                    <ToggleSwitch enabled={status === 'Active'} setEnabled={(enabled) => setStatus(enabled ? 'Active' : 'Inactive')} />
                                    <p className={`text-sm ${status === 'Active' ? 'text-green-600 dark:text-green-400' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {status === 'Active' ? t('agents.edit.status.active') : t('agents.edit.status.inactive')}
                                    </p>
                                </div>
                            </div>
                             <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                                <label htmlFor="bitrix-bot-selection" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {t('onboarding.agent.associate.label')}
                                </label>
                                <div className="relative mt-1">
                                    <select
                                        id="bitrix-bot-selection"
                                        value={bitrix24BotSelection}
                                        onChange={(e) => setBitrix24BotSelection(e.target.value)}
                                        className="appearance-none block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 pl-3 pr-10 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    >
                                        <option value="new">{t('onboarding.agent.associate.createNew')}</option>
                                        {bitrix24Bots.map(bot => (
                                            <option key={bot.id} value={bot.id}>{bot.name}</option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                                        <ChevronDownIcon className="h-4 w-4" />
                                    </div>
                                </div>
                                {bitrix24BotSelection && (
                                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                                        {bitrix24BotSelection === 'new'
                                            ? t('onboarding.agent.associate.feedback.new')
                                            : t('onboarding.agent.associate.feedback.existing', { botName: selectedBot?.name || '' })
                                        }
                                    </p>
                                )}
                            </div>
                            
                            <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                                <div>
                                    <label htmlFor="agent-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('agents.edit.name.label')}</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="agent-name"
                                            value={agentName}
                                            onChange={(e) => setAgentName(e.target.value)}
                                            className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                    </div>
                                </div>
                                
                                <div>
                                    <label htmlFor="agent-description" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                        {t('onboarding.agent.description.label')}
                                    </label>
                                    <div className="mt-1">
                                        <textarea
                                            id="agent-description"
                                            rows={3}
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                    </div>
                                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t('onboarding.agent.description.helper')}</p>
                                </div>
                            </div>
                            
                            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('agents.edit.prompts.label')}</label>
                                    <button 
                                        type="button"
                                        onClick={() => navigateTo('CreatePrompt')}
                                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                                    >
                                        <PlusIcon className="w-4 h-4"/>
                                        {t('onboarding.agent.prompts.createNew')}
                                    </button>
                                </div>
                                
                                <div className="relative mb-3">
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder={t('onboarding.agent.prompts.search.placeholder')}
                                        className="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg py-2 pl-10 pr-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 dark:placeholder-slate-500"
                                    />
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                        <SearchIcon className="w-5 h-5 text-slate-400" />
                                    </div>
                                </div>

                                <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                                    {filteredPrompts.length > 0 ? (
                                        filteredPrompts.map(prompt => {
                                            const isSelected = selectedPromptIds.includes(prompt.id);
                                            return (
                                                <div
                                                    key={prompt.id}
                                                    onClick={() => handlePromptSelection(prompt.id)}
                                                    className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                                                        isSelected
                                                        ? 'border-blue-500 ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-500/10'
                                                        : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
                                                    }`}
                                                >
                                                    {isSelected && (
                                                        <div className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                                                            <CheckIcon className="h-3 w-3 text-white" />
                                                        </div>
                                                    )}
                                                    <p className="font-semibold text-slate-800 dark:text-slate-200">{prompt.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{prompt.description}</p>
                                                </div>
                                            )
                                        })
                                    ) : (
                                        <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                                            {t('onboarding.agent.prompts.search.noResults')}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </PanelSection>
                    
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            <button
                                type="button"
                                onClick={() => handleAgentDeleteRequest(editingAgent.id)}
                                className="px-5 py-2.5 text-sm text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-slate-700"
                            >
                                {t('agents.edit.button.delete')}
                            </button>
                        </div>
                        <div className="flex items-center gap-4">
                            <button type="button" onClick={goBack} className="px-6 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">
                                {t('prompts.creation.button.cancel')}
                            </button>
                            <button type="button" onClick={handleSave} disabled={!isConfigComplete} className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-800 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed">
                                {t('agents.edit.button.update')}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AgentEditForm;