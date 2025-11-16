

import React, { createContext, useContext, ReactNode } from 'react';

// Define translations
const translations = {
  en: {
    // Sidebar
    'sidebar.dashboard': 'Dashboard', 'sidebar.agents': 'Agents', 'sidebar.prompts': 'Prompts', 'sidebar.analytics': 'Analytics', 'sidebar.notifications': 'Notifications', 'sidebar.billing': 'Billing', 'sidebar.settings': 'Settings', 'sidebar.help': 'Help', 'sidebar.copyright': '© {year} Aibox24 Inc. All rights reserved.',
    // Header
    'header.toggleTheme': 'Toggle theme', 'header.notifications.title': 'Notifications', 'header.notifications.viewAll': 'View all notifications', 'header.userMenu': 'User menu', 'header.manageAccount': 'Manage Account', 'header.billing': 'Billing', 'header.logOut': 'Log Out', 'header.switchToSpanish': 'Switch to Spanish', 'header.switchToEnglish': 'Switch to English',
    'header.search.placeholder': 'Search agents, prompts, pages...', 'header.search.results.navigation': 'Navigation', 'header.search.results.agents': 'Agents', 'header.search.results.prompts': 'Prompts', 'header.search.results.noResults': 'No results found for "{query}"',
    // Dashboard
    'dashboard.title': 'Dashboard', 'dashboard.welcome': "Welcome back! Here's a summary of your agent activity.", 'dashboard.kpi.totalConversations': 'Total Conversations', 'dashboard.kpi.activeAgents': 'Active Agents', 'dashboard.kpi.resolutionRate': 'Resolution Rate', 'dashboard.kpi.trend': 'vs last week', 'dashboard.kpi.newLeads': 'New Leads This Week', 'dashboard.kpi.deals': 'Open / Closed Deals', 'dashboard.kpi.pendingTasks': 'Pending / Completed Tasks', 'dashboard.chart.title': 'Conversation Volume (Last 7 Days)', 'dashboard.agents.title': 'My Agents', 'dashboard.agents.new': 'New', 'dashboard.agents.conversations': 'Conversations (24h): {count}', 'dashboard.agents.menu.manage': 'Manage', 'dashboard.agents.menu.viewAnalytics': 'View Analytics', 'dashboard.agents.menu.delete': 'Delete', 'dashboard.agents.menu.openMenu': 'Open agent menu',
    'dashboard.trends.title': 'Performance Trends', 'dashboard.trends.viewAnalytics': 'View Analytics',
    // Analytics
    'analytics.title': 'Analytics', 'analytics.description': "Dive deep into your agents' performance and conversation metrics.", 'analytics.dateRange.label': 'Select time period', 'analytics.dateRange.7d': 'Last 7 Days', 'analytics.dateRange.30d': 'Last 30 Days', 'analytics.dateRange.90d': 'Last 90 Days', 'analytics.kpi.avgResponseTime': 'Avg. Response Time', 'analytics.kpi.mostActiveAgent': 'Most Active Agent', 
    'analytics.chart.trends.title': 'Trends',
    'analytics.chart.tabs.conversations': 'Conversations',
    'analytics.chart.tabs.leadsDeals': 'Leads & Deals',
    'analytics.chart.tabs.tasks': 'Tasks',
    'analytics.chart.legend.leads': 'Leads',
    'analytics.chart.legend.deals': 'Deals',
    'analytics.chart.legend.completed': 'Completed',
    'analytics.chart.legend.pending': 'Pending',
    'analytics.chart.breakdown.title': 'Conversations by Agent', 'analytics.table.title': 'Agent Performance', 'analytics.table.header.agentName': 'Agent Name', 'analytics.table.header.conversations': 'Conversations', 'analytics.table.header.resolutionRate': 'Resolution Rate', 'analytics.table.header.avgResponseTime': 'Avg. Response Time', 'analytics.trend.week': 'vs last week', 'analytics.trend.month': 'vs last month', 'analytics.trend.quarter': 'vs last quarter',
    'analytics.table.header.leads': 'Leads', 'analytics.table.header.deals': 'Deals (O/C)', 'analytics.table.header.tasks': 'Tasks (P/C)',
    'analytics.filter.title': 'Filter Analytics', 'analytics.filter.dateRange': 'Date Range', 'analytics.filter.agent': 'Agent', 'analytics.filter.agent.all': 'All Agents', 'analytics.export.button': 'Export', 'analytics.export.csv': 'Export as CSV', 'analytics.export.pdf': 'Export as PDF',
    'analytics.distribution.title': 'Distribution',
    'analytics.distribution.leads.title': 'Leads by Status',
    'analytics.distribution.deals.title': 'Deals by Stage',
    'analytics.distribution.leads.new': 'New',
    'analytics.distribution.leads.inProgress': 'In Progress',
    'analytics.distribution.leads.converted': 'Converted',
    'analytics.distribution.deals.open': 'Open',
    'analytics.distribution.deals.negotiation': 'Negotiation',
    'analytics.distribution.deals.closedWon': 'Closed Won',
    'analytics.distribution.deals.closedLost': 'Closed Lost',
    // Billing
    'billing.title': 'Billing', 'billing.description': 'Manage your subscription, payment method, and view your invoices.', 'billing.plan.title': 'Current Plan', 'billing.plan.cancel': 'Cancel Subscription', 'billing.plan.feature.unlimited': 'Unlimited Conversations', 'billing.plan.feature.advanced': 'Advanced AI Models', 'billing.plan.feature.priority': 'Priority Support', 'billing.payment.title': 'Payment Method', 'billing.payment.update': 'Update', 'billing.payment.cancelEdit': 'Cancel', 'billing.payment.cardEndingIn': 'Visa ending in 4242', 'billing.payment.expires': 'Expires 12/2025','billing.payment.form.name': 'Name on Card', 'billing.payment.form.number': 'Card Number', 'billing.payment.form.expiry': 'Expiry', 'billing.payment.form.cvc': 'CVC', 'billing.payment.form.save': 'Save Card', 'billing.history.title': 'Billing History', 'billing.history.header.date': 'Date', 'billing.history.header.amount': 'Amount', 'billing.history.header.invoice': 'Invoice', 'billing.history.invoiceLink': 'PDF',
    // Settings
    'settings.title': 'Settings', 'settings.description': 'Manage your account settings and preferences.', 
    'settings.nav.profile': 'Profile', 'settings.nav.appearance': 'Appearance', 'settings.nav.notifications': 'Notifications', 'settings.nav.security': 'Security', 'settings.nav.integrations': 'Integrations',
    'settings.profile.title': 'Profile Information', 'settings.profile.name': 'Full Name', 'settings.profile.email': 'Email Address', 'settings.profile.save': 'Save Changes', 
    'settings.appearance.title': 'Appearance', 'settings.appearance.description': 'Choose how the application looks and feels.', 'settings.appearance.light': 'Light Mode', 'settings.appearance.dark': 'Dark Mode', 'settings.appearance.language.title': 'Language', 'settings.appearance.language.english': 'English', 'settings.appearance.language.spanish': 'Spanish', 
    'settings.notifications.title': 'Notifications', 'settings.notifications.weekly.title': 'Weekly Summary Reports', 'settings.notifications.weekly.description': 'Receive an email summary of agent activity every week.', 'settings.notifications.performance.title': 'Agent Performance Alerts', 'settings.notifications.performance.description': "Get notified if an agent's performance drops.", 
    'settings.security.title': 'Change Password', 'settings.security.currentPassword': 'Current Password', 'settings.security.newPassword': 'New Password', 'settings.security.confirmPassword': 'Confirm New Password', 'settings.security.updatePassword': 'Update Password',
    'settings.integrations.title': 'AI Integrations', 'settings.integrations.description': 'Manage your API keys for different AI providers.', 'settings.integrations.add': 'Add Credential', 'settings.integrations.empty.title': 'No Credentials', 'settings.integrations.empty.description': 'Get started by adding your first AI API credential.',
    'settings.integrations.table.name': 'Name', 'settings.integrations.table.provider': 'Provider', 'settings.integrations.table.model': 'Model', 'settings.integrations.table.apiKey': 'API Key', 'settings.integrations.table.actions': 'Actions', 'settings.integrations.actions.edit': 'Edit', 'settings.integrations.actions.delete': 'Delete',
    'settings.integrations.modal.addTitle': 'Add New Credential', 'settings.integrations.modal.editTitle': 'Edit Credential', 'settings.integrations.modal.name': 'Credential Name', 'settings.integrations.modal.provider': 'Provider', 'settings.integrations.modal.apiKey': 'API Key', 'settings.integrations.modal.apiKey.placeholder': 'Leave blank to keep existing key', 'settings.integrations.modal.model': 'AI Model', 'settings.integrations.modal.save': 'Save Credential',
    // Help
    'help.title': 'Help & Support', 'help.description': 'Find answers to your questions and get in touch with our team.', 'help.search.placeholder': 'Search for help articles...', 'help.faq.title': 'Frequently Asked Questions', 'help.faq.q1': 'How do I connect my WhatsApp account?', 'help.faq.a1': "You can connect your WhatsApp account in the 'Agents' section. Click 'New Agent' and follow the steps. You will need your WhatsApp Phone Number ID, Business Account ID, and a Permanent Access Token from your Meta for Developers dashboard.", 'help.faq.q2': 'What makes a good system prompt for an AI agent?', 'help.faq.a2': "A good system prompt is clear, specific, and defines the agent's personality and purpose. For example, instead of 'Be helpful,' you could write, 'You are a friendly and professional customer support agent for a clothing store. Your goal is to help users with their orders and answer questions about products.'", 'help.faq.q3': 'How does billing work?', 'help.faq.a3': "Billing is based on your chosen subscription plan. We will bill your registered payment method monthly on the date you subscribed. You can manage your subscription, view invoices, and update your payment method in the 'Billing' section.", 'help.faq.q4': 'Can I have multiple agents?', 'help.faq.a4': 'Yes, our Pro Plan allows you to create and manage multiple agents. Each agent can be configured with a unique personality and connected to a different WhatsApp number, allowing you to serve different business functions.', 'help.support.title': 'Contact Support', 'help.support.description': "Can't find an answer? Our support team is here to help.", 'help.support.button': 'Contact Us', 'help.docs.title': 'Guides & Documentation', 'help.docs.description': 'Explore detailed guides, tutorials, and API references.', 'help.docs.button': 'Read Guides',
    // Agent Onboarding
    'onboarding.title': 'AI Agent Onboarding', 'onboarding.description': 'Complete the steps below to activate your AI agent.', 'onboarding.panel.connect': 'Select AI Credential', 'onboarding.panel.configure': 'Configure Agent', 'onboarding.panel.completed': 'Completed', 'onboarding.button.activate': 'Activate Agent', 'onboarding.credential.description': 'Choose a pre-configured AI credential to power your agent. Your keys are stored securely.', 'onboarding.credential.label': 'AI Credential', 'onboarding.credential.placeholder': 'Select a credential', 'onboarding.credential.manage': 'Manage credentials', 'onboarding.credential.docs': 'Add and manage your API keys in the <a href="#" class="font-medium text-sky-500 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-500">Integrations</a> section of Settings.',
    'onboarding.agent.description': 'Define your agent and link it to a Bitrix24 bot.',
    'onboarding.agent.associate.label': 'Bitrix24 Bot Association',
    'onboarding.agent.associate.helper': 'Select an option',
    'onboarding.agent.associate.createNew': 'Create a new bot',
    'onboarding.agent.associate.feedback.new': 'This will create a new bot in Bitrix24.',
    'onboarding.agent.associate.feedback.existing': 'Associated with bot: {botName}',
    'onboarding.agent.name': 'Agent Name',
    'onboarding.agent.description.label': 'Agent Description',
    'onboarding.agent.description.helper': "Describe the agent's specific purpose (e.g., business name, objectives). General instructions go in Prompts.",
    'onboarding.agent.prompts.select': 'Select one or more prompts', 'onboarding.agent.prompts.createNew': 'Create New Prompt', 'onboarding.agent.prompts.search.placeholder': 'Search prompts...', 'onboarding.agent.prompts.search.noResults': 'No prompts found.',
    // Agents Page
    'agents.title': 'My Agents', 'agents.description': 'Manage your existing agents or create new ones.', 'agents.button.new': 'Create New Agent', 'agents.button.back': 'Back to Agents', 'agents.card.conversations': '24h Conversations', 'agents.card.status.active': 'Active', 'agents.card.status.inactive': 'Inactive', 'agents.card.associatedBot': 'Associated Bot',
    'agents.edit.title': 'Edit Agent', 'agents.edit.description': 'Update the name, description, and associated prompts for your agent.', 'agents.edit.name.label': 'Agent Name', 'agents.edit.description.label': 'Agent Description', 'agents.edit.prompts.label': 'Associated Prompts', 'agents.edit.button.update': 'Update Agent', 'agents.edit.button.delete': 'Delete Agent', 'agents.delete.confirm.title': 'Delete Agent?', 'agents.delete.confirm.message': 'Are you sure you want to delete the agent "{itemName}"? This action cannot be undone.', 'agents.edit.credentials.label': 'AI Credential', 'agents.edit.status.label': 'Agent Status', 'agents.edit.status.active': 'Agent is currently active and will respond to messages.', 'agents.edit.status.inactive': 'Agent is inactive and will not respond to any messages.',
    'credentials.delete.confirm.title': 'Delete Credential?', 'credentials.delete.confirm.message': 'Are you sure you want to delete the credential "{itemName}"? This action cannot be undone.',
    // Prompts Page
    'prompts.title': 'Manage Prompts', 'prompts.description': 'Create and manage predefined prompt templates for your agents to streamline setup.', 'prompts.button.new': 'Create New Prompt', 'prompts.search.placeholder': 'Search by name or description...', 'prompts.search.noResults': 'No prompts found.',
    'prompts.actions.edit': 'Edit',
    'prompts.actions.delete': 'Delete',
    'prompts.delete.confirm.title': 'Delete Prompt?',
    'prompts.delete.confirm.message': 'Are you sure you want to delete the prompt "{itemName}"? This action cannot be undone.',
    'prompts.delete.confirm.button.delete': 'Delete',
    'prompts.delete.confirm.button.cancel': 'Cancel',
    // Prompt Creation / Edit
    'prompts.creation.title': 'Create New Prompt', 'prompts.edit.title': 'Edit Prompt', 'prompts.creation.description': 'Define the trigger and content for your new prompt.', 'prompts.edit.description': 'Update the details for your prompt.', 'prompts.creation.name.label': 'Prompt Name', 'prompts.creation.name.placeholder': 'e.g., Follow-up after demo', 'prompts.creation.trigger.label': 'Trigger (Lead Status)', 'prompts.creation.trigger.placeholder': 'e.g., Demo Scheduled', 'prompts.creation.trigger.description': 'The lead status that will activate this prompt.', 'prompts.creation.tools.label': 'Tools', 'prompts.creation.tools.placeholder': 'Search and select tools...', 'prompts.creation.content.label': 'Prompt Content', 'prompts.creation.content.placeholder': 'You are a helpful assistant. Follow up with the client...', 'prompts.creation.ai.title': 'Generate with AI', 'prompts.creation.ai.instructions.label': 'Brief instructions for AI', 'prompts.creation.ai.instructions.placeholder': 'Create a friendly follow-up prompt for a client who just scheduled a demo.', 'prompts.creation.ai.button': 'Generate', 'prompts.creation.ai.button.generating': 'Generating...', 'prompts.creation.button.save': 'Save Prompt', 'prompts.creation.button.update': 'Update Prompt', 'prompts.creation.button.cancel': 'Cancel', 'prompts.edit.button.delete': 'Delete Prompt',
    'tools.category.lead': 'Lead', 'tools.category.opportunity': 'Opportunity', 'tools.category.contact': 'Contact', 'tools.category.company': 'Company', 'tools.category.task': 'Task', 'tools.category.call': 'Call', 'tools.category.follow_up': 'Follow-up',
    'tools.name.lead-create': 'Create new lead', 'tools.name.lead-view': 'View lead information', 'tools.name.lead-update': 'Update lead information', 'tools.name.opp-create': 'Create new opportunity', 'tools.name.opp-view': 'View opportunity information', 'tools.name.opp-update-status': 'Update opportunity status', 'tools.name.opp-update-priority': 'Update opportunity priority', 'tools.name.contact-create': 'Create new contact', 'tools.name.contact-view': 'View contact information', 'tools.name.contact-update': 'Update contact information', 'tools.name.company-create': 'Register new company', 'tools.name.company-view': 'View company information', 'tools.name.company-update': 'Update company information', 'tools.name.task-create': 'Create follow-up task', 'tools.name.task-view': 'View pending tasks', 'tools.name.task-update': 'Update task status', 'tools.name.call-schedule': 'Schedule call', 'tools.name.call-view': 'View call information', 'tools.name.call-update': 'Update call information', 'tools.name.followup-add-note': 'Add note to client', 'tools.name.followup-schedule': 'Schedule client follow-up',
    // Completion Step
    'completion.title': 'Setup Complete!', 'completion.description': 'Congratulations! Your AI agent, "{agentName}", is now active.', 'completion.summary.title': 'Configuration Summary:', 'completion.summary.name': 'Name:', 'completion.summary.description': 'Description:', 'completion.summary.associatedBot': 'Associated Bot:', 'completion.summary.aiCredential': 'AI Credential:', 'completion.summary.prompts': 'Prompts:', 'completion.summary.prompts.selected': 'selected', 'completion.summary.status': 'Status:', 'completion.summary.status.active': 'Active', 'completion.button.backToAgents': 'Back to Agents',
    // Notifications Page
    'notifications.title': 'Notifications', 'notifications.description': "Here is a list of all your recent account activities and alerts.", 'notifications.markAllAsRead': 'Mark all as read', 'notifications.filter.all': 'All', 'notifications.filter.unread': 'Unread', 'notifications.empty.title': 'No new notifications', 'notifications.empty.description': "You're all caught up! We'll let you know when there's something new.",
  },
  es: {
    // Sidebar
    'sidebar.dashboard': 'Panel', 'sidebar.agents': 'Agentes', 'sidebar.prompts': 'Indicaciones', 'sidebar.analytics': 'Analíticas', 'sidebar.notifications': 'Notificaciones', 'sidebar.billing': 'Facturación', 'sidebar.settings': 'Ajustes', 'sidebar.help': 'Ayuda', 'sidebar.copyright': '© {year} Aibox24 Inc. Todos los derechos reservados.',
    // Header
    'header.toggleTheme': 'Cambiar tema', 'header.notifications.title': 'Notificaciones', 'header.notifications.viewAll': 'Ver todas las notificaciones', 'header.userMenu': 'Menú de usuario', 'header.manageAccount': 'Gestionar Cuenta', 'header.billing': 'Facturación', 'header.logOut': 'Cerrar Sesión', 'header.switchToSpanish': 'Cambiar a Español', 'header.switchToEnglish': 'Cambiar a Inglés',
    'header.search.placeholder': 'Buscar agentes, indicaciones, páginas...', 'header.search.results.navigation': 'Navegación', 'header.search.results.agents': 'Agentes', 'header.search.results.prompts': 'Indicaciones', 'header.search.results.noResults': 'No se encontraron resultados para "{query}"',
    // Dashboard
    'dashboard.title': 'Panel', 'dashboard.welcome': '¡Bienvenido de nuevo! Aquí tienes un resumen de la actividad de tu agente.', 'dashboard.kpi.totalConversations': 'Conversaciones Totales', 'dashboard.kpi.activeAgents': 'Agentes Activos', 'dashboard.kpi.resolutionRate': 'Tasa de Resolución', 'dashboard.kpi.trend': 'vs la semana pasada', 'dashboard.kpi.newLeads': 'Leads Nuevos Esta Semana', 'dashboard.kpi.deals': 'Deals Abiertos / Cerrados', 'dashboard.kpi.pendingTasks': 'Tareas Pendientes / Completadas', 'dashboard.chart.title': 'Volumen de Conversaciones (Últimos 7 días)', 'dashboard.agents.title': 'Mis Agentes', 'dashboard.agents.new': 'Nuevo', 'dashboard.agents.conversations': 'Conversaciones (24h): {count}', 'dashboard.agents.menu.manage': 'Gestionar', 'dashboard.agents.menu.viewAnalytics': 'Ver Analíticas', 'dashboard.agents.menu.delete': 'Eliminar', 'dashboard.agents.menu.openMenu': 'Abrir menú de agente',
    'dashboard.trends.title': 'Tendencias de Rendimiento', 'dashboard.trends.viewAnalytics': 'Ver Analíticas',
    // Analytics
    'analytics.title': 'Analíticas', 'analytics.description': 'Profundiza en el rendimiento de tus agentes y las métricas de conversación.', 'analytics.dateRange.label': 'Seleccionar período de tiempo', 'analytics.dateRange.7d': 'Últimos 7 días', 'analytics.dateRange.30d': 'Últimos 30 días', 'analytics.dateRange.90d': 'Últimos 90 días', 'analytics.kpi.avgResponseTime': 'Tiempo de Rpta. Promedio', 'analytics.kpi.mostActiveAgent': 'Agente Más Activo', 
    'analytics.chart.trends.title': 'Tendencias',
    'analytics.chart.tabs.conversations': 'Conversaciones',
    'analytics.chart.tabs.leadsDeals': 'Leads y Deals',
    'analytics.chart.tabs.tasks': 'Tareas',
    'analytics.chart.legend.leads': 'Leads',
    'analytics.chart.legend.deals': 'Deals',
    'analytics.chart.legend.completed': 'Completadas',
    'analytics.chart.legend.pending': 'Pendientes',
    'analytics.chart.breakdown.title': 'Conversaciones por Agente', 'analytics.table.title': 'Rendimiento de Agentes', 'analytics.table.header.agentName': 'Nombre del Agente', 'analytics.table.header.conversations': 'Conversaciones', 'analytics.table.header.resolutionRate': 'Tasa de Resolución', 'analytics.table.header.avgResponseTime': 'Tiempo de Rpta. Promedio', 'analytics.trend.week': 'vs la semana pasada', 'analytics.trend.month': 'vs el mes pasado', 'analytics.trend.quarter': 'vs el trimestre pasado',
    'analytics.table.header.leads': 'Leads', 'analytics.table.header.deals': 'Deals (A/C)', 'analytics.table.header.tasks': 'Tareas (P/C)',
    'analytics.filter.title': 'Filtrar Analíticas', 'analytics.filter.dateRange': 'Rango de Fechas', 'analytics.filter.agent': 'Agente', 'analytics.filter.agent.all': 'Todos los Agentes', 'analytics.export.button': 'Exportar', 'analytics.export.csv': 'Exportar como CSV', 'analytics.export.pdf': 'Exportar como PDF',
    'analytics.distribution.title': 'Distribución',
    'analytics.distribution.leads.title': 'Leads por Estado',
    'analytics.distribution.deals.title': 'Deals por Fase',
    'analytics.distribution.leads.new': 'Nuevo',
    'analytics.distribution.leads.inProgress': 'En Progreso',
    'analytics.distribution.leads.converted': 'Convertido',
    'analytics.distribution.deals.open': 'Abierto',
    'analytics.distribution.deals.negotiation': 'Negociación',
    'analytics.distribution.deals.closedWon': 'Cerrado Ganado',
    'analytics.distribution.deals.closedLost': 'Cerrado Perdido',
    // Billing
    'billing.title': 'Facturación', 'billing.description': 'Gestiona tu suscripción, método de pago y consulta tus facturas.', 'billing.plan.title': 'Plan Actual', 'billing.plan.cancel': 'Cancelar Suscripción', 'billing.plan.feature.unlimited': 'Conversaciones Ilimitadas', 'billing.plan.feature.advanced': 'Modelos de IA Avanzados', 'billing.plan.feature.priority': 'Soporte Prioritario', 'billing.payment.title': 'Método de Pago', 'billing.payment.update': 'Actualizar', 'billing.payment.cancelEdit': 'Cancelar', 'billing.payment.cardEndingIn': 'Visa que termina en 4242', 'billing.payment.expires': 'Expira 12/2025', 'billing.payment.form.name': 'Nombre en la Tarjeta', 'billing.payment.form.number': 'Número de Tarjeta', 'billing.payment.form.expiry': 'Vencimiento', 'billing.payment.form.cvc': 'CVC', 'billing.payment.form.save': 'Guardar Tarjeta', 'billing.history.title': 'Historial de Facturación', 'billing.history.header.date': 'Fecha', 'billing.history.header.amount': 'Monto', 'billing.history.header.invoice': 'Factura', 'billing.history.invoiceLink': 'PDF',
    // Settings
    'settings.title': 'Ajustes', 'settings.description': 'Gestiona la configuración y preferencias de tu cuenta.', 
    'settings.nav.profile': 'Perfil', 'settings.nav.appearance': 'Apariencia', 'settings.nav.notifications': 'Notificaciones', 'settings.nav.security': 'Seguridad', 'settings.nav.integrations': 'Integraciones',
    'settings.profile.title': 'Información del Perfil', 'settings.profile.name': 'Nombre Completo', 'settings.profile.email': 'Dirección de Correo Electrónico', 'settings.profile.save': 'Guardar Cambios', 
    'settings.appearance.title': 'Apariencia', 'settings.appearance.description': 'Elige cómo se ve y se siente la aplicación.', 'settings.appearance.light': 'Modo Claro', 'settings.appearance.dark': 'Modo Oscuro', 'settings.appearance.language.title': 'Idioma', 'settings.appearance.language.english': 'Inglés', 'settings.appearance.language.spanish': 'Español', 
    'settings.notifications.title': 'Notificaciones', 'settings.notifications.weekly.title': 'Informes de Resumen Semanal', 'settings.notifications.weekly.description': 'Recibe un resumen por correo de la actividad del agente cada semana.', 'settings.notifications.performance.title': 'Alertas de Rendimiento del Agente', 'settings.notifications.performance.description': 'Recibe una notificación si el rendimiento de un agente disminuye.', 
    'settings.security.title': 'Cambiar Contraseña', 'settings.security.currentPassword': 'Contraseña Actual', 'settings.security.newPassword': 'Nueva Contraseña', 'settings.security.confirmPassword': 'Confirmar Nueva Contraseña', 'settings.security.updatePassword': 'Actualizar Contraseña',
    'settings.integrations.title': 'Integraciones de IA', 'settings.integrations.description': 'Gestiona tus claves de API para diferentes proveedores de IA.', 'settings.integrations.add': 'Añadir Credencial', 'settings.integrations.empty.title': 'Sin Credenciales', 'settings.integrations.empty.description': 'Empieza añadiendo tu primera credencial de API de IA.',
    'settings.integrations.table.name': 'Nombre', 'settings.integrations.table.provider': 'Proveedor', 'settings.integrations.table.model': 'Modelo', 'settings.integrations.table.apiKey': 'Clave API', 'settings.integrations.table.actions': 'Acciones', 'settings.integrations.actions.edit': 'Editar', 'settings.integrations.actions.delete': 'Eliminar',
    'settings.integrations.modal.addTitle': 'Añadir Nueva Credencial', 'settings.integrations.modal.editTitle': 'Editar Credencial', 'settings.integrations.modal.name': 'Nombre de la Credencial', 'settings.integrations.modal.provider': 'Proveedor', 'settings.integrations.modal.apiKey': 'Clave API', 'settings.integrations.modal.apiKey.placeholder': 'Dejar en blanco para mantener la clave existente', 'settings.integrations.modal.model': 'Modelo de IA', 'settings.integrations.modal.save': 'Guardar Credencial',
    // Help
    'help.title': 'Ayuda y Soporte', 'help.description': 'Encuentra respuestas a tus preguntas y ponte en contacto con nuestro equipo.', 'help.search.placeholder': 'Busca artículos de ayuda...', 'help.faq.title': 'Preguntas Frecuentes', 'help.faq.q1': '¿Cómo conecto mi cuenta de WhatsApp?', 'help.faq.a1': "Puedes conectar tu cuenta de WhatsApp en la sección 'Agentes'. Haz clic en 'Nuevo Agente' y sigue los pasos. Necesitarás tu ID de número de teléfono de WhatsApp, ID de cuenta de empresa y un Token de acceso permanente desde tu panel de Meta for Developers.", 'help.faq.q2': '¿Qué hace que un "prompt" de sistema sea bueno para un agente de IA?', 'help.faq.a2': "Un buen 'prompt' de sistema es claro, específico y define la personalidad y el propósito del agente. Por ejemplo, en lugar de 'Sé útil', podrías escribir: 'Eres un agente de soporte al cliente amigable y profesional para una tienda de ropa. Tu objetivo es ayudar a los usuarios con sus pedidos y responder preguntas sobre productos.'", 'help.faq.q3': '¿Cómo funciona la facturación?', 'help.faq.a3': 'La facturación se basa en tu plan de suscripción elegido. Facturaremos a tu método de pago registrado mensualmente en la fecha en que te suscribiste. Puedes gestionar tu suscripción, ver facturas y actualizar tu método de pago en la sección de "Facturación".', 'help.faq.q4': '¿Puedo tener múltiples agentes?', 'help.faq.a4': 'Sí, nuestro Plan Pro te permite crear y gestionar múltiples agentes. Cada agente puede ser configurado con una personalidad única y conectado a un número de WhatsApp diferente, lo que te permite atender diferentes funciones empresariales.', 'help.support.title': 'Contactar a Soporte', 'help.support.description': '¿No encuentras una respuesta? Nuestro equipo de soporte está aquí para ayudar.', 'help.support.button': 'Contáctanos', 'help.docs.title': 'Guías y Documentación', 'help.docs.description': 'Explora guías detalladas, tutoriales y referencias de la API.', 'help.docs.button': 'Leer Guías',
    // Agent Onboarding
    'onboarding.title': 'Configuración de Agente de IA', 'onboarding.description': 'Completa los siguientes pasos para activar tu agente de IA.', 'onboarding.panel.connect': 'Seleccionar Credencial de IA', 'onboarding.panel.configure': 'Configurar Agente', 'onboarding.panel.completed': 'Completado', 'onboarding.button.activate': 'Activar Agente', 'onboarding.credential.description': 'Elige una credencial de IA preconfigurada para potenciar tu agente. Tus claves se almacenan de forma segura.', 'onboarding.credential.label': 'Credencial de IA', 'onboarding.credential.placeholder': 'Selecciona una credencial', 'onboarding.credential.manage': 'Gestionar credenciales', 'onboarding.credential.docs': 'Añade y gestiona tus claves de API en la sección de <a href="#" class="font-medium text-sky-500 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-500">Integraciones</a> en Ajustes.',
    'onboarding.agent.description': 'Define tu agente y vincúlalo a un bot de Bitrix24.',
    'onboarding.agent.associate.label': 'Asociación de Bot de Bitrix24',
    'onboarding.agent.associate.helper': 'Selecciona una opción',
    'onboarding.agent.associate.createNew': 'Crear un nuevo bot',
    'onboarding.agent.associate.feedback.new': 'Esto creará un nuevo bot en Bitrix24.',
    'onboarding.agent.associate.feedback.existing': 'Asociado al bot: {botName}',
    'onboarding.agent.name': 'Nombre del Agente',
    'onboarding.agent.description.label': 'Descripción del Agente',
    'onboarding.agent.description.helper': 'Describe el propósito específico del agente (ej. nombre del negocio, objetivos). En los Prompts van las instrucciones del agente .',
    'onboarding.agent.prompts.select': 'Selecciona una o más indicaciones', 'onboarding.agent.prompts.createNew': 'Crear Nueva Indicación', 'onboarding.agent.prompts.search.placeholder': 'Buscar indicaciones...', 'onboarding.agent.prompts.search.noResults': 'No se encontraron indicaciones.',
    // Agents Page
    'agents.title': 'Mis Agentes', 'agents.description': 'Gestiona tus agentes existentes o crea nuevos.', 'agents.button.new': 'Crear Nuevo Agente', 'agents.button.back': 'Volver a Agentes', 'agents.card.conversations': 'Conversaciones 24h', 'agents.card.status.active': 'Activo', 'agents.card.status.inactive': 'Inactivo', 'agents.card.associatedBot': 'Bot Asociado',
    'agents.edit.title': 'Editar Agente', 'agents.edit.description': 'Actualiza el nombre, la descripción y las indicaciones asociadas para tu agente.', 'agents.edit.name.label': 'Nombre del Agente', 'agents.edit.description.label': 'Descripción del Agente', 'agents.edit.prompts.label': 'Indicaciones Asociadas', 'agents.edit.button.update': 'Actualizar Agente', 'agents.edit.button.delete': 'Eliminar Agente', 'agents.delete.confirm.title': '¿Eliminar Agente?', 'agents.delete.confirm.message': '¿Estás seguro de que quieres eliminar el agente "{itemName}"? Esta acción no se puede deshacer.', 'agents.edit.credentials.label': 'Credencial de IA', 'agents.edit.status.label': 'Estado del Agente', 'agents.edit.status.active': 'El agente está actualmente activo y responderá a los mensajes.', 'agents.edit.status.inactive': 'El agente está inactivo y no responderá a ningún mensaje.',
    'credentials.delete.confirm.title': '¿Eliminar Credencial?', 'credentials.delete.confirm.message': '¿Estás seguro de que quieres eliminar la credencial "{itemName}"? Esta acción no se puede deshacer.',
    // Prompts Page
    'prompts.title': 'Gestionar Indicaciones', 'prompts.description': 'Crea y gestiona plantillas de indicaciones predefinidas para tus agentes para agilizar la configuración.', 'prompts.button.new': 'Crear Nueva Indicación', 'prompts.search.placeholder': 'Buscar por nombre o descripción...', 'prompts.search.noResults': 'No se encontraron indicaciones.',
    'prompts.actions.edit': 'Editar',
    'prompts.actions.delete': 'Eliminar',
    'prompts.delete.confirm.title': '¿Eliminar Indicación?',
    'prompts.delete.confirm.message': '¿Estás seguro de que quieres eliminar la indicación "{itemName}"? Esta acción no se puede deshacer.',
    'prompts.delete.confirm.button.delete': 'Eliminar',
    'prompts.delete.confirm.button.cancel': 'Cancelar',
    // Prompt Creation / Edit
    'prompts.creation.title': 'Crear Nueva Indicación', 'prompts.edit.title': 'Editar Indicación', 'prompts.creation.description': 'Define el disparador y el contenido para tu nueva indicación.', 'prompts.edit.description': 'Actualiza los detalles de tu indicación.', 'prompts.creation.name.label': 'Nombre de la Indicación', 'prompts.creation.name.placeholder': 'ej., Seguimiento post-demo', 'prompts.creation.trigger.label': 'Disparador (Estado del Lead)', 'prompts.creation.trigger.placeholder': 'ej., Demo Agendada', 'prompts.creation.trigger.description': 'El estado del lead que activará esta indicación.', 'prompts.creation.tools.label': 'Herramientas', 'prompts.creation.tools.placeholder': 'Buscar y seleccionar herramientas...', 'prompts.creation.content.label': 'Contenido de la Indicación', 'prompts.creation.content.placeholder': 'Eres un asistente servicial. Haz seguimiento con el cliente...', 'prompts.creation.ai.title': 'Generar con IA', 'prompts.creation.ai.instructions.label': 'Instrucciones breves para la IA', 'prompts.creation.ai.instructions.placeholder': 'Crea una indicación de seguimiento amigable para un cliente que acaba de agendar una demo.', 'prompts.creation.ai.button': 'Generar', 'prompts.creation.ai.button.generating': 'Generando...', 'prompts.creation.button.save': 'Guardar Indicación', 'prompts.creation.button.update': 'Actualizar Indicación', 'prompts.creation.button.cancel': 'Cancelar', 'prompts.edit.button.delete': 'Eliminar Indicación',
    'tools.category.lead': 'Cliente potencial', 'tools.category.opportunity': 'Oportunidades', 'tools.category.contact': 'Contactos', 'tools.category.company': 'Empresas', 'tools.category.task': 'Tareas', 'tools.category.call': 'Llamadas', 'tools.category.follow_up': 'Seguimiento',
    'tools.name.lead-create': 'Crear nuevo cliente potencial', 'tools.name.lead-view': 'Ver información del cliente potencial', 'tools.name.lead-update': 'Actualizar información del cliente potencial', 'tools.name.opp-create': 'Crear nueva oportunidad de venta', 'tools.name.opp-view': 'Ver información de la oportunidad', 'tools.name.opp-update-status': 'Actualizar estado de la oportunidad', 'tools.name.opp-update-priority': 'Actualizar prioridad de oportunidad', 'tools.name.contact-create': 'Crear nuevo contacto', 'tools.name.contact-view': 'Ver información de contacto', 'tools.name.contact-update': 'Actualizar información de contacto', 'tools.name.company-create': 'Registrar nueva empresa', 'tools.name.company-view': 'Ver información de empresa', 'tools.name.company-update': 'Actualizar información de empresa', 'tools.name.task-create': 'Crear tarea para seguimiento', 'tools.name.task-view': 'Ver tareas pendientes', 'tools.name.task-update': 'Actualizar estado de tarea', 'tools.name.call-schedule': 'Programar llamada', 'tools.name.call-view': 'Ver información de llamadas', 'tools.name.call-update': 'Actualizar información de llamada', 'tools.name.followup-add-note': 'Agregar nota al cliente', 'tools.name.followup-schedule': 'Programar seguimiento de cliente',
    // Completion Step
    'completion.title': '¡Configuración Completa!', 'completion.description': '¡Felicidades! Tu agente de IA, "{agentName}", ahora está activo.', 'completion.summary.title': 'Resumen de Configuración:', 'completion.summary.name': 'Nombre:', 'completion.summary.description': 'Descripción:', 'completion.summary.associatedBot': 'Bot Asociado:', 'completion.summary.aiCredential': 'Credencial de IA:', 'completion.summary.prompts': 'Indicaciones:', 'completion.summary.prompts.selected': 'seleccionadas', 'completion.summary.status': 'Estado:', 'completion.summary.status.active': 'Activo', 'completion.button.backToAgents': 'Volver a Agentes',
    // Notifications Page
    'notifications.title': 'Notificaciones', 'notifications.description': 'Aquí tienes una lista de todas las actividades y alertas recientes de tu cuenta.', 'notifications.markAllAsRead': 'Marcar todo como leído', 'notifications.filter.all': 'Todas', 'notifications.filter.unread': 'No leídas', 'notifications.empty.title': 'No hay notificaciones nuevas', 'notifications.empty.description': '¡Estás al día! Te avisaremos cuando haya algo nuevo.',
  }
};


export type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  t: (key: string, values?: { [key: string]: string | number }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ language: Language; children: ReactNode }> = ({ language, children }) => {
  const t = (key: string, values?: { [key: string]: string | number }) => {
    let text = (translations[language] && translations[language][key]) || translations['en'][key] || key;
    if (values) {
        Object.keys(values).forEach(valueKey => {
            text = text.replace(`{${valueKey}}`, String(values[valueKey]));
        });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};