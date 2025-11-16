
import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { LightningBoltIcon, ArrowLeftIcon, XIcon, SearchIcon } from './icons';
import { GoogleGenAI } from "@google/genai";
import { Prompt, Tool } from '../types';
import { useStore } from '../store/store';

const PromptCreationForm: React.FC = () => {
    const { t } = useLanguage();
    const { goBack, handleSavePrompt, editingPrompt, handlePromptDeleteRequest, tools } = useStore(state => ({
        goBack: state.goBack,
        handleSavePrompt: state.handleSavePrompt,
        editingPrompt: state.editingPrompt,
        handlePromptDeleteRequest: state.handlePromptDeleteRequest,
        tools: state.tools,
    }));

    const [promptName, setPromptName] = useState('');
    const [trigger, setTrigger] = useState('');
    const [promptContent, setPromptContent] = useState('');
    const [aiInstructions, setAiInstructions] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedToolIds, setSelectedToolIds] = useState<string[]>([]);
    const [isToolDropdownOpen, setIsToolDropdownOpen] = useState(false);
    const [toolSearchTerm, setToolSearchTerm] = useState('');
    const toolDropdownRef = useRef<HTMLDivElement>(null);

    const isEditing = !!editingPrompt;

    useEffect(() => {
        if (isEditing) {
            setPromptName(editingPrompt.name);
            setTrigger(editingPrompt.trigger);
            setPromptContent(editingPrompt.content);
            setSelectedToolIds(editingPrompt.selectedTools || []);
        } else {
            setPromptName('');
            setTrigger('');
            setPromptContent('');
            setSelectedToolIds([]);
        }
    }, [editingPrompt, isEditing]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (toolDropdownRef.current && !toolDropdownRef.current.contains(event.target as Node)) {
                setIsToolDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleGeneratePrompt = async () => {
        if (!aiInstructions) return;
        setIsGenerating(true);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const model = 'gemini-2.5-flash';
            const fullPrompt = `Based on these instructions, create a detailed and complete system prompt for a WhatsApp AI agent. The prompt should be ready to be used to instruct the agent on how to behave. Be specific and cover potential conversation flows. Instructions: "${aiInstructions}"`;
            
            const response = await ai.models.generateContent({
                model,
                contents: fullPrompt,
            });

            setPromptContent(response.text);
        } catch (error) {
            console.error("Error generating prompt:", error);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSave = () => {
        const promptData = {
            name: promptName,
            description: promptContent.substring(0, 100) + (promptContent.length > 100 ? '...' : ''),
            trigger,
            content: promptContent,
            selectedTools: selectedToolIds,
            ...(isEditing && { id: editingPrompt.id }),
        };
        handleSavePrompt(promptData);
    };

    const handleSelectTool = (toolId: string) => {
        setSelectedToolIds(prev => [...prev, toolId]);
        setToolSearchTerm('');
        setIsToolDropdownOpen(false);
    };

    const handleRemoveTool = (toolId: string) => {
        setSelectedToolIds(prev => prev.filter(id => id !== toolId));
    };

    const filteredTools = tools.filter(tool => 
        !selectedToolIds.includes(tool.id) &&
        t(tool.name).toLowerCase().includes(toolSearchTerm.toLowerCase())
    );
    
    const categoryTagColors: { [key: string]: string } = {
        'tools.category.lead': 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-400 border border-sky-300/50 dark:border-sky-700/50',
        'tools.category.opportunity': 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400 border border-green-300/50 dark:border-green-700/50',
        'tools.category.contact': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400 border border-indigo-300/50 dark:border-indigo-700/50',
        'tools.category.company': 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-400 border border-purple-300/50 dark:border-purple-700/50',
        'tools.category.task': 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400 border border-amber-300/50 dark:border-amber-700/50',
        'tools.category.call': 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-400 border border-rose-300/50 dark:border-rose-700/50',
        'tools.category.follow_up': 'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-400 border border-teal-300/50 dark:border-teal-700/50',
    };

    const categoryTextColors: { [key: string]: string } = {
        'tools.category.lead': 'text-sky-700 dark:text-sky-400',
        'tools.category.opportunity': 'text-green-700 dark:text-green-400',
        'tools.category.contact': 'text-indigo-700 dark:text-indigo-400',
        'tools.category.company': 'text-purple-700 dark:text-purple-400',
        'tools.category.task': 'text-amber-700 dark:text-amber-400',
        'tools.category.call': 'text-rose-700 dark:text-rose-400',
        'tools.category.follow_up': 'text-teal-700 dark:text-teal-400',
    };

    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-4xl mx-auto">
                <header className="flex items-center gap-4 mb-8">
                    <button
                        onClick={goBack}
                        aria-label="Go back"
                        className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <ArrowLeftIcon className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">
                            {isEditing ? t('prompts.edit.title') : t('prompts.creation.title')}
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">
                            {isEditing ? t('prompts.edit.description') : t('prompts.creation.description')}
                        </p>
                    </div>
                </header>

                <main className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 sm:p-8">
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="prompt-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                {t('prompts.creation.name.label')}
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="prompt-name"
                                    value={promptName}
                                    onChange={(e) => setPromptName(e.target.value)}
                                    className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                    placeholder={t('prompts.creation.name.placeholder')}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="trigger" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                {t('prompts.creation.trigger.label')}
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="trigger"
                                    value={trigger}
                                    onChange={(e) => setTrigger(e.target.value)}
                                    className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                    placeholder={t('prompts.creation.trigger.placeholder')}
                                />
                            </div>
                            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{t('prompts.creation.trigger.description')}</p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                {t('prompts.creation.tools.label')}
                            </label>
                            <div className="mt-1 relative" ref={toolDropdownRef}>
                                <div className="flex flex-wrap items-center gap-2 p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700">
                                    {selectedToolIds.map(id => {
                                        const tool = tools.find(t => t.id === id);
                                        if (!tool) return null;
                                        return (
                                            <span key={id} className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ${categoryTagColors[tool.category] || ''}`}>
                                                {t(tool.name)}
                                                <button type="button" onClick={() => handleRemoveTool(id)} className="text-inherit hover:opacity-75">
                                                    <XIcon className="w-3 h-3" />
                                                </button>
                                            </span>
                                        );
                                    })}
                                    <input 
                                        type="text"
                                        value={toolSearchTerm}
                                        onChange={e => setToolSearchTerm(e.target.value)}
                                        onFocus={() => setIsToolDropdownOpen(true)}
                                        placeholder={t('prompts.creation.tools.placeholder')}
                                        className="flex-grow bg-transparent border-none focus:ring-0 text-sm p-1 placeholder-slate-400 dark:placeholder-slate-500"
                                    />
                                </div>
                                {isToolDropdownOpen && filteredTools.length > 0 && (
                                    <ul className="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
                                        {filteredTools.map(tool => (
                                            <li
                                                key={tool.id}
                                                onClick={() => handleSelectTool(tool.id)}
                                                className="cursor-pointer px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                                            >
                                                <span className={`font-semibold ${categoryTextColors[tool.category]}`}>{t(tool.category)}</span>: {t(tool.name)}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-200 dark:border-slate-700">
                            <h4 className="text-md font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                <LightningBoltIcon className="w-5 h-5 text-yellow-400"/>
                                {t('prompts.creation.ai.title')}
                            </h4>
                             <div>
                                <label htmlFor="ai-instructions" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {t('prompts.creation.ai.instructions.label')}
                                </label>
                                <div className="mt-1 flex items-center gap-2">
                                    <input
                                        type="text"
                                        id="ai-instructions"
                                        value={aiInstructions}
                                        onChange={(e) => setAiInstructions(e.target.value)}
                                        className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                        placeholder={t('prompts.creation.ai.instructions.placeholder')}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleGeneratePrompt}
                                        disabled={isGenerating || !aiInstructions}
                                        className="px-4 py-2 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed whitespace-nowrap"
                                    >
                                        {isGenerating ? t('prompts.creation.ai.button.generating') : t('prompts.creation.ai.button')}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="prompt-content" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                {t('prompts.creation.content.label')}
                            </label>
                            <div className="mt-1">
                                <textarea
                                    id="prompt-content"
                                    rows={10}
                                    value={promptContent}
                                    onChange={(e) => setPromptContent(e.target.value)}
                                    className="block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-slate-400 dark:placeholder-slate-500"
                                    placeholder={t('prompts.creation.content.placeholder')}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div>
                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={() => handlePromptDeleteRequest(editingPrompt.id)}
                                        className="px-5 py-2 text-sm text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-50 dark:hover:bg-slate-700"
                                    >
                                        {t('prompts.edit.button.delete')}
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={goBack}
                                    className="px-6 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600"
                                >
                                    {t('prompts.creation.button.cancel')}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={!promptName || !trigger || !promptContent}
                                    className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-800 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed"
                                >
                                    {isEditing ? t('prompts.creation.button.update') : t('prompts.creation.button.save')}
                                </button>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default PromptCreationForm;
