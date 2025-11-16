

import React, { useState, useCallback } from 'react';
import { AgentConfig } from '../types';
import CredentialStep from './ApiKeyStep';
import AgentConfigStep from './AgentConfigStep';
import { CompletionStep } from './CompletionStep';
import { KeyIcon, RobotIcon, CheckIcon, ArrowLeftIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';

interface PanelSectionProps {
  title: string;
  icon: React.ReactElement<{ className?: string }>;
  isComplete: boolean;
  children: React.ReactNode;
}

const PanelSection: React.FC<PanelSectionProps> = ({ title, icon, isComplete, children }) => {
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


const AgentOnboarding: React.FC = () => {
    const { t } = useLanguage();
    const { goBack, handleAgentCreated } = useStore(state => ({
        goBack: state.goBack,
        handleAgentCreated: state.handleAgentCreated,
    }));

    const [isActivated, setIsActivated] = useState(false);
    const [onboardingData, setOnboardingData] = useState<AgentConfig>({
        credentialId: '',
        selectedPromptIds: [],
        bitrix24BotSelection: '',
        agentName: '',
        agentDescription: '',
        status: 'Active',
    });

    const updateOnboardingData = useCallback((data: Partial<AgentConfig>) => {
        setOnboardingData((prevData) => ({ ...prevData, ...data }));
    }, []);

    const isCredentialComplete = onboardingData.credentialId.trim() !== '';
    const isAgentConfigComplete = 
        onboardingData.agentName.trim() !== '' &&
        onboardingData.agentDescription.trim() !== '' &&
        onboardingData.bitrix24BotSelection.trim() !== '';

    const canActivate = isCredentialComplete && isAgentConfigComplete && onboardingData.selectedPromptIds.length > 0;

    const handleActivate = () => {
        if (canActivate) {
            console.log("Activating agent with data:", onboardingData);
            setIsActivated(true);
        }
    };

    if (isActivated) {
        return <CompletionStep config={onboardingData} onFinish={() => handleAgentCreated(onboardingData)} />;
    }

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-4xl mx-auto">
                <header className="mb-8 relative flex items-center justify-center">
                    <button
                        onClick={goBack}
                        aria-label="Go back"
                        className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('onboarding.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{t('onboarding.description')}</p>
                    </div>
                </header>

                <main className="space-y-6">
                    <PanelSection title={t('onboarding.panel.connect')} icon={<KeyIcon />} isComplete={isCredentialComplete}>
                        <CredentialStep
                            config={onboardingData}
                            updateConfig={updateOnboardingData}
                        />
                    </PanelSection>

                    <PanelSection title={t('onboarding.panel.configure')} icon={<RobotIcon />} isComplete={isAgentConfigComplete && onboardingData.selectedPromptIds.length > 0}>
                        <AgentConfigStep
                            config={onboardingData}
                            updateConfig={updateOnboardingData}
                        />
                    </PanelSection>

                    <div className="flex justify-end items-center pt-4">
                        <button 
                            onClick={handleActivate} 
                            disabled={!canActivate}
                            className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-900 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-500 dark:disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                        >
                            {t('onboarding.button.activate')}
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AgentOnboarding;