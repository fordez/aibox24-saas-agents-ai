// FIX: Import React to resolve "Cannot find namespace 'React'" error.
import React from 'react';

export interface ApiCredential {
  id: string;
  name: string;
  provider: 'OpenAI' | 'Gemini';
  apiKey: string;
  model: string;
}

export interface Bitrix24Bot {
  id: string;
  name: string;
  description: string;
}

export interface AgentConfig {
  credentialId: string;
  selectedPromptIds: string[];
  bitrix24BotSelection: string; // 'new' or a bitrix24Bot.id
  agentName: string;
  agentDescription: string;
  status: 'Active' | 'Inactive';
}

export interface Agent {
  id: string;
  credentialId: string;
  bitrix24BotId: string;
  name: string;
  description: string;
  status: 'Active' | 'Inactive';
  conversationCount24h: number;
  selectedPromptIds: string[];
}

export interface Tool {
  id: string;
  name: string;
  category: string;
}

export interface Prompt {
  id: string;
  name: string;
  description: string;
  trigger: string;
  content: string;
  selectedTools?: string[];
}

export interface Notification {
  id: number;
  icon: React.FC<{ className?: string }>;
  text: string;
  time: string;
  read: boolean;
  color: string;
}