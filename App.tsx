
import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AgentsPage from './components/AgentsPage';
import PromptsPage from './components/PromptsPage';
import BillingPage from './components/BillingPage';
import DashboardPage from './components/DashboardPage';
import AnalyticsPage from './components/AnalyticsPage';
import SettingsPage from './components/SettingsPage';
import HelpPage from './components/HelpPage';
import PromptCreationForm from './components/PromptCreationForm';
import AgentOnboarding from './components/AgentOnboarding';
import AgentEditForm from './components/AgentEditForm';
import CredentialEditModal from './components/CredentialEditModal';
import NotificationsPage from './components/NotificationsPage';
import { LanguageProvider } from './contexts/LanguageContext';
import { useLanguage } from './contexts/LanguageContext';
import { useStore } from './store/store';

const DeleteConfirmationModal: React.FC<{ 
    itemName: string, 
    itemType: 'prompt' | 'agent' | 'credential', 
    onConfirm: () => void, 
    onCancel: () => void 
}> = ({ itemName, itemType, onConfirm, onCancel }) => {
    const { t } = useLanguage();
    return (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{t(`${itemType}s.delete.confirm.title`)}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{t(`${itemType}s.delete.confirm.message`, { itemName })}</p>
                <div className="mt-6 flex justify-end gap-4">
                    <button onClick={onCancel} className="px-4 py-2 text-sm font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">{t('prompts.delete.confirm.button.cancel')}</button>
                    <button onClick={onConfirm} className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded-lg shadow-sm hover:bg-red-600">{t('prompts.delete.confirm.button.delete')}</button>
                </div>
            </div>
        </div>
    )
}

const AppContent: React.FC = () => {
  const { 
    activeView, 
    promptToDelete, confirmPromptDelete, setPromptToDelete,
    agentToDelete, confirmAgentDelete, setAgentToDelete,
    editingCredential, setEditingCredential,
    credentialToDelete, confirmCredentialDelete, setCredentialToDelete
  } = useStore(state => ({
    activeView: state.viewHistory[state.viewHistory.length - 1],
    promptToDelete: state.promptToDelete,
    confirmPromptDelete: state.confirmPromptDelete,
    setPromptToDelete: state.setPromptToDelete,
    agentToDelete: state.agentToDelete,
    confirmAgentDelete: state.confirmAgentDelete,
    setAgentToDelete: state.setAgentToDelete,
    editingCredential: state.editingCredential,
    setEditingCredential: state.setEditingCredential,
    credentialToDelete: state.credentialToDelete,
    confirmCredentialDelete: state.confirmCredentialDelete,
    setCredentialToDelete: state.setCredentialToDelete,
  }));
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeView]);

  const renderContent = () => {
    switch (activeView) {
      case 'Agents':
        return <AgentsPage />;
      case 'CreateAgent':
        return <AgentOnboarding />;
      case 'Prompts':
        return <PromptsPage />;
      case 'CreatePrompt':
        return <PromptCreationForm />;
      case 'EditPrompt':
        return <PromptCreationForm />;
      case 'EditAgent':
        return <AgentEditForm />
      case 'Dashboard':
        return <DashboardPage />;
      case 'Analytics':
        return <AnalyticsPage />;
      case 'Billing':
        return <BillingPage />;
      case 'Settings':
        return <SettingsPage />;
      case 'Help':
        return <HelpPage />;
      case 'Notifications':
        return <NotificationsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 font-sans">
      <Sidebar />
      <Header />
      <main className="md:pl-72 transition-all duration-300 relative pt-20">
        {renderContent()}
      </main>
      {promptToDelete && (
          <DeleteConfirmationModal
              itemType="prompt"
              itemName={promptToDelete.name}
              onConfirm={confirmPromptDelete}
              onCancel={() => setPromptToDelete(null)}
          />
      )}
      {agentToDelete && (
          <DeleteConfirmationModal
              itemType="agent"
              itemName={agentToDelete.name}
              onConfirm={confirmAgentDelete}
              onCancel={() => setAgentToDelete(null)}
          />
      )}
       {credentialToDelete && (
          <DeleteConfirmationModal
              itemType="credential"
              itemName={credentialToDelete.name}
              onConfirm={confirmCredentialDelete}
              onCancel={() => setCredentialToDelete(null)}
          />
      )}
      {editingCredential && (
        <CredentialEditModal
            credential={editingCredential}
            onClose={() => setEditingCredential(null)}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
    const language = useStore(state => state.language);
    const theme = useStore(state => state.theme);
    const setTheme = useStore(state => state.setTheme);

    // Effect to initialize theme on load
    useEffect(() => {
        setTheme(theme);
    }, []);

    return (
        <LanguageProvider language={language}>
            <AppContent />
        </LanguageProvider>
    );
}

export default App;