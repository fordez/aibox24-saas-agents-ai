
import React, { useState } from 'react';
import { CreditCardIcon, CheckIcon, ArrowLeftIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';

// Mock data for billing history
const billingHistory = [
  { id: 'inv_1', date: 'June 1, 2024', amount: '$49.00', status: 'Paid', description: 'Pro Plan Subscription' },
  { id: 'inv_2', date: 'May 1, 2024', amount: '$49.00', status: 'Paid', description: 'Pro Plan Subscription' },
  { id: 'inv_3', date: 'April 1, 2024', amount: '$49.00', status: 'Paid', description: 'Pro Plan Subscription' },
];

interface BillingPageProps {}

const BillingPage: React.FC<BillingPageProps> = () => {
    const { t } = useLanguage();
    const { goBack, viewHistory } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
    }));
    const canGoBack = viewHistory.length > 1;
    const [cardDetails, setCardDetails] = useState({ name: 'John Doe', number: '•••• •••• •••• 4242', expiry: '12 / 25', cvc: '•••' });
    const [isEditing, setIsEditing] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCardDetails(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Saving card details:", cardDetails);
        setIsEditing(false); // Hide form after saving
    };

  return (
    <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <header className="flex items-center gap-4 mb-8">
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
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('billing.title')}</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-2">{t('billing.description')}</p>
            </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                {/* Current Plan Section */}
                <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{t('billing.plan.title')}</h3>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div>
                            <h4 className="font-bold text-blue-600 dark:text-blue-400">Pro Plan</h4>
                            <p className="mt-1">
                                <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">$49</span>
                                <span className="text-slate-600 dark:text-slate-400"> / month</span>
                            </p>
                        </div>
                        <button className="mt-4 sm:mt-0 px-4 py-2 text-sm font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600">{t('billing.plan.cancel')}</button>
                    </div>
                     <ul className="mt-6 space-y-2 text-slate-700 dark:text-slate-300 text-sm">
                        <li className="flex items-start"><CheckIcon className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-1" /><span>{t('billing.plan.feature.unlimited')}</span></li>
                        <li className="flex items-start"><CheckIcon className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-1" /><span>{t('billing.plan.feature.advanced')}</span></li>
                        <li className="flex items-start"><CheckIcon className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 mt-1" /><span>{t('billing.plan.feature.priority')}</span></li>
                    </ul>
                </section>

                {/* Payment Method Section */}
                <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{t('billing.payment.title')}</h3>
                        <button onClick={() => setIsEditing(!isEditing)} className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500">{isEditing ? t('billing.payment.cancelEdit') : t('billing.payment.update')}</button>
                    </div>

                    {!isEditing ? (
                        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                            <CreditCardIcon className="w-8 h-8 text-slate-500 dark:text-slate-400" />
                            <div>
                                <p className="font-medium text-slate-800 dark:text-slate-200">{t('billing.payment.cardEndingIn')}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{t('billing.payment.expires')}</p>
                            </div>
                        </div>
                    ) : (
                         <form onSubmit={handleSave} className="space-y-4 animate-fade-in">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('billing.payment.form.name')}</label>
                                <input type="text" id="name" value={cardDetails.name} onChange={handleChange} className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-500" placeholder="John Doe" required/>
                            </div>
                            <div>
                                <label htmlFor="number" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('billing.payment.form.number')}</label>
                                <input type="text" id="number" value={cardDetails.number} onChange={handleChange} className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-500" placeholder="•••• •••• •••• 4242" required/>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label htmlFor="expiry" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('billing.payment.form.expiry')}</label>
                                    <input type="text" id="expiry" value={cardDetails.expiry} onChange={handleChange} className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-500" placeholder="MM / YY" required/>
                                </div>
                                <div className="flex-1">
                                    <label htmlFor="cvc" className="block text-sm font-medium text-slate-700 dark:text-slate-300">{t('billing.payment.form.cvc')}</label>
                                    <input type="text" id="cvc" value={cardDetails.cvc} onChange={handleChange} className="mt-1 block w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm py-2 px-3 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-blue-500 focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-500" placeholder="123" required/>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-white dark:focus:ring-offset-slate-800">
                                    {t('billing.payment.form.save')}
                                </button>
                            </div>
                        </form>
                    )}
                </section>
            </div>
            
            <aside className="lg:col-span-1">
                <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{t('billing.history.title')}</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-700/50">
                                <tr>
                                    <th scope="col" className="px-4 py-3">{t('billing.history.header.date')}</th>
                                    <th scope="col" className="px-4 py-3">{t('billing.history.header.amount')}</th>
                                    <th scope="col" className="px-4 py-3">{t('billing.history.header.invoice')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {billingHistory.map((invoice) => (
                                    <tr key={invoice.id} className="border-b dark:border-slate-700">
                                        <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{invoice.date}</td>
                                        <td className="px-4 py-3">{invoice.amount}</td>
                                        <td className="px-4 py-3">
                                            <a href="#" className="font-medium text-blue-600 hover:underline">{t('billing.history.invoiceLink')}</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </aside>
        </main>
      </div>
    </div>
  );
};
export default BillingPage;
