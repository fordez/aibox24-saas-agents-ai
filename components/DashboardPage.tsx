

import React, { useState } from 'react';
import { RobotIcon, MessageIcon, TrendingUpIcon, CheckIcon, PlusIcon, DotsVerticalIcon, ArrowLeftIcon, ShieldCheckIcon, ClipboardListIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useStore } from '../store/store';
// import { useQuery } from '@tanstack/react-query'; // You would install and import this
// import { supabase } from '../lib/supabaseClient'; // And your Supabase client

// Mock hook to demonstrate the concept without real libraries
const useAgentConversationCount = (agentId: string) => {
    // This is where the React Query and Supabase RPC call would happen.
    // For this example, we'll simulate a loading state and a result.
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<number | null>(null);

    React.useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            // Simulate fetching data from supabase.rpc()
            const mockData = {
                'agent-realty-1': 27,
                'agent-resto-1': 74,
                'agent-ecomm-1': 256,
                'agent-health-1': 45,
                'agent-fit-1': 0,
            };
            setData(mockData[agentId] || 0);
            setIsLoading(false);
        }, 1000 + Math.random() * 1500); // Random delay to show loading

        return () => clearTimeout(timer);
    }, [agentId]);

    /* 
    // --- THIS IS HOW THE REAL HOOK WOULD LOOK ---
    const fetchConversationCount = async () => {
        const { data, error } = await supabase.rpc('get_conversations_count_for_agent', {
            agent_id_param: agentId
        });

        if (error) {
            console.error('Error fetching conversation count:', error);
            throw new Error(error.message);
        }
        return data;
    };

    return useQuery({
      queryKey: ['conversationCount', agentId], 
      queryFn: fetchConversationCount
    });
    */

   return { data, isLoading };
};


type DateRange = '7d' | '30d' | '90d';
type ChartTab = 'conversations' | 'leadsDeals' | 'tasks';

const AgentListItem: React.FC<{ agent: ReturnType<typeof useStore>['agents'][0] }> = ({ agent }) => {
    const { t } = useLanguage();
    const { 
        navigateTo, 
        handleStartEditAgent, 
        handleAgentDeleteRequest 
    } = useStore(state => ({
        navigateTo: state.navigateTo,
        handleStartEditAgent: state.handleStartEditAgent,
        handleAgentDeleteRequest: state.handleAgentDeleteRequest,
    }));
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const { data: conversationCount, isLoading } = useAgentConversationCount(agent.id);

    return (
        <li className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50">
            <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${agent.status === 'Active' ? 'bg-green-400' : 'bg-slate-400'}`}></div>
                <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{agent.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t('dashboard.agents.conversations', { 
                            count: isLoading ? '...' : conversationCount ?? 'N/A' 
                        })}
                    </p>
                </div>
            </div>
            <div className="relative">
                <button
                    onClick={() => setOpenMenuId(openMenuId === agent.id ? null : agent.id)}
                    className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-800"
                    aria-haspopup="true"
                    aria-expanded={openMenuId === agent.id}
                >
                    <span className="sr-only">{t('dashboard.agents.menu.openMenu')}</span>
                    <DotsVerticalIcon className="w-5 h-5"/>
                </button>
                {openMenuId === agent.id && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg py-1 border border-slate-200 dark:border-slate-700 z-10 animate-fade-in-down">
                        <a href="#" onClick={(e) => { e.preventDefault(); setOpenMenuId(null); handleStartEditAgent(agent); }} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('dashboard.agents.menu.manage')}</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); setOpenMenuId(null); navigateTo('Analytics'); }} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">{t('dashboard.agents.menu.viewAnalytics')}</a>
                        <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>
                        <a href="#" onClick={(e) => { e.preventDefault(); setOpenMenuId(null); handleAgentDeleteRequest(agent.id); }} className="block px-4 py-2 text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-slate-700">{t('dashboard.agents.menu.delete')}</a>
                    </div>
                )}
            </div>
        </li>
    );
};

const DashboardPage: React.FC = () => {
  const { t } = useLanguage();
  const { 
      goBack, 
      viewHistory, 
      navigateTo, 
      agents,
      dashboardKpis,
      performanceChartData,
  } = useStore(state => ({
    goBack: state.goBack,
    viewHistory: state.viewHistory,
    navigateTo: state.navigateTo,
    agents: state.agents,
    dashboardKpis: state.dashboardKpis,
    performanceChartData: state.performanceChartData,
  }));
  const canGoBack = viewHistory.length > 1;
  const [dateRange, setDateRange] = useState<DateRange>('7d');
  const [activeChartTab, setActiveChartTab] = useState<ChartTab>('conversations');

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


  return (
    <div className="flex flex-col items-center justify-start w-full p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl mx-auto">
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
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white tracking-tight">{t('dashboard.title')}</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-2">{t('dashboard.welcome')}</p>
            </div>
        </header>

        <main className="grid grid-cols-1 gap-6">
            {/* KPI Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardKpis.map(item => (
                    <div key={item.title} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t(item.title)}</p>
                            <p className="text-3xl font-bold text-slate-800 dark:text-slate-100 mt-1">{item.value}</p>
                             {item.trend && <p className="text-xs text-green-500 mt-1 flex items-center"><TrendingUpIcon className="w-4 h-4 mr-1"/>{item.trend} {t('dashboard.kpi.trend')}</p>}
                        </div>
                        <div className={`p-3 rounded-full bg-slate-100 dark:bg-slate-700/50 ${item.color}`}>
                           <item.icon className="w-6 h-6" />
                        </div>
                    </div>
                ))}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Performance Trends Chart */}
                <section className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{t('dashboard.trends.title')}</h3>
                        <button onClick={() => navigateTo('Analytics')} className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-500">
                            {t('dashboard.trends.viewAnalytics')}
                        </button>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg">
                            {(['7d', '30d', '90d'] as DateRange[]).map(range => (
                                <button 
                                    key={range}
                                    onClick={() => setDateRange(range)}
                                    className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 ${dateRange === range ? 'bg-white dark:bg-slate-800 shadow text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50'}`}
                                >
                                    {t(`analytics.dateRange.${range}`)}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700/50 p-1 rounded-lg">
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
                    
                    <div className="h-56 relative">
                        {(() => {
                            const data = performanceChartData[dateRange];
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
                                            <path d={`${path} L ${width} ${height} L 0 ${height} Z`} fill="url(#gradient-dashboard)" />
                                            <defs>
                                                <linearGradient id="gradient-dashboard" x1="0" x2="0" y1="0" y2="1">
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
                
                 {/* My Agents List */}
                <section className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{t('dashboard.agents.title')}</h3>
                        <button 
                            onClick={() => navigateTo('CreateAgent')}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold bg-blue-600 dark:bg-blue-500 text-white rounded-lg shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                        >
                            <PlusIcon className="w-4 h-4"/>
                            {t('dashboard.agents.new')}
                        </button>
                    </div>
                    <ul className="space-y-4">
                        {agents.map(agent => (
                           <AgentListItem key={agent.id} agent={agent} />
                        ))}
                    </ul>
                </section>
            </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;