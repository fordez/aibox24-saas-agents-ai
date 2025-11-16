
import React from "react";
import { AgentConfig } from "../types";
import { CheckIcon } from "./icons";
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from "../store/store";

interface CompletionStepProps {
  config: AgentConfig;
  onFinish: () => void;
}

// FIX: Switched to a named export to resolve module import errors in other components.
export const CompletionStep: React.FC<CompletionStepProps> = ({ config, onFinish }) => {
  const { t } = useLanguage();
  const { bitrix24Bots, apiCredentials } = useStore(state => ({ 
      bitrix24Bots: state.bitrix24Bots,
      apiCredentials: state.apiCredentials,
  }));

  const getAssociatedBotText = () => {
    if (config.bitrix24BotSelection === 'new') {
      return `New Bot in Bitrix24`;
    }
    const bot = bitrix24Bots.find(b => b.id === config.bitrix24BotSelection);
    return bot ? bot.name : 'Unknown';
  };

  const selectedCredential = apiCredentials.find(c => c.id === config.credentialId);

  return (
    <div className="flex flex-col items-center justify-center w-full p-4 sm:p-6 md:p-8">
      <div className="p-8 md:p-12 text-center">
        {/* Icono de éxito */}
        <div className="flex justify-center items-center mb-6">
          <div className="p-4 bg-green-500/10 rounded-full border border-green-500/30">
            <CheckIcon className="w-10 h-10 text-green-400" />
          </div>
        </div>

        {/* Título y mensaje */}
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {t('completion.title')}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          {t('completion.description', { agentName: config.agentName })}
        </p>

        {/* Resumen de configuración */}
        <div className="mt-8 text-left max-w-sm mx-auto bg-slate-100 dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100">
            {t('completion.summary.title')}
          </h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 mt-2 space-y-1">
            <li>
              <strong>{t('completion.summary.name')}</strong> {config.agentName}
            </li>
            <li>
              <strong>{t('completion.summary.description')}</strong> {config.agentDescription}
            </li>
             <li>
              <strong>{t('completion.summary.associatedBot')}</strong> {getAssociatedBotText()}
            </li>
            <li>
              <strong>{t('completion.summary.aiCredential')}</strong> {selectedCredential?.name || 'N/A'} ({selectedCredential?.model || 'N/A'})
            </li>
            <li>
              <strong>{t('completion.summary.prompts')}</strong> {config.selectedPromptIds.length} {t('completion.summary.prompts.selected')}
            </li>
            <li>
              <strong>{t('completion.summary.status')}</strong>{" "}
              <span className="text-green-400 font-medium">{t('completion.summary.status.active')}</span>
            </li>
          </ul>
        </div>

        {/* Botón de acción */}
        <div className="mt-8">
          <button
            onClick={onFinish}
            className="w-full sm:w-auto px-8 py-3 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-white dark:focus:ring-offset-slate-900 transition-all duration-200"
          >
            {t('completion.button.backToAgents')}
          </button>
        </div>
      </div>
    </div>
  );
};