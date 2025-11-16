

import React, { useState } from 'react';
import { AgentConfig, Prompt } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { CheckIcon, PlusIcon, SearchIcon, ChevronDownIcon } from './icons';
import { useStore } from '../store/store';

interface AgentConfigStepProps {
  config: AgentConfig;
  updateConfig: (data: Partial<AgentConfig>) => void;
}

const AgentConfigStep: React.FC<AgentConfigStepProps> = ({ config, updateConfig }) => {
  const { t } = useLanguage();
  const { navigateTo, prompts, bitrix24Bots } = useStore(state => ({
      navigateTo: state.navigateTo,
      prompts: state.prompts,
      bitrix24Bots: state.bitrix24Bots,
  }));
  const [searchTerm, setSearchTerm] = useState('');

  const handlePromptSelection = (promptId: string) => {
    const newSelection = config.selectedPromptIds.includes(promptId)
      ? config.selectedPromptIds.filter(id => id !== promptId)
      : [...config.selectedPromptIds, promptId];
    updateConfig({ selectedPromptIds: newSelection });
  };

  const filteredPrompts = prompts.filter(prompt =>
    prompt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prompt.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedBot = bitrix24Bots.find(b => b.id === config.bitrix24BotSelection);

  return (
    <div>
      <style>{`
        .dark select option {
          background: #1e293b; /* slate-800 */
          color: #e2e8f0; /* slate-200 */
        }
      `}</style>
      <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm">
        {t('onboarding.agent.description')}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-6">
        <div>
          <label htmlFor="bitrix-bot-selection" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              {t('onboarding.agent.associate.label')}
          </label>
          <div className="relative mt-1">
            <select
              id="bitrix-bot-selection"
              value={config.bitrix24BotSelection}
              onChange={(e) => updateConfig({ bitrix24BotSelection: e.target.value })}
              className="appearance-none block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 pl-3 pr-10 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="" disabled>{t('onboarding.agent.associate.helper')}</option>
              <option value="new">{t('onboarding.agent.associate.createNew')}</option>
              {bitrix24Bots.map(bot => (
                <option key={bot.id} value={bot.id}>{bot.name}</option>
              ))}
            </select>
             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                <ChevronDownIcon className="h-4 w-4" />
            </div>
          </div>
           {config.bitrix24BotSelection && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {config.bitrix24BotSelection === 'new'
                      ? t('onboarding.agent.associate.feedback.new')
                      : t('onboarding.agent.associate.feedback.existing', { botName: selectedBot?.name || '' })
                  }
              </p>
          )}
        </div>

        <div className="space-y-6">
            <div>
              <label htmlFor="agent-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                {t('onboarding.agent.name')}
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  id="agent-name"
                  value={config.agentName || ''}
                  onChange={(e) => updateConfig({ agentName: e.target.value })}
                  className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                  placeholder="e.g., WhatsApp Assistant"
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
                        value={config.agentDescription || ''}
                        onChange={(e) => updateConfig({ agentDescription: e.target.value })}
                        className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                        placeholder="e.g., E-commerce support for 'The Cool Store'"
                    />
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t('onboarding.agent.description.helper')}</p>
            </div>
        </div>

        <div>
            <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {t('onboarding.agent.prompts.select')}
                </label>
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

            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {filteredPrompts.length > 0 ? (
                    filteredPrompts.map(prompt => {
                        const isSelected = config.selectedPromptIds.includes(prompt.id);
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
    </div>
  );
};

export default AgentConfigStep;
