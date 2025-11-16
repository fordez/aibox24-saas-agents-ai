
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { PlusIcon, ClipboardListIcon, ArrowLeftIcon, SearchIcon } from './icons';
import { Prompt } from '../types';
import { useStore } from '../store/store';

const PromptCard: React.FC<{ prompt: Prompt, onEdit: (prompt: Prompt) => void }> = ({ prompt, onEdit }) => {
    return (
        <button 
            onClick={() => onEdit(prompt)}
            className="w-full text-left bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative"
        >
            <div className="p-3 bg-blue-100 dark:bg-blue-500/10 rounded-lg mb-4">
                <ClipboardListIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 pr-8">{prompt.name}</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2 flex-grow">{prompt.description}</p>
        </button>
    );
};

const PromptsPage: React.FC = () => {
    const { t } = useLanguage();
    const { goBack, viewHistory, navigateTo, prompts, handleStartEditPrompt } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
        navigateTo: state.navigateTo,
        prompts: state.prompts,
        handleStartEditPrompt: state.handleStartEditPrompt,
    }));
    const canGoBack = viewHistory.length > 1;
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPrompts = prompts.filter(prompt =>
        prompt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                            <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('prompts.title')}</h1>
                            <p className="text-slate-600 dark:text-slate-400 mt-2">{t('prompts.description')}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigateTo('CreatePrompt')}
                        className="mt-4 sm:mt-0 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        {t('prompts.button.new')}
                    </button>
                </header>

                <main>
                    <div className="mb-8 relative">
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={t('prompts.search.placeholder')}
                            className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg py-3 pl-12 pr-4 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 dark:placeholder-slate-500"
                        />
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <SearchIcon className="w-5 h-5 text-slate-400" />
                        </div>
                    </div>
                    {filteredPrompts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPrompts.map(prompt => (
                                <PromptCard key={prompt.id} prompt={prompt} onEdit={handleStartEditPrompt} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl">
                            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">{t('prompts.search.noResults')}</h3>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default PromptsPage;
