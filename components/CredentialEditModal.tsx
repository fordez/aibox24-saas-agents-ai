
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
import { ApiCredential } from '../types';

interface CredentialEditModalProps {
    onClose: () => void;
    credential: ApiCredential | {};
}

const CredentialEditModal: React.FC<CredentialEditModalProps> = ({ onClose, credential }) => {
    const { t } = useLanguage();
    const { saveCredential } = useStore(state => ({
        saveCredential: state.saveCredential,
    }));

    const [formData, setFormData] = useState<Partial<ApiCredential>>({
        name: '',
        provider: 'OpenAI',
        apiKey: '',
        model: ''
    });

    const isEditing = 'id' in credential;

    useEffect(() => {
        if (isEditing) {
            setFormData({
                id: credential.id,
                name: credential.name,
                provider: credential.provider,
                apiKey: '', // For security, don't pre-fill API key
                model: credential.model
            });
        }
    }, [credential, isEditing]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // FIX: Assert formData to the type expected by saveCredential.
        // This is safe because the form's `required` attributes ensure the properties exist.
        saveCredential(formData as Omit<ApiCredential, 'id'> & { id?: string });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-lg p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                    {isEditing ? t('settings.integrations.modal.editTitle') : t('settings.integrations.modal.addTitle')}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.integrations.modal.name')}</label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="provider" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.integrations.modal.provider')}</label>
                        <select
                            id="provider"
                            value={formData.provider}
                            onChange={handleChange}
                            className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value="OpenAI">OpenAI</option>
                            <option value="Gemini">Gemini</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="apiKey" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.integrations.modal.apiKey')}</label>
                        <input
                            type="password"
                            id="apiKey"
                            value={formData.apiKey}
                            onChange={handleChange}
                            placeholder={isEditing ? t('settings.integrations.modal.apiKey.placeholder') : ''}
                            className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            required={!isEditing}
                        />
                    </div>
                     <div>
                        <label htmlFor="model" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('settings.integrations.modal.model')}</label>
                        <input
                            type="text"
                            id="model"
                            value={formData.model}
                            onChange={handleChange}
                            className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="e.g., gpt-4o, gemini-2.5-flash"
                            required
                        />
                    </div>
                    <div className="mt-6 flex justify-end gap-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600">{t('prompts.creation.button.cancel')}</button>
                        <button type="submit" className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700">{t('settings.integrations.modal.save')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CredentialEditModal;