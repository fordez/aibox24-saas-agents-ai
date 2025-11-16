

import { create } from 'zustand';
import { Prompt, Agent, AgentConfig, Notification, Bitrix24Bot, ApiCredential, Tool } from '../types';
import { Language } from '../contexts/LanguageContext';
import { ChatBubbleIcon, RobotIcon, CreditCardIcon, ClipboardListIcon, SettingsIcon, MessageIcon, CheckIcon, TrendingUpIcon, ShieldCheckIcon } from '../components/icons';
import React from 'react';

const initialTools: Tool[] = [
    { id: 'lead-create', name: 'tools.name.lead-create', category: 'tools.category.lead' },
    { id: 'lead-view', name: 'tools.name.lead-view', category: 'tools.category.lead' },
    { id: 'lead-update', name: 'tools.name.lead-update', category: 'tools.category.lead' },
    { id: 'opp-create', name: 'tools.name.opp-create', category: 'tools.category.opportunity' },
    { id: 'opp-view', name: 'tools.name.opp-view', category: 'tools.category.opportunity' },
    { id: 'opp-update-status', name: 'tools.name.opp-update-status', category: 'tools.category.opportunity' },
    { id: 'opp-update-priority', name: 'tools.name.opp-update-priority', category: 'tools.category.opportunity' },
    { id: 'contact-create', name: 'tools.name.contact-create', category: 'tools.category.contact' },
    { id: 'contact-view', name: 'tools.name.contact-view', category: 'tools.category.contact' },
    { id: 'contact-update', name: 'tools.name.contact-update', category: 'tools.category.contact' },
    { id: 'company-create', name: 'tools.name.company-create', category: 'tools.category.company' },
    { id: 'company-view', name: 'tools.name.company-view', category: 'tools.category.company' },
    { id: 'company-update', name: 'tools.name.company-update', category: 'tools.category.company' },
    { id: 'task-create', name: 'tools.name.task-create', category: 'tools.category.task' },
    { id: 'task-view', name: 'tools.name.task-view', category: 'tools.category.task' },
    { id: 'task-update', name: 'tools.name.task-update', category: 'tools.category.task' },
    { id: 'call-schedule', name: 'tools.name.call-schedule', category: 'tools.category.call' },
    { id: 'call-view', name: 'tools.name.call-view', category: 'tools.category.call' },
    { id: 'call-update', name: 'tools.name.call-update', category: 'tools.category.call' },
    { id: 'followup-add-note', name: 'tools.name.followup-add-note', category: 'tools.category.follow_up' },
    { id: 'followup-schedule', name: 'tools.name.followup-schedule', category: 'tools.category.follow_up' },
];

const initialPrompts: Prompt[] = [
    { id: 'sales-1', name: 'Sales Assistant', description: 'Proactively engages potential customers, answers product questions, and helps close deals.', trigger: 'New Inquiry', content: 'You are a helpful and persuasive sales assistant...', selectedTools: ['lead-create', 'opp-create', 'contact-create'] },
    { id: 'support-1', name: 'Customer Support', description: 'Provides friendly and efficient help to users, resolving issues and answering questions.', trigger: 'Support Ticket', content: 'You are a patient and knowledgeable customer support agent...', selectedTools: ['task-create', 'followup-add-note'] },
    { id: 'faq-1', name: 'FAQ Bot', description: 'Instantly answers frequently asked questions based on a provided knowledge base.', trigger: 'FAQ Request', content: 'You are an FAQ bot. Answer the user\'s question based on the provided documents.', selectedTools: [] },
    { id: 'lead-gen-1', name: 'Lead Generation', description: 'Captures and qualifies leads by asking relevant questions.', trigger: 'Website Visit', content: 'You are a lead generation bot. Your goal is to qualify leads.', selectedTools: ['lead-create'] },
    { id: 'appointment-1', name: 'Appointment Booker', description: 'Schedules appointments and manages calendar invitations.', trigger: 'Booking Request', content: 'You are an appointment booking assistant.', selectedTools: ['call-schedule', 'task-create'] },
    { id: 'order-status-1', name: 'Order Status Bot', description: 'Provides real-time updates on order status and shipping information.', trigger: 'Order Inquiry', content: 'You are an order status bot. Provide shipping and delivery updates.', selectedTools: [] },
    { id: 'feedback-1', name: 'Feedback Collector', description: 'Gathers customer feedback and reviews after a purchase or interaction.', trigger: 'Post-Purchase', content: 'You are a feedback collection bot. Ask for the customer\'s opinion.', selectedTools: ['followup-add-note'] },
    { id: 'event-reminder-1', name: 'Event Reminder', description: 'Sends reminders and important information about upcoming events or appointments.', trigger: '24h Before Event', content: 'You are an event reminder bot. Remind the user about their upcoming event.', selectedTools: [] },
    { id: 'real-estate-1', name: 'Real Estate Assistant', description: 'Answers questions about property listings, schedules viewings, and captures potential buyer information.', trigger: 'Property Inquiry', content: 'You are a real estate assistant. Help users find their dream home.', selectedTools: ['lead-create', 'call-schedule'] },
    { id: 'restaurant-1', name: 'Restaurant Booker', description: 'Handles table reservations and answers questions about the menu and opening hours.', trigger: 'Reservation Request', content: 'You are a restaurant reservation bot.', selectedTools: [] },
];

