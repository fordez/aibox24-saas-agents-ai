

import React, { useState, useEffect, useRef } from 'react';
import { RobotIcon, MessageIcon, ClockIcon, ChevronDownIcon, ArrowLeftIcon, CheckIcon, TrendingUpIcon, ShieldCheckIcon, ClipboardListIcon, ExportIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';

type DateRange = '7d' | '30d' | '90d';
type ChartTab = 'conversations' | 'leadsDeals' | 'tasks';


interface AnalyticsPageProps {}

const DonutChart: React.FC<{
    title: string;
    data: { labelKey: string; value: number; color: string }[];
    totalValue: number;
    isLabelTranslatable?: boolean;
}> = ({ title, data, totalValue, isLabelTranslatable = true }) => {
    const { t } = useLanguage();
    const circumference = 2 * Math.PI * 15.9155; // 2 * pi * r
    let offset = 0;

    return (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6 h-full">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{title}</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="relative w-40 h-40 flex-shrink-0">
                    <svg viewBox="0 0 36 36" className="w-full h-full">
                        <circle cx="18" cy="18" r="15.9155" fill="none" className="stroke-current text-slate-200 dark:text-slate-700" strokeWidth="3"></circle>
                        {data.map((item, index) => {
                            const dasharray = ((item.value / (totalValue || 1)) * circumference).toFixed(2);
                            const strokeDashoffset = -offset;
                            offset += parseFloat(dasharray);
                            return (
                                <circle
                                    key={index}
                                    cx="18"
                                    cy="18"
                                    r="15.9155"
                                    fill="none"
                                    className={`stroke-current ${item.color}`}
                                    strokeWidth="3"
                                    strokeDasharray={`${dasharray} ${circumference}`}
                                    strokeDashoffset={strokeDashoffset}
                                    transform="rotate(-90 18 18)"
                                />
                            );
                        })}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="text-3xl font-bold text-slate-800 dark:text-slate-200">{totalValue}</span>
                       <span className="text-sm text-slate-500 dark:text-slate-400">Total</span>
                    </div>
                </div>
                <ul className="space-y-2 w-full md:w-auto">
                    {data.map((item, index) => (
                        <li key={index} className="flex items-center text-sm">
                            <span className={`w-3 h-3 rounded-full mr-2 ${item.color.replace('text-', 'bg-')}`}></span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">{isLabelTranslatable ? t(item.labelKey) : item.labelKey}</span>
                            <span className="ml-auto text-slate-500 dark:text-slate-400 font-semibold">{item.value}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const AnalyticsPage: React.FC<AnalyticsPageProps> = () => {
    const { t } = useLanguage();
    const { 
        goBack, 
        viewHistory, 
        agents,
        agentPerformanceData,
        agentBreakdownData,
        analyticsKpis,
        performanceChartData,
        distributionData,
        agentSpecificAnalytics,
    } = useStore(state => ({
        goBack: state.goBack,
        viewHistory: state.viewHistory,
        agents: state.agents,
        agentPerformanceData: state.agentPerformanceData,
        agentBreakdownData: state.agentBreakdownData,
        analyticsKpis: state.analyticsKpis,
        performanceChartData: state.performanceChartData,
        distributionData: state.distributionData,
        agentSpecificAnalytics: state.agentSpecificAnalytics,
    }));
    const canGoBack = viewHistory.length > 1;
    const [dateRange, setDateRange] = useState<DateRange>('7d');
    const [selectedAgent, setSelectedAgent] = useState('all');
    const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
    const exportMenuRef = useRef<HTMLDivElement>(null);
    const [activeChartTab, setActiveChartTab] = useState<ChartTab>('conversations');


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
                setIsExportMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    // Determine which data to display based on agent selection
    const currentKpis = selectedAgent === 'all' 
        ? analyticsKpis[dateRange] 
        : agentSpecificAnalytics[selectedAgent]?.kpis[dateRange] || analyticsKpis[dateRange].map(k => ({ ...k, value: "0", trend: null }));

    const currentChartData = selectedAgent === 'all' 
        ? performanceChartData[dateRange] 
        : agentSpecificAnalytics[selectedAgent]?.performanceChartData[dateRange] || { conversations: [], leads: [], deals: [], completed: [], pending: [] };

    const currentDistributionData = selectedAgent === 'all' 
        ? distributionData[dateRange] 
        : agentSpecificAnalytics[selectedAgent]?.distributionData[dateRange] || { leads: [], deals: [] };
    
    const displayedAgentPerformanceData = selectedAgent === 'all'
        ? agentPerformanceData
        : agentPerformanceData.filter(agent => agent.id === selectedAgent);
    
    const totalConversationsForBreakdown = parseFloat(analyticsKpis[dateRange][0].value.replace(',', ''));


    const generatePath = (dataPoints: number[], width: number, height: number) => {
        if (!dataPoints || dataPoints.length === 0) return "M 0 0";
        const maxVal = Math.max(...dataPoints, 1);
        const pointInterval = dataPoints.length > 1 ? width / (dataPoints.length - 1) : width;
        
        return dataPoints.map((p, i) => {
            const x = i * pointInterval;
            const y = height - (p / maxVal * (height - 20)) - 10;
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
        }).join(' ');
    };

    const tabs: {id: ChartTab; label: string}[] = [
        { id: 'conversations', label: t('analytics.chart.tabs.conversations') },
        { id: 'leadsDeals', label: t('analytics.chart.tabs.leadsDeals') },
        { id: 'tasks', label: t('analytics.chart.tabs.tasks') },
    ];

    const trendPeriodText = {
        '7d': t('analytics.trend.week'),
        '30d': t('analytics.trend.month'),
        '90d': t('analytics.trend.quarter'),
    }[dateRange];
    
    return (
        <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-7xl mx-auto">
                 <header className="flex items-center gap-4 mb-6">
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
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('analytics.title')}</h1>
                        <p className="text-slate-600 dark:text-slate-400 mt-2">{t('analytics.description')}</p>
                    </div>
                </header>

                {/* Control Bar */}
                <section className="mb-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex flex-wrap items-end gap-4 sm:gap-6">
                         {/* Date Range Selector */}
                        <div>
                            <label htmlFor="date-range" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">{t('analytics.filter.dateRange')}</label>
                            <div className="relative">
                                <select
                                    id="date-range"
                                    value={dateRange}
                                    onChange={(e) => setDateRange(e.target.value as DateRange)}
                                    className="appearance-none w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg py-2 pl-3 pr-10 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    aria-label={t('analytics.dateRange.label')}
                                >
                                    <option value="7d">{t('analytics.dateRange.7d')}</option>
                                    <option value="30d">{t('analytics.dateRange.30d')}</option>
                                    <option value="90d">{t('analytics.dateRange.90d')}</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                    <ChevronDownIcon className="h-4 w-4" />
                                </div>
                            </div>
                        </div>

                        {/* Agent Selector */}
                        <div>
                            <label htmlFor="agent-select" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">{t('analytics.filter.agent')}</label>
                            <div className="relative">
                                <select
                                    id="agent-select"
                                    value={selectedAgent}
                                    onChange={(e) => setSelectedAgent(e.target.value)}
                                    className="appearance-none w-full sm:w-auto bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg py-2 pl-3 pr-10 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="all">{t('analytics.filter.agent.all')}</option>
                                    {agents.map(agent => <option key={agent.id} value={agent.id}>{agent.name}</option>)}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                                    <ChevronDownIcon className="h-4 w-4" />
                                </div>
                            </div>
                        </div>

                        {/* Export Button */}
                        <div className="relative ml-auto" ref={exportMenuRef}>
                            <button
                                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-600"
                            >
                                <ExportIcon className="w-4 h-4" />
                                {t('analytics.export.button')}
                            </button>
                             {isExportMenuOpen && (
                                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 rounded-md shadow-lg py-1 border border-slate-200 dark:border-slate-700 z-10 animate-fade-in-down">
                                    <a href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('analytics.export.csv')}</a>
                                    <a href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('analytics.export.pdf')}</a>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
                
                <main className="grid grid-cols-1 gap-6">
                    {/* KPI Cards */}
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentKpis.map(item => (
                            <div key={item.title} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-5">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t(item.title)}</p>
                                    <div className="text-slate-400">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-2">{item.value}</p>
                                {item.trend && (
                                    <p className="text-xs text-green-500 mt-1 flex items-center">
                                        <TrendingUpIcon className="w-4 h-4 mr-1"/>
                                        {item.trend} {trendPeriodText}
                                    </p>
                                )}
                            </div>
                        ))}
                    </section>

                    {/* Trends Chart */}
                    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{t('analytics.chart.trends.title')}</h3>
                            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg mt-3 sm:mt-0">
                                {tabs.map(tab => (
                                    <button 
                                        key={tab.id}
                                        onClick={() => setActiveChartTab(tab.id)}
                                        className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 ${activeChartTab === tab.id ? 'bg-white dark:bg-slate-800 shadow text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50'}`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="h-64 relative">
                            {(() => {
                                const data = currentChartData;
                                const width = 500;
                                const height = 200;

                                switch (activeChartTab) {
                                    case 'leadsDeals': {
                                        const path1 = generatePath(data.leads, width, height);
                                        const path2 = generatePath(data.deals, width, height);
                                        return (
                                            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
                                                <path d={path1} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                                                <path d={path2} fill="none" stroke="#6366f1" strokeWidth="2.5" />
                                            </svg>
                                        );
                                    }
                                    case 'tasks': {
                                        const path1 = generatePath(data.completed, width, height);
                                        const path2 = generatePath(data.pending, width, height);
                                        return (
                                            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
                                                <path d={path1} fill="none" stroke="#22c55e" strokeWidth="2.5" />
                                                <path d={path2} fill="none" stroke="#f43f5e" strokeWidth="2.5" />
                                            </svg>
                                        );
                                    }
                                    case 'conversations':
                                    default: {
                                        const path = generatePath(data.conversations, width, height);
                                        return (
                                            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
                                                <path d={path} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                                                <path d={`${path} L ${width} ${height} L 0 ${height} Z`} fill="url(#gradient)" />
                                                <defs>
                                                    <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2"/>
                                                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                        );
                                    }
                                }
                            })()}
                        </div>
                        <div className="flex justify-center items-center gap-6 mt-2 h-5">
                            {(() => {
                                switch (activeChartTab) {
                                    case 'leadsDeals':
                                        return (
                                            <>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{t('analytics.chart.legend.leads')}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-sm bg-indigo-500"></div>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{t('analytics.chart.legend.deals')}</span>
                                                </div>
                                            </>
                                        );
                                    case 'tasks':
                                        return (
                                            <>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-sm bg-green-500"></div>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{t('analytics.chart.legend.completed')}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-sm bg-rose-500"></div>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{t('analytics.chart.legend.pending')}</span>
                                                </div>
                                            </>
                                        );
                                    default:
                                        return null;
                                }
                            })()}
                        </div>
                    </section>
                    
                    {/* Distribution Charts */}
                    <section>
                         <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight mb-4">{t('analytics.distribution.title')}</h2>
                         <div className={`grid grid-cols-1 gap-6 ${selectedAgent === 'all' ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
                            <DonutChart 
                                title={t('analytics.distribution.leads.title')}
                                data={currentDistributionData.leads}
                                totalValue={currentDistributionData.leads.reduce((sum, item) => sum + item.value, 0)}
                            />
                            <DonutChart 
                                title={t('analytics.distribution.deals.title')}
                                data={currentDistributionData.deals}
                                totalValue={currentDistributionData.deals.reduce((sum, item) => sum + item.value, 0)}
                            />
                             {selectedAgent === 'all' && (
                                <DonutChart 
                                    title={t('analytics.chart.breakdown.title')}
                                    data={agentBreakdownData.map(d => ({...d, value: Math.round(totalConversationsForBreakdown * (d.value / 100))}))}
                                    totalValue={totalConversationsForBreakdown}
                                    isLabelTranslatable={false}
                                />
                             )}
                         </div>
                    </section>

                    {/* Agent Performance Table */}
                    <section className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">{t('analytics.table.title')}</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-700/50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 rounded-l-lg">{t('analytics.table.header.agentName')}</th>
                                        <th scope="col" className="px-6 py-3">{t('analytics.table.header.conversations')}</th>
                                        <th scope="col" className="px-6 py-3">{t('analytics.table.header.resolutionRate')}</th>
                                        <th scope="col" className="px-6 py-3">{t('analytics.table.header.leads')}</th>
                                        <th scope="col" className="px-6 py-3">{t('analytics.table.header.deals')}</th>
                                        <th scope="col" className="px-6 py-3">{t('analytics.table.header.tasks')}</th>
                                        <th scope="col" className="px-6 py-3 rounded-r-lg">{t('analytics.table.header.avgResponseTime')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayedAgentPerformanceData.map((agent) => (
                                        <tr key={agent.id} className="border-b dark:border-slate-700 last:border-0">
                                            <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2.5 h-2.5 rounded-full ${agent.status === 'Active' ? 'bg-green-400' : 'bg-slate-400'}`}></div>
                                                    {agent.name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{agent.conversations.toLocaleString()}</td>
                                            <td className="px-6 py-4">{agent.resolutionRate}%</td>
                                            <td className="px-6 py-4">{agent.leads}</td>
                                            <td className="px-6 py-4">{agent.deals}</td>
                                            <td className="px-6 py-4">{agent.tasks}</td>
                                            <td className="px-6 py-4">{agent.avgResponseTime}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                </main>
            </div>
        </div>
    );
};

export default AnalyticsPage;