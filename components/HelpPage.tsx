
import React, { useState } from 'react';
import { SearchIcon, ChevronDownIcon, LifebuoyIcon, BookOpenIcon, QuestionMarkCircleIcon, ArrowLeftIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';

const HelpPage: React.FC = () => {
    const { t } = useLanguage();
    const { goBack, viewHistory } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
    }));
    const canGoBack = viewHistory.length > 1;
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const faqs = [
        { question: t('help.faq.q1'), answer: t('help.faq.a1') },
        { question: t('help.faq.q2'), answer: t('help.faq.a2') },
        { question: t('help.faq.q3'), answer: t('help.faq.a3') },
        { question: t('help.faq.q4'), answer: t('help.faq.a4') }
    ];

    const handleFaqToggle = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-5xl mx-auto">
                <header className="mb-8 text-center relative">
                     {canGoBack && (
                        <button
                            onClick={goBack}
                            aria-label="Go back"
                            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <ArrowLeftIcon className="w-6 h-6" />
                        </button>
                    )}
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{t('help.title')}</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl mx-auto">{t('help.description')}</p>
                </header>

                <main className="space-y-8">
                    {/* Search Bar */}
                    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                        <div className="relative">
                            <input
                                type="search"
                                placeholder={t('help.search.placeholder')}
                                className="w-full bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg py-3 pl-12 pr-4 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 placeholder-slate-400 dark:placeholder-slate-500"
                            />
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                <SearchIcon className="w-5 h-5 text-slate-400" />
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 sm:p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <QuestionMarkCircleIcon className="w-6 h-6 text-sky-500" />
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{t('help.faq.title')}</h3>
                        </div>
                        <div>
                            {faqs.map((faq, index) => (
                                <FaqItem
                                    key={index}
                                    faq={faq}
                                    isOpen={openFaq === index}
                                    onToggle={() => handleFaqToggle(index)}
                                />
                            ))}
                        </div>
                    </section>

                    {/* Support Cards */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 flex flex-col items-start">
                             <div className="p-3 bg-indigo-100 dark:bg-indigo-500/10 rounded-lg mb-4">
                                <LifebuoyIcon className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
                            </div>
                            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('help.support.title')}</h4>
                            <p className="text-slate-600 dark:text-slate-400 mt-2 mb-4 flex-grow">{t('help.support.description')}</p>
                            <button className="w-full sm:w-auto px-5 py-2.5 bg-indigo-500 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 transition-colors">
                                {t('help.support.button')}
                            </button>
                        </div>
                         <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 flex flex-col items-start">
                            <div className="p-3 bg-green-100 dark:bg-green-500/10 rounded-lg mb-4">
                                <BookOpenIcon className="w-6 h-6 text-green-500 dark:text-green-400" />
                            </div>
                            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('help.docs.title')}</h4>
                            <p className="text-slate-600 dark:text-slate-400 mt-2 mb-4 flex-grow">{t('help.docs.description')}</p>
                            <button className="w-full sm:w-auto px-5 py-2.5 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-colors">
                                {t('help.docs.button')}
                            </button>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

// Accordion Item Component
const FaqItem: React.FC<{ faq: { question: string, answer: string }, isOpen: boolean, onToggle: () => void }> = ({ faq, isOpen, onToggle }) => {
    return (
        <div className="border-b border-slate-200 dark:border-slate-700">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center text-left py-4 px-1"
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-slate-800 dark:text-slate-200">{faq.question}</span>
                <ChevronDownIcon className={`w-5 h-5 text-slate-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="pb-4 px-1 text-slate-600 dark:text-slate-400">
                    {faq.answer}
                </div>
            </div>
        </div>
    );
};

export default HelpPage;
