import React from 'react';

interface PlaceholderProps {
  title: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="mb-8 text-left">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">This page is under construction.</p>
        </header>

        <main className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-10 text-center">
            <p className="text-slate-500 dark:text-slate-400">Content for the {title} section will be available soon.</p>
        </main>
      </div>
    </div>
  )
};

export default Placeholder;