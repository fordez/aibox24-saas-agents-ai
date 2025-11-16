
import React from 'react';
import { AgentConfig } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
import { ChevronDownIcon } from './icons';

interface CredentialStepProps {
  config: AgentConfig;
  updateConfig: (data: Partial<AgentConfig>) => void;
}

const CredentialStep: React.FC<CredentialStepProps> = ({ config, updateConfig }) => {
  const { t } = useLanguage();
  const { apiCredentials, navigateTo, setActiveSettingsTab } = useStore(state => ({
      apiCredentials: state.apiCredentials,
      navigateTo: state.navigateTo,
      setActiveSettingsTab: state.setActiveSettingsTab,
  }));
  
  const handleManageCredentials = () => {
    setActiveSettingsTab('Integrations');
    navigateTo('Settings');
  }

  return (
    <div>
        <style>{`
        .dark select option {
          background: #1e293b; /* slate-800 */
          color: #e2e8f0; /* slate-200 */
        }
      `}</style>
      <p className="mt-1 text-slate-600 dark:text-slate-400 text-sm">
        {t('onboarding.credential.description')}
      </p>
      <div className="mt-4">
        <label htmlFor="credential-id" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          {t('onboarding.credential.label')}
        </label>
        <div className="mt-1 flex items-center gap-3">
          <div className="relative flex-grow">
             <select
                id="credential-id"
                value={config.credentialId}
                onChange={(e) => updateConfig({ credentialId: e.target.value })}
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
        {/* FIX: Inlined event handler to prevent type mismatch between MouseEvent<HTMLParagraphElement> and MouseEvent<HTMLAnchorElement>. */}
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400" dangerouslySetInnerHTML={{ __html: t('onboarding.credential.docs')}} onClick={(e) => { if (e.target instanceof HTMLAnchorElement) { e.preventDefault(); handleManageCredentials(); } }} />
      </div>
    </div>
  );
};

export default CredentialStep;