const initialBitrix24Bots: Bitrix24Bot[] = [
    { id: 'crm-agent-realty-1', name: 'Elysian Realty Bot (Bitrix24)', description: 'Specializes in luxury property inquiries and viewing schedules.' },
    { id: 'crm-agent-resto-1', name: 'Gourmet Booker (Bitrix24)', description: 'Manages reservations and menu questions for high-end restaurants.' },
    { id: 'crm-agent-ecomm-1', name: 'Trackify Bot (Bitrix24)', description: 'E-commerce assistant for order tracking and customer support.' },
    { id: 'crm-agent-health-1', name: 'Wellness Scheduler (Bitrix24)', description: 'Books appointments for health and wellness services.' },
];

const initialApiCredentials: ApiCredential[] = [
    { id: 'cred-1', name: 'OpenAI Main', provider: 'OpenAI', apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', model: 'gpt-4o' },
    { id: 'cred-2', name: 'Gemini Flash Test', provider: 'Gemini', apiKey: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', model: 'gemini-2.5-flash' },
    { id: 'cred-3', name: 'OpenAI Dev (GPT-3.5)', provider: 'OpenAI', apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxy', model: 'gpt-3.5-turbo' },
];

const initialAgents: Agent[] = [
    { id: 'agent-realty-1', credentialId: 'cred-1', bitrix24BotId: 'crm-agent-realty-1', name: 'Elysian Realty Bot', description: 'Specializes in luxury property inquiries and viewing schedules.', status: 'Active', conversationCount24h: 27, selectedPromptIds: ['real-estate-1', 'appointment-1'] },
    { id: 'agent-resto-1', credentialId: 'cred-1', bitrix24BotId: 'crm-agent-resto-1', name: 'Gourmet Booker', description: 'Manages reservations and menu questions for high-end restaurants.', status: 'Active', conversationCount24h: 74, selectedPromptIds: ['restaurant-1'] },
    { id: 'agent-ecomm-1', credentialId: 'cred-2', bitrix24BotId: 'crm-agent-ecomm-1', name: 'Trackify Bot', description: 'E-commerce assistant for order tracking and customer support.', status: 'Active', conversationCount24h: 256, selectedPromptIds: ['order-status-1', 'support-1', 'faq-1'] },
    { id: 'agent-health-1', credentialId: 'cred-3', bitrix24BotId: 'crm-agent-health-1', name: 'Wellness Scheduler', description: 'Books appointments for health and wellness services.', status: 'Active', conversationCount24h: 45, selectedPromptIds: ['appointment-1', 'event-reminder-1'] },
    { id: 'agent-fit-1', credentialId: 'cred-1', bitrix24BotId: 'crm-agent-fit-1', name: 'FitBot Assistant', description: 'Gym and fitness class support bot.', status: 'Inactive', conversationCount24h: 0, selectedPromptIds: ['support-1'] },
];

const initialNotifications: Notification[] = [
  { id: 1, icon: RobotIcon, text: "Your new agent 'Trackify Bot' is now active and ready for conversations.", time: "5 minutes ago", read: false, color: "text-green-500" },
  { id: 2, icon: CreditCardIcon, text: "Your Pro Plan invoice for June 2024 is ready for download in the billing section.", time: "1 day ago", read: false, color: "text-blue-500" },
  { id: 3, icon: RobotIcon, text: "'Gourmet Booker' had a high volume of conversations today, reaching over 200 interactions.", time: "2 days ago", read: true, color: "text-indigo-500" },
  { id: 4, icon: ClipboardListIcon, text: "A new prompt 'Summer Sales Follow-up' has been added to your library.", time: "4 days ago", read: true, color: "text-amber-500" },
  { id: 5, icon: SettingsIcon, text: "Your account password was successfully updated.", time: "1 week ago", read: true, color: "text-slate-500" },
];

// --- ANALYTICS DATA ---
const dashboardKpis = [
    { title: 'dashboard.kpi.totalConversations', value: "2,814", trend: "+8.2%", icon: MessageIcon, color: "text-blue-500" },
    { title: 'dashboard.kpi.activeAgents', value: "4", trend: "", icon: RobotIcon, color: "text-green-500" },
    { title: 'dashboard.kpi.resolutionRate', value: "93.5%", trend: "+0.8%", icon: CheckIcon, color: "text-indigo-500" },
    { title: 'dashboard.kpi.newLeads', value: "124", trend: "+15%", icon: TrendingUpIcon, color: "text-amber-500" },
    { title: 'dashboard.kpi.deals', value: "82 / 31", trend: "", icon: ShieldCheckIcon, color: "text-purple-500" },
    { title: 'dashboard.kpi.pendingTasks', value: "27 / 85", trend: "", icon: ClipboardListIcon, color: "text-rose-500" },
];

const analyticsKpis = {
    '7d': [
        { title: 'dashboard.kpi.totalConversations', value: "2,814", trend: "+8.2%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "4", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "93.5%", trend: "+0.8%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "124", trend: "+15%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "82 / 31", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "27 / 85", trend: null, icon: ClipboardListIcon },
    ],
    '30d': [
        { title: 'dashboard.kpi.totalConversations', value: "12,060", trend: "+10.1%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "4", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "94.1%", trend: "+1.2%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "530", trend: "+18%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "350 / 121", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "15 / 320", trend: null, icon: ClipboardListIcon },
    ],
    '90d': [
        { title: 'dashboard.kpi.totalConversations', value: "36,180", trend: "+12.5%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "4", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "93.8%", trend: "+0.5%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "1,590", trend: "+22%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "1050 / 410", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "8 / 950", trend: null, icon: ClipboardListIcon },
    ],
};

const performanceChartData = {
    '7d': {
        conversations: [150, 180, 220, 200, 250, 190, 280],
        leads: [20, 25, 30, 28, 35, 32, 40],
        deals: [5, 8, 7, 10, 9, 12, 11],
        completed: [15, 18, 20, 22, 25, 28, 30],
        pending: [8, 7, 5, 6, 4, 3, 2],
    },
    '30d': {
        conversations: [1200, 1500, 1300, 1800, 1600, 1900, 1750, 2100],
        leads: [150, 180, 160, 210, 190, 220, 200, 240],
        deals: [40, 55, 48, 65, 58, 70, 62, 75],
        completed: [120, 140, 150, 160, 170, 180, 190, 200],
        pending: [30, 25, 20, 15, 18, 12, 10, 8],
    },
    '90d': {
        conversations: [4500, 5000, 5500, 4800, 5200, 5800, 6000, 5600, 6200, 6500, 6300, 7000],
        leads: [500, 550, 600, 520, 580, 620, 650, 610, 680, 700, 680, 750],
        deals: [150, 170, 190, 160, 180, 200, 210, 195, 220, 240, 230, 260],
        completed: [400, 450, 500, 480, 520, 550, 580, 600, 620, 650, 680, 700],
        pending: [80, 60, 40, 50, 30, 25, 20, 15, 10, 8, 5, 2],
    }
};

// FIX: Explicitly type `agentPerformanceData` to match the `AgentPerformance` interface.
const agentPerformanceData: AgentPerformance[] = [
    { id: 'agent-ecomm-1', name: 'Trackify Bot', status: 'Active', conversations: 1792, resolutionRate: 98, avgResponseTime: '15s', leads: 85, deals: '50/22', tasks: '10/150' },
    { id: 'agent-resto-1', name: 'Gourmet Booker', status: 'Active', conversations: 518, resolutionRate: 92, avgResponseTime: '35s', leads: 25, deals: '15/5', tasks: '5/40' },
    { id: 'agent-health-1', name: 'Wellness Scheduler', status: 'Active', conversations: 315, resolutionRate: 95, avgResponseTime: '40s', leads: 10, deals: '10/3', tasks: '8/60' },
    { id: 'agent-realty-1', name: 'Elysian Realty Bot', status: 'Active', conversations: 189, resolutionRate: 88, avgResponseTime: '55s', leads: 4, deals: '7/1', tasks: '4/35' },
    { id: 'agent-fit-1', name: 'FitBot Assistant', status: 'Inactive', conversations: 0, resolutionRate: 0, avgResponseTime: 'N/A', leads: 0, deals: '0/0', tasks: '0/0' },
];

const agentBreakdownData = [ 
    { labelKey: 'Trackify Bot', value: 64, color: 'text-blue-500' }, 
    { labelKey: 'Gourmet Booker', value: 18, color: 'text-indigo-500' }, 
    { labelKey: 'Wellness Scheduler', value: 11, color: 'text-green-500' },
    { labelKey: 'Elysian Realty Bot', value: 7, color: 'text-amber-500' }
];

const distributionData = {
    '7d': {
        leads: [
            { labelKey: 'analytics.distribution.leads.new', value: 54, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.leads.inProgress', value: 45, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.leads.converted', value: 25, color: 'text-green-500' },
        ],
        deals: [
            { labelKey: 'analytics.distribution.deals.open', value: 51, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.deals.negotiation', value: 18, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.deals.closedWon', value: 31, color: 'text-green-500' },
            { labelKey: 'analytics.distribution.deals.closedLost', value: 12, color: 'text-rose-500' },
        ],
    },
    '30d': {
        leads: [
            { labelKey: 'analytics.distribution.leads.new', value: 230, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.leads.inProgress', value: 180, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.leads.converted', value: 120, color: 'text-green-500' },
        ],
        deals: [
            { labelKey: 'analytics.distribution.deals.open', value: 229, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.deals.negotiation', value: 75, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.deals.closedWon', value: 121, color: 'text-green-500' },
            { labelKey: 'analytics.distribution.deals.closedLost', value: 45, color: 'text-rose-500' },
        ],
    },
    '90d': {
        leads: [
            { labelKey: 'analytics.distribution.leads.new', value: 700, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.leads.inProgress', value: 550, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.leads.converted', value: 340, color: 'text-green-500' },
        ],
        deals: [
            { labelKey: 'analytics.distribution.deals.open', value: 640, color: 'text-blue-500' },
            { labelKey: 'analytics.distribution.deals.negotiation', value: 210, color: 'text-amber-500' },
            { labelKey: 'analytics.distribution.deals.closedWon', value: 410, color: 'text-green-500' },
            { labelKey: 'analytics.distribution.deals.closedLost', value: 150, color: 'text-rose-500' },
        ],
    }
};

const agentSpecificAnalytics = {
  'agent-ecomm-1': {
    kpis: {
      '7d': [
        { title: 'dashboard.kpi.totalConversations', value: "1,792", trend: "+9.1%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "98.0%", trend: "+1.5%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "85", trend: "+18%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "50 / 22", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "10 / 55", trend: null, icon: ClipboardListIcon },
      ], '30d': [
        { title: 'dashboard.kpi.totalConversations', value: "7,500", trend: "+11.2%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "98.2%", trend: "+1.8%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "350", trend: "+20%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "200 / 90", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "8 / 200", trend: null, icon: ClipboardListIcon },
      ], '90d': [
        { title: 'dashboard.kpi.totalConversations', value: "22,000", trend: "+14.0%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "98.1%", trend: "+1.1%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "1000", trend: "+25%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "600 / 250", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "4 / 580", trend: null, icon: ClipboardListIcon },
      ]
    },
    performanceChartData: {
      '7d': { conversations: [100, 120, 150, 130, 170, 120, 190], leads: [15, 18, 20, 18, 25, 22, 28], deals: [3, 5, 4, 6, 5, 8, 7], completed: [10, 12, 14, 15, 18, 20, 22], pending: [5, 4, 3, 4, 2, 2, 1] },
      '30d': { conversations: [800, 1000, 900, 1200, 1100, 1300, 1250, 1400], leads: [100, 120, 110, 140, 130, 150, 140, 160], deals: [25, 35, 30, 45, 38, 50, 42, 55], completed: [80, 90, 100, 110, 120, 130, 140, 150], pending: [20, 18, 15, 10, 12, 8, 6, 5] },
      '90d': { conversations: [3000, 3500, 3800, 3200, 3600, 4000, 4200, 3900, 4400, 4600, 4500, 4800], leads: [350, 400, 420, 380, 420, 450, 480, 440, 500, 520, 500, 550], deals: [100, 120, 130, 110, 125, 140, 150, 135, 160, 170, 160, 180], completed: [280, 320, 350, 330, 360, 380, 400, 420, 440, 460, 480, 500], pending: [50, 40, 30, 35, 20, 18, 15, 10, 8, 6, 4, 1] }
    },
    distributionData: {
      '7d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 38, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 30, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 17, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 28, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 12, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 22, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 8, color: 'text-rose-500' }]
      },
      '30d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 150, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 120, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 80, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 110, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 50, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 90, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 30, color: 'text-rose-500' }]
      },
      '90d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 450, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 350, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 200, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 350, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 150, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 250, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 100, color: 'text-rose-500' }]
      }
    }
  },
  'agent-resto-1': {
    kpis: {
      '7d': [
        { title: 'dashboard.kpi.totalConversations', value: "518", trend: "+5.0%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "92.0%", trend: "-1.2%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "25", trend: "+10%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "15 / 5", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "5 / 20", trend: null, icon: ClipboardListIcon },
      ], '30d': [
        { title: 'dashboard.kpi.totalConversations', value: "2100", trend: "+6.0%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "92.5%", trend: "-0.5%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "100", trend: "+12%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "60 / 20", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "2 / 80", trend: null, icon: ClipboardListIcon },
      ], '90d': [
        { title: 'dashboard.kpi.totalConversations', value: "6500", trend: "+8.0%", icon: MessageIcon },
        { title: 'dashboard.kpi.activeAgents', value: "1", trend: null, icon: RobotIcon },
        { title: 'dashboard.kpi.resolutionRate', value: "92.2%", trend: "-0.8%", icon: CheckIcon },
        { title: 'dashboard.kpi.newLeads', value: "300", trend: "+15%", icon: TrendingUpIcon },
        { title: 'dashboard.kpi.deals', value: "180 / 60", trend: null, icon: ShieldCheckIcon },
        { title: 'dashboard.kpi.pendingTasks', value: "1 / 240", trend: null, icon: ClipboardListIcon },
      ]
    },
    performanceChartData: {
      '7d': { conversations: [50, 60, 80, 70, 90, 65, 100], leads: [5, 7, 10, 8, 12, 10, 15], deals: [1, 2, 2, 3, 3, 4, 3], completed: [5, 6, 7, 8, 9, 10, 11], pending: [3, 3, 2, 2, 1, 1, 0] },
      '30d': { conversations: [400, 500, 450, 600, 550, 650, 600, 700], leads: [50, 60, 55, 70, 65, 75, 68, 80], deals: [15, 20, 18, 25, 20, 30, 25, 30], completed: [40, 50, 50, 50, 50, 50, 50, 50], pending: [10, 7, 5, 5, 6, 4, 4, 3] },
      '90d': { conversations: [1500, 1500, 1700, 1600, 1600, 1800, 2000, 1700, 1800, 1900, 1800, 2100], leads: [150, 150, 180, 140, 160, 170, 200, 170, 180, 200, 180, 230], deals: [50, 50, 60, 50, 55, 60, 60, 60, 60, 70, 60, 80], completed: [120, 130, 150, 150, 160, 170, 180, 180, 180, 190, 200, 200], pending: [30, 20, 10, 15, 10, 7, 5, 5, 2, 2, 1, 1] }
    },
    distributionData: {
      '7d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 12, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 8, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 5, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 10, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 3, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 5, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 2, color: 'text-rose-500' }]
      },
      '30d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 50, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 30, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 20, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 40, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 15, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 20, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 10, color: 'text-rose-500' }]
      },
      '90d': {
        leads: [ { labelKey: 'analytics.distribution.leads.new', value: 150, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.leads.inProgress', value: 100, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.leads.converted', value: 50, color: 'text-green-500' }],
        deals: [ { labelKey: 'analytics.distribution.deals.open', value: 120, color: 'text-blue-500' }, { labelKey: 'analytics.distribution.deals.negotiation', value: 50, color: 'text-amber-500' }, { labelKey: 'analytics.distribution.deals.closedWon', value: 60, color: 'text-green-500' }, { labelKey: 'analytics.distribution.deals.closedLost', value: 30, color: 'text-rose-500' }]
      }
    }
  }
};
// --- END ANALYTICS DATA ---


const getInitialTheme = (): 'light' | 'dark' => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedPrefs = window.localStorage.getItem('theme');
    if (storedPrefs === 'light' || storedPrefs === 'dark') {
      return storedPrefs;
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'light';
};

const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedLang = window.localStorage.getItem('language');
    if (storedLang === 'en' || storedLang === 'es') {
      return storedLang;
    }
  }
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'es' ? 'es' : 'en';
};

type DateRange = '7d' | '30d' | '90d';

interface Kpi {
  title: string;
  value: string;
  trend: string | null;
  icon: React.FC<{ className?: string }>;
}

interface DashboardKpi extends Omit<Kpi, 'trend'> {
    trend: string;
    color: string;
}

interface ChartData {
    conversations: number[];
    leads: number[];
    deals: number[];
    completed: number[];
    pending: number[];
}

interface DistributionItem {
    labelKey: string;
    value: number;
    color: string;
}

interface AgentPerformance {
    id: string;
    name: string;
    status: 'Active' | 'Inactive';
    conversations: number;
    resolutionRate: number;
    avgResponseTime: string;
    leads: number;
    deals: string;
    tasks: string;
}

interface AgentAnalytics {
    kpis: Record<DateRange, Kpi[]>;
    performanceChartData: Record<DateRange, ChartData>;
    distributionData: Record<DateRange, { leads: DistributionItem[], deals: DistributionItem[] }>;
}

interface AppState {
  appName: string;
  appLogo: React.FC<{ className?: string }>;
  theme: 'light' | 'dark';
  language: Language;
  isMobileMenuOpen: boolean;
  viewHistory: string[];
  prompts: Prompt[];
  editingPrompt: Prompt | null;
  promptToDelete: Prompt | null;
  bitrix24Bots: Bitrix24Bot[];
  agents: Agent[];
  editingAgent: Agent | null;
  agentToDelete: Agent | null;
  notifications: Notification[];
  notificationFilter: 'all' | 'unread';
  notificationSettings: {
    weeklyReports: boolean;
    performanceAlerts: boolean;
  };
  apiCredentials: ApiCredential[];
  editingCredential: ApiCredential | {} | null;
  credentialToDelete: ApiCredential | null;
  activeSettingsTab: string;
  tools: Tool[];
  
  // Analytics Data
  dashboardKpis: DashboardKpi[];
  analyticsKpis: Record<DateRange, Kpi[]>;
  performanceChartData: Record<DateRange, ChartData>;
  agentPerformanceData: AgentPerformance[];
  agentBreakdownData: DistributionItem[];
  distributionData: Record<DateRange, { leads: DistributionItem[], deals: DistributionItem[] }>;
  agentSpecificAnalytics: Record<string, AgentAnalytics>;

  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  toggleMobileMenu: () => void;
  navigateTo: (view: string) => void;
  goBack: () => void;
  handleSavePrompt: (promptData: Omit<Prompt, 'id'> & { id?: string }) => void;
  handleStartEditPrompt: (prompt: Prompt) => void;
  handleDeletePrompt: (promptId: string) => void;
  handlePromptDeleteRequest: (promptId: string) => void;
  confirmPromptDelete: () => void;
  setPromptToDelete: (prompt: Prompt | null) => void;
  handleAgentCreated: (agentConfig: AgentConfig) => void;
  handleSaveAgent: (agentData: Partial<Agent> & { id: string }) => void;
  handleStartEditAgent: (agent: Agent) => void;
  handleDeleteAgent: (agentId: string) => void;
  handleAgentDeleteRequest: (agentId: string) => void;
  confirmAgentDelete: () => void;
  setAgentToDelete: (agent: Agent | null) => void;
  setEditingPrompt: (prompt: Prompt | null) => void;
  setEditingAgent: (agent: Agent | null) => void;
  markNotificationAsRead: (notificationId: number) => void;
  markAllNotificationsAsRead: () => void;
  setNotificationFilter: (filter: 'all' | 'unread') => void;
  setNotificationSetting: (setting: keyof AppState['notificationSettings'], value: boolean) => void;
  saveCredential: (credentialData: Omit<ApiCredential, 'id'> & { id?: string }) => void;
  deleteCredential: (credentialId: string) => void;
  setEditingCredential: (credential: ApiCredential | {} | null) => void;
  handleCredentialDeleteRequest: (credentialId: string) => void;
  confirmCredentialDelete: () => void;
  setCredentialToDelete: (credential: ApiCredential | null) => void;
  setActiveSettingsTab: (tab: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  appName: 'Aibox24',
  appLogo: ChatBubbleIcon,
  theme: getInitialTheme(),
  language: getInitialLanguage(),
  isMobileMenuOpen: false,
  viewHistory: ['Dashboard'],
  prompts: initialPrompts,
  editingPrompt: null,
  promptToDelete: null,
  bitrix24Bots: initialBitrix24Bots,
  agents: initialAgents,
  editingAgent: null,
  agentToDelete: null,
  notifications: initialNotifications,
  notificationFilter: 'all',
  notificationSettings: {
    weeklyReports: true,
    performanceAlerts: false,
  },
  apiCredentials: initialApiCredentials,
  editingCredential: null,
  credentialToDelete: null,
  activeSettingsTab: 'Profile',
  tools: initialTools,

  // Analytics Data
  dashboardKpis: dashboardKpis,
  analyticsKpis: analyticsKpis,
  performanceChartData: performanceChartData,
  agentPerformanceData: agentPerformanceData,
  agentBreakdownData: agentBreakdownData,
  distributionData: distributionData,
  agentSpecificAnalytics: agentSpecificAnalytics,

  setTheme: (theme) => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
    set({ theme });
  },
  toggleTheme: () => get().setTheme(get().theme === 'light' ? 'dark' : 'light'),
  
  setLanguage: (language) => {
    localStorage.setItem('language', language);
    set({ language });
  },
  toggleLanguage: () => get().setLanguage(get().language === 'en' ? 'es' : 'en'),
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  navigateTo: (view) => {
    if (get().viewHistory.slice(-1)[0] === view) return;
    set((state) => ({ viewHistory: [...state.viewHistory, view] }));
  },

  goBack: () => {
    if (get().viewHistory.length > 1) {
      const activeView = get().viewHistory.slice(-1)[0];
      if (activeView.startsWith('Edit') || activeView.startsWith('Create')) {
        set({ editingPrompt: null, editingAgent: null });
      }
      set((state) => ({ viewHistory: state.viewHistory.slice(0, -1) }));
    }
  },

  handleSavePrompt: (promptData) => {
    if (promptData.id) {
      set((state) => ({
        prompts: state.prompts.map(p => p.id === promptData.id ? { ...p, ...promptData } : p)
      }));
    } else {
      const newPrompt: Prompt = {
        id: `prompt-${new Date().getTime()}`,
        name: promptData.name,
        description: promptData.description,
        trigger: promptData.trigger,
        content: promptData.content,
        selectedTools: promptData.selectedTools || [],
      };
      set((state) => ({ prompts: [...state.prompts, newPrompt] }));
    }
    get().goBack();
  },

  handleStartEditPrompt: (prompt) => {
    set({ editingPrompt: prompt });
    get().navigateTo('EditPrompt');
  },

  handleDeletePrompt: (promptId) => {
    set((state) => ({ prompts: state.prompts.filter(p => p.id !== promptId) }));
  },

  handlePromptDeleteRequest: (promptId) => {
    const prompt = get().prompts.find(p => p.id === promptId);
    if (prompt) set({ promptToDelete: prompt });
  },

  confirmPromptDelete: () => {
    const { promptToDelete } = get();
    if (promptToDelete) {
      get().handleDeletePrompt(promptToDelete.id);
      set({ promptToDelete: null });
      if (get().viewHistory.slice(-1)[0] === 'EditPrompt') get().goBack();
    }
  },
  setPromptToDelete: (prompt) => set({ promptToDelete: prompt }),

  handleAgentCreated: (agentConfig) => {
    let bitrix24BotId: string;

    if (agentConfig.bitrix24BotSelection === 'new') {
        bitrix24BotId = `bot-${new Date().getTime()}`;
        const newBot: Bitrix24Bot = { 
            id: bitrix24BotId, 
            name: `${agentConfig.agentName} (Bitrix24)`, 
            description: agentConfig.agentDescription 
        };
        set(state => ({ bitrix24Bots: [...state.bitrix24Bots, newBot] }));
    } else {
        bitrix24BotId = agentConfig.bitrix24BotSelection;
    }
    
    const newAgent: Agent = {
        id: `agent-${new Date().getTime()}`,
        credentialId: agentConfig.credentialId,
        bitrix24BotId: bitrix24BotId,
        name: agentConfig.agentName,
        description: agentConfig.agentDescription,
        status: agentConfig.status,
        conversationCount24h: 0,
        selectedPromptIds: agentConfig.selectedPromptIds,
    };

    set((state) => ({ agents: [...state.agents, newAgent], viewHistory: ['Dashboard', 'Agents'] }));
  },

  handleSaveAgent: (agentData) => {
    set((state) => ({
        agents: state.agents.map(a => a.id === agentData.id ? { ...a, ...agentData } : a)
    }));
    get().goBack();
  },

  handleStartEditAgent: (agent) => {
    set({ editingAgent: agent });
    get().navigateTo('EditAgent');
  },

  handleDeleteAgent: (agentId) => {
    set((state) => ({ agents: state.agents.filter(a => a.id !== agentId) }));
  },

  handleAgentDeleteRequest: (agentId) => {
    const agent = get().agents.find(a => a.id === agentId);
    if (agent) set({ agentToDelete: agent });
  },

  confirmAgentDelete: () => {
    const { agentToDelete } = get();
    if (agentToDelete) {
      get().handleDeleteAgent(agentToDelete.id);
      set({ agentToDelete: null });
      if (get().viewHistory.slice(-1)[0] === 'EditAgent') get().goBack();
    }
  },
  setAgentToDelete: (agent) => set({ agentToDelete: agent }),
  setEditingPrompt: (prompt) => set({ editingPrompt: prompt }),
  setEditingAgent: (agent) => set({ editingAgent: agent }),

  markNotificationAsRead: (notificationId) => {
    set((state) => ({
      notifications: state.notifications.map(n => n.id === notificationId ? { ...n, read: true } : n)
    }));
  },
  markAllNotificationsAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, read: true }))
    }));
  },
  setNotificationFilter: (filter) => set({ notificationFilter: filter }),

  setNotificationSetting: (setting, value) => set((state) => ({
    notificationSettings: {
      ...state.notificationSettings,
      [setting]: value,
    },
  })),

  saveCredential: (credentialData) => {
    if (credentialData.id) {
        set((state) => ({
            apiCredentials: state.apiCredentials.map(c => {
                if (c.id === credentialData.id) {
                    // If API key is not provided in edit, keep the old one
                    const apiKey = credentialData.apiKey ? credentialData.apiKey : c.apiKey;
                    return { ...c, ...credentialData, apiKey };
                }
                return c;
            })
        }));
    } else {
        const newCredential: ApiCredential = { ...credentialData, id: `cred-${new Date().getTime()}` } as ApiCredential;
        set((state) => ({ apiCredentials: [...state.apiCredentials, newCredential] }));
    }
  },
  deleteCredential: (credentialId) => {
    set((state) => ({ apiCredentials: state.apiCredentials.filter(c => c.id !== credentialId) }));
  },
  setEditingCredential: (credential) => set({ editingCredential: credential }),
  handleCredentialDeleteRequest: (credentialId) => {
    const credential = get().apiCredentials.find(c => c.id === credentialId);
    if (credential) set({ credentialToDelete: credential });
  },
  confirmCredentialDelete: () => {
    const { credentialToDelete } = get();
    if (credentialToDelete) {
      get().deleteCredential(credentialToDelete.id);
      set({ credentialToDelete: null });
    }
  },
  setCredentialToDelete: (credential) => set({ credentialToDelete: credential }),
  setActiveSettingsTab: (tab) => set({ activeSettingsTab: tab }),
}));