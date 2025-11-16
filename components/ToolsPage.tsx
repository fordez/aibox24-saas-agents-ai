import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { PlusIcon, SearchIcon, CalculatorIcon, CalendarIcon } from './icons';

const mockTools = [
    { id: 'tool-1', name: 'tools.card.search.title', description: 'tools.card.search.description', icon: SearchIcon, color: 'sky' },
    { id: 'tool-2', name: 'tools.card.calculator.title', description: 'tools.card.calculator.description', icon: CalculatorIcon, color: 'indigo' },
    { id: 'tool-3', name: 'tools.card.calendar.title', description: 'tools.card.calendar.description', icon: CalendarIcon, color: 'green' },
];

const ToolCard: React.FC<{ tool: { id: string, name: string, description: string, icon: React.FC<{ className?: string }>, color: string } }> = ({ tool }) => {
    const { t } = useLanguage();
    const colorClasses = {
        sky: 'bg-sky-100 dark:bg-sky-500/10 text-sky-500 dark:text-sky-400',
        indigo: 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-500 dark:text-indigo-400',
        green: 'bg-green-100 dark:bg-green-500/10 text-green-500 dark:text-green-400',
    };
    
    return (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className={`p-3 rounded-lg mb-4 ${colorClasses[tool.color]}`}>
                <tool.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{t(tool.name)}</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2 flex-grow">{t(tool.description)}</p>
        </div>
    );
};


const ToolsPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-7xl mx-auto">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{t('tools.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{t('tools.description')}</p>
                    </div>
                    <button
                        className="mt-4 sm:mt-0 flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-sky-500 text-white rounded-lg shadow-md hover:bg-sky-600 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        {t('tools.button.new')}
                    </button>
                </header>

                <main>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {mockTools.map(tool => (
                            <ToolCard key={tool.id} tool={tool} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ToolsPage;