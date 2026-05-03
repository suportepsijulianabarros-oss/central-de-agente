/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Bot, 
  Settings, 
  Zap, 
  ZapOff, 
  MessageSquare, 
  Plus, 
  Search,
  ChevronRight,
  Monitor,
  Calendar,
  LayoutGrid,
  Send,
  MoreVertical,
  Paperclip,
  Lock,
  Trello,
  CheckCircle2,
  Clock,
  Circle,
  Filter,
  ArrowRightLeft,
  UserCheck,
  Tag,
  ArrowUpRight,
  AlertCircle,
  Users,
  ShieldCheck,
  LayoutDashboard,
  Trash2,
  Play,
  Pause,
  Database,
  User,
  History,
  FileText,
  GripVertical,
  ChevronDown,
  Info,
  Mic,
  Cpu,
  Globe,
  Activity,
  Award,
  UserMinus,
  AlertTriangle,
  Building2,
  Volume2,
  XCircle,
  ShieldAlert,
  HelpCircle,
  RefreshCw,
  Smartphone,
  ScrollText,
  Shield,
  BarChart3,
  Compass,
  Languages,
  Copy,
  Wrench,
  Dna,
  Upload,
  Download,
  TestTube,
  FileSearch,
  FileSpreadsheet,
  Link2,
  Image as ImageIcon,
  EyeOff,
  Power,
  Server,
  KeyRound,
  Check,
  X,
  Box,
  MapPin,
  GitBranch,
  Sparkles,
  Target,
  Palette,
  BookOpen,
  Wand2,
  Rocket,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Headphones,
  UserPlus,
  FastForward,
  Smile,
  Type,
  Layout,
  Briefcase,
  Library,
  Archive,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockAgents, mockLeads, mockSegmentations, mockRoutingRules, mockExecutionLogs, mockAgentTemplates, mockGlobalTools, mockMessageTemplates, mockGlobalDocs, mockFAQCategories } from './mockData';
import { Agent, TabType, Lead, Segmentation, RoutingRule, CRMPermission, AgentSubTab, FallbackAction, Rule, AgentStep, FAQ, FAQCategory, AgentDocument, DocumentType, AgentTool, ToolCategory, CRMAction, CRMAutomationRule, FollowUpStep, FollowUpConfig, CalendarAction, KanbanActionType, KanbanAutomationRule, MessageConfig, MCPConfig, MCPAuthType, ExecutionLog, ExecutionStatus, AgentType, AgentStatus, AgentTemplate, MessageTemplate } from './types';

export default function App() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents);
  const [selectedAgent, setSelectedAgent] = useState<Agent>(mockAgents[0]);
  const [activeTab, setActiveTab] = useState<TabType>('agentes');
  const [activeAgentTab, setActiveAgentTab] = useState<AgentSubTab>('visao_geral');
  const [librarySubTab, setLibrarySubTab] = useState<'templates' | 'tools' | 'docs' | 'messages' | 'faq' | 'segments'>('templates');
  const [fallbackAction, setFallbackAction] = useState<FallbackAction>('transfer_human');
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [showStepModal, setShowStepModal] = useState(false);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);
  const [showToolModal, setShowToolModal] = useState(false);
  const [showCRMRuleModal, setShowCRMRuleModal] = useState(false);
  
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [editingStep, setEditingStep] = useState<AgentStep | null>(null);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);
  const [editingDoc, setEditingDoc] = useState<AgentDocument | null>(null);
  const [editingTool, setEditingTool] = useState<AgentTool | null>(null);
  const [editingCRMRule, setEditingCRMRule] = useState<CRMAutomationRule | null>(null);

  const [faqSearch, setFaqSearch] = useState('');
  const [faqCategory, setFaqCategory] = useState<FAQCategory | 'Todas'>('Todas');

  const [docSearch, setDocSearch] = useState('');
  const [docTypeFilter, setDocTypeFilter] = useState<DocumentType | 'Todos'>('Todos');

  const [toolSearch, setToolSearch] = useState('');
  const [toolCategoryFilter, setToolCategoryFilter] = useState<ToolCategory | 'Todas'>('Todas');

  const [newCRMRule, setNewCRMRule] = useState<Partial<CRMAutomationRule>>({
    trigger: '',
    action: 'add_tag',
    value: '',
    isActive: true
  });

  const [newTool, setNewTool] = useState<Partial<AgentTool>>({
    name: '',
    description: '',
    category: 'Conhecimento',
    enabled: true,
    whenToUse: '',
    requiredFields: [],
    successMessage: '',
    errorMessage: ''
  });

  const [newDoc, setNewDoc] = useState<Partial<AgentDocument>>({
    name: '',
    type: 'PDF',
    category: 'Geral',
    status: 'Ativo',
    permissions: {
      canUseAsBase: true,
      canSendToClient: true,
      hideSource: false,
      internalOnly: false
    }
  });

  const [newRule, setNewRule] = useState<Partial<Rule>>({
    title: '',
    description: '',
    type: 'Atendimento',
    priority: 'Média',
    isActive: true,
    fallbackMessage: ''
  });

  const [newFAQ, setNewFAQ] = useState<Partial<FAQ>>({
    question: '',
    variations: [],
    answer: '',
    category: 'Comercial',
    tags: [],
    isActive: true,
    priority: 'Média',
    agentIds: []
  });

  const [newStep, setNewStep] = useState<Partial<AgentStep>>({
    name: '',
    objective: '',
    guideMessage: '',
    mainQuestion: '',
    advanceCondition: '',
    conclusionAction: '',
    allowedTools: [],
    tagsToAdd: [],
    kanbanStage: '',
    isActive: true
  });
  
  // Roteamento & Segmentação
  const [segmentations, setSegmentations] = useState<Segmentation[]>(mockSegmentations);
  const [routingRules, setRoutingRules] = useState<RoutingRule[]>(mockRoutingRules);
  const [leads] = useState<Lead[]>(mockLeads);

  // Testes
  const [selectedTestLead, setSelectedTestLead] = useState<Lead>(mockLeads[0]);
  const [testMessages, setTestMessages] = useState<{role: 'user' | 'agent', text: string}[]>([
    { role: 'agent', text: 'Simulação iniciada. O sistema está analisando o lead para escolher o melhor agente.' }
  ]);
  const [inputText, setInputText] = useState('');

  // Agent Editor Tabs Label Mapping
  const agentTabs: { id: AgentSubTab, label: string, icon: any }[] = [
    { id: 'visao_geral', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'publico_alvo', label: 'Público-alvo', icon: Users },
    { id: 'prompt', label: 'Prompt', icon: MessageSquare },
    { id: 'regras', label: 'Regras', icon: ShieldCheck },
    { id: 'etapas', label: 'Etapas', icon: ArrowUpRight },
    { id: 'faq', label: 'FAQ', icon: BookOpen },
    { id: 'documentos', label: 'Documentos', icon: Paperclip },
    { id: 'ferramentas', label: 'Ferramentas', icon: Settings },
    { id: 'acoes_crm', label: 'CRM', icon: Target },
    { id: 'direcionamento_humano', label: 'Handoff Humano', icon: UserCheck },
    { id: 'follow_up', label: 'Follow-up', icon: Clock },
    { id: 'agenda', label: 'Agenda', icon: Calendar },
    { id: 'kanban', label: 'Kanban', icon: LayoutGrid },
    { id: 'mensagens', label: 'Formatos & Picotamento', icon: MessageSquare },
    { id: 'mcp', label: 'MCP', icon: Zap },
    { id: 'testes', label: 'Laboratório', icon: Monitor },
    { id: 'execucoes', label: 'Histórico', icon: Clock },
  ];

  const toggleRule = (ruleId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        rules: agent.rules.map(rule => {
          if (rule.id !== ruleId) return rule;
          return { ...rule, isActive: !rule.isActive };
        })
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleSaveRule = () => {
    if (!newRule.title || !newRule.description) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedRules;
      if (editingRule) {
        updatedRules = agent.rules.map(r => r.id === editingRule.id ? { ...r, ...newRule } as Rule : r);
      } else {
        const rule: Rule = {
          ...newRule,
          id: `rule_${Math.random().toString(36).substr(2, 9)}`,
          isActive: true
        } as Rule;
        updatedRules = [...agent.rules, rule];
      }

      return { ...agent, rules: updatedRules };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowRuleModal(false);
    setEditingRule(null);
    setNewRule({
      title: '',
      description: '',
      type: 'Atendimento',
      priority: 'Média',
      isActive: true,
      fallbackMessage: ''
    });
  };

  const handleDeleteRule = (ruleId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        rules: agent.rules.filter(r => r.id !== ruleId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleSaveStep = () => {
    if (!newStep.name || !newStep.objective) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedSteps;
      if (editingStep) {
        updatedSteps = agent.steps.map(s => s.id === editingStep.id ? { ...s, ...newStep } as AgentStep : s);
      } else {
        const step: AgentStep = {
          ...newStep,
          id: `step_${Math.random().toString(36).substr(2, 9)}`,
          isActive: true
        } as AgentStep;
        updatedSteps = [...agent.steps, step];
      }

      return { ...agent, steps: updatedSteps };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowStepModal(false);
    setEditingStep(null);
    setNewStep({
      name: '',
      objective: '',
      guideMessage: '',
      mainQuestion: '',
      advanceCondition: '',
      conclusionAction: '',
      allowedTools: [],
      tagsToAdd: [],
      kanbanStage: '',
      isActive: true
    });
  };

  const handleDeleteStep = (stepId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        steps: agent.steps.filter(s => s.id !== stepId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleStep = (stepId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        steps: agent.steps.map(s => s.id === stepId ? { ...s, isActive: !s.isActive } : s)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleDuplicateStep = (step: AgentStep) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const duplicatedStep: AgentStep = {
        ...step,
        id: `step_${Math.random().toString(36).substr(2, 9)}`,
        name: `${step.name} (Cópia)`
      };
      return {
        ...agent,
        steps: [...agent.steps, duplicatedStep]
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleMoveStep = (index: number, direction: 'up' | 'down') => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const newSteps = [...agent.steps];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      [newSteps[index], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[index]];
      return { ...agent, steps: newSteps };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleSaveFAQ = () => {
    if (!newFAQ.question || !newFAQ.answer) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedFAQ;
      if (editingFAQ) {
        updatedFAQ = agent.faq.map(f => f.id === editingFAQ.id ? { ...f, ...newFAQ } as FAQ : f);
      } else {
        const faq: FAQ = {
          ...newFAQ,
          id: `faq_${Math.random().toString(36).substr(2, 9)}`,
          isActive: true,
          agentIds: [agent.id]
        } as FAQ;
        updatedFAQ = [...agent.faq, faq];
      }

      return { ...agent, faq: updatedFAQ };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowFAQModal(false);
    setEditingFAQ(null);
    setNewFAQ({
      question: '',
      variations: [],
      answer: '',
      category: 'Comercial',
      tags: [],
      isActive: true,
      priority: 'Média',
      agentIds: []
    });
  };

  const handleDeleteFAQ = (faqId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        faq: agent.faq.filter(f => f.id !== faqId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleFAQ = (faqId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        faq: agent.faq.map(f => f.id === faqId ? { ...f, isActive: !f.isActive } : f)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleTestFAQ = (question: string) => {
    // Mock test response logic
    alert(`Testando pergunta: "${question}"\n\nA IA buscaria na base de FAQ e responderia com base nos pesos de similaridade vetorial.`);
  };

  const handleSaveDoc = () => {
    if (!newDoc.name) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedDocs;
      if (editingDoc) {
        updatedDocs = agent.documents.map(d => d.id === editingDoc.id ? { ...d, ...newDoc } as AgentDocument : d);
      } else {
        const doc: AgentDocument = {
          ...newDoc,
          id: `doc_${Math.random().toString(36).substr(2, 9)}`,
          uploadDate: new Date().toISOString().split('T')[0],
          agentIds: [agent.id],
          status: 'Ativo'
        } as AgentDocument;
        updatedDocs = [...agent.documents, doc];
      }

      return { ...agent, documents: updatedDocs };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowDocModal(false);
    setEditingDoc(null);
    setNewDoc({
      name: '',
      type: 'PDF',
      category: 'Geral',
      status: 'Ativo',
      permissions: {
        canUseAsBase: true,
        canSendToClient: true,
        hideSource: false,
        internalOnly: false
      }
    });
  };

  const handleDeleteDoc = (docId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        documents: agent.documents.filter(d => d.id !== docId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleDoc = (docId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        documents: agent.documents.map(d => d.id === docId ? { ...d, status: d.status === 'Ativo' ? 'Inativo' : 'Ativo' } : d)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };
  
  const handleSaveTool = () => {
    if (!newTool.name) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedTools;
      if (editingTool) {
        updatedTools = agent.tools.map(t => t.id === editingTool.id ? { ...t, ...newTool } as AgentTool : t);
      } else {
        const tool: AgentTool = {
          ...newTool,
          id: `tool_${Math.random().toString(36).substr(2, 9)}`,
          enabled: true
        } as AgentTool;
        updatedTools = [...agent.tools, tool];
      }

      return { ...agent, tools: updatedTools };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowToolModal(false);
    setEditingTool(null);
    setNewTool({
      name: '',
      description: '',
      category: 'Conhecimento',
      enabled: true,
      whenToUse: '',
      requiredFields: [],
      successMessage: '',
      errorMessage: ''
    });
  };

  const handleToggleTool = (toolId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        tools: agent.tools.map(t => t.id === toolId ? { ...t, enabled: !t.enabled } : t)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleDeleteTool = (toolId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        tools: agent.tools.filter(t => t.id !== toolId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateCalendarConfig = (key: string, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        calendarConfig: {
          ...agent.calendarConfig,
          [key]: value
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleCalendarPermission = (action: CalendarAction) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const permissions = agent.calendarConfig.permissions.map(p => 
        p.action === action ? { ...p, enabled: !p.enabled } : p
      );
      return {
        ...agent,
        calendarConfig: {
          ...agent.calendarConfig,
          permissions
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateCalendarTime = (type: 'start' | 'end', value: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        calendarConfig: {
          ...agent.calendarConfig,
          allowedTimes: {
            ...agent.calendarConfig.allowedTimes,
            [type]: value
          }
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleKanbanPermission = (action: KanbanActionType) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const permissions = agent.kanbanConfig.permissions.map(p => 
        p.action === action ? { ...p, enabled: !p.enabled } : p
      );
      return {
        ...agent,
        kanbanConfig: {
          ...agent.kanbanConfig,
          permissions
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleKanbanRule = (ruleId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const rules = agent.kanbanConfig.rules.map(r => 
        r.id === ruleId ? { ...r, isActive: !r.isActive } : r
      );
      return {
        ...agent,
        kanbanConfig: {
          ...agent.kanbanConfig,
          rules
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleAddKanbanRule = () => {
    const newRule: KanbanAutomationRule = {
      id: `kr_${Date.now()}`,
      condition: '',
      action: '',
      isActive: true
    };
    
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        kanbanConfig: {
          ...agent.kanbanConfig,
          rules: [...agent.kanbanConfig.rules, newRule]
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateKanbanRule = (id: string, field: keyof KanbanAutomationRule, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const rules = agent.kanbanConfig.rules.map(r => 
        r.id === id ? { ...r, [field]: value } : r
      );
      return {
        ...agent,
        kanbanConfig: {
          ...agent.kanbanConfig,
          rules
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleRemoveKanbanRule = (id: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        kanbanConfig: {
          ...agent.kanbanConfig,
          rules: agent.kanbanConfig.rules.filter(r => r.id !== id)
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateMessageConfig = (key: keyof MessageConfig, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        messageConfig: {
          ...agent.messageConfig,
          [key]: value
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateMCPConfig = (key: keyof MCPConfig, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        mcpConfig: {
          ...agent.mcpConfig,
          [key]: value
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const [mcpStatus, setMcpStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [executionLogs, setExecutionLogs] = useState<ExecutionLog[]>(mockExecutionLogs);
  const [selectedExecution, setSelectedExecution] = useState<ExecutionLog | null>(null);
  const [executionSearch, setExecutionSearch] = useState('');
  const [executionFilters, setExecutionFilters] = useState({
    agent: 'Todos',
    status: 'Todos',
    channel: 'Todos'
  });

  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardData, setWizardData] = useState({
    name: '',
    type: 'Comercial' as AgentType,
    objective: '',
    tone: 'Profissional',
    segmentIds: [] as string[],
    tags: [] as string[],
    pipeline: 'Vendas Diretas',
    knowledge: [] as string[],
    allowedActions: [] as string[],
    status: 'Rascunho' as AgentStatus
  });

  const handleCreateAgentFromWizard = () => {
    const newAgent: Agent = {
      id: Math.random().toString(36).substr(2, 9),
      name: wizardData.name || `Novo Agente ${wizardData.type}`,
      type: wizardData.type,
      description: wizardData.objective,
      role: wizardData.type,
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
      channel: 'WhatsApp',
      prompt: `Você é um agente de ${wizardData.type}. Seu objetivo é: ${wizardData.objective}. Tom de voz: ${wizardData.tone}.`,
      promptConfig: {
        persona: wizardData.type,
        objective: wizardData.objective,
        companyContext: '',
        tone: wizardData.tone,
        doList: [],
        dontList: [],
        securityRules: '',
        unknownResponse: 'Sinto muito, não tenho essa informação.',
        fallbackPhrase: 'Gostaria de falar com um humano?',
        whatsappInstructions: 'Seja conciso.'
      },
      rules: [],
      steps: [],
      faq: [],
      documents: [],
      tools: [],
      handoffConfig: { 
        conditions: { 
          userRequested: wizardData.allowedActions.includes('handoff'),
          userIrritated: false, outOfScope: false, discountRequest: false, sensitiveNegotiation: false, noAnswerFound: false, vipLead: false, requiresManualAnalysis: false, specificTag: false
        },
        actions: { addWaitingTag: true, moveKanban: false, createActivity: true, pauseAgent: true, notifyResponsible: true }
      },
      followUpConfig: { 
        enabled: wizardData.allowedActions.includes('follow-up'),
        steps: [], maxAttempts: 3, intervalDays: 1, allowedTimes: { start: '09:00', end: '18:00' }, allowedDays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'], stopOnReply: true, stopOnMeeting: true, stopOnStatusChange: true, stopOnHandoff: true
      },
      calendarConfig: { 
        permissions: [], defaultResponsible: 'Ninguém', defaultDurationMinutes: 30, defaultServiceType: 'Geral', defaultChannel: 'WhatsApp', allowedTimes: { start: '09:00', end: '18:00' }, confirmationMessage: '', reminderMessage: '', reschedulingRules: '', cancellationRules: ''
      },
      kanbanConfig: { 
        permissions: [], rules: []
      },
      messageConfig: { 
        chunkingEnabled: true, maxBlockSize: 200, intervalBetweenBlocksMs: 1000, maxBlocksPerResponse: 5, emojiLimitPerResponse: 3, preserveLists: true, preserveLinks: true, preserveLineBreaks: true, avoidLongMessages: true, allowEmojis: true, allowImages: true, allowDocuments: true, allowAudio: false
      },
      mcpConfig: { isEnabled: false, serverName: '', serverUrl: '', authType: 'Nenhuma', allowedTools: [], status: 'Desconectado' },
      kanbanActions: [],
      calendarActions: [],
      status: wizardData.status,
      permissions: [],
      crmRules: [],
      allowedSegments: wizardData.segmentIds,
      allowedTags: wizardData.tags,
      blockedTags: [],
      allowedStages: [],
      allowedPipelines: [wizardData.pipeline],
      allowedOrigins: [],
      allowedStatuses: [],
      blockOnHumanRequest: true,
      blockOnActiveClient: false,
      blockOnWonLost: true,
      objective: wizardData.objective,
      tone: wizardData.tone as any,
      internalResponsible: 'Ninguém',
      model: 'gemini-1.5-flash',
      temperature: 0.7,
      language: 'Português',
      stats: { conversationsToday: 0, leadsQualified: 0, appointmentsCreated: 0, humanTransfers: 0, recentErrors: 0 },
      lastUpdate: new Date().toISOString().split('T')[0]
    };

    setAgents([...agents, newAgent]);
    setIsWizardOpen(false);
    setWizardStep(1);
    setSelectedAgent(newAgent);
    setActiveTab('agentes');
  };

  const filteredExecutionLogs = useMemo(() => {
    return executionLogs.filter(log => {
      const matchSearch = log.leadName.toLowerCase().includes(executionSearch.toLowerCase()) || 
                          log.receivedMessage.toLowerCase().includes(executionSearch.toLowerCase());
      const matchAgent = executionFilters.agent === 'Todos' || log.agentName === executionFilters.agent;
      const matchStatus = executionFilters.status === 'Todos' || log.status === executionFilters.status;
      const matchChannel = executionFilters.channel === 'Todos' || log.channel === executionFilters.channel;
      return matchSearch && matchAgent && matchStatus && matchChannel;
    });
  }, [executionLogs, executionSearch, executionFilters]);

  const handleTestMCPConnection = () => {
    setMcpStatus('testing');
    setTimeout(() => {
      setMcpStatus(Math.random() > 0.2 ? 'success' : 'error');
    }, 2000);
  };

  const [selectedLeadForTest, setSelectedLeadForTest] = useState<Lead | null>(null);
  const [testMessage, setTestMessage] = useState('');
  const [simulationResult, setSimulationResult] = useState<{
    routingRule: RoutingRule | null;
    agent: Agent | null;
    reason: string;
    detectedIntent: string;
    rulesApplied: Rule[];
    tagsAdded: string[];
    movedToStage: string | null;
    toolCalled: string | null;
    handoffToHuman: boolean;
    simulatedResponse: string;
    detectedSegments: Segmentation[];
  } | null>(null);

  const handleSimulateRouting = () => {
    if (!selectedLeadForTest || !testMessage) return;

    // 1. Detect segments for the lead
    const detectedSegments = segmentations.filter(seg => 
      selectedLeadForTest.segmentIds.includes(seg.id)
    );

    // 2. Find routing rule
    let appliedRule: RoutingRule | null = null;
    for (const rule of routingRules) {
      const segmentMatch = rule.segments.includes('all') || rule.segments.some(sId => selectedLeadForTest.segmentIds.includes(sId));
      const keywordMatch = rule.keywords.some(kw => testMessage.toLowerCase().includes(kw.toLowerCase()));
      
      if (segmentMatch && keywordMatch) {
        appliedRule = rule;
        break;
      }
    }

    // 3. Find agent
    const chosenAgentId = appliedRule ? appliedRule.agentId : selectedAgent.id;
    const chosenAgent = agents.find(a => a.id === chosenAgentId) || selectedAgent;

    // 4. Simulated actions
    const mockIntent = "Informação sobre preços/serviços";
    const rulesApplied = chosenAgent.rules.filter(r => 
      testMessage.toLowerCase().includes(r.trigger.toLowerCase())
    );
    const tagsAdded = rulesApplied.filter(r => r.action === 'tag').map(r => r.value);
    const movedToStage = rulesApplied.find(r => r.action === 'stage')?.value || null;
    const handoffToHuman = rulesApplied.some(r => r.action === 'handoff') || testMessage.toLowerCase().includes('atendente humano');
    const toolCalled = chosenAgent.tools.length > 0 ? chosenAgent.tools[0].name : null;

    setSimulationResult({
      routingRule: appliedRule,
      agent: chosenAgent,
      reason: appliedRule ? `Correspondeu à regra: ${appliedRule.name}` : "Nenhuma regra de roteamento específica. Direcionado para o agente padrão.",
      detectedIntent: mockIntent,
      rulesApplied,
      tagsAdded,
      movedToStage,
      toolCalled,
      handoffToHuman,
      simulatedResponse: `Olá! Entendi que você tem interesse em ${mockIntent}. Sou o ${chosenAgent.name} e estou aqui para ajudar com sua solicitação sobre o lead ${selectedLeadForTest.name}.`,
      detectedSegments
    });
  };

  const [simulatorText, setSimulatorText] = useState('');
  const [simulatorChunks, setSimulatorChunks] = useState<string[]>([]);

  const handleSimulateChunking = () => {
    if (!simulatorText) return;
    const maxBlockSize = selectedAgent.messageConfig.maxBlockSize || 200;
    const words = simulatorText.split(' ');
    const chunks: string[] = [];
    let currentChunk = '';
    words.forEach(word => {
      if ((currentChunk + word).length > maxBlockSize && currentChunk) {
        chunks.push(currentChunk.trim());
        currentChunk = '';
      }
      currentChunk += word + ' ';
    });
    if (currentChunk) chunks.push(currentChunk.trim());
    setSimulatorChunks(chunks);
  };

  const [showCRMAutomationModal, setShowCRMAutomationModal] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [editingFollowUpStep, setEditingFollowUpStep] = useState<FollowUpStep | null>(null);
  const [newFollowUpStep, setNewFollowUpStep] = useState<Partial<FollowUpStep>>({
    name: '',
    delay: '2 horas',
    content: '',
    channel: 'WhatsApp',
    isActive: true,
    tagsToApply: []
  });

  const handleUpdateFollowUpGlobal = (key: string, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        followUpConfig: {
          ...agent.followUpConfig,
          [key]: value
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateFollowUpTime = (type: 'start' | 'end', value: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        followUpConfig: {
          ...agent.followUpConfig,
          allowedTimes: {
            ...agent.followUpConfig.allowedTimes,
            [type]: value
          }
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleFollowUpDay = (day: string) => {
    const currentDays = selectedAgent.followUpConfig.allowedDays;
    const newDays = currentDays.includes(day) 
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];
    
    handleUpdateFollowUpGlobal('allowedDays', newDays);
  };

  const handleSaveFollowUpStep = () => {
    if (!newFollowUpStep.name || !newFollowUpStep.content) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      const steps = [...agent.followUpConfig.steps];
      if (editingFollowUpStep) {
        const index = steps.findIndex(s => s.id === editingFollowUpStep.id);
        steps[index] = { ...editingFollowUpStep, ...newFollowUpStep } as FollowUpStep;
      } else {
        steps.push({
          ...newFollowUpStep,
          id: `step_${Math.random().toString(36).substr(2, 9)}`,
          isActive: true
        } as FollowUpStep);
      }
      return {
        ...agent,
        followUpConfig: {
          ...agent.followUpConfig,
          steps
        }
      };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowFollowUpModal(false);
  };

  const handleDeleteFollowUpStep = (stepId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        followUpConfig: {
          ...agent.followUpConfig,
          steps: agent.followUpConfig.steps.filter(s => s.id !== stepId)
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleFollowUpStep = (stepId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        followUpConfig: {
          ...agent.followUpConfig,
          steps: agent.followUpConfig.steps.map(s => 
            s.id === stepId ? { ...s, isActive: !s.isActive } : s
          )
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleCRMPermission = (action: CRMAction) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        permissions: agent.permissions.map(p => p.action === action ? { ...p, enabled: !p.enabled } : p)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleUpdateHandoffConfig = (type: 'conditions' | 'actions', key: string, value: any) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        handoffConfig: {
          ...agent.handoffConfig,
          [type]: {
            ...(agent.handoffConfig[type] as any),
            [key]: value
          }
        }
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleSaveCRMRule = () => {
    if (!newCRMRule.trigger) return;

    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      
      let updatedRules;
      if (editingCRMRule) {
        updatedRules = agent.crmRules.map(r => r.id === editingCRMRule.id ? { ...r, ...newCRMRule } as CRMAutomationRule : r);
      } else {
        const rule: CRMAutomationRule = {
          ...newCRMRule,
          id: `cr_${Math.random().toString(36).substr(2, 9)}`,
          isActive: true
        } as CRMAutomationRule;
        updatedRules = [...agent.crmRules, rule];
      }

      return { ...agent, crmRules: updatedRules };
    });

    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
    setShowCRMRuleModal(false);
    setEditingCRMRule(null);
    setNewCRMRule({ trigger: '', action: 'add_tag', value: '', isActive: true });
  };

  const handleDeleteCRMRule = (ruleId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        crmRules: agent.crmRules.filter(r => r.id !== ruleId)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const handleToggleCRMRule = (ruleId: string) => {
    const updatedAgents = agents.map(agent => {
      if (agent.id !== selectedAgent.id) return agent;
      return {
        ...agent,
        crmRules: agent.crmRules.map(r => r.id === ruleId ? { ...r, isActive: !r.isActive } : r)
      };
    });
    setAgents(updatedAgents);
    setSelectedAgent(updatedAgents.find(a => a.id === selectedAgent.id)!);
  };

  const getDocIcon = (type: DocumentType) => {
    switch (type) {
      case 'PDF': return <FileText className="w-5 h-5 text-rose-500" />;
      case 'DOCX': return <FileText className="w-5 h-5 text-indigo-500" />;
      case 'Imagem': return <ImageIcon className="w-5 h-5 text-emerald-500" />;
      case 'Planilha': return <FileSpreadsheet className="w-5 h-5 text-teal-500" />;
      case 'Link': return <Link2 className="w-5 h-5 text-sky-500" />;
      case 'Texto': return <FileText className="w-5 h-5 text-slate-500" />;
      default: return <FileText className="w-5 h-5 text-slate-400" />;
    }
  };
  
  const getToolIcon = (category: ToolCategory) => {
    switch (category) {
      case 'Conhecimento': return <BookOpen className="w-5 h-5 text-indigo-500" />;
      case 'Mídia': return <ImageIcon className="w-5 h-5 text-emerald-500" />;
      case 'Agenda': return <Calendar className="w-5 h-5 text-amber-500" />;
      case 'Kanban/CRM': return <LayoutGrid className="w-5 h-5 text-rose-500" />;
      default: return <Wrench className="w-5 h-5 text-slate-400" />;
    }
  };

  const getCRMActionLabel = (action: CRMAction) => {
    switch (action) {
      case 'add_tag': return 'Adicionar tag';
      case 'remove_tag': return 'Remover tag';
      case 'move_kanban': return 'Mover etapa no Kanban';
      case 'create_lead': return 'Criar lead';
      case 'update_note': return 'Atualizar observação';
      case 'change_responsible': return 'Alterar responsável';
      case 'create_activity': return 'Criar atividade';
      case 'create_followup': return 'Criar follow-up';
      case 'create_appointment': return 'Criar agendamento';
      case 'send_doc': return 'Enviar documento';
      case 'send_image': return 'Enviar imagem';
      case 'transfer_human': return 'Direcionar para humano';
      case 'pause_agent': return 'Pausar agente';
      default: return action;
    }
  };

  const getCalendarActionLabel = (action: CalendarAction) => {
    switch (action) {
      case 'view_availability': return 'Consultar horários disponíveis';
      case 'create_appointment': return 'Criar agendamento';
      case 'reschedule': return 'Reagendar';
      case 'cancel': return 'Cancelar';
      case 'send_reminder': return 'Enviar lembrete';
      case 'mark_done': return 'Marcar realizado';
      case 'mark_no_show': return 'Marcar ausente';
      default: return action;
    }
  };

  const getKanbanActionLabel = (action: KanbanActionType) => {
    switch (action) {
      case 'create_lead': return 'Criar lead';
      case 'add_tag': return 'Adicionar tag';
      case 'remove_tag': return 'Remover tag';
      case 'move_stage': return 'Mover etapa';
      case 'change_responsible': return 'Alterar responsável';
      case 'create_activity': return 'Criar atividade';
      case 'create_follow_up': return 'Criar follow-up';
      case 'update_note': return 'Atualizar observação';
      case 'mark_won': return 'Marcar como ganho';
      case 'mark_lost': return 'Marcar como perdido';
      default: return action;
    }
  };

  const getCRMActionIcon = (action: CRMAction) => {
    switch (action) {
      case 'add_tag': return <Tag className="w-4 h-4" />;
      case 'remove_tag': return <UserMinus className="w-4 h-4" />;
      case 'move_kanban': return <ArrowRightLeft className="w-4 h-4" />;
      case 'create_lead': return <Users className="w-4 h-4" />;
      case 'update_note': return <FileText className="w-4 h-4" />;
      case 'change_responsible': return <User className="w-4 h-4" />;
      case 'create_activity': return <CheckCircle2 className="w-4 h-4" />;
      case 'create_followup': return <History className="w-4 h-4" />;
      case 'create_appointment': return <Calendar className="w-4 h-4" />;
      case 'send_doc': return <FileText className="w-4 h-4" />;
      case 'send_image': return <ImageIcon className="w-4 h-4" />;
      case 'transfer_human': return <UserCheck className="w-4 h-4" />;
      case 'pause_agent': return <Pause className="w-4 h-4" />;
      default: return <Settings className="w-4 h-4" />;
    }
  };

  // Lógica de Roteamento (Simulada)
  const routedAgent = useMemo(() => {
    // 1. Verificar segmentações do lead
    const leadSegments = segmentations.filter(seg => {
      return seg.conditions.every(cond => {
        const leadVal = selectedTestLead[cond.field as keyof Lead];
        if (cond.field === 'tags' && Array.isArray(leadVal)) {
          if (cond.operator === 'contains_any') return (cond.value as string[]).some(v => leadVal.includes(v));
          if (cond.operator === 'contains_all') return (cond.value as string[]).every(v => leadVal.includes(v));
          if (cond.operator === 'not_contains') return !(cond.value as string[]).some(v => leadVal.includes(v));
        }
        if (cond.operator === 'equals') return leadVal === cond.value;
        return true;
      });
    });

    // 2. Encontrar regra com maior prioridade
    const matchedRule = routingRules
      .filter(rule => leadSegments.some(s => s.id === rule.conditionId) || rule.conditionId === 'fallback')
      .sort((a, b) => a.priority - b.priority)[0];

    const agent = agents.find(a => a.id === (matchedRule?.agentId || '1'));
    return { agent, rule: matchedRule, segments: leadSegments };
  }, [selectedTestLead, segmentations, routingRules, agents]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    setTestMessages([...testMessages, { role: 'user', text: inputText }]);
    setInputText('');
    
    setTimeout(() => {
      setTestMessages(prev => [...prev, { 
        role: 'agent', 
        text: `[${routedAgent.agent?.name}] Respondendo baseado nas regras: ${routedAgent.agent?.rules.join(', ')}` 
      }]);
    }, 1000);
  };

  const getPermissionLabel = (action: CRMPermission['action']) => {
    const labels: Record<CRMPermission['action'], string> = {
      add_tag: 'Adicionar Tag',
      remove_tag: 'Remover Tag',
      move_kanban: 'Mover Etapa Kanban',
      create_lead: 'Criar Lead',
      update_note: 'Atualizar Observação',
      change_responsible: 'Alterar Responsável',
      create_activity: 'Criar Atividade',
      create_followup: 'Criar Follow-up',
      create_appointment: 'Criar Agendamento',
      send_doc: 'Enviar Documento',
      send_image: 'Enviar Imagem',
      transfer_human: 'Direcionar para Humano',
      pause_agent: 'Pausar Agente'
    };
    return labels[action];
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 font-sans overflow-hidden">
      {/* Sidebar Global Menu */}
      <aside className="w-20 bg-indigo-900 flex flex-col items-center py-8 gap-8 shrink-0">
        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white border border-white/10">
          <Bot className="w-7 h-7" />
        </div>
        <div className="flex flex-col gap-4">
          <button onClick={() => setActiveTab('overview')} className={`p-3 rounded-xl transition-all ${activeTab === 'overview' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <LayoutDashboard className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('agentes')} className={`p-3 rounded-xl transition-all ${activeTab === 'agentes' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <Bot className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('segmentação')} className={`p-3 rounded-xl transition-all ${activeTab === 'segmentação' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <Filter className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('roteamento')} className={`p-3 rounded-xl transition-all ${activeTab === 'roteamento' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <ArrowRightLeft className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('biblioteca')} className={`p-3 rounded-xl transition-all ${activeTab === 'biblioteca' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <Library className="w-6 h-6" />
          </button>
          <button onClick={() => setActiveTab('teste')} className={`p-3 rounded-xl transition-all ${activeTab === 'teste' ? 'bg-indigo-600 text-white shadow-lg' : 'text-indigo-300 hover:bg-white/5'}`}>
            <Monitor className="w-6 h-6" />
          </button>
        </div>
      </aside>

      {/* Panel Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-white rounded-l-[40px] shadow-2xl border-l border-slate-200">
        <header className="h-20 flex items-center justify-between px-10 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-800">
              {activeTab === 'agentes' ? 'Configuração de Agentes' : 
               activeTab === 'segmentação' ? 'Segmentações Globais' : 
               activeTab === 'roteamento' ? 'Roteamento de IA' : 
               activeTab === 'biblioteca' ? 'Biblioteca Global' : 'Simulador de Atendimento'}
            </h1>
            <p className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mt-0.5">Central de Inteligência Operacional</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 flex p-1 rounded-xl">
              <span className="px-3 py-1 text-[10px] font-black text-slate-400 uppercase">Ambiente: Produção</span>
            </div>
            <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Salvar Alterações
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-8 md:p-12 space-y-12"
              >
                {/* Header Visão Geral */}
                <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-slate-100">
                  <div className="space-y-1">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Central de Inteligência</h1>
                    <p className="text-slate-500 font-medium text-lg">Orquestre seus agentes, segmentações e fluxos de atendimento em um só lugar.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="relative w-full sm:w-72 group">
                      <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                      <input 
                        className="w-full bg-white border border-slate-200 rounded-[20px] py-3.5 pl-12 pr-6 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 outline-none transition-all shadow-sm" 
                        placeholder="Pesquisar agentes ou regras..." 
                      />
                    </div>
                    <button 
                      onClick={() => {
                        setWizardStep(1);
                        setWizardData({
                          name: '',
                          type: 'Comercial' as AgentType,
                          objective: '',
                          tone: 'Profissional',
                          segmentIds: [],
                          tags: [],
                          pipeline: 'Vendas Diretas',
                          knowledge: [],
                          allowedActions: [],
                          status: 'Rascunho' as AgentStatus
                        });
                        setIsWizardOpen(true);
                      }}
                      className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-[20px] font-black text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-3 hover:bg-slate-900 shadow-xl shadow-indigo-100 hover:shadow-slate-200 transition-all active:scale-95"
                    >
                      <Sparkles className="w-5 h-5" /> Criar via Wizard
                    </button>
                  </div>
                </header>

                {/* Cards de Resumo */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {[
                    { label: 'Agentes Ativos', value: '3', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: Zap },
                    { label: 'Pausados', value: '1', color: 'text-amber-600', bg: 'bg-amber-50', icon: Clock },
                    { label: 'Total Leads', value: '8.4k', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: Users },
                    { label: 'Conversões', value: '12%', color: 'text-sky-600', bg: 'bg-sky-50', icon: Target },
                    { label: 'Alertas', value: '0', color: 'text-rose-600', bg: 'bg-rose-50', icon: AlertCircle },
                  ].map((stat, i) => (
                    <div key={i} className={`${stat.bg} p-8 rounded-[40px] border border-white shadow-sm flex flex-col gap-2 relative overflow-hidden group hover:scale-105 transition-all cursor-default`}>
                      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                         <stat.icon className="w-24 h-24" />
                      </div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest relative z-10">{stat.label}</p>
                      <p className={`text-3xl font-black ${stat.color} relative z-10 tracking-tighter`}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                     <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Agentes em Operação</h3>
                     <button onClick={() => setActiveTab('agentes')} className="text-[10px] font-black text-indigo-500 uppercase tracking-widest hover:underline">Ver Todos</button>
                  </div>
                  
                  {agents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {agents.map(agent => (
                        <div 
                          key={agent.id} 
                          onClick={() => { setSelectedAgent(agent); setActiveTab('agentes'); }}
                          className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-xl shadow-slate-200/40 hover:shadow-indigo-100/40 transition-all group relative cursor-pointer flex flex-col min-h-[440px]"
                        >
                          <div className="flex items-start justify-between mb-8">
                            <div className="flex gap-5">
                              <div className="relative shrink-0">
                                <img src={agent.avatar} className="w-16 h-16 rounded-[24px] border-4 border-white shadow-lg group-hover:scale-110 transition-transform" />
                                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${agent.status === 'Ativo' ? 'bg-emerald-500' : agent.status === 'Pausado' ? 'bg-amber-500' : 'bg-slate-300'}`}>
                                   <Zap className="w-3 h-3 text-white fill-current" />
                                </div>
                              </div>
                              <div>
                                <h3 className="text-xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{agent.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                   <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest px-2 py-0.5 bg-indigo-50 rounded-md">{agent.type}</span>
                                </div>
                              </div>
                            </div>
                            <button className="text-slate-300 hover:text-slate-600 transition-colors p-2" onClick={(e) => e.stopPropagation()}><MoreVertical className="w-5 h-5"/></button>
                          </div>

                          <p className="text-sm text-slate-500 font-medium mb-10 leading-relaxed italic flex-1">
                            "{agent.description}"
                          </p>

                          <div className="grid grid-cols-2 gap-4 mb-10">
                             <div className="bg-slate-50 rounded-[28px] p-5 group-hover:bg-indigo-50/50 transition-colors">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Qualificação</p>
                                <p className="text-xl font-black text-slate-800">{agent.stats.leadsQualified}%</p>
                             </div>
                             <div className="bg-slate-50 rounded-[28px] p-5 group-hover:bg-emerald-50/50 transition-colors">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Impacto/Mês</p>
                                <p className="text-xl font-black text-slate-800">+{agent.stats.conversationsToday * 20}</p>
                             </div>
                          </div>

                          <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                            <div className="flex -space-x-3">
                              {['WA', 'IG', 'MS'].map((ch, i) => (
                                <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 shadow-sm">
                                  {ch}
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-300">
                               <Calendar className="w-4 h-4" /> {agent.lastUpdate}
                            </div>
                          </div>
                        </div>
                      ))}
                      <button 
                        onClick={() => {
                          setWizardStep(1);
                          setWizardData({
                            name: '',
                            type: 'Comercial' as AgentType,
                            objective: '',
                            tone: 'Profissional',
                            segmentIds: [],
                            tags: [],
                            pipeline: 'Vendas Diretas',
                            knowledge: [],
                            allowedActions: [],
                            status: 'Rascunho' as AgentStatus
                          });
                          setIsWizardOpen(true);
                        }}
                        className="bg-slate-50 border-4 border-dashed border-slate-100 rounded-[48px] p-8 flex flex-col items-center justify-center gap-6 text-slate-300 hover:border-indigo-100 hover:text-indigo-400 hover:bg-indigo-50/50 transition-all group min-h-[440px]"
                      >
                        <div className="w-20 h-20 bg-white rounded-[32px] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ring-12 ring-slate-50 group-hover:ring-indigo-100">
                          <Plus className="w-10 h-10" />
                        </div>
                        <div className="text-center">
                          <span className="font-black text-base uppercase tracking-widest block">Novo Agente</span>
                          <span className="text-[10px] font-medium opacity-60 mt-1 block">Clique para iniciar o wizard</span>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="py-24 border-4 border-dashed border-slate-100 rounded-[56px] flex flex-col items-center justify-center text-center p-12 bg-slate-50/20">
                       <div className="w-24 h-24 bg-white rounded-[40px] flex items-center justify-center shadow-lg text-slate-200 mb-8">
                          <Bot className="w-12 h-12" />
                       </div>
                       <h3 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">Nenhuma inteligência ativa</h3>
                       <p className="text-slate-400 font-medium max-w-sm mb-10 text-sm leading-relaxed">
                          Sua central está vazia. Crie seu primeiro agente para automatizar atendimentos e vendas de forma inteligente.
                       </p>
                       <button onClick={() => setIsWizardOpen(true)} className="bg-slate-900 text-white px-10 py-5 rounded-[24px] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">
                          Configurar Primeiro Agente
                       </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
            {activeTab === 'agentes' && (
              <motion.div 
                key="agentes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full overflow-hidden"
              >
                {/* Editor Header */}
                <header className="bg-white border-b border-slate-100 p-10 shrink-0">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                    <div className="flex items-center gap-8">
                      <div className="relative group cursor-pointer" onClick={() => setActiveAgentTab('visao_geral')}>
                        <img src={selectedAgent.avatar} className="w-24 h-24 rounded-[32px] border-4 border-slate-50 shadow-2xl group-hover:scale-105 transition-transform" />
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-indigo-600 rounded-full border-4 border-white flex items-center justify-center shadow-lg group-hover:bg-slate-900 transition-colors">
                          <Plus className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-4">
                          <h2 className="text-3xl font-black text-slate-900 tracking-tight">{selectedAgent.name}</h2>
                          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                            selectedAgent.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' : 
                            selectedAgent.status === 'Pausado' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              selectedAgent.status === 'Ativo' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse' : 
                              selectedAgent.status === 'Pausado' ? 'bg-amber-500' : 'bg-slate-400'
                            }`} />
                            {selectedAgent.status}
                          </div>
                        </div>
                        <p className="text-slate-500 font-medium text-sm mt-1">Configurações avançadas e treinamento do Agente {selectedAgent.type}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                       <button onClick={() => setSelectedAgent(null)} className="p-4 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                          <ArrowLeft className="w-6 h-6" />
                       </button>
                       <button className="bg-white border border-slate-200 text-slate-800 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                          <Copy className="w-4 h-4" /> Duplicar
                       </button>
                       <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all group">
                          <Zap className="w-4 h-4 text-white fill-current group-hover:animate-pulse" /> Publicar Alterações
                       </button>
                    </div>
                  </div>

                  {/* Sub-Tabs Bar (Scrollable) */}
                  <div className="mt-12 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                    {agentTabs.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveAgentTab(tab.id)}
                          className={`flex items-center gap-2 px-6 py-4 rounded-[20px] text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap shrink-0 ${
                            activeAgentTab === tab.id 
                              ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-100 ring-4 ring-indigo-50 translate-y-[-2px]' 
                              : 'text-slate-400 hover:text-indigo-500 hover:bg-indigo-50/50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </header>

                {/* Tab Content Area */}
                <div className="flex-1 overflow-y-auto bg-slate-50/30 p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAgentTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeAgentTab === 'visao_geral' && (
                        <div className="max-w-6xl mx-auto space-y-8 pb-20">
                          {/* Resumo Operacional */}
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {[
                              { label: 'Conversas Hoje', value: selectedAgent.stats.conversationsToday, icon: MessageSquare, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                              { label: 'Leads Qualificados', value: selectedAgent.stats.leadsQualified, icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                              { label: 'Agendamentos', value: selectedAgent.stats.appointmentsCreated, icon: Calendar, color: 'text-sky-600', bg: 'bg-sky-50' },
                              { label: 'Transbordos', value: selectedAgent.stats.humanTransfers, icon: UserMinus, color: 'text-amber-600', bg: 'bg-amber-50' },
                              { label: 'Erros Recentes', value: selectedAgent.stats.recentErrors, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
                            ].map((stat, i) => (
                              <div key={i} className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center group hover:shadow-md transition-all">
                                <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                                  <stat.icon className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                                <span className={`text-xl font-black ${stat.color}`}>{stat.value}</span>
                              </div>
                            ))}
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                              {/* Informações Básicas */}
                              <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                                <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2">
                                  <Info className="w-5 h-5 text-indigo-500" /> Informações Básicas
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="space-y-4">
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Nome do Agente</label>
                                      <input defaultValue={selectedAgent.name} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" />
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tipo de Agente</label>
                                      <select defaultValue={selectedAgent.type} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all appearance-none cursor-pointer">
                                        {['Comercial', 'Suporte', 'Agendamento', 'Reativação', 'Personalizado'].map(t => <option key={t}>{t}</option>)}
                                      </select>
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Responsável Interno</label>
                                      <div className="relative">
                                        <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input defaultValue={selectedAgent.internalResponsible} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" />
                                      </div>
                                    </div>
                                  </div>
                                  <div className="space-y-4">
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Canal Principal</label>
                                      <select defaultValue={selectedAgent.channel} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all appearance-none cursor-pointer">
                                        {['WhatsApp', 'Chat', 'Interno', 'E-mail'].map(c => <option key={c}>{c}</option>)}
                                      </select>
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Status Operacional</label>
                                      <div className="flex gap-2">
                                        {['Ativo', 'Pausado', 'Rascunho'].map(s => (
                                          <button key={s} className={`flex-1 py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${selectedAgent.status === s ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-100'}`}>
                                            {s}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tom de Voz</label>
                                      <select defaultValue={selectedAgent.tone} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all appearance-none cursor-pointer">
                                        {['Profissional', 'Consultivo', 'Direto', 'Amigável', 'Formal', 'WhatsApp humano'].map(t => <option key={t}>{t}</option>)}
                                      </select>
                                    </div>
                                  </div>
                                </div>
                              </section>

                              {/* Objetivo do Agente */}
                              <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                                <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2">
                                  <Target className="w-5 h-5 text-sky-500" /> Objetivo Fundamental
                                </h3>
                                <div className="space-y-4">
                                   <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">O que esse agente deve fazer?</label>
                                   <textarea 
                                    defaultValue={selectedAgent.objective}
                                    placeholder="Ex: Qualificar leads, agendar reuniões, resolver dúvidas técnicas..."
                                    rows={4} 
                                    className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-6 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all resize-none italic text-slate-600" 
                                   />
                                   <div className="flex items-center gap-2 p-4 bg-sky-50 rounded-2xl border border-sky-100">
                                      <Zap className="w-4 h-4 text-sky-500" />
                                      <p className="text-[10px] font-bold text-sky-600">Este objetivo orienta a IA em todas as tomadas de decisão não previstas no prompt.</p>
                                   </div>
                                </div>
                              </section>
                            </div>

                            <div className="space-y-8">
                               {/* Configurações de IA */}
                               <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                                  <h3 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2">
                                    <Cpu className="w-5 h-5 text-indigo-500" /> Engine & Modelo
                                  </h3>
                                  <div className="space-y-6">
                                     <div className="p-6 bg-slate-900 rounded-3xl text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/20 blur-[40px] rounded-full" />
                                        <span className="text-[9px] font-black uppercase text-indigo-400 mb-1 block">Modelo Atual</span>
                                        <p className="text-lg font-black">{selectedAgent.model}</p>
                                        <button className="mt-4 w-full py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase transition-all border border-white/10">Trocar Modelo</button>
                                     </div>

                                     <div className="space-y-4">
                                        <div>
                                           <div className="flex items-center justify-between mb-2">
                                              <label className="text-[10px] font-black text-slate-400 uppercase">Temperatura</label>
                                              <span className="text-xs font-black text-indigo-600">{selectedAgent.temperature}</span>
                                           </div>
                                           <input type="range" min="0" max="1" step="0.1" defaultValue={selectedAgent.temperature} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                                           <div className="flex justify-between mt-1 text-[8px] font-black text-slate-300 uppercase">
                                              <span>Preciso</span>
                                              <span>Criativo</span>
                                           </div>
                                        </div>

                                        <div>
                                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Idioma Principal</label>
                                          <div className="relative">
                                            <Globe className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                            <select defaultValue={selectedAgent.language} className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all appearance-none cursor-pointer">
                                              {['Português (Brasil)', 'Inglês', 'Espanhol'].map(l => <option key={l}>{l}</option>)}
                                            </select>
                                          </div>
                                        </div>
                                     </div>
                                  </div>
                               </section>

                               {/* Selo de Qualidade */}
                               <div className="bg-emerald-600 rounded-[40px] p-8 text-white text-center shadow-lg shadow-emerald-100">
                                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Award className="w-8 h-8 text-white" />
                                  </div>
                                  <h4 className="font-black text-lg mb-2">Agente Otimizado</h4>
                                  <p className="text-xs font-medium opacity-80 leading-relaxed">Este agente possui uma taxa de conversão 24% superior à média do setor.</p>
                               </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeAgentTab === 'publico_alvo' && (
                        <div className="max-w-5xl mx-auto space-y-8 pb-20">
                          {/* Header Seção */}
                          <div className="flex items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                <Users className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-black text-slate-800">Definição de Público-alvo</h3>
                                <p className="text-slate-400 text-sm font-medium">Controle exatamente quem este agente deve atender.</p>
                              </div>
                            </div>
                            <div className="bg-indigo-50 px-6 py-3 rounded-2xl border border-indigo-100 text-center">
                               <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Leads Compatíveis</p>
                               <p className="text-2xl font-black text-indigo-600">~38</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                              {/* Segmentações */}
                              <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                                <h4 className="flex items-center gap-2 font-black text-slate-800 text-sm uppercase mb-6">
                                  <Database className="w-5 h-5 text-indigo-500" /> Segmentações Atendidas
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                  {segmentations.map(seg => (
                                    <label key={seg.id} className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedAgent.allowedSegments.includes(seg.id) ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'}`}>
                                      <div className="flex items-center gap-3">
                                        <div className={`w-3 h-3 rounded-full ${selectedAgent.allowedSegments.includes(seg.id) ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                                        <span className="text-xs font-bold text-slate-700">{seg.name}</span>
                                      </div>
                                      <span className="text-[10px] font-black text-slate-400">{seg.leadsCount}</span>
                                      <input type="checkbox" className="hidden" defaultChecked={selectedAgent.allowedSegments.includes(seg.id)} />
                                    </label>
                                  ))}
                                  <button className="border-2 border-dashed border-slate-100 rounded-2xl p-4 text-xs font-black text-slate-400 hover:border-indigo-200 hover:text-indigo-400 transition-all">+ Nova Segmentação</button>
                                </div>
                              </section>

                              {/* Filtros Granulares */}
                              <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                                <h4 className="flex items-center gap-2 font-black text-slate-800 text-sm uppercase mb-6">
                                  <Filter className="w-5 h-5 text-sky-500" /> Critérios Adicionais
                                </h4>
                                <div className="space-y-6">
                                  <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Tags Permitidas</label>
                                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 min-h-[44px] flex flex-wrap gap-2">
                                        {selectedAgent.allowedTags.map(tag => (
                                          <span key={tag} className="bg-white px-2 py-1 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 flex items-center gap-1">
                                            {tag} <Plus className="w-3 h-3 rotate-45 text-rose-400 cursor-pointer" />
                                          </span>
                                        ))}
                                        <input placeholder="Adicionar tag..." className="bg-transparent border-none text-[10px] font-bold focus:outline-none flex-1 min-w-[80px]" />
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Processos (Pipelines)</label>
                                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
                                        <div className="flex flex-wrap gap-2">
                                          {selectedAgent.allowedPipelines.map(p => (
                                            <span key={p} className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                                              {p} <Plus className="w-3 h-3 rotate-45 cursor-pointer" />
                                            </span>
                                          ))}
                                          <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 cursor-pointer hover:text-slate-600"><Plus className="w-3 h-3" /> Selecionar</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                    <h5 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Atributos do Lead</h5>
                                    <div className="grid grid-cols-2 gap-x-10 gap-y-4">
                                      {[
                                        { label: 'Follow-up Atrasado', icon: Clock, enabled: false },
                                        { label: 'Sem Atividade Humana', icon: User, enabled: true },
                                        { label: 'Possui Agendamento', icon: Calendar, enabled: false },
                                        { label: 'Lead Quente (AI)', icon: Zap, enabled: true },
                                      ].map((attr, i) => (
                                        <label key={i} className="flex items-center justify-between cursor-pointer group">
                                          <div className="flex items-center gap-3">
                                            <attr.icon className="w-4 h-4 text-slate-300 group-hover:text-indigo-400" />
                                            <span className="text-xs font-bold text-slate-600 group-hover:text-slate-800">{attr.label}</span>
                                          </div>
                                          <div className={`w-8 h-4 rounded-full relative transition-all ${attr.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                                            <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${attr.enabled ? 'right-0.5' : 'left-0.5'}`} />
                                          </div>
                                        </label>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </section>

                              {/* Bloqueios */}
                              <section className="bg-rose-50/30 p-8 rounded-[40px] border border-rose-100 shadow-sm border-dashed">
                                <h4 className="flex items-center gap-2 font-black text-rose-600 text-sm uppercase mb-6">
                                  <ShieldCheck className="w-5 h-5" /> Regras de Bloqueio
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                  {[
                                    { label: 'Pausar se solicitar Humano', value: selectedAgent.blockOnHumanRequest },
                                    { label: 'Bloquear Clientes Ativos', value: selectedAgent.blockOnActiveClient },
                                    { label: 'Bloquear Ganhos / Perdidos', value: selectedAgent.blockOnWonLost },
                                    { label: 'Bloquear se Tag "Blacklist"', value: true },
                                  ].map((block, i) => (
                                    <div key={i} className="bg-white p-4 rounded-2xl border border-rose-100 flex items-center justify-between">
                                      <span className="text-xs font-bold text-slate-700">{block.label}</span>
                                      <div className={`w-8 h-4 rounded-full relative transition-all ${block.value ? 'bg-rose-500' : 'bg-slate-200'}`}>
                                        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${block.value ? 'right-0.5' : 'left-0.5'}`} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </section>
                            </div>

                            {/* Lateral: Prévia */}
                            <div className="space-y-6">
                              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50 sticky top-8">
                                <h4 className="text-sm font-black text-slate-800 uppercase mb-6 flex items-center gap-2">
                                  <Monitor className="w-5 h-5 text-indigo-500" /> Prévia do Público
                                </h4>
                                
                                <div className="space-y-4">
                                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Total Alcançável</p>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-3xl font-black text-indigo-600">~38</span>
                                      <span className="text-xs font-bold text-indigo-400">leads</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-indigo-200 rounded-full mt-4 overflow-hidden">
                                      <div className="w-[15%] h-full bg-indigo-600 rounded-full" />
                                    </div>
                                    <p className="text-[10px] font-bold text-indigo-400 mt-2">Corresponde a 15% da sua base total.</p>
                                  </div>

                                  <div className="space-y-3">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Exemplos de Leads</p>
                                    {[
                                      { name: 'Ricardo Silva', tag: 'VIP', company: 'Tech Corp' },
                                      { name: 'Mariana Costa', tag: 'Lead Quente', company: 'Design Studio' },
                                      { name: 'Carlos Santos', tag: 'Interesse', company: 'Logistics SA' },
                                    ].map((lead, i) => (
                                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-slate-100 transition-all cursor-pointer">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-indigo-300 text-xs shadow-sm border border-slate-100">
                                          {lead.name[0]}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <p className="text-xs font-black text-slate-800 truncate">{lead.name}</p>
                                          <div className="flex items-center gap-2">
                                            <span className="text-[9px] font-bold text-slate-400 truncate">{lead.company}</span>
                                            <span className="text-[9px] font-black text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded uppercase">· {lead.tag}</span>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                    <button className="w-full py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Ver todos os leads...</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeAgentTab === 'prompt' && (
                        <div className="max-w-6xl mx-auto space-y-8 pb-20">
                          {/* Prompt Header */}
                          <div className="flex items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                <ScrollText className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-black text-slate-800">Engenharia de Prompt</h3>
                                <p className="text-slate-400 text-sm font-medium">Modele o comportamento da IA através de blocos lógicos estruturados.</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setShowPromptModal(true)}
                              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
                            >
                              <Bot className="w-4 h-4" /> Ver Prompt Final
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Blocos de Texto Direto */}
                            {[
                              { id: 'persona', label: 'Persona', icon: User, key: 'persona' },
                              { id: 'objective', label: 'Objetivo', icon: Target, key: 'objective' },
                              { id: 'companyContext', label: 'Contexto da Empresa', icon: Building2, key: 'companyContext' },
                              { id: 'tone', label: 'Tom de Voz', icon: Volume2, key: 'tone' },
                              { id: 'securityRules', label: 'Regras de Segurança', icon: ShieldAlert, key: 'securityRules' },
                              { id: 'unknownResponse', label: 'Quando não souber', icon: HelpCircle, key: 'unknownResponse' },
                              { id: 'fallbackPhrase', label: 'Frase de Fallback', icon: RefreshCw, key: 'fallbackPhrase' },
                              { id: 'whatsappInstructions', label: 'Instruções WhatsApp', icon: Smartphone, key: 'whatsappInstructions' },
                            ].map((block) => (
                              <section key={block.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50 flex flex-col">
                                <h4 className="flex items-center gap-2 font-black text-slate-800 text-sm uppercase mb-4">
                                  <block.icon className="w-4 h-4 text-indigo-500" /> {block.label}
                                </h4>
                                <textarea 
                                  defaultValue={selectedAgent.promptConfig[block.key as keyof typeof selectedAgent.promptConfig] as string}
                                  rows={4}
                                  className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-5 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all resize-none flex-1 text-slate-600"
                                />
                              </section>
                            ))}
                          </div>

                          {/* Listas de Do/Don't */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <section className="bg-emerald-50/30 p-8 rounded-[40px] border border-emerald-100 border-dashed">
                              <h4 className="flex items-center gap-2 font-black text-emerald-600 text-sm uppercase mb-6">
                                <CheckCircle2 className="w-5 h-5" /> O que o agente deve fazer
                              </h4>
                              <div className="space-y-3">
                                {selectedAgent.promptConfig.doList.map((item, i) => (
                                  <div key={i} className="bg-white p-4 rounded-2xl border border-emerald-100 flex items-center gap-3">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                                    <input defaultValue={item} className="bg-transparent border-none text-xs font-bold text-slate-700 flex-1 focus:outline-none" />
                                    <button className="text-slate-300 hover:text-rose-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                  </div>
                                ))}
                                <button className="w-full py-4 border-2 border-dashed border-emerald-200 rounded-2xl text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:bg-emerald-50 transition-all">+ Adicionar Instrução Positiva</button>
                              </div>
                            </section>

                            <section className="bg-rose-50/30 p-8 rounded-[40px] border border-rose-100 border-dashed">
                              <h4 className="flex items-center gap-2 font-black text-rose-600 text-sm uppercase mb-6">
                                <XCircle className="w-5 h-5" /> O que o agente NUNCA deve fazer
                              </h4>
                              <div className="space-y-3">
                                {selectedAgent.promptConfig.dontList.map((item, i) => (
                                  <div key={i} className="bg-white p-4 rounded-2xl border border-rose-100 flex items-center gap-3">
                                    <div className="w-2 h-2 bg-rose-500 rounded-full" />
                                    <input defaultValue={item} className="bg-transparent border-none text-xs font-bold text-slate-700 flex-1 focus:outline-none" />
                                    <button className="text-slate-300 hover:text-rose-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                  </div>
                                ))}
                                <button className="w-full py-4 border-2 border-dashed border-rose-200 rounded-2xl text-[10px] font-black text-rose-500 uppercase tracking-widest hover:bg-rose-50 transition-all">+ Adicionar Restrição</button>
                              </div>
                            </section>
                          </div>
                        </div>
                      )}

                      {activeAgentTab === 'etapas' && (
                        <div className="max-w-6xl mx-auto space-y-8 pb-20">
                          {/* Steps Header */}
                          <div className="flex items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center">
                                <ArrowUpRight className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-black text-slate-800">Fluxo Conversacional ({selectedAgent.steps.length})</h3>
                                <p className="text-slate-400 text-sm font-medium">Defina a jornada do lead através de etapas lógicas e gatilhos de avanço.</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => {
                                setEditingStep(null);
                                setNewStep({ name: '', objective: '', guideMessage: '', mainQuestion: '', advanceCondition: '', conclusionAction: '', allowedTools: [], tagsToAdd: [], kanbanStage: '', isActive: true });
                                setShowStepModal(true);
                              }}
                              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
                            >
                              <Plus className="w-4 h-4" /> Nova Etapa
                            </button>
                          </div>

                          <div className="space-y-6">
                            {selectedAgent.steps.map((step, index) => (
                              <motion.div 
                                key={step.id}
                                layout
                                className={`bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col md:flex-row gap-8 relative ${!step.isActive ? 'opacity-60 grayscale' : ''}`}
                              >
                                {/* Step Index Badge */}
                                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-4 border-slate-50 flex items-center justify-center rounded-full text-[10px] font-black text-slate-400 shadow-sm">
                                  {index + 1}
                                </div>

                                <div className="flex-1 space-y-6">
                                  <div className="flex items-start justify-between">
                                    <div>
                                      <h4 className="text-lg font-black text-slate-800">{step.name}</h4>
                                      <p className="text-xs text-indigo-500 font-bold uppercase tracking-widest mt-1">Objetivo: {step.objective}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                       <button 
                                          onClick={() => handleToggleStep(step.id)}
                                          className={`w-10 h-6 rounded-full relative transition-colors ${step.isActive ? 'bg-indigo-600' : 'bg-slate-200'}`}
                                       >
                                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${step.isActive ? 'left-5' : 'left-1'}`} />
                                       </button>
                                       <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 cursor-grab group-hover:text-slate-400">
                                          <GripVertical className="w-5 h-5" />
                                       </div>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 space-y-3">
                                      <div className="flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4 text-slate-400" />
                                        <span className="text-[10px] font-black text-slate-400 uppercase">Mensagem Guia</span>
                                      </div>
                                      <p className="text-xs font-bold text-slate-600 italic">"{step.guideMessage}"</p>
                                    </div>
                                    <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-3xl space-y-3">
                                      <div className="flex items-center gap-2">
                                        <Zap className="w-4 h-4 text-indigo-400" />
                                        <span className="text-[10px] font-black text-indigo-400 uppercase">Condição para Avançar</span>
                                      </div>
                                      <p className="text-xs font-black text-indigo-600">{step.advanceCondition}</p>
                                    </div>
                                  </div>

                                  <div className="flex flex-wrap gap-3">
                                    {step.allowedTools.map(tool => (
                                      <div key={tool} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-black uppercase">
                                        <Wrench className="w-3 h-3" /> {tool}
                                      </div>
                                    ))}
                                    {step.tagsToAdd.map(tag => (
                                      <div key={tag} className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase">
                                        <Tag className="w-3 h-3" /> +{tag}
                                      </div>
                                    ))}
                                    {step.kanbanStage && (
                                      <div className="flex items-center gap-2 px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg text-[10px] font-black uppercase">
                                        <LayoutGrid className="w-3 h-3" /> Mover para: {step.kanbanStage}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                <div className="flex flex-col gap-2 justify-center border-l border-slate-100 pl-8">
                                  <div className="flex flex-col gap-1 mb-2">
                                    <button 
                                      onClick={() => handleMoveStep(index, 'up')}
                                      disabled={index === 0}
                                      className="w-12 h-6 rounded-t-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all border border-slate-100"
                                    >
                                      <ChevronDown className="w-3 h-3 rotate-180" />
                                    </button>
                                    <button 
                                      onClick={() => handleMoveStep(index, 'down')}
                                      disabled={index === selectedAgent.steps.length - 1}
                                      className="w-12 h-6 rounded-b-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 transition-all border border-slate-100 border-t-0"
                                    >
                                      <ChevronDown className="w-3 h-3" />
                                    </button>
                                  </div>
                                  <button 
                                    onClick={() => handleDuplicateStep(step)}
                                    className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 transition-all shadow-sm"
                                    title="Duplicar Etapa"
                                  >
                                    <Copy className="w-5 h-5" />
                                  </button>
                                  <button 
                                    onClick={() => {
                                      setEditingStep(step);
                                      setNewStep(step);
                                      setShowStepModal(true);
                                    }}
                                    className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 hover:text-indigo-600 transition-all shadow-sm"
                                    title="Editar Etapa"
                                  >
                                    <Settings className="w-5 h-5" />
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteStep(step.id)}
                                    className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-all shadow-sm"
                                    title="Excluir Etapa"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </div>

                          <button 
                            onClick={() => {
                              setEditingStep(null);
                              setNewStep({ name: '', objective: '', guideMessage: '', mainQuestion: '', advanceCondition: '', conclusionAction: '', allowedTools: [], tagsToAdd: [], kanbanStage: '', isActive: true });
                              setShowStepModal(true);
                            }}
                            className="w-full py-10 border-4 border-dashed border-slate-100 rounded-[48px] text-slate-300 hover:border-indigo-100 hover:bg-indigo-50/30 hover:text-indigo-300 transition-all flex flex-col items-center justify-center gap-4 group"
                          >
                            <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center group-hover:bg-white group-hover:shadow-lg transition-all">
                              <Plus className="w-8 h-8" />
                            </div>
                            <span className="font-black text-xs uppercase tracking-[0.3em]">Adicionar Nova Etapa de Fluxo</span>
                          </button>
                        </div>
                      )}

                      {activeAgentTab === 'regras' && (
                        <div className="max-w-6xl mx-auto space-y-8 pb-20">
                          {/* Rules Header */}
                          <div className="flex items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-black text-slate-800">Diretrizes de Comportamento ({selectedAgent.rules.length})</h3>
                                <p className="text-slate-400 text-sm font-medium">Configure as travas de segurança e regras de negócio que a IA deve respeitar.</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => {
                                setEditingRule(null);
                                setNewRule({ title: '', description: '', type: 'Atendimento', priority: 'Média', isActive: true, fallbackMessage: '' });
                                setShowRuleModal(true);
                              }}
                              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
                            >
                              <Plus className="w-4 h-4" /> Nova Regra
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {selectedAgent.rules.sort((a,b) => {
                              const p = { 'Alta': 1, 'Média': 2, 'Baixa': 3 };
                              return p[a.priority] - p[b.priority];
                            }).map((rule) => (
                              <motion.div 
                                key={rule.id}
                                layout
                                className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col ${!rule.isActive ? 'opacity-60 grayscale' : ''}`}
                              >
                                <div className="flex items-start justify-between mb-4">
                                  <div className={`p-3 rounded-2xl ${
                                    rule.type === 'Segurança' ? 'bg-rose-50 text-rose-600' :
                                    rule.type === 'Atendimento' ? 'bg-sky-50 text-sky-600' :
                                    rule.type === 'Comercial' ? 'bg-emerald-50 text-emerald-600' :
                                    rule.type === 'Linguagem' ? 'bg-amber-50 text-amber-600' :
                                    'bg-slate-100 text-slate-600'
                                  }`}>
                                    {rule.type === 'Segurança' && <ShieldAlert className="w-5 h-5" />}
                                    {rule.type === 'Atendimento' && <Zap className="w-5 h-5" />}
                                    {rule.type === 'Comercial' && <Target className="w-5 h-5" />}
                                    {rule.type === 'Linguagem' && <MessageSquare className="w-5 h-5" />}
                                    {rule.type === 'Escopo' && <Activity className="w-5 h-5" />}
                                  </div>
                                  <div className="flex items-center gap-2">
                                     <span className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                                       rule.priority === 'Alta' ? 'bg-rose-100 text-rose-700' :
                                       rule.priority === 'Média' ? 'bg-amber-100 text-amber-700' :
                                       'bg-slate-100 text-slate-700'
                                     }`}>
                                       {rule.priority}
                                     </span>
                                     <button 
                                        onClick={() => toggleRule(rule.id)}
                                        className={`w-10 h-6 rounded-full relative transition-colors ${rule.isActive ? 'bg-indigo-600' : 'bg-slate-200'}`}
                                     >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${rule.isActive ? 'left-5' : 'left-1'}`} />
                                     </button>
                                  </div>
                                </div>

                                <h4 className="text-sm font-black text-slate-800 mb-1">{rule.title}</h4>
                                <p className="text-xs text-slate-400 font-medium leading-relaxed flex-1">{rule.description}</p>

                                {rule.fallbackMessage && (
                                   <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                      <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Fallback</span>
                                      <p className="text-[10px] text-slate-600 font-bold italic">"{rule.fallbackMessage}"</p>
                                   </div>
                                )}

                                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                                   <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase">
                                      <GripVertical className="w-3 h-3 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity" /> {rule.type}
                                   </div>
                                   <div className="flex gap-2">
                                      <button 
                                        onClick={() => {
                                          setEditingRule(rule);
                                          setNewRule(rule);
                                          setShowRuleModal(true);
                                        }}
                                        className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 hover:text-indigo-600 transition-all"
                                      >
                                        <Settings className="w-4 h-4" />
                                      </button>
                                      <button 
                                        onClick={() => handleDeleteRule(rule.id)}
                                        className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 transition-all"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                   </div>
                                </div>
                              </motion.div>
                           ))}
                        </div>
                     </div>
                  )}

                       {activeAgentTab === 'faq' && (
                        <div className="max-w-6xl mx-auto space-y-10 pb-20">
                          {/* FAQ Header & Actions */}
                          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                            <div>
                               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Base de Conhecimento</h1>
                               <p className="text-slate-500 font-medium text-lg mt-1">Gerencie perguntas e respostas que o agente usa para treinar ({selectedAgent.faq.length} itens).</p>
                            </div>
                            <div className="flex items-center gap-3">
                               <button className="bg-white border border-slate-200 text-slate-800 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                                  <Upload className="w-4 h-4" /> Importar
                               </button>
                               <button 
                                 onClick={() => {
                                   setEditingFAQ(null);
                                   setNewFAQ({ question: '', variations: [], answer: '', category: 'Comercial', tags: [], isActive: true, priority: 'Média', agentIds: [selectedAgent.id] });
                                   setShowFAQModal(true);
                                 }}
                                 className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all flex items-center gap-3"
                               >
                                 <Plus className="w-5 h-5" /> Novo FAQ
                               </button>
                            </div>
                          </header>

                          {/* Search & Filters */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-slate-100">
                             <div className="md:col-span-7 relative group">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input 
                                  value={faqSearch}
                                  onChange={(e) => setFaqSearch(e.target.value)}
                                  placeholder="Buscar por pergunta ou resposta..."
                                  className="w-full bg-white border border-slate-200 rounded-[24px] py-5 pl-16 pr-8 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 outline-none transition-all shadow-sm"
                                />
                             </div>
                             <div className="md:col-span-5 flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
                                {['Todas', 'Comercial', 'Suporte', 'Preços'].map((cat) => (
                                  <button 
                                    key={cat}
                                    onClick={() => setFaqCategory(cat as any)}
                                    className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all whitespace-nowrap shrink-0 ${
                                      faqCategory === cat ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'
                                    }`}
                                  >
                                    {cat}
                                  </button>
                                ))}
                             </div>
                          </div>

                            <div className="grid grid-cols-1 gap-6">
                              {selectedAgent.faq.length > 0 ? (
                                selectedAgent.faq
                                  .filter(f => {
                                    const matchesSearch = f.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
                                                         f.answer.toLowerCase().includes(faqSearch.toLowerCase());
                                    const matchesCat = faqCategory === 'Todas' || f.category === faqCategory;
                                    return matchesSearch && matchesCat;
                                  })
                                  .map((faq) => (
                                    <motion.div 
                                      key={faq.id}
                                      layout
                                      className={`group bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-100/40 transition-all p-10 relative flex flex-col gap-8 ${!faq.isActive ? 'opacity-60 grayscale' : ''}`}
                                    >
                                      {/* ... existing item content ... */}
                                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                        <div className="flex-1 space-y-4">
                                           <div className="flex items-center gap-3">
                                              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                                faq.category === 'Comercial' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                faq.category === 'Preços' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                'bg-indigo-50 text-indigo-600 border border-indigo-100'
                                              }`}>
                                                {faq.category}
                                              </div>
                                              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                                faq.priority === 'Alta' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-slate-50 text-slate-400 border border-slate-100'
                                              }`}>
                                                Prioridade {faq.priority}
                                              </div>
                                           </div>
                                           <h4 className="text-xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">
                                              {faq.question}
                                           </h4>
                                           <div className="flex flex-wrap gap-2">
                                              {faq.variations.map((v, i) => (
                                                <span key={i} className="text-[10px] font-bold text-slate-300 italic group-hover:text-slate-400 transition-colors">"{v}"</span>
                                              ))}
                                           </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-3 self-start md:self-auto">
                                           <button onClick={() => handleToggleFAQ(faq.id)} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${faq.isActive ? 'bg-indigo-50 text-indigo-600 hover:bg-slate-900 hover:text-white' : 'bg-slate-100 text-slate-400'}`}>
                                              <Zap className={`w-5 h-5 ${faq.isActive ? 'fill-current' : ''}`} />
                                           </button>
                                           <button onClick={() => { setEditingFAQ(faq); setNewFAQ(faq); setShowFAQModal(true); }} className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-white hover:text-indigo-600 hover:shadow-lg transition-all border border-transparent hover:border-slate-100">
                                              <Settings className="w-5 h-5" />
                                           </button>
                                           <button onClick={() => handleDeleteFAQ(faq.id)} className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-rose-50 hover:text-rose-600 hover:shadow-lg transition-all border border-transparent hover:border-rose-100">
                                              <Trash2 className="w-5 h-5" />
                                           </button>
                                        </div>
                                      </div>

                                      <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 relative group-hover:bg-indigo-50/30 transition-colors">
                                         <div className="flex items-center gap-2 mb-4">
                                            <MessageSquare className="w-4 h-4 text-indigo-400" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resposta da IA</span>
                                         </div>
                                         <p className="text-sm font-bold text-slate-600 leading-relaxed italic pr-4">
                                            "{faq.answer}"
                                         </p>
                                      </div>

                                      <div className="flex items-center gap-3">
                                         {faq.tags.map(tag => (
                                           <div key={tag} className="flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-100 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm">
                                             <Tag className="w-3 h-3 text-indigo-400" /> {tag}
                                           </div>
                                         ))}
                                      </div>
                                    </motion.div>
                                  ))
                              ) : (
                                <div className="py-32 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                   <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100">
                                      <HelpCircle className="w-12 h-12 text-slate-200" />
                                   </div>
                                   <h3 className="text-2xl font-black text-slate-800 tracking-tight">Sem FAQs cadastrados</h3>
                                   <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Crie perguntas e respostas frequentes para que seu agente possa responder o lead com precisão.</p>
                                   <button 
                                      onClick={() => setShowFAQModal(true)}
                                      className="mt-8 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all"
                                   >
                                      Começar agora
                                   </button>
                                </div>
                              )}
                            </div>
                         </div>
                      )}

                      {activeAgentTab === 'documentos' && (
                        <div className="max-w-6xl mx-auto space-y-12 pb-20">
                          {/* Documents Header */}
                          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-slate-100">
                             <div>
                               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Ativos de Treinamento</h1>
                               <p className="text-slate-500 font-medium text-lg mt-1">Suba PDFs, manuais ou links para o agente usar como base.</p>
                             </div>
                             <button 
                               onClick={() => {
                                 setEditingDoc(null);
                                 setNewDoc({ name: '', type: 'PDF', category: 'Geral', status: 'Ativo', permissions: { canUseAsBase: true, canSendToClient: true, hideSource: false, internalOnly: false } });
                                 setShowDocModal(true);
                               }}
                               className="bg-indigo-600 text-white px-8 py-4 rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all flex items-center gap-3"
                             >
                               <Upload className="w-5 h-5" /> Subir Arquivo
                             </button>
                          </header>

                          {/* Search & Filters */}
                          <div className="flex flex-col md:flex-row gap-4">
                             <div className="flex-1 relative group">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input 
                                  value={docSearch}
                                  onChange={(e) => setDocSearch(e.target.value)}
                                  placeholder="Nome do documento ou categoria..."
                                  className="w-full bg-white border border-slate-200 rounded-[24px] py-5 pl-16 pr-8 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 outline-none transition-all shadow-sm"
                                />
                             </div>
                             <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
                                {['Todos', 'PDF', 'DOCX', 'Imagem', 'Link'].map((type) => (
                                  <button 
                                    key={type}
                                    onClick={() => setDocTypeFilter(type as any)}
                                    className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap shrink-0 group ${
                                      docTypeFilter === type ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                ))}
                             </div>
                          </div>

                          {/* Documents Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                             {selectedAgent.documents.length > 0 ? (
                               selectedAgent.documents
                                 .filter(d => {
                                   const matchesSearch = d.name.toLowerCase().includes(docSearch.toLowerCase()) || d.category.toLowerCase().includes(docSearch.toLowerCase());
                                   const matchesType = docTypeFilter === 'Todos' || d.type === docTypeFilter;
                                   return matchesSearch && matchesType;
                                 })
                                 .map((doc) => (
                                   <motion.div 
                                     key={doc.id}
                                     layout
                                     className={`group bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-100/40 transition-all p-10 relative flex flex-col gap-8 ${doc.status !== 'Ativo' ? 'opacity-60 grayscale' : ''}`}
                                   >
                                      <div className="flex items-start justify-between">
                                         <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                                               {getDocIcon(doc.type)}
                                            </div>
                                            <div>
                                               <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">{doc.category}</span>
                                               <h4 className="text-xl font-black text-slate-900 tracking-tight mt-1">{doc.name}</h4>
                                            </div>
                                         </div>
                                         <div className="flex items-center gap-2">
                                            <button onClick={() => handleToggleDoc(doc.id)} className={`w-10 h-6 rounded-full relative transition-all ${doc.status === 'Ativo' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 'bg-slate-200'}`}>
                                               <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${doc.status === 'Ativo' ? 'left-5' : 'left-1'}`} />
                                            </button>
                                         </div>
                                      </div>

                                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                                         {[
                                           { label: 'Treinamento', enabled: doc.permissions.canUseAsBase, icon: Cpu },
                                           { label: 'Envio', enabled: doc.permissions.canSendToClient, icon: Send },
                                           { label: 'Privado', enabled: doc.permissions.hideSource, icon: EyeOff },
                                           { label: 'Interno', enabled: doc.permissions.internalOnly, icon: Shield },
                                         ].map((perm, i) => (
                                           <div key={i} className={`p-3 rounded-2xl border flex flex-col items-center gap-2 text-center transition-colors ${perm.enabled ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                                              <perm.icon className="w-4 h-4" />
                                              <span className="text-[8px] font-black uppercase tracking-widest">{perm.label}</span>
                                           </div>
                                         ))}
                                      </div>

                                      <div className="flex items-center justify-between border-t border-slate-50 pt-8 mt-auto">
                                         <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black text-slate-400">{doc.size}</span>
                                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                                            <span className="text-[10px] font-black text-slate-400">v.1.0</span>
                                         </div>
                                         <div className="flex items-center gap-2">
                                            <button onClick={() => { setEditingDoc(doc); setNewDoc(doc); setShowDocModal(true); }} className="w-10 h-10 bg-slate-50 text-slate-400 overflow-hidden rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">
                                               <Settings className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDeleteDoc(doc.id)} className="w-10 h-10 bg-slate-50 text-slate-400 overflow-hidden rounded-xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all">
                                               <Trash2 className="w-4 h-4" />
                                            </button>
                                         </div>
                                      </div>
                                   </motion.div>
                                 ))
                             ) : (
                               <div className="col-span-full py-40 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                  <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100">
                                     <FileText className="w-12 h-12 text-slate-200" />
                                  </div>
                                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">Nenhum documento</h3>
                                  <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Clique em subir arquivo para treinar sua inteligência com dados reais e documentos de apoio.</p>
                                  <button 
                                     onClick={() => setShowDocModal(true)}
                                     className="mt-8 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center gap-2 mx-auto"
                                  >
                                     <Upload className="w-4 h-4" /> Subir Agora
                                  </button>
                               </div>
                             )}
                          </div>
                        </div>
                      )}

                      {activeAgentTab === 'ferramentas' && (
                        <div className="max-w-6xl mx-auto space-y-12 pb-20">
                          {/* Tools Header */}
                          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-10 border-b border-slate-100">
                             <div>
                               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Capacidades e Tools</h1>
                               <p className="text-slate-500 font-medium text-lg mt-1">Habilidades que o agente pode acionar para resolver problemas.</p>
                             </div>
                             <button 
                               onClick={() => {
                                 setEditingTool(null);
                                 setNewTool({ name: '', description: '', category: 'Conhecimento', enabled: true, whenToUse: '', requiredFields: [], successMessage: '', errorMessage: '' });
                                 setShowToolModal(true);
                               }}
                               className="bg-indigo-600 text-white px-8 py-4 rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all flex items-center gap-3"
                             >
                               <Plus className="w-5 h-5" /> Criar Custom Tool
                             </button>
                          </header>

                          {/* Search & Filters */}
                          <div className="flex flex-col md:flex-row gap-6">
                             <div className="flex-1 relative group">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                                <input 
                                  value={toolSearch}
                                  onChange={(e) => setToolSearch(e.target.value)}
                                  placeholder="Buscar habilidades..."
                                  className="w-full bg-white border border-slate-200 rounded-[24px] py-5 pl-16 pr-8 text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 outline-none transition-all shadow-sm"
                                />
                             </div>
                             <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
                                {['Todas', 'Conhecimento', 'Agenda', 'CRM'].map((cat) => (
                                  <button 
                                    key={cat}
                                    onClick={() => setToolCategoryFilter(cat as any)}
                                    className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap shrink-0 ${
                                      toolCategoryFilter === cat ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-white hover:text-slate-600 hover:shadow-sm'
                                    }`}
                                  >
                                    {cat}
                                  </button>
                                ))}
                             </div>
                          </div>

                          {/* Tools Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                             {selectedAgent.tools.length > 0 ? (
                               selectedAgent.tools
                                 .filter(t => {
                                   const matchesSearch = t.name.toLowerCase().includes(toolSearch.toLowerCase()) || t.description.toLowerCase().includes(toolSearch.toLowerCase());
                                   const matchesCat = toolCategoryFilter === 'Todas' || t.category.includes(toolCategoryFilter);
                                   return matchesSearch && matchesCat;
                                 })
                                 .map((tool) => (
                                   <motion.div 
                                     key={tool.id}
                                     layout
                                     className={`group bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-100/40 transition-all p-10 relative flex flex-col gap-8 ${!tool.enabled ? 'opacity-60 grayscale' : ''}`}
                                   >
                                      <div className="flex items-start justify-between">
                                         <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                                               {getToolIcon(tool.category)}
                                            </div>
                                            <div>
                                               <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">{tool.category}</span>
                                               <h4 className="text-xl font-black text-slate-900 tracking-tight mt-1">{tool.name}</h4>
                                            </div>
                                         </div>
                                         <button onClick={() => handleToggleTool(tool.id)} className={`w-10 h-6 rounded-full relative transition-all ${tool.enabled ? 'bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.4)]' : 'bg-slate-200'}`}>
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${tool.enabled ? 'left-5' : 'left-1'}`} />
                                         </button>
                                      </div>

                                      <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 group-hover:bg-amber-50/30 transition-colors">
                                         <div className="flex items-center gap-2 mb-3">
                                            <Info className="w-4 h-4 text-amber-500" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gatilho de Uso</span>
                                         </div>
                                         <p className="text-sm font-bold text-slate-600 leading-relaxed italic pr-4">
                                            "{tool.whenToUse}"
                                         </p>
                                      </div>

                                      <div className="flex items-center justify-between border-t border-slate-50 pt-8 mt-auto">
                                         <div className="flex flex-wrap gap-2">
                                            {tool.requiredFields.map(field => (
                                               <span key={field} className="px-4 py-1.5 bg-white border border-slate-100 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-widest shadow-sm">#{field}</span>
                                            ))}
                                         </div>
                                         <div className="flex items-center gap-2 shrink-0">
                                            <button onClick={() => { setEditingTool(tool); setNewTool(tool); setShowToolModal(true); }} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all">
                                               <Settings className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDeleteTool(tool.id)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all">
                                               <Trash2 className="w-4 h-4" />
                                            </button>
                                         </div>
                                      </div>
                                   </motion.div>
                                 ))
                             ) : (
                               <div className="col-span-full py-40 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                  <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100">
                                     <Wrench className="w-12 h-12 text-slate-200" />
                                  </div>
                                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">Nenhuma ferramenta ativa</h3>
                                  <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Dê superpoderes ao seu agente habilitando ferramentas de consulta ou ação integradas com seus sistemas.</p>
                                  <button 
                                     onClick={() => setShowToolModal(true)}
                                     className="mt-8 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center gap-2 mx-auto"
                                  >
                                     <Plus className="w-4 h-4" /> Criar Ferramenta
                                  </button>
                               </div>
                             )}
                          </div>
                        </div>
                      )}

                      {activeAgentTab === 'acoes_crm' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* CRM Permissions Section */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                               <div className="flex items-center gap-4 mb-8">
                                 <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                   <Target className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Permissões de CRM</h3>
                                   <p className="text-slate-400 text-sm font-medium">Defina quais ações este agente está autorizado a executar no seu sistema de CRM.</p>
                                 </div>
                               </div>

                               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                  {selectedAgent.permissions.map((perm) => (
                                    <div key={perm.action} className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between">
                                       <div className="flex items-center gap-3">
                                          <div className={`p-2 rounded-xl ${perm.enabled ? 'bg-white shadow-sm text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                                             {getCRMActionIcon(perm.action)}
                                          </div>
                                          <span className={`text-xs font-black ${perm.enabled ? 'text-slate-800' : 'text-slate-400'}`}>
                                             {getCRMActionLabel(perm.action)}
                                          </span>
                                       </div>
                                       <button 
                                         onClick={() => handleToggleCRMPermission(perm.action)}
                                         className={`w-8 h-5 rounded-full relative transition-colors ${perm.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                       >
                                         <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${perm.enabled ? 'left-3.5' : 'left-0.5'}`} />
                                       </button>
                                    </div>
                                  ))}
                               </div>
                            </div>

                            {/* CRM Automation Rules Header */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm gap-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                                  <Zap className="w-6 h-6" />
                                </div>
                                <div>
                                  <h3 className="text-xl font-black text-slate-800">Automações Inteligentes</h3>
                                  <p className="text-slate-400 text-sm font-medium">Configure gatilhos automáticos baseados na conversa com o lead.</p>
                                </div>
                              </div>
                              <button 
                                onClick={() => {
                                  setEditingCRMRule(null);
                                  setNewCRMRule({ trigger: '', action: 'add_tag', value: '', isActive: true });
                                  setShowCRMRuleModal(true);
                                }}
                                className="h-12 bg-indigo-600 text-white px-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
                              >
                                <Plus className="w-4 h-4" /> Criar Automação
                              </button>
                            </div>

                            {/* Automation Rules Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               {selectedAgent.crmRules.map((rule) => (
                                 <motion.div 
                                   key={rule.id}
                                   layout
                                   className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group relative ${!rule.isActive ? 'opacity-60 grayscale' : ''}`}
                                 >
                                    <div className="flex items-center justify-between mb-4">
                                       <div className="px-3 py-1 bg-amber-50 rounded-lg">
                                          <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest">Se detectar</span>
                                       </div>
                                       <button 
                                         onClick={() => handleToggleCRMRule(rule.id)}
                                         className={`w-8 h-5 rounded-full relative transition-colors ${rule.isActive ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                       >
                                         <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${rule.isActive ? 'left-3.5' : 'left-0.5'}`} />
                                       </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-3 mb-6">
                                       <MessageSquare className="w-5 h-5 text-slate-300" />
                                       <h4 className="text-sm font-black text-slate-800 italic">"{rule.trigger}"</h4>
                                    </div>

                                    <div className="flex items-center gap-2 mb-4">
                                       <div className="h-px bg-slate-100 flex-1" />
                                       <div className="px-3 py-1 bg-indigo-50 rounded-lg">
                                          <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">Então</span>
                                       </div>
                                       <div className="h-px bg-slate-100 flex-1" />
                                    </div>

                                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                                       <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                                          {getCRMActionIcon(rule.action)}
                                       </div>
                                       <div>
                                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Ação</p>
                                          <h5 className="text-xs font-black text-slate-700">
                                            {getCRMActionLabel(rule.action)}
                                            {rule.value && <span className="text-indigo-600 ml-2">: {rule.value}</span>}
                                          </h5>
                                       </div>
                                    </div>

                                    <div className="absolute top-14 right-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                       <button 
                                          onClick={() => {
                                            setEditingCRMRule(rule);
                                            setNewCRMRule(rule);
                                            setShowCRMRuleModal(true);
                                          }}
                                          className="p-2 bg-white shadow-lg rounded-xl text-slate-400 hover:text-indigo-600 transition-colors border border-slate-50"
                                       >
                                          <Settings className="w-4 h-4" />
                                       </button>
                                       <button 
                                          onClick={() => handleDeleteCRMRule(rule.id)}
                                          className="p-2 bg-white shadow-lg rounded-xl text-slate-400 hover:text-rose-600 transition-colors border border-slate-50"
                                       >
                                          <Trash2 className="w-4 h-4" />
                                       </button>
                                    </div>
                                 </motion.div>
                               ))}

                               {selectedAgent.crmRules.length === 0 && (
                                  <div className="md:col-span-2 py-32 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                     <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100">
                                        <Zap className="w-12 h-12 text-slate-200" />
                                     </div>
                                     <h3 className="text-2xl font-black text-slate-800 tracking-tight">Nenhuma automação ativa</h3>
                                     <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Dê autonomia ao seu agente para mover leads, adicionar tags e organizar seu CRM automaticamente.</p>
                                     <button 
                                        onClick={() => {
                                          setEditingCRMRule(null);
                                          setNewCRMRule({ trigger: '', action: 'add_tag', value: '', isActive: true });
                                          setShowCRMRuleModal(true);
                                        }}
                                        className="mt-8 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center gap-2 mx-auto"
                                     >
                                        <Plus className="w-4 h-4" /> Criar Primeira Automação
                                     </button>
                                  </div>
                               )}
                            </div>
                         </div>
                      )}

                      {activeAgentTab === 'direcionamento_humano' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Handoff Header */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative">
                               <div className="flex items-center gap-4 relative z-10">
                                 <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                   <UserCheck className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Direcionamento Humano</h3>
                                   <p className="text-slate-400 text-sm font-medium">Configure as condições e ações para quando o agente deve passar o bastão para um humano.</p>
                                 </div>
                               </div>
                               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-full -translate-y-32 translate-x-32" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                               {/* Conditions Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                        <AlertCircle className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Gatilhos de Handoff</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
                                     {[
                                       { key: 'userRequested', label: 'Usuário pediu humano', desc: 'Sempre que o lead solicitar explicitamente falar com uma pessoa.' },
                                       { key: 'userIrritated', label: 'Usuário irritado', desc: 'Se a análise de sentimento detectar frustração ou agressividade.' },
                                       { key: 'outOfScope', label: 'Pergunta fora do escopo', desc: 'Quando o agente não souber responder sobre o tema solicitado.' },
                                       { key: 'discountRequest', label: 'Pedido de desconto', desc: 'Transferir quando houver negociação de preço ou cupom.' },
                                       { key: 'sensitiveNegotiation', label: 'Negociação sensível', desc: 'Etapas de fechamento ou termos contratuais complexos.' },
                                       { key: 'noAnswerFound', label: 'Agente sem resposta', desc: 'Se após 2 tentativas o agente não encontrar a informação no FAQ.' },
                                       { key: 'vipLead', label: 'Lead VIP', desc: 'Transferência imediata para leads com tag VIP.' },
                                       { key: 'requiresManualAnalysis', label: 'Análise de Mídia', desc: 'Quando um documento ou imagem for enviado e exigir análise humana.' }
                                     ].map((item) => (
                                       <div key={item.key} className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between group hover:bg-white hover:border-indigo-100 transition-all">
                                          <div className="flex-1">
                                             <h5 className="text-xs font-black text-slate-800">{item.label}</h5>
                                             <p className="text-[10px] text-slate-400 font-medium mt-0.5">{item.desc}</p>
                                          </div>
                                          <button 
                                            onClick={() => handleUpdateHandoffConfig('conditions', item.key, !(selectedAgent.handoffConfig.conditions as any)[item.key])}
                                            className={`w-8 h-5 rounded-full relative transition-colors ${(selectedAgent.handoffConfig.conditions as any)[item.key] ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                          >
                                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${(selectedAgent.handoffConfig.conditions as any)[item.key] ? 'left-3.5' : 'left-0.5'}`} />
                                          </button>
                                       </div>
                                     ))}

                                     <div className="pt-4 border-t border-slate-100">
                                        <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-[24px]">
                                           <div className="flex-1">
                                              <h5 className="text-xs font-black text-slate-800">Tag específica</h5>
                                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">Transferir se o lead receber uma tag selecionada.</p>
                                           </div>
                                           <button 
                                             onClick={() => handleUpdateHandoffConfig('conditions', 'specificTag', !selectedAgent.handoffConfig.conditions.specificTag)}
                                             className={`w-8 h-5 rounded-full relative transition-colors ${selectedAgent.handoffConfig.conditions.specificTag ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                           >
                                             <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${selectedAgent.handoffConfig.conditions.specificTag ? 'left-3.5' : 'left-0.5'}`} />
                                           </button>
                                        </div>
                                        {selectedAgent.handoffConfig.conditions.specificTag && (
                                           <div className="mt-3 px-4">
                                              <input 
                                                value={selectedAgent.handoffConfig.conditions.tagName || ''}
                                                onChange={(e) => handleUpdateHandoffConfig('conditions', 'tagName', e.target.value)}
                                                placeholder="Nome da tag (ex: Atendimento Humano)"
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                              />
                                           </div>
                                        )}
                                     </div>
                                  </div>
                               </div>

                               {/* Actions Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Zap className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Ações Pós-Direcionamento</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
                                     {[
                                       { key: 'addWaitingTag', label: 'Adicionar TAG de espera', desc: 'Insere automaticamente a tag "Aguardando Humano".' },
                                       { key: 'createActivity', label: 'Criar atividade no histórico', desc: 'Registra o motivo da saída do agente no CRM.' },
                                       { key: 'pauseAgent', label: 'Pausar agente para este lead', desc: 'Impede que o agente volte a responder até ser reativado.' },
                                       { key: 'notifyResponsible', label: 'Notificar responsável', desc: 'Envia um push/email para o consultor dono do lead.' }
                                     ].map((item) => (
                                       <div key={item.key} className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between group hover:bg-white hover:border-indigo-100 transition-all">
                                          <div className="flex-1">
                                             <h5 className="text-xs font-black text-slate-800">{item.label}</h5>
                                             <p className="text-[10px] text-slate-400 font-medium mt-0.5">{item.desc}</p>
                                          </div>
                                          <button 
                                            onClick={() => handleUpdateHandoffConfig('actions', item.key, !(selectedAgent.handoffConfig.actions as any)[item.key])}
                                            className={`w-8 h-5 rounded-full relative transition-colors ${(selectedAgent.handoffConfig.actions as any)[item.key] ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                          >
                                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${(selectedAgent.handoffConfig.actions as any)[item.key] ? 'left-3.5' : 'left-0.5'}`} />
                                          </button>
                                       </div>
                                     ))}

                                     <div className="pt-4 border-t border-slate-100 space-y-4">
                                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between">
                                           <div className="flex-1">
                                              <h5 className="text-xs font-black text-slate-800">Mover no Kanban</h5>
                                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">Encaminhar o lead para uma etapa específica.</p>
                                           </div>
                                           <button 
                                             onClick={() => handleUpdateHandoffConfig('actions', 'moveKanban', !selectedAgent.handoffConfig.actions.moveKanban)}
                                             className={`w-8 h-5 rounded-full relative transition-colors ${selectedAgent.handoffConfig.actions.moveKanban ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                           >
                                             <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${selectedAgent.handoffConfig.actions.moveKanban ? 'left-3.5' : 'left-0.5'}`} />
                                           </button>
                                        </div>
                                        
                                        {selectedAgent.handoffConfig.actions.moveKanban && (
                                           <div className="px-4">
                                              <select 
                                                value={selectedAgent.handoffConfig.actions.kanbanStage || ''}
                                                onChange={(e) => handleUpdateHandoffConfig('actions', 'kanbanStage', e.target.value)}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-[11px] font-bold focus:outline-none appearance-none cursor-pointer"
                                              >
                                                 <option value="">Selecione uma etapa...</option>
                                                 {['Triagem Humana', 'Aguardando Atendimento', 'Suporte Técnico', 'Negociação Comercial'].map(stage => (
                                                   <option key={stage} value={stage}>{stage}</option>
                                                 ))}
                                              </select>
                                           </div>
                                        )}
                                     </div>

                                     <div className="mt-8 p-6 bg-indigo-50/50 rounded-[32px] border border-indigo-100">
                                        <div className="flex items-center gap-2 mb-3">
                                           <Info className="w-4 h-4 text-indigo-500" />
                                           <h5 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Informação</h5>
                                        </div>
                                        <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                                          Quando o handoff for ativado, o sistema irá automaticamente exibir o <strong>motivo do direcionamento</strong> no log do lead para facilitar a transição do atendimento.
                                        </p>
                                     </div>
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}



                      {activeAgentTab === 'follow_up' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Global Config Section */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                  <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                      <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                      <h3 className="text-xl font-black text-slate-800">Configs de Follow-up</h3>
                                      <p className="text-slate-400 text-sm font-medium">Defina as regras globais e gatilhos para parar o envio.</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status Geral</span>
                                     <button 
                                       onClick={() => handleUpdateFollowUpGlobal('enabled', !selectedAgent.followUpConfig.enabled)}
                                       className={`w-10 h-6 rounded-full relative transition-colors ${selectedAgent.followUpConfig.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                     >
                                       <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${selectedAgent.followUpConfig.enabled ? 'left-5' : 'left-1'}`} />
                                     </button>
                                  </div>
                               </div>

                               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                  <div className="space-y-2">
                                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Máximo de Tentativas</label>
                                     <div className="relative">
                                        <History className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                        <input 
                                          type="number" 
                                          value={selectedAgent.followUpConfig.maxAttempts}
                                          onChange={(e) => handleUpdateFollowUpGlobal('maxAttempts', parseInt(e.target.value))}
                                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                        />
                                     </div>
                                  </div>
                                  <div className="space-y-2">
                                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Intervalo (Dias)</label>
                                     <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                        <input 
                                          type="number" 
                                          value={selectedAgent.followUpConfig.intervalDays}
                                          onChange={(e) => handleUpdateFollowUpGlobal('intervalDays', parseInt(e.target.value))}
                                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                        />
                                     </div>
                                  </div>
                                  <div className="space-y-2">
                                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Horário Início</label>
                                     <input 
                                       type="time" 
                                       value={selectedAgent.followUpConfig.allowedTimes.start}
                                       onChange={(e) => handleUpdateFollowUpTime('start', e.target.value)}
                                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                     />
                                  </div>
                                  <div className="space-y-2">
                                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Horário Fim</label>
                                     <input 
                                       type="time" 
                                       value={selectedAgent.followUpConfig.allowedTimes.end}
                                       onChange={(e) => handleUpdateFollowUpTime('end', e.target.value)}
                                       className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                     />
                                  </div>
                               </div>

                               <div className="flex flex-wrap gap-2 mb-8">
                                  {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'].map((day) => (
                                    <button 
                                      key={day}
                                      onClick={() => handleToggleFollowUpDay(day)}
                                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                        selectedAgent.followUpConfig.allowedDays.includes(day)
                                          ? 'bg-indigo-600 text-white shadow-md'
                                          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  ))}
                               </div>

                               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                  {[
                                    { key: 'stopOnReply', label: 'Parar se responder', icon: MessageSquare },
                                    { key: 'stopOnMeeting', label: 'Parar se agendar', icon: Calendar },
                                    { key: 'stopOnStatusChange', label: 'Parar se mudar status', icon: Target },
                                    { key: 'stopOnHandoff', label: 'Parar se for handoff', icon: UserCheck }
                                  ].map((cond) => (
                                    <div key={cond.key} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                                       <div className="flex items-center gap-2">
                                          <cond.icon className="w-4 h-4 text-slate-400" />
                                          <span className="text-[10px] font-black text-slate-700 uppercase tracking-tight">{cond.label}</span>
                                       </div>
                                       <button 
                                         onClick={() => handleUpdateFollowUpGlobal(cond.key, !(selectedAgent.followUpConfig as any)[cond.key])}
                                         className={`w-8 h-5 rounded-full relative transition-colors ${(selectedAgent.followUpConfig as any)[cond.key] ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                       >
                                         <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${(selectedAgent.followUpConfig as any)[cond.key] ? 'left-3.5' : 'left-0.5'}`} />
                                       </button>
                                    </div>
                                  ))}
                               </div>
                            </div>

                            {/* Sequence Section */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm gap-6">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                                  <Zap className="w-6 h-6" />
                                </div>
                                <div>
                                  <h3 className="text-xl font-black text-slate-800">Sequência de Mensagens</h3>
                                  <p className="text-slate-400 text-sm font-medium">Configure as etapas da sua régua de relacionamento.</p>
                                </div>
                              </div>
                              <button 
                                onClick={() => {
                                  setEditingFollowUpStep(null);
                                  setNewFollowUpStep({ name: '', delay: '2 horas', content: '', channel: 'WhatsApp', isActive: true, tagsToApply: [] });
                                  setShowFollowUpModal(true);
                                }}
                                className="h-12 bg-indigo-600 text-white px-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center gap-2"
                              >
                                <Plus className="w-4 h-4" /> Criar Etapa
                              </button>
                            </div>

                            <div className="space-y-4">
                               {selectedAgent.followUpConfig.steps.map((step, index) => (
                                 <motion.div 
                                   key={step.id}
                                   layout
                                   className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group relative flex flex-col md:flex-row gap-6 items-start ${!step.isActive ? 'opacity-60 grayscale' : ''}`}
                                 >
                                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black text-xs shrink-0">
                                       {index + 1}
                                    </div>
                                    <div className="flex-1 space-y-4">
                                       <div className="flex flex-wrap items-center gap-3">
                                          <h4 className="text-sm font-black text-slate-800">{step.name}</h4>
                                          <div className="px-3 py-1 bg-amber-50 rounded-lg">
                                             <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest">{step.delay} após gatilho</span>
                                          </div>
                                          <div className="px-3 py-1 bg-slate-50 rounded-lg">
                                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{step.channel}</span>
                                          </div>
                                       </div>
                                       <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                          <p className="text-xs text-slate-600 font-medium italic leading-relaxed">"{step.content}"</p>
                                       </div>
                                       <div className="flex flex-wrap gap-2">
                                          {step.tagsToApply.map(tag => (
                                            <span key={tag} className="px-2 py-1 bg-white border border-slate-100 rounded-lg text-[8px] font-black text-slate-400 tracking-widest">#{tag}</span>
                                          ))}
                                          {step.tagsToApply.length === 0 && <span className="text-[9px] text-slate-300 font-medium">Nenhuma tag configurada</span>}
                                       </div>
                                    </div>
                                    <div className="flex md:flex-col gap-2 shrink-0">
                                       <button 
                                         onClick={() => handleToggleFollowUpStep(step.id)}
                                         className={`w-8 h-5 rounded-full relative transition-colors ${step.isActive ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                       >
                                         <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${step.isActive ? 'left-3.5' : 'left-0.5'}`} />
                                       </button>
                                       <button 
                                          onClick={() => {
                                            setEditingFollowUpStep(step);
                                            setNewFollowUpStep(step);
                                            setShowFollowUpModal(true);
                                          }}
                                          className="p-2 bg-white shadow-sm rounded-xl text-slate-400 hover:text-indigo-600 transition-colors border border-slate-100"
                                       >
                                          <Settings className="w-4 h-4" />
                                       </button>
                                       <button 
                                          onClick={() => handleDeleteFollowUpStep(step.id)}
                                          className="p-2 bg-white shadow-sm rounded-xl text-slate-400 hover:text-rose-600 transition-colors border border-slate-100"
                                       >
                                          <Trash2 className="w-4 h-4" />
                                       </button>
                                    </div>
                                 </motion.div>
                               ))}

                               {selectedAgent.followUpConfig.steps.length === 0 && (
                                  <div className="py-32 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                     <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100 text-slate-200">
                                        <History className="w-12 h-12" />
                                     </div>
                                     <h3 className="text-2xl font-black text-slate-800 tracking-tight">Nenhuma etapa de follow-up</h3>
                                     <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Crie uma sequência automática para reengajar leads que pararam de responder.</p>
                                     <button 
                                        onClick={() => {
                                          setEditingFollowUpStep(null);
                                          setNewFollowUpStep({ name: '', delay: '30m', content: '', isActive: true });
                                          setShowFollowUpModal(true);
                                        }}
                                        className="mt-8 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center gap-2 mx-auto"
                                     >
                                        <Plus className="w-4 h-4" /> Criar Primeira Etapa
                                     </button>
                                  </div>
                               )}
                            </div>
                         </div>
                      )}
                      {activeAgentTab === 'agenda' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Agenda Header */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative">
                               <div className="flex items-center gap-4 relative z-10">
                                 <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                                   <Calendar className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Interface de Agenda</h3>
                                   <p className="text-slate-400 text-sm font-medium">Configure como o seu agente interage com a agenda e realiza marcações.</p>
                                 </div>
                               </div>
                               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50/30 rounded-full -translate-y-32 translate-x-32" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                               {/* Permissions Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Lock className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Permissões do Agente</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
                                     {selectedAgent.calendarConfig.permissions.map((perm) => (
                                       <div key={perm.action} className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between group hover:bg-white hover:border-indigo-100 transition-all">
                                          <div className="flex-1">
                                             <h5 className="text-xs font-black text-slate-800">{getCalendarActionLabel(perm.action)}</h5>
                                             <p className="text-[10px] text-slate-400 font-medium mt-0.5">Permite que o agente execute esta ação via voz/chat.</p>
                                          </div>
                                          <button 
                                            onClick={() => handleToggleCalendarPermission(perm.action)}
                                            className={`w-8 h-5 rounded-full relative transition-colors ${perm.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                          >
                                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${perm.enabled ? 'left-3.5' : 'left-0.5'}`} />
                                          </button>
                                       </div>
                                     ))}
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                                     <div className="flex items-center gap-2 px-1">
                                        <History className="w-4 h-4 text-slate-400" />
                                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Regras de Negócio</h4>
                                     </div>
                                     <div className="space-y-4">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Regras para Reagendamento</label>
                                           <textarea 
                                             value={selectedAgent.calendarConfig.reschedulingRules}
                                             onChange={(e) => handleUpdateCalendarConfig('reschedulingRules', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                                             rows={2}
                                           />
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Regras para Cancelamento</label>
                                           <textarea 
                                             value={selectedAgent.calendarConfig.cancellationRules}
                                             onChange={(e) => handleUpdateCalendarConfig('cancellationRules', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                                             rows={2}
                                           />
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               {/* Settings Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                        <Settings className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Padrões de Agendamento</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                                     <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Responsável Padrão</label>
                                           <input 
                                             value={selectedAgent.calendarConfig.defaultResponsible}
                                             onChange={(e) => handleUpdateCalendarConfig('defaultResponsible', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Duração (Minutos)</label>
                                           <input 
                                             type="number"
                                             value={selectedAgent.calendarConfig.defaultDurationMinutes}
                                             onChange={(e) => handleUpdateCalendarConfig('defaultDurationMinutes', parseInt(e.target.value))}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                     </div>

                                     <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Canal de Atendimento</label>
                                           <select 
                                             value={selectedAgent.calendarConfig.defaultChannel}
                                             onChange={(e) => handleUpdateCalendarConfig('defaultChannel', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-[11px] font-bold focus:outline-none appearance-none cursor-pointer"
                                           >
                                              <option value="WhatsApp">WhatsApp</option>
                                              <option value="Telefone">Telefone</option>
                                              <option value="Online">Online</option>
                                              <option value="Presencial">Presencial</option>
                                           </select>
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Horário de Início</label>
                                           <input 
                                             type="time"
                                             value={selectedAgent.calendarConfig.allowedTimes.start}
                                             onChange={(e) => handleUpdateCalendarTime('start', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                     </div>

                                     <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tipo de Atendimento Padrão</label>
                                        <input 
                                          value={selectedAgent.calendarConfig.defaultServiceType}
                                          onChange={(e) => handleUpdateCalendarConfig('defaultServiceType', e.target.value)}
                                          placeholder="Ex: Demonstração, Reunião de Vendas..."
                                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                        />
                                     </div>

                                     <div className="space-y-4 pt-4 border-t border-slate-50">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mensagem de Confirmação</label>
                                           <textarea 
                                             value={selectedAgent.calendarConfig.confirmationMessage}
                                             onChange={(e) => handleUpdateCalendarConfig('confirmationMessage', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                                             rows={3}
                                           />
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mensagem de Lembrete</label>
                                           <textarea 
                                             value={selectedAgent.calendarConfig.reminderMessage}
                                             onChange={(e) => handleUpdateCalendarConfig('reminderMessage', e.target.value)}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                                             rows={3}
                                           />
                                        </div>
                                     </div>
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}
                      
                      {activeAgentTab === 'kanban' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Kanban Header */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative">
                               <div className="flex items-center gap-4 relative z-10">
                                 <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                                   <Trello className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Interface de Kanban</h3>
                                   <p className="text-slate-400 text-sm font-medium">Configure como o agente gerencia os leads no funil de vendas.</p>
                                 </div>
                               </div>
                               <div className="absolute top-0 right-0 w-64 h-64 bg-rose-50/30 rounded-full -translate-y-32 translate-x-32" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                               {/* Permissions Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Lock className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Ações Permitidas</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-3">
                                     {selectedAgent.kanbanConfig.permissions.map((perm) => (
                                       <div key={perm.action} className="p-4 bg-slate-50 border border-slate-100 rounded-[24px] flex items-center justify-between group hover:bg-white hover:border-indigo-100 transition-all">
                                          <div className="flex-1">
                                             <h5 className="text-xs font-black text-slate-800">{getKanbanActionLabel(perm.action)}</h5>
                                             <p className="text-[10px] text-slate-400 font-medium mt-0.5">Permite que o agente execute esta ação automaticamente.</p>
                                          </div>
                                          <button 
                                            onClick={() => handleToggleKanbanPermission(perm.action)}
                                            className={`w-8 h-5 rounded-full relative transition-colors ${perm.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                          >
                                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${perm.enabled ? 'left-3.5' : 'left-0.5'}`} />
                                          </button>
                                       </div>
                                     ))}
                                  </div>
                               </div>

                               {/* Rules Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center justify-between px-4">
                                     <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                                           <Zap className="w-4 h-4" />
                                        </div>
                                        <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Regras de Automação</h4>
                                     </div>
                                     <button 
                                       onClick={handleAddKanbanRule}
                                       className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all"
                                     >
                                        <Plus className="w-3 h-3" />
                                        Nova Regra
                                     </button>
                                  </div>

                                  <div className="space-y-4">
                                     {selectedAgent.kanbanConfig.rules.map((rule) => (
                                       <div key={rule.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
                                          <div className="flex items-center justify-between mb-2">
                                             <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${rule.isActive ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Regra #{rule.id.split('_')[1]?.slice(-4) || 'Auto'}</span>
                                             </div>
                                             <div className="flex items-center gap-2">
                                                <button 
                                                  onClick={() => handleToggleKanbanRule(rule.id)}
                                                  className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg ${rule.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}
                                                >
                                                   {rule.isActive ? 'Ativa' : 'Inativa'}
                                                </button>
                                                <button 
                                                  onClick={() => handleRemoveKanbanRule(rule.id)}
                                                  className="p-1 hover:bg-rose-50 text-slate-300 hover:text-rose-500 rounded-lg transition-colors"
                                                >
                                                   <Plus className="w-4 h-4 rotate-45" />
                                                </button>
                                             </div>
                                          </div>
                                          
                                          <div className="space-y-3">
                                             <div className="space-y-1.5">
                                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Quando (Gatilho/Condição)</label>
                                                <input 
                                                  value={rule.condition}
                                                  onChange={(e) => handleUpdateKanbanRule(rule.id, 'condition', e.target.value)}
                                                  placeholder="Ex: Lead demonstrar intenção de compra"
                                                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 px-3 text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                                />
                                             </div>
                                             <div className="space-y-1.5">
                                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Então (Ação no Kanban)</label>
                                                <input 
                                                  value={rule.action}
                                                  onChange={(e) => handleUpdateKanbanRule(rule.id, 'action', e.target.value)}
                                                  placeholder="Ex: Mover para etapa 'Hot Lead'"
                                                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 px-3 text-[11px] font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                                />
                                             </div>
                                          </div>
                                       </div>
                                     ))}
                                     
                                     {selectedAgent.kanbanConfig.rules.length === 0 && (
                                       <div className="py-32 text-center bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40">
                                          <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner border border-slate-100 text-slate-200">
                                             <LayoutGrid className="w-12 h-12" />
                                          </div>
                                          <h3 className="text-2xl font-black text-slate-800 tracking-tight">Sem automações Kanban</h3>
                                          <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Personalize como o agente movimenta leads pelas etapas do seu funil.</p>
                                          <button 
                                             onClick={handleAddKanbanRule}
                                             className="mt-8 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center gap-2 mx-auto"
                                          >
                                             <Plus className="w-4 h-4" /> Criar Primeira Regra
                                          </button>
                                       </div>
                                     )}
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}
                      
                      {activeAgentTab === 'mensagens' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Messages Header */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative">
                               <div className="flex items-center gap-4 relative z-10">
                                 <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                   <MessageSquare className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Formatos & Picotamento</h3>
                                   <p className="text-slate-400 text-sm font-medium">Configure como o seu agente formata e divide as mensagens nas respostas.</p>
                                 </div>
                               </div>
                               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-full -translate-y-32 translate-x-32" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                               {/* Configuration Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                        <Settings className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Configurações de Envio</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                                     <div className="p-5 bg-slate-50 border border-slate-100 rounded-[32px] flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                           <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${selectedAgent.messageConfig.chunkingEnabled ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
                                              <Zap className="w-5 h-5" />
                                           </div>
                                           <div>
                                              <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Ativar Picotamento</h5>
                                              <p className="text-[10px] text-slate-400 font-medium">Dividir respostas longas em vários blocos.</p>
                                           </div>
                                        </div>
                                        <button 
                                          onClick={() => handleUpdateMessageConfig('chunkingEnabled', !selectedAgent.messageConfig.chunkingEnabled)}
                                          className={`w-10 h-6 rounded-full relative transition-colors ${selectedAgent.messageConfig.chunkingEnabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                        >
                                           <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${selectedAgent.messageConfig.chunkingEnabled ? 'left-5' : 'left-1'}`} />
                                        </button>
                                     </div>

                                     <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tamanho Máx. Bloco (caracteres)</label>
                                           <input 
                                             type="number"
                                             value={selectedAgent.messageConfig.maxBlockSize}
                                             onChange={(e) => handleUpdateMessageConfig('maxBlockSize', parseInt(e.target.value))}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Intervalo entre Blocos (ms)</label>
                                           <input 
                                             type="number"
                                             value={selectedAgent.messageConfig.intervalBetweenBlocksMs}
                                             onChange={(e) => handleUpdateMessageConfig('intervalBetweenBlocksMs', parseInt(e.target.value))}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                     </div>

                                     <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Máx. de Blocos p/ Resposta</label>
                                           <input 
                                             type="number"
                                             value={selectedAgent.messageConfig.maxBlocksPerResponse}
                                             onChange={(e) => handleUpdateMessageConfig('maxBlocksPerResponse', parseInt(e.target.value))}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                        <div className="space-y-2">
                                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Limite de Emojis</label>
                                           <input 
                                             type="number"
                                             value={selectedAgent.messageConfig.emojiLimitPerResponse}
                                             onChange={(e) => handleUpdateMessageConfig('emojiLimitPerResponse', parseInt(e.target.value))}
                                             className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                                           />
                                        </div>
                                     </div>

                                     <div className="space-y-3 pt-4 border-t border-slate-50">
                                        {[
                                          { id: 'preserveLists', label: 'Preservar Listas', desc: 'Mantém numeração e bullets juntos.' },
                                          { id: 'preserveLinks', label: 'Preservar Links', desc: 'Não corta no meio de URLs.' },
                                          { id: 'preserveLineBreaks', label: 'Preservar Quebras', desc: 'Respeita seus \n originais.' },
                                          { id: 'allowEmojis', label: 'Permitir Emojis', desc: 'Uso de figurinhas e ícones.' },
                                          { id: 'avoidLongMessages', label: 'Evitar Textos Longos', desc: 'Força concisão nas respostas.' },
                                        ].map((opt) => (
                                          <div key={opt.id} className="flex items-center justify-between group">
                                             <div>
                                                <h6 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">{opt.label}</h6>
                                                <p className="text-[9px] text-slate-400 font-medium">{opt.desc}</p>
                                             </div>
                                             <button 
                                               onClick={() => handleUpdateMessageConfig(opt.id as keyof MessageConfig, !selectedAgent.messageConfig[opt.id as keyof MessageConfig])}
                                               className={`w-8 h-4 rounded-full relative transition-colors ${selectedAgent.messageConfig[opt.id as keyof MessageConfig] ? 'bg-indigo-500' : 'bg-slate-200'}`}
                                             >
                                                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${selectedAgent.messageConfig[opt.id as keyof MessageConfig] ? 'left-4.5' : 'left-0.5'}`} />
                                             </button>
                                          </div>
                                        ))}
                                     </div>

                                     <div className="space-y-3 pt-4 border-t border-slate-50">
                                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permissões de Mídia</h5>
                                        <div className="bg-slate-50 rounded-2xl p-4 grid grid-cols-3 gap-2">
                                           {[
                                             { id: 'allowImages', label: 'Imagens', icon: ImageIcon },
                                             { id: 'allowDocuments', label: 'Docs', icon: FileText },
                                             { id: 'allowAudio', label: 'Áudio', icon: Volume2 },
                                           ].map((media) => (
                                             <button 
                                               key={media.id}
                                               onClick={() => handleUpdateMessageConfig(media.id as keyof MessageConfig, !selectedAgent.messageConfig[media.id as keyof MessageConfig])}
                                               className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${selectedAgent.messageConfig[media.id as keyof MessageConfig] ? 'bg-white border-indigo-200 text-indigo-600 shadow-sm' : 'bg-transparent border-transparent text-slate-400 opacity-60'}`}
                                             >
                                                <media.icon className="w-5 h-5" />
                                                <span className="text-[9px] font-black uppercase tracking-widest">{media.label}</span>
                                             </button>
                                           ))}
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               {/* Simulator Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Monitor className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Simulador de Picotamento</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                                     <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cole aqui uma resposta longa p/ simular</label>
                                        <textarea 
                                          value={simulatorText}
                                          onChange={(e) => setSimulatorText(e.target.value)}
                                          placeholder="Olá, aqui está a explicação detalhada sobre nossos serviços que custam R$ 200,00 por mês..."
                                          className="w-full bg-slate-50 border border-slate-100 rounded-[24px] py-4 px-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none min-h-[160px]"
                                        />
                                        <button 
                                          onClick={handleSimulateChunking}
                                          className="w-full py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                                        >
                                           <Zap className="w-3 h-3" />
                                           Simular Divisão em Blocos
                                        </button>
                                     </div>

                                     {simulatorChunks.length > 0 && (
                                       <div className="space-y-4 pt-6 border-t border-slate-50">
                                          <div className="flex items-center justify-between">
                                             <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resultado da Simulação ({simulatorChunks.length} blocos)</h5>
                                             <button 
                                               onClick={() => setSimulatorChunks([])}
                                               className="text-[9px] font-black text-slate-300 hover:text-slate-500"
                                             >Limpar</button>
                                          </div>
                                          <div className="space-y-3">
                                             {simulatorChunks.map((chunk, idx) => (
                                               <motion.div 
                                                 key={idx}
                                                 initial={{ opacity: 0, x: -10 }}
                                                 animate={{ opacity: 1, x: 0 }}
                                                 transition={{ delay: idx * 0.1 }}
                                                 className="relative group"
                                               >
                                                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-medium text-slate-600 leading-relaxed group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
                                                     {chunk}
                                                  </div>
                                                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-300 shadow-sm group-hover:text-indigo-400 group-hover:border-indigo-100">
                                                     {idx + 1}
                                                  </div>
                                                  <div className="absolute -bottom-2 translate-y-1/2 left-8 text-[9px] font-black text-slate-200 uppercase tracking-widest">
                                                     Aguardando {selectedAgent.messageConfig.intervalBetweenBlocksMs}ms...
                                                  </div>
                                               </motion.div>
                                             ))}
                                          </div>
                                       </div>
                                     )}

                                     {simulatorChunks.length === 0 && (
                                       <div className="py-20 bg-slate-50 rounded-[40px] border border-dashed border-slate-200 flex flex-col items-center justify-center text-center px-6">
                                          <MessageSquare className="w-12 h-12 text-slate-200 mb-4" />
                                          <h5 className="text-slate-400 font-black uppercase text-xs tracking-widest">Preview de Resposta</h5>
                                          <p className="max-w-xs text-xs text-slate-300 font-medium mt-2">Cole um texto ao lado para ver como ele será enviado para o cliente.</p>
                                       </div>
                                     )}
                                  </div>
                               </div>
                            </div>
                         </div>
                      )}
                      
                      {activeAgentTab === 'testes' && (
                         <div className="max-w-6xl mx-auto space-y-8 pb-20">
                            {/* Simulator Header */}
                            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden relative">
                               <div className="flex items-center gap-4 relative z-10">
                                 <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                                   <Monitor className="w-6 h-6" />
                                 </div>
                                 <div>
                                   <h3 className="text-xl font-black text-slate-800">Laboratório de Atendimento</h3>
                                   <p className="text-slate-400 text-sm font-medium">Simule conversas e teste as regras de roteamento e automação do seu agente.</p>
                                 </div>
                               </div>
                               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50/30 rounded-full -translate-y-32 translate-x-32" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                               {/* Input Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                                        <Users className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Configuração do Lead</h4>
                                  </div>

                                  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                                     <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Escolher Lead de Teste</label>
                                        <div className="grid grid-cols-1 gap-2">
                                          {leads.slice(0, 4).map((lead) => (
                                            <button
                                              key={lead.id}
                                              onClick={() => setSelectedLeadForTest(lead)}
                                              className={`flex items-center gap-3 p-4 rounded-3xl border transition-all ${selectedLeadForTest?.id === lead.id ? 'bg-indigo-50 border-indigo-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60 hover:opacity-100'}`}
                                            >
                                              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm text-slate-400">
                                                <User className="w-5 h-5" />
                                              </div>
                                              <div className="text-left">
                                                <h6 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{lead.name}</h6>
                                                <p className="text-[10px] text-slate-400 font-medium">{lead.email}</p>
                                              </div>
                                              {selectedLeadForTest?.id === lead.id && <Check className="ml-auto w-4 h-4 text-indigo-500" />}
                                            </button>
                                          ))}
                                        </div>
                                     </div>

                                     {selectedLeadForTest && (
                                       <div className="space-y-4 p-6 bg-slate-50 rounded-[32px] border border-slate-100 animate-in fade-in slide-in-from-top-2">
                                          <div className="grid grid-cols-2 gap-4 text-[10px]">
                                             <div>
                                                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1">Pipeline</p>
                                                <p className="font-black text-slate-700">{selectedLeadForTest.pipeline}</p>
                                             </div>
                                             <div>
                                                <p className="text-slate-400 font-bold uppercase tracking-widest mb-1">Etapa Kanban</p>
                                                <p className="font-black font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg w-fit">{selectedLeadForTest.kanbanStage}</p>
                                             </div>
                                          </div>
                                          <div>
                                             <p className="text-slate-400 font-bold uppercase tracking-widest mb-2">Segmentações do Lead</p>
                                             <div className="flex flex-wrap gap-1">
                                                {segmentations.filter(s => selectedLeadForTest.segmentIds.includes(s.id)).map(s => (
                                                  <span key={s.id} className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-[9px] font-black text-slate-500 uppercase tracking-widest">{s.name}</span>
                                                ))}
                                             </div>
                                          </div>
                                          <div>
                                             <p className="text-slate-400 font-bold uppercase tracking-widest mb-2">Tags Atuais</p>
                                             <div className="flex flex-wrap gap-1">
                                                {selectedLeadForTest.tags.map(t => (
                                                  <span key={t} className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-[9px] font-black text-amber-600 uppercase tracking-widest">{t}</span>
                                                ))}
                                             </div>
                                          </div>
                                       </div>
                                     )}

                                     <div className="space-y-3 pt-4 border-t border-slate-50">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mensagem do Usuário</label>
                                        <textarea 
                                          value={testMessage}
                                          onChange={(e) => setTestMessage(e.target.value)}
                                          placeholder="Ex: Gostaria de saber os preços e planos..."
                                          className="w-full bg-slate-50 border border-slate-100 rounded-[24px] py-4 px-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none min-h-[120px]"
                                        />
                                        <button 
                                          onClick={handleSimulateRouting}
                                          disabled={!selectedLeadForTest || !testMessage}
                                          className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                           <Play className="w-3 h-3" />
                                           Simular Atendimento
                                        </button>
                                     </div>
                                  </div>
                               </div>

                               {/* Results Column */}
                               <div className="space-y-6">
                                  <div className="flex items-center gap-2 px-4">
                                     <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Activity className="w-4 h-4" />
                                     </div>
                                     <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">Debug de Execução</h4>
                                  </div>

                                  {!simulationResult ? (
                                    <div className="bg-white p-12 rounded-[40px] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                                       <Search className="w-12 h-12 text-slate-100 mb-4" />
                                       <h5 className="text-slate-300 font-extrabold uppercase text-xs tracking-[0.2em]">Aguardando Simulação</h5>
                                       <p className="max-w-[240px] text-[11px] text-slate-200 font-bold mt-2 leading-relaxed">Selecione um lead e envie uma mensagem para ver o diagnóstico em tempo real.</p>
                                    </div>
                                  ) : (
                                    <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                                       {/* Routing Debug */}
                                       <div className="space-y-4">
                                          <div className="flex items-center justify-between">
                                             <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Roteamento</h5>
                                             <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase">Processado</div>
                                          </div>
                                          <div className="p-5 bg-slate-50 rounded-[32px] border border-slate-100 space-y-3">
                                             <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-indigo-600">
                                                   <MapPin className="w-4 h-4" />
                                                </div>
                                                <div>
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Agente Escolhido</p>
                                                   <p className="text-xs font-bold text-slate-800">{simulationResult.agent?.name}</p>
                                                </div>
                                             </div>
                                             <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-amber-600">
                                                   <GitBranch className="w-4 h-4" />
                                                </div>
                                                <div>
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Lógica</p>
                                                   <p className="text-xs font-bold text-slate-800">{simulationResult.reason}</p>
                                                </div>
                                             </div>
                                             <div className="flex gap-1 pt-2">
                                                {simulationResult.detectedSegments.map(s => (
                                                  <span key={s.id} className="px-2 py-0.5 bg-indigo-600 text-white rounded-md text-[8px] font-black uppercase tracking-widest">{s.name}</span>
                                                ))}
                                             </div>
                                          </div>
                                       </div>

                                       {/* Response Debug */}
                                       <div className="space-y-4">
                                          <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Inteligência & Ações</h5>
                                          <div className="space-y-3">
                                             <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                                                <p className="text-[9px] text-indigo-400 font-black uppercase tracking-widest mb-1">Intenção Detectada</p>
                                                <p className="text-[11px] font-bold text-indigo-900">{simulationResult.detectedIntent}</p>
                                             </div>
                                             
                                             <div className="grid grid-cols-2 gap-3">
                                                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Tags a Adicionar</p>
                                                   <div className="flex flex-wrap gap-1">
                                                      {simulationResult.tagsAdded.length > 0 ? simulationResult.tagsAdded.map(t => (
                                                        <span key={t} className="px-1.5 py-0.5 bg-white border border-slate-200 text-amber-600 rounded text-[9px] font-black">{t}</span>
                                                      )) : <span className="text-[10px] text-slate-300 font-bold italic">Nenhuma</span>}
                                                   </div>
                                                </div>
                                                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Troca de Etapa</p>
                                                   <p className="text-[10px] font-bold text-slate-600">{simulationResult.movedToStage || <span className="text-slate-300 font-bold italic">Manter Atual</span>}</p>
                                                </div>
                                             </div>

                                             <div className="grid grid-cols-2 gap-3">
                                                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Ferramenta/Tool</p>
                                                   <p className="text-[10px] font-bold text-slate-600">{simulationResult.toolCalled || <span className="text-slate-300 font-bold italic">Nenhuma</span>}</p>
                                                </div>
                                                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">Transf. Humana</p>
                                                   <div className="flex items-center gap-2">
                                                      <div className={`w-2 h-2 rounded-full ${simulationResult.handoffToHuman ? 'bg-amber-500 animate-pulse' : 'bg-slate-200'}`} />
                                                      <p className="text-[10px] font-bold text-slate-600">{simulationResult.handoffToHuman ? 'HABILITADA' : 'NÃO'}</p>
                                                   </div>
                                                </div>
                                             </div>
                                          </div>
                                       </div>

                                       {/* Final Response */}
                                       <div className="space-y-4">
                                          <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Resposta Gerada</h5>
                                          <div className="p-6 bg-slate-800 text-white rounded-3xl shadow-xl border-l-[6px] border-indigo-500 relative overflow-hidden">
                                             <div className="relative z-10">
                                                <p className="text-[13px] leading-relaxed font-medium">{simulationResult.simulatedResponse}</p>
                                             </div>
                                             <MessageSquare className="absolute bottom-[-10px] right-[-10px] w-20 h-20 text-white/5 -rotate-12" />
                                          </div>
                                          <p className="text-[10px] text-slate-400 font-medium text-center">Simulação baseada nas instruções e regras do agente.</p>
                                        </div>
                                     </div>
                                  )}
                               </div>
                            </div>
                         </div>
                      )}

                      {activeAgentTab === 'execucoes' && (
                        <div className="max-w-6xl mx-auto space-y-10 pb-20">
                           <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-4">
                             <div>
                               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Logs de Execução</h1>
                               <p className="text-slate-500 font-medium text-lg mt-1">Monitore em tempo real as decisões e respostas do seu agente.</p>
                             </div>
                             <div className="flex items-center gap-4">
                                <div className="flex bg-slate-100 p-1.5 rounded-2xl shadow-inner">
                                   <button className="px-6 py-2.5 bg-white rounded-xl shadow-sm text-[10px] font-black uppercase tracking-widest text-slate-800 transition-all">Tudo</button>
                                   <button className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-all">Erros</button>
                                </div>
                             </div>
                           </header>

                           <div className="bg-white rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
                              <div className="overflow-x-auto no-scrollbar">
                                 <table className="w-full text-left border-collapse">
                                    <thead>
                                       <tr className="border-b border-slate-50">
                                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead / Horário</th>
                                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contexto</th>
                                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Interação</th>
                                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Performance</th>
                                          <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                       </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                       {filteredExecutionLogs.length > 0 ? filteredExecutionLogs.filter(l => l.agentId === selectedAgent.id).map((log, i) => (
                                          <tr key={i} onClick={() => setSelectedExecution(log)} className="group hover:bg-slate-50/50 cursor-pointer transition-colors">
                                             <td className="px-10 py-9">
                                                <div className="flex items-center gap-4">
                                                   <div className="w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center font-black text-indigo-300 text-sm shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                      {log.leadName[0]}
                                                   </div>
                                                   <div>
                                                      <p className="text-sm font-black text-slate-800 tracking-tight">{log.leadName}</p>
                                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 flex items-center gap-1.5"><Clock className="w-3 h-3" /> {log.timestamp.split(' ')[1]}</p>
                                                   </div>
                                                </div>
                                             </td>
                                             <td className="px-10 py-9">
                                                <div className="flex items-center gap-2 mb-1">
                                                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                                   <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{log.channel}</span>
                                                </div>
                                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{log.agentName}</p>
                                             </td>
                                             <td className="px-10 py-9">
                                                <div className="max-w-[320px] space-y-1">
                                                   <p className="text-xs font-bold text-slate-700 truncate line-clamp-1 italic">"{log.receivedMessage}"</p>
                                                   <p className="text-[10px] font-medium text-slate-400 truncate line-clamp-1 opacity-60">IA: {log.sentResponse}</p>
                                                </div>
                                             </td>
                                             <td className="px-10 py-9">
                                                <div className="flex flex-col gap-1">
                                                   <div className="flex items-center gap-1.5 text-indigo-500">
                                                      <Zap className="w-3 h-3 fill-current" />
                                                      <span className="text-[10px] font-black font-mono">{log.executionTimeMs}ms</span>
                                                   </div>
                                                   <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Latência Baixa</p>
                                                </div>
                                             </td>
                                             <td className="px-10 py-9 text-right">
                                                <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border ${
                                                   log.status === 'Sucesso' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 
                                                   log.status === 'Erro' ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-amber-50 border-amber-100 text-amber-600'
                                                }`}>
                                                   <Activity className="w-3 h-3" />
                                                   <span className="text-[9px] font-black uppercase tracking-widest">{log.status}</span>
                                                </div>
                                             </td>
                                          </tr>
                                       )) : (
                                          <tr>
                                             <td colSpan={5} className="py-40 text-center">
                                                <div className="w-24 h-24 bg-slate-50 border border-slate-100 rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-inner text-slate-200">
                                                   <Activity className="w-12 h-12" />
                                                </div>
                                                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Sem execuções no momento</h3>
                                                <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Assim que o agente começar a conversar, os logs detalhados aparecerão aqui.</p>
                                             </td>
                                          </tr>
                                       )}
                                    </tbody>
                                 </table>
                              </div>
                           </div>
                        </div>
                      )}

                      {/* Execution Details Drawer */}
                      <AnimatePresence>
                        {selectedExecution && (
                          <>
                            <motion.div 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              onClick={() => setSelectedExecution(null)}
                              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
                            />
                            <motion.div 
                              initial={{ x: '100%' }}
                              animate={{ x: 0 }}
                              exit={{ x: '100%' }}
                              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                              className="fixed right-0 top-0 bottom-0 w-full max-w-xl bg-white shadow-2xl z-[110] overflow-y-auto"
                            >
                               <div className="p-8 space-y-8">
                                  {/* Drawer Header */}
                                  <div className="flex items-center justify-between">
                                     <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600">
                                          <ScrollText className="w-6 h-6" />
                                        </div>
                                        <div>
                                           <h3 className="text-xl font-black text-slate-800">Detalhes da Execução</h3>
                                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><Clock className="w-3 h-3" /> {selectedExecution.timestamp}</p>
                                        </div>
                                     </div>
                                     <button 
                                       onClick={() => setSelectedExecution(null)}
                                       className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all"
                                     >
                                        <X className="w-5 h-5" />
                                     </button>
                                  </div>

                                  {/* Status Banner */}
                                  <div className={`p-6 rounded-[32px] border ${selectedExecution.status === 'Sucesso' ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                                     <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedExecution.status === 'Sucesso' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                                           {selectedExecution.status === 'Sucesso' ? <Check className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                        </div>
                                        <div>
                                           <p className={`text-[10px] font-black uppercase tracking-widest ${selectedExecution.status === 'Sucesso' ? 'text-emerald-800' : 'text-red-800'}`}>Status: {selectedExecution.status}</p>
                                           <p className={`text-[11px] font-medium ${selectedExecution.status === 'Sucesso' ? 'text-emerald-600' : 'text-red-600'}`}>
                                              {selectedExecution.status === 'Sucesso' ? 'Execução concluída e sincronizada com CRM.' : selectedExecution.errorMessage}
                                           </p>
                                        </div>
                                     </div>
                                  </div>

                                  {/* Diagnosis Grid */}
                                  <div className="grid grid-cols-2 gap-4">
                                     <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col justify-between">
                                        <div>
                                          <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Lead</p>
                                          <p className="text-xs font-black text-slate-800 uppercase tracking-widest">{selectedExecution.leadName}</p>
                                          <p className="text-[10px] text-slate-400 font-medium mb-3">{selectedExecution.leadId}</p>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                          {selectedExecution.leadTags.map((tag, i) => (
                                            <span key={i} className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded-md text-[8px] font-black uppercase">{tag}</span>
                                          ))}
                                        </div>
                                     </div>
                                     <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col justify-between">
                                        <div>
                                          <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Agente & Segmentação</p>
                                          <p className="text-xs font-black text-slate-800 uppercase tracking-widest">{selectedExecution.agentName}</p>
                                          <p className="text-[10px] text-slate-400 font-medium mb-3">{selectedExecution.channel}</p>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                          {selectedExecution.segmentNames.map((seg, i) => (
                                            <span key={i} className="px-1.5 py-0.5 bg-indigo-100 text-indigo-600 rounded-md text-[8px] font-black uppercase">{seg}</span>
                                          ))}
                                        </div>
                                     </div>
                                  </div>

                                  {/* Message History */}
                                  <div className="space-y-4">
                                     <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                        <MessageSquare className="w-3.5 h-3.5 text-indigo-500" /> Fluxo de Mensagens
                                     </h4>
                                     <div className="space-y-3">
                                        <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-[24px] relative">
                                           <div className="absolute top-4 right-4 px-2 py-0.5 bg-white text-indigo-600 rounded text-[8px] font-black uppercase">Recebida</div>
                                           <p className="text-xs font-medium text-indigo-900 leading-relaxed italic">"{selectedExecution.receivedMessage}"</p>
                                        </div>
                                        <div className="p-5 bg-slate-800 text-white rounded-[24px] relative border-l-4 border-indigo-500 shadow-lg">
                                           <div className="absolute top-4 right-4 px-2 py-0.5 bg-white/10 text-white/60 rounded text-[8px] font-black uppercase">Enviada</div>
                                           <p className="text-xs font-medium leading-relaxed">{selectedExecution.sentResponse}</p>
                                        </div>
                                     </div>
                                  </div>

                                  {/* Logic & Tools */}
                                  <div className="space-y-6 pt-4 border-t border-slate-100">
                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                           <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                              <Activity className="w-3.5 h-3.5" /> Decisões
                                           </h5>
                                           <ul className="space-y-2.5">
                                              <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                                 <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Roteamento</span>
                                                 <span className="text-[10px] font-bold text-slate-700">{selectedExecution.routingRuleApplied || 'Padrão do Agente'}</span>
                                              </li>
                                              <li className="flex flex-col gap-1 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                                                 <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Ferramenta</span>
                                                 <span className="text-[10px] font-bold text-slate-700">{selectedExecution.toolCalled || 'Conversa Natural'}</span>
                                              </li>
                                           </ul>
                                        </div>
                                        <div className="space-y-4">
                                           <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Ações CRM
                                           </h5>
                                           <div className="flex flex-wrap gap-1.5">
                                              {selectedExecution.actionsPerformed.length > 0 ? selectedExecution.actionsPerformed.map((action, i) => (
                                                <span key={i} className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-emerald-100">{action}</span>
                                              )) : <span className="text-[10px] text-slate-300 font-medium italic">Nenhuma ação disparada</span>}
                                           </div>
                                        </div>
                                     </div>

                                     <div className="space-y-4">
                                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                           <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> Regras Aplicadas
                                        </h5>
                                        <div className="flex flex-wrap gap-1.5">
                                           {selectedExecution.rulesApplied.map((rule, i) => (
                                             <span key={i} className="px-2 py-1 bg-white border border-slate-200 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">{rule}</span>
                                           ))}
                                        </div>
                                     </div>

                                     <div className="p-5 bg-slate-50 rounded-[32px] border border-slate-100 space-y-3">
                                        <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                           <Cpu className="w-3.5 h-3.5 text-slate-400" /> Prompt & Contexto (Resumo)
                                        </h5>
                                        <p className="text-[11px] text-slate-500 font-medium leading-relaxed italic">
                                           {selectedExecution.promptSummary || 'O sistema utilizou as instruções base do agente configurado.'}
                                        </p>
                                     </div>
                                  </div>
                               </div>
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>

                      {activeAgentTab === 'mcp' && (
                        <div className="max-w-6xl mx-auto space-y-12 pb-20">
                          {/* Modern MCP Header */}
                          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                            <div className="flex items-center gap-6">
                              <div className="w-16 h-16 bg-indigo-600 rounded-[24px] flex items-center justify-center text-white shadow-2xl shadow-indigo-200">
                                <Cpu className="w-8 h-8" />
                              </div>
                              <div>
                                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Memória & MCP</h1>
                                <p className="text-slate-500 font-medium text-lg mt-1 tracking-tight">Potencialize seu agente com o Model Context Protocol.</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 bg-slate-100/50 p-2 rounded-3xl border border-slate-100">
                               <div className="flex -space-x-2">
                                  {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400">?</div>)}
                               </div>
                               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">3 Servidores Ativos</span>
                            </div>
                          </header>

                          {/* Master Toggle */}
                          <div className={`p-10 rounded-[48px] border transition-all duration-500 ${selectedAgent.mcpConfig.isEnabled ? 'bg-indigo-600 border-indigo-500 shadow-2xl shadow-indigo-200' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/40'}`}>
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                                <div className="flex items-center gap-6">
                                   <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all duration-500 ${selectedAgent.mcpConfig.isEnabled ? 'bg-white/10 text-white scale-110' : 'bg-slate-50 text-slate-400'}`}>
                                      <Power className="w-8 h-8" />
                                   </div>
                                   <div>
                                      <h3 className={`text-xl font-black transition-colors ${selectedAgent.mcpConfig.isEnabled ? 'text-white' : 'text-slate-800'}`}>Protocolo de Contexto</h3>
                                      <p className={`font-medium tracking-tight ${selectedAgent.mcpConfig.isEnabled ? 'text-indigo-100' : 'text-slate-400'}`}>Habilite a troca de dados em tempo real com sistemas externos.</p>
                                   </div>
                                </div>
                                <button 
                                  onClick={() => handleUpdateMCPConfig('isEnabled', !selectedAgent.mcpConfig.isEnabled)}
                                  className={`w-20 h-10 rounded-full relative transition-all duration-500 p-1 ${selectedAgent.mcpConfig.isEnabled ? 'bg-emerald-400' : 'bg-slate-200'}`}
                                >
                                  <div className={`w-8 h-8 bg-white rounded-full shadow-lg transition-all duration-500 ${selectedAgent.mcpConfig.isEnabled ? 'translate-x-10' : 'translate-x-0'}`} />
                                </button>
                             </div>
                          </div>

                          {!selectedAgent.mcpConfig.isEnabled ? (
                             <div className="bg-slate-50/50 rounded-[48px] border-2 border-dashed border-slate-200 py-32 text-center group cursor-pointer hover:bg-slate-50 transition-all">
                                <div className="w-24 h-24 bg-white rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                                   <ZapOff className="w-10 h-10 text-slate-200" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-400 tracking-tight">MCP em Espera</h4>
                                <p className="max-w-md mx-auto text-slate-400 font-medium mt-2">Ative o protocolo acima para configurar as fontes de dados e ferramentas externas.</p>
                             </div>
                          ) : (
                             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {/* Configuration */}
                                <section className="space-y-8">
                                   <div className="flex items-center gap-3 px-2">
                                      <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                                         <Server className="w-5 h-5" />
                                      </div>
                                      <h4 className="font-black text-slate-800 tracking-tight uppercase text-xs tracking-[0.1em]">Configuração do Endereço</h4>
                                   </div>

                                   <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 p-10 space-y-8">
                                      <div className="space-y-3">
                                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Label de Identificação</label>
                                         <input 
                                           type="text" 
                                           value={selectedAgent.mcpConfig.serverName}
                                           onChange={(e) => handleUpdateMCPConfig('serverName', e.target.value)}
                                           placeholder="Ex: API de Estoque Principal"
                                           className="w-full h-16 bg-slate-50 border border-slate-100 rounded-3xl px-6 text-sm font-black text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all" 
                                         />
                                      </div>

                                      <div className="space-y-3">
                                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Endpoint MCP</label>
                                         <div className="relative">
                                            <Globe className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                            <input 
                                              type="text" 
                                              value={selectedAgent.mcpConfig.serverUrl}
                                              onChange={(e) => handleUpdateMCPConfig('serverUrl', e.target.value)}
                                              placeholder="https://mcp.dominio.com.br/v1"
                                              className="w-full h-16 bg-slate-50 border border-slate-100 rounded-3xl pl-16 pr-6 text-sm font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all font-mono" 
                                            />
                                         </div>
                                      </div>

                                      <div className="pt-6">
                                         <button 
                                           onClick={() => {
                                             setMcpStatus('connecting');
                                             setTimeout(() => setMcpStatus('success'), 2000);
                                           }}
                                           className="w-full h-16 bg-indigo-600 hover:bg-slate-900 text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3"
                                         >
                                            {mcpStatus === 'connecting' ? (
                                               <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : <RefreshCw className="w-5 h-5" />}
                                            Testar Conectividade
                                         </button>
                                      </div>

                                      <AnimatePresence mode="wait">
                                         {mcpStatus === 'success' && (
                                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center gap-4">
                                               <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100 shrink-0">
                                                  <ShieldCheck className="w-6 h-6" />
                                               </div>
                                               <div>
                                                  <p className="text-xs font-black text-emerald-800 uppercase tracking-widest mb-0.5">Servidor Verificado</p>
                                                  <p className="text-[10px] text-emerald-600 font-medium">Protocolo handshake concluído com sucesso.</p>
                                               </div>
                                            </motion.div>
                                         )}
                                      </AnimatePresence>
                                   </div>
                                </section>

                                {/* Tools List */}
                                <section className="space-y-8">
                                   <div className="flex items-center gap-3 px-2">
                                      <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                                         <Wrench className="w-5 h-5" />
                                      </div>
                                      <h4 className="font-black text-slate-800 tracking-tight uppercase text-xs tracking-[0.1em]">Habilidades Disponíveis</h4>
                                   </div>

                                   <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 p-2 overflow-hidden">
                                      <div className="max-h-[600px] overflow-y-auto no-scrollbar p-6 space-y-4">
                                         {[
                                           { id: 'google_search', label: 'Search Engine', desc: 'Pesquisa expandida via Google.' },
                                           { id: 'crm_read', label: 'ERP Deep Access', desc: 'Dados relacionais e faturamento.' },
                                           { id: 'docs_extract', label: 'OCR & Analysis', desc: 'Leitura de documentos anexados.' },
                                           { id: 'stock_check', label: 'Inventory Local', desc: 'Verificação física de produtos.' },
                                         ].map((tool) => (
                                            <div 
                                              key={tool.id}
                                              onClick={() => {
                                                const current = selectedAgent.mcpConfig.allowedTools;
                                                const next = current.includes(tool.id) ? current.filter(id => id !== tool.id) : [...current, tool.id];
                                                handleUpdateMCPConfig('allowedTools', next);
                                              }}
                                              className={`p-6 rounded-[32px] border transition-all cursor-pointer group relative overflow-hidden ${
                                                selectedAgent.mcpConfig.allowedTools.includes(tool.id) ? 'bg-indigo-600 border-indigo-500 shadow-xl shadow-indigo-100 text-white' : 'bg-slate-50 border-slate-50 hover:bg-white hover:border-slate-100 text-slate-800'
                                              }`}
                                            >
                                               <div className="flex items-center justify-between relative z-10">
                                                  <div className="flex items-center gap-4">
                                                     <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${
                                                       selectedAgent.mcpConfig.allowedTools.includes(tool.id) ? 'bg-white/20 text-white' : 'bg-white text-indigo-500 border border-slate-100'
                                                     }`}>
                                                        <Cpu className="w-6 h-6" />
                                                     </div>
                                                     <div>
                                                        <h5 className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-0.5">{tool.label}</h5>
                                                        <p className="text-sm font-black tracking-tight">{tool.desc}</p>
                                                     </div>
                                                  </div>
                                                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 transition-all ${
                                                    selectedAgent.mcpConfig.allowedTools.includes(tool.id) ? 'bg-emerald-400 border-emerald-400' : 'bg-white border-slate-200'
                                                  }`}>
                                                     {selectedAgent.mcpConfig.allowedTools.includes(tool.id) && <Check className="w-4 h-4 text-white" />}
                                                  </div>
                                               </div>
                                               {selectedAgent.mcpConfig.allowedTools.includes(tool.id) && (
                                                  <motion.div layoutId={`mcp-glow-${tool.id}`} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-50" />
                                               )}
                                            </div>
                                         ))}
                                      </div>
                                   </div>
                                </section>
                             </div>
                          )}
                         </div>
                       )}

                       {activeAgentTab !== 'visao_geral' && activeAgentTab !== 'publico_alvo' && activeAgentTab !== 'prompt' && activeAgentTab !== 'regras' && activeAgentTab !== 'etapas' && activeAgentTab !== 'faq' && activeAgentTab !== 'documentos' && activeAgentTab !== 'ferramentas' && activeAgentTab !== 'acoes_crm' && activeAgentTab !== 'direcionamento_humano' && activeAgentTab !== 'follow_up' && activeAgentTab !== 'agenda' && activeAgentTab !== 'kanban' && activeAgentTab !== 'atribuicao' && activeAgentTab !== 'mensagens' && activeAgentTab !== 'mcp' && (
                        <div className="max-w-4xl mx-auto py-20 text-center">
                          <div className="w-24 h-24 bg-white rounded-[40px] flex items-center justify-center mx-auto mb-6 shadow-xl border border-slate-50">
                             {(() => {
                               const Icon = agentTabs.find(t => t.id === activeAgentTab)?.icon || AlertCircle;
                               return <Icon className="w-10 h-10 text-indigo-300" />;
                             })()}
                          </div>
                          <h3 className="text-2xl font-black text-slate-800 mb-2">
                            {agentTabs.find(t => t.id === activeAgentTab)?.label}
                          </h3>
                          <p className="text-slate-400 font-medium max-w-sm mx-auto">
                            Esta seção permite configurar {agentTabs.find(t => t.id === activeAgentTab)?.label.toLowerCase()} do seu agente de forma granular.
                          </p>
                          <div className="mt-8 bg-white/50 border border-dashed border-slate-200 rounded-[32px] p-12">
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Interface em desenvolvimento local</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {activeTab === 'segmentação' && (
              <motion.div 
                key="segmentação"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-10 space-y-10"
              >
                {/* Header Segmentações */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
                  <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">Segmentações Globais</h1>
                    <p className="text-slate-500 font-medium mt-1">Crie públicos inteligentes reutilizáveis por todos os seus agentes.</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative w-64">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all" 
                        placeholder="Buscar segmentação..." 
                      />
                    </div>
                    <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
                      <Plus className="w-5 h-5" /> Nova Segmentação
                    </button>
                  </div>
                </div>

                {/* Lista de Segmentações */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {segmentations.map(seg => (
                    <div key={seg.id} className="bg-white border border-slate-100 rounded-[40px] p-8 shadow-xl shadow-slate-100/50 hover:shadow-indigo-100/30 transition-all group relative overflow-hidden flex flex-col">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${seg.status === 'Ativa' ? 'bg-emerald-50 text-emerald-500' : 'bg-slate-50 text-slate-400'}`}>
                            <Users className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-black text-slate-800">{seg.name}</h3>
                            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${seg.status === 'Ativa' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                              {seg.status}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button className="p-2 text-slate-300 hover:text-slate-500 transition-all"><Settings className="w-4 h-4"/></button>
                          <button className="p-2 text-slate-300 hover:text-rose-500 transition-all"><Trash2 className="w-4 h-4"/></button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-500 font-medium mb-6 line-clamp-2 min-h-[40px]">
                        {seg.description}
                      </p>

                      <div className="bg-slate-50 rounded-3xl p-5 mb-8 flex-1 space-y-4">
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <span>Filtros Ativos</span>
                          <Filter className="w-3 h-3" />
                        </div>
                        <div className="space-y-2">
                          {seg.conditions.map((cond, i) => (
                            <div key={i} className="flex flex-col gap-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[9px] font-bold text-slate-400 uppercase">{cond.field}</span>
                                <span className="text-[9px] font-black text-indigo-500 px-1.5 py-0.5 bg-indigo-50 rounded-md uppercase">{cond.operator.replace('_', ' ')}</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {Array.isArray(cond.value) ? cond.value.map(v => (
                                  <span key={v} className="bg-white px-2 py-0.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600">{v}</span>
                                )) : (
                                  <span className="bg-white px-2 py-0.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600">
                                    {typeof cond.value === 'boolean' ? (cond.value ? 'Sim' : 'Não') : cond.value}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-slate-300 uppercase">Leads Encontrados</span>
                          <span className="text-lg font-black text-slate-800">{seg.leadsCount}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[9px] font-black text-slate-300 uppercase">Criada em</span>
                          <span className="text-[10px] font-bold text-slate-500">{seg.createdAt}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Card de Adicionar */}
                  <button className="bg-slate-50 border-4 border-dashed border-slate-100 rounded-[40px] p-8 flex flex-col items-center justify-center gap-4 text-slate-300 hover:border-indigo-100 hover:text-indigo-400 hover:bg-indigo-50/50 transition-all group min-h-[400px]">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <Plus className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <span className="font-black text-sm uppercase tracking-widest block">Nova Segmentação</span>
                      <span className="text-[10px] font-medium opacity-60 mt-1">Combine múltiplos filtros inteligentes</span>
                    </div>
                  </button>
                </div>

                {/* Guia de Filtros Disponíveis */}
                <div className="bg-indigo-900 rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-400/10 blur-[130px] rounded-full translate-x-1/2 -translate-y-1/2" />
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                      <h3 className="text-3xl font-black mb-4">Poder de Filtragem Ilimitado</h3>
                      <p className="text-indigo-100 text-sm leading-relaxed font-medium opacity-80">
                        Nossa IA pode segmentar sua base de dados utilizando qualquer parâmetro do seu CRM, desde tags comportamentais até ausência de interação humana.
                      </p>
                      <div className="grid grid-cols-2 gap-4 mt-8">
                        {[
                          { icon: Tag, label: 'Tags Comportamentais' },
                          { icon: LayoutGrid, label: 'Etapas de Funil' },
                          { icon: History, label: 'Inatividade' },
                          { icon: Calendar, label: 'Agendamentos' },
                          { icon: Target, label: 'Pipeline & Origem' },
                          { icon: FileText, label: 'Status de Venda' }
                        ].map((item, i) => (
                           <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
                             <item.icon className="w-4 h-4 text-sky-400" />
                             <span className="text-xs font-bold">{item.label}</span>
                           </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-[32px] p-8 border border-white/20">
                      <h4 className="font-black text-lg mb-6">Exemplo: Leads VIPs Ociosos</h4>
                      <div className="space-y-4">
                        {[
                          { field: 'Tag', value: 'VIP', op: 'Contém Todas' },
                          { field: 'Status', value: 'Sem Atividade', op: 'Igual a' },
                          { field: 'Kanban', value: 'Negociação', op: 'Diferente de' }
                        ].map((f, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-indigo-950/50 rounded-xl border border-white/5">
                            <span className="text-[10px] font-black uppercase opacity-50">{f.field}</span>
                            <span className="text-[10px] font-bold text-sky-400">{f.op}</span>
                            <span className="text-[10px] font-black">{f.value}</span>
                          </div>
                        ))}
                        <button className="w-full bg-sky-400 text-indigo-900 py-3 rounded-xl font-black text-xs uppercase tracking-widest mt-4">Simular Segmentação</button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'roteamento' && (
              <motion.div 
                key="roteamento"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-10 space-y-10"
              >
                {/* Header Roteamento */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
                  <div>
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">Roteamento de IA</h1>
                    <p className="text-slate-500 font-medium mt-1">Defina como os leads são distribuídos entre seus agentes inteligentes.</p>
                  </div>
                  <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
                    <Plus className="w-5 h-5" /> Nova Regra
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  {/* Lista de Regras */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between px-4 mb-2">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Fluxo de Decisão (Prioritário)</span>
                       <span className="text-[10px] font-bold text-indigo-500">Arraste para reordenar</span>
                    </div>
                    {routingRules.sort((a,b)=>a.priority-b.priority).map((rule, index) => (
                      <div key={rule.id} className="group relative">
                        <div className="bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm hover:shadow-xl hover:shadow-indigo-100/30 transition-all flex items-center gap-6 group-hover:border-indigo-200">
                          <div className="cursor-grab active:cursor-grabbing text-slate-200 group-hover:text-slate-400 transition-colors">
                            <GripVertical className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                               <span className="w-6 h-6 bg-slate-900 text-white text-[10px] font-black rounded-lg flex items-center justify-center">0{index + 1}</span>
                               <h4 className="font-black text-slate-800 text-sm tracking-tight">{rule.name}</h4>
                               <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase ${rule.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                 {rule.status}
                               </span>
                            </div>
                            
                            <div className="grid grid-cols-7 gap-4 items-center">
                              <div className="col-span-3">
                                <span className="text-[9px] font-black text-slate-300 uppercase block mb-1">Se corresponder a</span>
                                <div className="bg-slate-50 border border-slate-100 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2">
                                  <Users className="w-3.5 h-3.5 text-indigo-400" />
                                  {segmentations.find(s => s.id === rule.conditionId)?.name || 'Condição Personalizada'}
                                </div>
                              </div>
                              <div className="col-span-1 flex justify-center">
                                <ArrowRight className="w-5 h-5 text-slate-200" />
                              </div>
                              <div className="col-span-3">
                                <span className="text-[9px] font-black text-slate-300 uppercase block mb-1">Direcionar para</span>
                                <div className="bg-indigo-50 border border-indigo-100 px-3 py-2 rounded-xl text-xs font-bold text-indigo-700 flex items-center gap-2">
                                  <Bot className="w-3.5 h-3.5" />
                                  {agents.find(a => a.id === rule.agentId)?.name || 'Agente Genérico'}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100">
                              <Settings className="w-4 h-4" />
                            </button>
                            <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-rose-50 hover:text-rose-600 transition-all border border-transparent hover:border-rose-100">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button className="w-full py-8 border-4 border-dashed border-slate-50 rounded-[32px] flex flex-col items-center justify-center gap-3 text-slate-300 hover:border-indigo-100 hover:text-indigo-500 hover:bg-indigo-50/30 transition-all group">
                       <Plus className="w-8 h-8 group-hover:scale-110 transition-transform" />
                       <span className="text-[10px] font-black uppercase tracking-[0.2em]">Adicionar Nova Regra de Decisão</span>
                    </button>
                  </div>

                  {/* Fallback & Configs */}
                  <div className="space-y-8">
                     <section className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50">
                        <h4 className="font-black text-slate-800 text-sm uppercase mb-6 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-500" /> Fallback do Sistema
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mb-6 leading-relaxed">
                          O que deve acontecer se o lead não corresponder a nenhuma das regras de roteamento acima?
                        </p>
                        
                        <div className="space-y-3">
                          {[
                            { id: 'default_agent', label: 'Usar Agente Padrão', desc: 'Atendimento Inicial' },
                            { id: 'transfer_human', label: 'Transferir Humano', desc: 'Fila de Transbordo' },
                            { id: 'no_response', label: 'Não Responder', desc: 'Ignorar interação' }
                          ].map(action => (
                            <button 
                              key={action.id}
                              onClick={() => setFallbackAction(action.id as FallbackAction)}
                              className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${fallbackAction === action.id ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-50 hover:border-slate-100'}`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[10px] font-black uppercase ${fallbackAction === action.id ? 'text-indigo-600' : 'text-slate-400'}`}>{action.label}</span>
                                {fallbackAction === action.id && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                              </div>
                              <span className="text-xs font-bold text-slate-700">{action.desc}</span>
                            </button>
                          ))}
                        </div>

                        {fallbackAction === 'default_agent' && (
                          <div className="mt-6 pt-6 border-t border-slate-50">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Agente de Fallback</label>
                             <select className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl text-xs font-bold focus:outline-none">
                                {agents.map(a => <option key={a.id}>{a.name}</option>)}
                             </select>
                          </div>
                        )}
                     </section>

                     <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full" />
                        <h5 className="font-black text-xs uppercase tracking-widest text-indigo-400 mb-4">Informação</h5>
                        <p className="text-[11px] font-medium leading-relaxed opacity-80">
                          As regras são processadas de cima para baixo. A primeira regra que o lead satisfizer será a executada.
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-sky-400 text-[10px] font-black cursor-pointer hover:text-sky-300">
                          Ver documentação técnica <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'teste' && (
              <motion.div 
                key="teste"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-full"
              >
                {/* Seletor de Leads para Teste */}
                <div className="w-96 border-r border-slate-100 p-8 space-y-10 overflow-y-auto">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Selecione um Lead Mock</h4>
                    <div className="space-y-4">
                      {leads.map(l => (
                        <button 
                          key={l.id} 
                          onClick={() => setSelectedTestLead(l)}
                          className={`w-full p-5 rounded-[28px] border text-left transition-all ${selectedTestLead.id === l.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 border-indigo-700' : 'bg-white border-slate-100 hover:border-indigo-200 text-slate-800'}`}
                        >
                          <p className="font-bold mb-3">{l.name}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {l.tags.map(t => (
                              <span key={t} className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase ${selectedTestLead.id === l.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold opacity-70">
                            <LayoutGrid className="w-3 h-3" /> {l.kanbanStep}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-[32px] p-6 border border-slate-100 space-y-6">
                    <h4 className="text-xs font-black text-indigo-500 uppercase tracking-tighter flex items-center gap-2">
                       <Target className="w-4 h-4" /> Diagnóstico de Roteamento
                    </h4>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Agente Escolhido</span>
                        <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-lg text-[10px] font-black">{routedAgent.agent?.name}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Regra Aplicada</span>
                        <span className="text-xs font-bold text-slate-600">Prioridade {routedAgent.rule?.priority}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Ações que seriam enviadas</span>
                        <div className="flex flex-wrap gap-2">
                           {routedAgent.agent?.permissions.filter(p=>p.enabled).map(p => (
                             <span key={p.action} className="bg-white border border-slate-200 px-2 py-1 rounded-xl text-[9px] font-bold text-slate-500 shadow-sm">{getPermissionLabel(p.action)}</span>
                           ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulador de Chat */}
                <div className="flex-1 p-10 bg-slate-50/30 flex flex-col items-center">
                  <div className="w-full max-w-2xl h-full flex flex-col bg-white border border-slate-100 rounded-[40px] shadow-2xl overflow-hidden shadow-indigo-100/30">
                    <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <img src={routedAgent.agent?.avatar} className="w-12 h-12 rounded-2xl border border-slate-100 shadow-sm" />
                         <div>
                           <p className="font-black text-slate-800">{routedAgent.agent?.name}</p>
                           <p className="text-[10px] text-emerald-500 font-black uppercase flex items-center gap-1"><Circle className="w-2 h-2 fill-emerald-500" /> Ativo: {selectedTestLead.name}</p>
                         </div>
                       </div>
                       <button className="text-rose-500 font-black text-[10px] uppercase tracking-widest px-4 py-2 hover:bg-rose-50 rounded-xl transition-all" onClick={() => setTestMessages([{role: 'agent', text: 'Simulação reiniciada.'}])}>Limpar Histórico</button>
                    </div>

                    <div className="flex-1 p-8 overflow-y-auto space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-80 backdrop-blur-sm">
                      {testMessages.map((msg, i) => (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-5 rounded-[32px] shadow-lg border-2 ${msg.role === 'user' ? 'bg-indigo-600 text-white border-indigo-700/50 rounded-tr-none' : 'bg-white text-slate-700 border-slate-50 rounded-tl-none'}`}>
                            <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="p-6 border-t border-slate-50">
                      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-2 flex items-center gap-2 group ring-4 ring-transparent focus-within:ring-indigo-100 transition-all">
                        <button className="p-3 text-slate-400 hover:text-indigo-600 transition-all"><Paperclip className="w-6 h-6" /></button>
                        <input 
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          className="flex-1 bg-transparent border-none text-sm font-medium focus:outline-none p-2 text-slate-700" 
                          placeholder="Digite aqui para simular a resposta do lead..." 
                        />
                        <button 
                          onClick={handleSendMessage}
                          className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'biblioteca' && (
              <motion.div 
                key="biblioteca"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col h-full overflow-hidden"
              >
                {/* Library Navigation */}
                <div className="bg-white border-b border-slate-100 px-10 py-4 shrink-0 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
                  <div className="flex items-center gap-4 min-w-max">
                    {[
                      { id: 'templates', label: 'Templates de Agentes', icon: Layers },
                      { id: 'tools', label: 'Ferramentas (Tools)', icon: Wrench },
                      { id: 'docs', label: 'Documentos Base', icon: FileText },
                      { id: 'messages', label: 'Templates de Mensagens', icon: MessageSquare },
                      { id: 'faq', label: 'Categorias FAQ', icon: HelpCircle },
                      { id: 'segments', label: 'Segmentações Globais', icon: Filter },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setLibrarySubTab(tab.id as any)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shrink-0 ${
                          librarySubTab === tab.id 
                            ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' 
                            : 'text-slate-400 hover:text-indigo-500 hover:bg-indigo-50/50'
                        }`}
                      >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  
                  <div className="relative w-72 shrink-0 hidden lg:block">
                    <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Pesquisar na biblioteca..."
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-2.5 pl-12 pr-4 text-xs font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                  </div>
                </div>

                {/* Library Content */}
                <div className="flex-1 overflow-y-auto p-10 bg-slate-100/30">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={librarySubTab}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                      className="max-w-7xl mx-auto space-y-10 pb-20"
                    >
                      {librarySubTab === 'templates' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          {mockAgentTemplates.length > 0 ? mockAgentTemplates.map((template) => (
                            <div key={template.id} className="bg-white rounded-[48px] border border-slate-100 p-10 shadow-2xl shadow-slate-200/40 flex flex-col relative overflow-hidden group hover:shadow-indigo-200/20 transition-all">
                              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-full translate-x-24 -translate-y-24 group-hover:bg-indigo-100/40 transition-colors" />
                              <div className="flex items-start justify-between mb-8 relative z-10">
                                <div className="flex items-center gap-6">
                                  <div className="w-16 h-16 bg-indigo-600 rounded-[22px] flex items-center justify-center text-white shadow-2xl shadow-indigo-200 group-hover:rotate-3 transition-transform">
                                    <Rocket className="w-8 h-8" />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-black uppercase text-indigo-500 tracking-[0.2em]">{template.type}</span>
                                      <span className="w-1 h-1 rounded-full bg-slate-200" />
                                      <span className="text-[9px] font-bold text-slate-400">v1.2.0</span>
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight mt-1">{template.name}</h3>
                                  </div>
                                </div>
                              </div>
                              
                              <p className="text-sm text-slate-500 font-medium mb-12 leading-relaxed flex-1 relative z-10">
                                {template.description}
                              </p>
                              
                              <div className="bg-slate-50/50 rounded-[32px] p-6 space-y-6 mb-10 border border-slate-100 relative z-10">
                                <div>
                                  <div className="flex items-center gap-2 mb-3">
                                    <Target className="w-3.5 h-3.5 text-slate-400" />
                                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Ideal para</span>
                                  </div>
                                  <p className="text-[11px] font-bold text-slate-700 leading-relaxed pl-5.5 border-l-2 border-indigo-200">
                                    {template.indicatedFor}
                                  </p>
                                </div>

                                <div className="grid grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                                  <div>
                                    <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest block mb-2">Segmentações</span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {template.suggestedSegments.map(s => (
                                        <span key={s} className="px-2 py-0.5 bg-white text-indigo-600 rounded-lg text-[8px] font-black uppercase border border-slate-100 shadow-sm">{s}</span>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest block mb-2">Capabilities</span>
                                    <div className="flex flex-wrap gap-1.5">
                                      {template.suggestedTools.map(t => (
                                        <span key={t} className="px-2 py-0.5 bg-white text-emerald-600 rounded-lg text-[8px] font-black uppercase border border-slate-100 shadow-sm">{t}</span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <button className="w-full h-16 bg-slate-900 hover:bg-indigo-600 text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 relative z-10 active:scale-95">
                                <Zap className="w-4 h-4 fill-current" /> Importar Blueprint
                              </button>
                            </div>
                          )) : (
                            <div className="col-span-full py-40 text-center">
                               <div className="w-24 h-24 bg-white rounded-[40px] border border-slate-100 flex items-center justify-center mx-auto mb-8 shadow-sm">
                                  <Layers className="w-10 h-10 text-slate-200" />
                               </div>
                               <h3 className="text-2xl font-black text-slate-800 tracking-tight">Biblioteca Vazia</h3>
                               <p className="text-slate-400 font-medium max-w-sm mx-auto mt-2">Nenhum template disponível neste setor.</p>
                            </div>
                          )}
                        </div>
                      )}

                      {librarySubTab === 'tools' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {mockGlobalTools.map((tool) => (
                            <div key={tool.id} className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-indigo-200/30 transition-all group relative overflow-hidden flex flex-col">
                              <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform">
                                  <Cpu className="w-7 h-7" />
                                </div>
                                <div>
                                  <span className="text-[9px] font-black text-indigo-500 uppercase tracking-[0.2em]">Capability • {tool.category}</span>
                                  <h4 className="text-xl font-black text-slate-800 tracking-tight">{tool.name}</h4>
                                </div>
                              </div>
                              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-10 flex-1">{tool.description}</p>
                              
                              <div className="space-y-6">
                                <div className="flex flex-wrap gap-1.5">
                                  {tool.requiredFields.map(f => (
                                    <span key={f} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest border border-slate-100">arg:{f}</span>
                                  ))}
                                </div>
                                <button className="w-full h-14 bg-slate-50 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.15em] border border-slate-100 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all">Configurar & Ativar</button>
                              </div>
                            </div>
                          ))}
                          <button className="h-full min-h-[300px] border-4 border-dashed border-slate-100 rounded-[48px] p-10 flex flex-col items-center justify-center gap-4 text-slate-300 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all group">
                            <Plus className="w-12 h-12 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-black uppercase tracking-[0.2em]">Criar Nova Tool</span>
                          </button>
                        </div>
                      )}

                      {librarySubTab === 'docs' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {mockGlobalDocs.map((doc) => (
                            <div key={doc.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-sky-100/50 transition-all group overflow-hidden relative">
                              <div className="flex items-center gap-5 mb-6">
                                <div className="w-16 h-16 bg-sky-50 text-sky-600 rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform">
                                  <FileText className="w-8 h-8" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-base font-black text-slate-800 truncate mb-0.5">{doc.name}</h4>
                                  <div className="flex items-center gap-2">
                                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[8px] font-black text-slate-500 uppercase">{doc.type}</span>
                                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{doc.size}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-xl shadow-sm ${doc.status === 'Ativo' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                  {doc.status}
                                </span>
                                <div className="flex items-center -space-x-2">
                                   {[1,2,3].map(i => (
                                     <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-black text-white overflow-hidden">
                                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                                     </div>
                                   ))}
                                </div>
                              </div>
                            </div>
                          ))}
                          <button className="h-full min-h-[160px] border-4 border-dashed border-slate-100 rounded-[40px] flex flex-col items-center justify-center gap-3 text-slate-300 hover:border-sky-100 hover:bg-sky-50/20 transition-all">
                            <Upload className="w-8 h-8" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Share PDF Base</span>
                          </button>
                        </div>
                      )}

                      {librarySubTab === 'messages' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {mockMessageTemplates.map((msg) => (
                            <div key={msg.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-100/30 transition-all flex flex-col">
                              <div className="flex items-center justify-between mb-6">
                                <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-xl">{msg.category}</span>
                                <div className="w-8 h-8 bg-slate-50 rounded-xl flex items-center justify-center">
                                  <MessageSquare className="w-4 h-4 text-slate-300" />
                                </div>
                              </div>
                              <h4 className="text-base font-black text-slate-800 mb-6">{msg.name}</h4>
                              <div className="p-6 bg-slate-50/80 border border-slate-100 rounded-3xl flex-1 relative group overflow-hidden">
                                <p className="text-xs text-slate-600 font-medium italic leading-relaxed line-clamp-6 relative z-10">"{msg.content}"</p>
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-50/80 via-transparent to-transparent z-0" />
                                <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                   <Copy className="w-4 h-4 text-indigo-500" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button className="h-full min-h-[200px] border-4 border-dashed border-slate-100 rounded-[40px] p-8 flex flex-col items-center justify-center gap-3 text-slate-300 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all">
                            <Plus className="w-8 h-8" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Template de Resposta</span>
                          </button>
                        </div>
                      )}

                      {librarySubTab === 'faq' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {mockFAQCategories.map((cat) => (
                            <div key={cat} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-amber-100/50 transition-all group cursor-pointer relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50/50 rounded-full translate-x-12 -translate-y-12 group-hover:bg-amber-100/40 transition-colors" />
                              <div className="flex items-center gap-5 relative z-10">
                                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                                  <HelpCircle className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="text-lg font-black text-slate-800 tracking-tight">{cat}</h4>
                                  <div className="flex items-center gap-2 mt-1">
                                     <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        {Math.floor(Math.random() * 20) + 5} Perguntas Ativas
                                     </span>
                                  </div>
                                </div>
                              </div>
                              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                                 <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Sincronizado via Hub</span>
                                 <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                              </div>
                            </div>
                          ))}
                          <button className="h-full min-h-[160px] border-4 border-dashed border-slate-100 rounded-[40px] flex flex-col items-center justify-center gap-3 text-slate-300 hover:border-amber-100 hover:bg-amber-50/20 transition-all">
                            <Plus className="w-8 h-8" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Nova Categoria de FAQ</span>
                          </button>
                        </div>
                      )}

                      {librarySubTab === 'segments' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {mockSegmentations.map((seg) => (
                            <div key={seg.id} className="bg-white p-8 rounded-[48px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-200/30 transition-all group overflow-hidden relative">
                              <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform">
                                    <Filter className="w-5 h-5" />
                                  </div>
                                  <div>
                                    <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">Segmentação Global</span>
                                    <h4 className="text-base font-black text-slate-800 tracking-tight">{seg.name}</h4>
                                  </div>
                                </div>
                                <div className="bg-slate-900 text-white rounded-xl px-3 py-1 flex flex-col items-center shadow-lg">
                                  <span className="text-[14px] font-black leading-none">{seg.leadsCount}</span>
                                  <span className="text-[7px] font-black uppercase tracking-[0.1em] opacity-60">Leads</span>
                                </div>
                              </div>
                              <p className="text-xs text-slate-400 font-medium mb-8 leading-relaxed line-clamp-2">{seg.description}</p>
                              
                              <div className="space-y-3 mb-8">
                                <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest block">Lógica de Filtro</span>
                                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
                                  {seg.conditions.map((c, i) => (
                                    <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 font-mono">
                                      <span className="text-indigo-500">{c.field}</span>
                                      <span className="text-slate-300 uppercase text-[8px]">{c.operator}</span>
                                      <span className="text-emerald-500">[{Array.isArray(c.value) ? c.value.join(', ') : c.value}]</span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <button className="w-full h-12 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 shadow-sm transition-all">
                                Ver Leads Filtrados
                              </button>
                            </div>
                          ))}
                          <button className="h-full min-h-[300px] border-4 border-dashed border-slate-100 rounded-[48px] flex flex-col items-center justify-center gap-4 text-slate-300 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all group">
                            <Plus className="w-10 h-10 group-hover:scale-110 transition-transform" />
                            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Criar Segmentação</span>
                          </button>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* Modal: Prompt Final Consolidado */}
      <AnimatePresence>
        {showPromptModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-4xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                    <ScrollText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">Prompt Consolidado</h3>
                    <p className="text-slate-400 text-sm font-medium">Esta é a visão final que será enviada para a Engine de IA.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPromptModal(false)}
                  className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-all"
                >
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-10 bg-slate-50/30">
                <div className="bg-white rounded-[40px] border border-slate-200 p-10 font-mono text-sm text-slate-600 leading-relaxed shadow-inner">
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1"># Persona</span>
                      <p>{selectedAgent.promptConfig.persona}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1"># Objetivo</span>
                      <p>{selectedAgent.promptConfig.objective}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1"># Contexto</span>
                      <p>{selectedAgent.promptConfig.companyContext}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1"># Tom de Voz</span>
                      <p>{selectedAgent.promptConfig.tone}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest block mb-1"># Instruções (Do's)</span>
                      <ul className="list-disc pl-5 mt-2 space-y-1">
                        {selectedAgent.promptConfig.doList.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest block mb-1"># Restrições (Don'ts)</span>
                      <ul className="list-disc pl-5 mt-2 space-y-1">
                        {selectedAgent.promptConfig.dontList.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                       <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1"># Segurança</span>
                          <p>{selectedAgent.promptConfig.securityRules}</p>
                       </div>
                       <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1"># Fallback</span>
                          <p>{selectedAgent.promptConfig.fallbackPhrase}</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-white border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Sintaxe validada pela Engine</span>
                </div>
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-slate-50 text-slate-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center gap-2">
                    <History className="w-4 h-4" /> Ver Histórico
                  </button>
                  <button className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> Aprovar e Salvar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: Criar / Editar Regra */}
      <AnimatePresence>
        {showRuleModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                   </div>
                   <h3 className="text-xl font-black text-slate-800">{editingRule ? 'Editar Regra' : 'Nova Diretriz'}</h3>
                </div>
                <button onClick={() => setShowRuleModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Título da Regra</label>
                    <input 
                      value={newRule.title} 
                      onChange={(e) => setNewRule({ ...newRule, title: e.target.value })}
                      placeholder="Ex: Não oferecer descontos" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Descrição Detalhada</label>
                    <textarea 
                      value={newRule.description} 
                      onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                      placeholder="Explique o que a IA deve ou não fazer..." 
                      rows={3} 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all resize-none" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tipo</label>
                      <select 
                        value={newRule.type} 
                        onChange={(e) => setNewRule({ ...newRule, type: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['Segurança', 'Atendimento', 'Comercial', 'Linguagem', 'Escopo'].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Prioridade</label>
                      <select 
                        value={newRule.priority} 
                        onChange={(e) => setNewRule({ ...newRule, priority: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['Alta', 'Média', 'Baixa'].map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Mensagem de Fallback (Opcional)</label>
                    <input 
                      value={newRule.fallbackMessage} 
                      onChange={(e) => setNewRule({ ...newRule, fallbackMessage: e.target.value })}
                      placeholder="Frase usada quando a regra for acionada" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowRuleModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveRule}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingRule ? 'Salvar Edição' : 'Criar Regra'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Modal: Criar / Editar Etapa */}
      <AnimatePresence>
        {showStepModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center">
                      <ArrowUpRight className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-slate-800">{editingStep ? 'Editar Etapa' : 'Nova Etapa do Fluxo'}</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Configuração de jornada conversacional</p>
                   </div>
                </div>
                <button onClick={() => setShowStepModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Nome da Etapa</label>
                      <input 
                        value={newStep.name} 
                        onChange={(e) => setNewStep({ ...newStep, name: e.target.value })}
                        placeholder="Ex: Qualificação" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Objetivo</label>
                      <input 
                        value={newStep.objective} 
                        onChange={(e) => setNewStep({ ...newStep, objective: e.target.value })}
                        placeholder="O que quer alcançar aqui?" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                     <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Condição de Avanço</label>
                      <input 
                        value={newStep.advanceCondition} 
                        onChange={(e) => setNewStep({ ...newStep, advanceCondition: e.target.value })}
                        placeholder="Gatilho para ir para próxima" 
                        className="w-full bg-sky-50 border border-sky-100 rounded-2xl p-4 text-sm font-bold text-sky-700 placeholder:text-sky-300 focus:ring-4 focus:ring-sky-100 focus:outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Etapa Kanban (Destino)</label>
                      <select 
                        value={newStep.kanbanStage} 
                        onChange={(e) => setNewStep({ ...newStep, kanbanStage: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         <option value="">Nenhuma (Não mover)</option>
                         <option>Lead</option>
                         <option>Qualificação</option>
                         <option>Agendamento</option>
                         <option>Negociação</option>
                         <option>Fechamento</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Mensagem Guia (Instrução para IA)</label>
                    <textarea 
                      value={newStep.guideMessage} 
                      onChange={(e) => setNewStep({ ...newStep, guideMessage: e.target.value })}
                      placeholder="Instrua a IA sobre como agir nesta etapa específica..." 
                      rows={3} 
                      className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all resize-none" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Pergunta Principal</label>
                    <input 
                      value={newStep.mainQuestion} 
                      onChange={(e) => setNewStep({ ...newStep, mainQuestion: e.target.value })}
                      placeholder="A pergunta que define esta etapa" 
                      className="w-full bg-white border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-indigo-500 focus:outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Ação ao Concluir</label>
                    <input 
                      value={newStep.conclusionAction} 
                      onChange={(e) => setNewStep({ ...newStep, conclusionAction: e.target.value })}
                      placeholder="Execução automática" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                    />
                  </div>
                   <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tags que serão adicionadas</label>
                    <input 
                      placeholder="Separadas por vírgula" 
                      onChange={(e) => setNewStep({ ...newStep, tagsToAdd: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowStepModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveStep}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-[20px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingStep ? 'Salvar Alterações' : 'Confirmar Etapa'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: Criar / Editar FAQ */}
      <AnimatePresence>
        {showFAQModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-slate-800">{editingFAQ ? 'Editar FAQ' : 'Novo Conhecimento'}</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Configure o cérebro do agente</p>
                   </div>
                </div>
                <button onClick={() => setShowFAQModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Pergunta Principal</label>
                    <input 
                      value={newFAQ.question} 
                      onChange={(e) => setNewFAQ({ ...newFAQ, question: e.target.value })}
                      placeholder="Ex: Como funciona a entrega?" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Variações da Pergunta (Separadas por vírgula)</label>
                    <input 
                      value={newFAQ.variations?.join(', ')} 
                      onChange={(e) => setNewFAQ({ ...newFAQ, variations: e.target.value.split(',').map(v => v.trim()).filter(Boolean) })}
                      placeholder="Ex: Prazo de entrega, Quanto tempo demora?, Quando chega?" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Resposta Oficial (Directiva para IA)</label>
                    <textarea 
                      value={newFAQ.answer} 
                      onChange={(e) => setNewFAQ({ ...newFAQ, answer: e.target.value })}
                      placeholder="Escreva a resposta que o agente deve dar..." 
                      rows={5} 
                      className="w-full bg-slate-50 border border-slate-200 rounded-3xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all resize-none" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Categoria</label>
                      <select 
                        value={newFAQ.category} 
                        onChange={(e) => setNewFAQ({ ...newFAQ, category: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['Comercial', 'Suporte', 'Preços', 'Documentos', 'Agenda', 'Políticas', 'Kanban'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Prioridade</label>
                      <select 
                        value={newFAQ.priority} 
                        onChange={(e) => setNewFAQ({ ...newFAQ, priority: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['Alta', 'Média', 'Baixa'].map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tags (Separadas por vírgula)</label>
                    <input 
                      value={newFAQ.tags?.join(', ')} 
                      onChange={(e) => setNewFAQ({ ...newFAQ, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                      placeholder="Ex: entrega, logistica, prazo" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowFAQModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveFAQ}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingFAQ ? 'Salvar FAQ' : 'Adicionar à Base'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: Adicionar / Editar Documento */}
      <AnimatePresence>
        {showDocModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-slate-800">{editingDoc ? 'Editar Documento' : 'Novo Ativo'}</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Gestão de arquivos de conhecimento</p>
                   </div>
                </div>
                <button onClick={() => setShowDocModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Nome do Documento</label>
                    <input 
                      value={newDoc.name} 
                      onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                      placeholder="Ex: Tabela de Preços 2026" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Tipo</label>
                      <select 
                        value={newDoc.type} 
                        onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['PDF', 'DOCX', 'Imagem', 'Planilha', 'Link', 'Texto'].map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Categoria</label>
                      <input 
                        value={newDoc.category} 
                        onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value })}
                        placeholder="Ex: Comercial" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1 block">Permissões de Uso</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setNewDoc({ ...newDoc, permissions: { ...newDoc.permissions!, canUseAsBase: !newDoc.permissions?.canUseAsBase } })}
                      className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${newDoc.permissions?.canUseAsBase ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-slate-100 text-slate-400'}`}
                    >
                      <span className="text-xs font-black uppercase">Treinar IA</span>
                      <ShieldCheck className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setNewDoc({ ...newDoc, permissions: { ...newDoc.permissions!, canSendToClient: !newDoc.permissions?.canSendToClient } })}
                      className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${newDoc.permissions?.canSendToClient ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-white border-slate-100 text-slate-400'}`}
                    >
                      <span className="text-xs font-black uppercase">Enviar ao Lead</span>
                      <UserCheck className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setNewDoc({ ...newDoc, permissions: { ...newDoc.permissions!, hideSource: !newDoc.permissions?.hideSource } })}
                      className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${newDoc.permissions?.hideSource ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-100 text-slate-400'}`}
                    >
                      <span className="text-xs font-black uppercase">Ocultar Fonte</span>
                      <EyeOff className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setNewDoc({ ...newDoc, permissions: { ...newDoc.permissions!, internalOnly: !newDoc.permissions?.internalOnly } })}
                      className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${newDoc.permissions?.internalOnly ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-white border-slate-100 text-slate-400'}`}
                    >
                      <span className="text-xs font-black uppercase">Uso Interno</span>
                      <ShieldCheck className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-10 border-4 border-dashed border-slate-100 rounded-[32px] flex flex-col items-center justify-center gap-4 text-slate-300">
                  <Upload className="w-10 h-10" />
                  <p className="text-xs font-black uppercase tracking-widest text-center">Simular Upload de Arquivo<br /><span className="text-[10px] font-bold text-slate-200 italic">(Interface de Demonstração)</span></p>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowDocModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveDoc}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingDoc ? 'Salvar Alterações' : 'Concluir Documento'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal: Adicionar / Editar Ferramenta */}
      <AnimatePresence>
        {showToolModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-3xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                      <Wrench className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-slate-800">{editingTool ? 'Editar Ferramenta' : 'Nova Habilidade'}</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Configuração de ação inteligente</p>
                   </div>
                </div>
                <button onClick={() => setShowToolModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Nome da Ferramenta</label>
                      <input 
                        value={newTool.name} 
                        onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
                        placeholder="Ex: Consultar Estoque" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:outline-none transition-all" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Categoria</label>
                      <select 
                        value={newTool.category} 
                        onChange={(e) => setNewTool({ ...newTool, category: e.target.value as any })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {['Conhecimento', 'Mídia', 'Agenda', 'Kanban/CRM'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Descrição da Ação</label>
                      <textarea 
                        value={newTool.description} 
                        onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
                        placeholder="Descreva o que esta ferramenta faz..." 
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none resize-none" 
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Quando o agente deve usar?</label>
                      <textarea 
                        value={newTool.whenToUse} 
                        onChange={(e) => setNewTool({ ...newTool, whenToUse: e.target.value })}
                        placeholder="Ex: Quando o cliente perguntar se tem o produto disponível..." 
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none resize-none" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Campos Obrigatórios (parâmetros)</label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {newTool.requiredFields?.map(f => (
                          <span key={f} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase flex items-center gap-2">
                            {f}
                            <button onClick={() => setNewTool({ ...newTool, requiredFields: newTool.requiredFields?.filter(x => x !== f) })}><Plus className="w-3 h-3 rotate-45" /></button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input 
                          id="fieldInput"
                          placeholder="Adicionar campo..." 
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold focus:outline-none" 
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const val = (e.currentTarget as HTMLInputElement).value.trim();
                              if (val && !newTool.requiredFields?.includes(val)) {
                                setNewTool({ ...newTool, requiredFields: [...(newTool.requiredFields || []), val] });
                                e.currentTarget.value = '';
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                   <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Mensagem de Sucesso (Mock)</label>
                      <input 
                        value={newTool.successMessage} 
                        onChange={(e) => setNewTool({ ...newTool, successMessage: e.target.value })}
                        placeholder="Ex: Estoque verificado. Temos 5 unidades." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-bold focus:outline-none" 
                      />
                   </div>
                   <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Mensagem de Erro (Mock)</label>
                      <input 
                        value={newTool.errorMessage} 
                        onChange={(e) => setNewTool({ ...newTool, errorMessage: e.target.value })}
                        placeholder="Ex: Não foi possível acessar o estoque agora." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-bold focus:outline-none" 
                      />
                   </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowToolModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveTool}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingTool ? 'Salvar Alterações' : 'Confirmar Ferramenta'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCRMRuleModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-slate-800">{editingCRMRule ? 'Editar Automação' : 'Nova Automação CRM'}</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">Gatilho de ação automática</p>
                   </div>
                </div>
                <button onClick={() => setShowCRMRuleModal(false)} className="w-10 h-10 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-100"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>

              <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
                <div className="space-y-6">
                  <div className="p-6 bg-amber-50 rounded-[32px] border border-amber-100">
                    <label className="text-[10px] font-black text-amber-600 uppercase ml-1 mb-2 block">Se detectar (Intenção ou Gatilho)</label>
                    <div className="relative">
                       <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-300" />
                       <input 
                         value={newCRMRule.trigger} 
                         onChange={(e) => setNewCRMRule({ ...newCRMRule, trigger: e.target.value })}
                         placeholder="Ex: Perguntou preço, Pediu humano, Lead qualificado..." 
                         className="w-full bg-white border border-amber-200 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold focus:ring-4 focus:ring-amber-100 focus:outline-none transition-all shadow-sm" 
                       />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                     <div className="h-px bg-slate-100 flex-1" />
                     <div className="px-3 py-1 bg-slate-100 rounded-lg">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Então execute</span>
                     </div>
                     <div className="h-px bg-slate-100 flex-1" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Ação a ser executada</label>
                      <select 
                        value={newCRMRule.action} 
                        onChange={(e) => setNewCRMRule({ ...newCRMRule, action: e.target.value as CRMAction })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                      >
                         {[
                           { val: 'add_tag', label: 'Adicionar tag' },
                           { val: 'remove_tag', label: 'Remover tag' },
                           { val: 'move_kanban', label: 'Mover etapa no Kanban' },
                           { val: 'create_activity', label: 'Criar atividade' },
                           { val: 'create_followup', label: 'Criar follow-up' },
                           { val: 'create_appointment', label: 'Criar agendamento' },
                           { val: 'transfer_human', label: 'Direcionar para humano' },
                           { val: 'pause_agent', label: 'Pausar agente' }
                         ].map(opt => <option key={opt.val} value={opt.val}>{opt.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-1 mb-2 block">Valor / Parâmetro</label>
                      <input 
                        value={newCRMRule.value} 
                        onChange={(e) => setNewCRMRule({ ...newCRMRule, value: e.target.value })}
                        placeholder="Ex: Nome da tag, Nome da etapa, etc." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold focus:outline-none" 
                        disabled={['transfer_human', 'pause_agent'].includes(newCRMRule.action || '')}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex gap-4">
                <button 
                  onClick={() => setShowCRMRuleModal(false)}
                  className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveCRMRule}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  {editingCRMRule ? 'Salvar Alterações' : 'Confirmar Automação'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isWizardOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[48px] shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Wizard Header */}
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                   <div className="w-14 h-14 bg-amber-500 text-white rounded-3xl flex items-center justify-center shadow-lg shadow-amber-200">
                      <Sparkles className="w-7 h-7" />
                   </div>
                   <div>
                     <h3 className="text-2xl font-black text-slate-800 tracking-tight">Criar Novo Agente</h3>
                     <div className="flex items-center gap-2 mt-1">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((step) => (
                          <div 
                            key={step} 
                            className={`h-1.5 rounded-full transition-all duration-500 ${wizardStep >= step ? 'w-6 bg-amber-500' : 'w-2 bg-slate-200'}`} 
                          />
                        ))}
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Passo {wizardStep} de 8</span>
                     </div>
                   </div>
                </div>
                <button 
                  onClick={() => setIsWizardOpen(false)}
                  className="w-12 h-12 bg-white text-slate-400 rounded-2xl flex items-center justify-center hover:bg-slate-50 transition-all border border-slate-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Wizard Content */}
              <div className="flex-1 overflow-y-auto p-10">
                {wizardStep === 1 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Qual será a especialidade deste agente?</h4>
                      <p className="text-slate-400 font-medium text-sm">Escolha o arquétipo que melhor se adapta à sua necessidade hoje.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[
                        { type: 'Comercial', icon: ShoppingBag, color: 'bg-emerald-50 text-emerald-600', desc: 'Foco em vendas e qualificação.' },
                        { type: 'Suporte', icon: Headphones, color: 'bg-blue-50 text-blue-600', desc: 'Resolução de dúvidas e problemas.' },
                        { type: 'Agendamento', icon: Calendar, color: 'bg-purple-50 text-purple-600', desc: 'Reserva de horários e reuniões.' },
                        { type: 'Reativação', icon: RefreshCw, color: 'bg-amber-50 text-amber-600', desc: 'Trazer de volta leads inativos.' },
                        { type: 'Atendimento inicial', icon: MessageSquare, color: 'bg-indigo-50 text-indigo-600', desc: 'Triagem e recepção de leads.' },
                        { type: 'Personalizado', icon: Wand2, color: 'bg-slate-50 text-slate-600', desc: 'Configure do seu jeito.' },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.type}
                            onClick={() => setWizardData({ ...wizardData, type: item.type as AgentType })}
                            className={`p-6 rounded-[32px] border-2 transition-all text-left flex flex-col gap-3 group ${
                              wizardData.type === item.type 
                                ? 'border-amber-500 bg-amber-50/50 ring-4 ring-amber-50' 
                                : 'border-slate-100 hover:border-slate-200 bg-white'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-sm">{item.type}</p>
                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">{item.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="max-w-lg mx-auto">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Dê um nome para o Agente</label>
                      <input 
                        type="text"
                        placeholder="Ex: Ana Vendas VIP"
                        value={wizardData.name}
                        onChange={(e) => setWizardData({ ...wizardData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
                      />
                    </div>
                  </div>
                )}

                {wizardStep === 2 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Quem ele deve atender?</h4>
                      <p className="text-slate-400 font-medium text-sm">Defina o público-alvo filtrando por segmentações, tags ou pipeline.</p>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <label className="text-[11px] font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                           <GitBranch className="w-4 h-4 text-indigo-500" /> Segmentações
                        </label>
                        <div className="flex flex-wrap gap-2">
                           {mockSegmentations.map(seg => (
                             <button
                               key={seg.id}
                               onClick={() => {
                                 const current = wizardData.segmentIds;
                                 if (current.includes(seg.id)) {
                                   setWizardData({ ...wizardData, segmentIds: current.filter(id => id !== seg.id) });
                                 } else {
                                   setWizardData({ ...wizardData, segmentIds: [...current, seg.id] });
                                 }
                               }}
                               className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                 wizardData.segmentIds.includes(seg.id)
                                   ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                                   : 'bg-slate-50 text-slate-400 border border-slate-100 hover:bg-slate-100'
                               }`}
                             >
                               {seg.name}
                             </button>
                           ))}
                           <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest border-dashed">
                             + Nova Segmentação
                           </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <label className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Tags Mandatórias</label>
                          <input 
                            type="text"
                            placeholder="Interesse, Comprador, VIP..."
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-xs font-bold focus:outline-none"
                          />
                        </div>
                        <div className="space-y-4">
                          <label className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Pipeline Atual</label>
                          <select 
                            value={wizardData.pipeline}
                            onChange={(e) => setWizardData({ ...wizardData, pipeline: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-xs font-bold focus:outline-none"
                          >
                            <option>Vendas Diretas</option>
                            <option>Pós-Venda</option>
                            <option>Recuperação</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {wizardStep === 3 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Qual o objetivo principal?</h4>
                      <p className="text-slate-400 font-medium text-sm">Descreva o que este agente deve realizar em cada conversa.</p>
                    </div>
                    <div className="max-w-2xl mx-auto space-y-6">
                       <div className="bg-amber-50 border border-amber-100 p-6 rounded-[32px] flex items-start gap-4">
                          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                             <Target className="w-5 h-5" />
                          </div>
                          <p className="text-xs text-amber-900 font-medium leading-relaxed">
                             Seja específico. Em vez de "Vender", prefira "Identificar o interesse do lead e agendar uma reunião de demonstração caso ele atenda os requisitos de orçamento."
                          </p>
                       </div>
                       <textarea 
                        value={wizardData.objective}
                        onChange={(e) => setWizardData({ ...wizardData, objective: e.target.value })}
                        placeholder="Escreva aqui as ordens diretas para o agente..."
                        rows={6}
                        className="w-full bg-slate-50 border border-slate-100 rounded-[32px] py-6 px-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all resize-none shadow-inner"
                       />
                    </div>
                  </div>
                )}

                {wizardStep === 4 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Como ele deve falar?</h4>
                      <p className="text-slate-400 font-medium text-sm">O tom de voz define a personalidade e a proximidade com o lead.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Profissional', icon: Shield, desc: 'Equilibrado e seguro.' },
                        { label: 'Consultivo', icon: HelpCircle, desc: 'Ajuda a resolver problemas.' },
                        { label: 'Direto', icon: FastForward, desc: 'Rápido e sem rodeios.' },
                        { label: 'Amigável', icon: Smile, desc: 'Usa emojis e gírias leves.' },
                        { label: 'Formal', icon: Briefcase, desc: 'Ideal para ambientes B2B.' },
                        { label: 'WhatsApp Humano', icon: Smartphone, desc: 'Simula escrita natural.' },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.label}
                            onClick={() => setWizardData({ ...wizardData, tone: item.label })}
                            className={`p-6 rounded-[32px] border-2 transition-all text-left flex flex-col gap-3 group ${
                              wizardData.tone === item.label 
                                ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-50' 
                                : 'border-slate-100 hover:border-slate-200 bg-white'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${wizardData.tone === item.label ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-black text-slate-800 text-sm">{item.label}</p>
                              <p className="text-[10px] text-slate-400 font-medium mt-0.5">{item.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {wizardStep === 5 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Qual a fonte de conhecimento?</h4>
                      <p className="text-slate-400 font-medium text-sm">Selecione as bases de dados que o agente poderá consultar.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {[
                         { id: 'faq', label: 'FAQ Central', icon: BookOpen, count: '128 perguntas' },
                         { id: 'docs', label: 'Documentos do Produto', icon: FileText, count: 'PDFs e Manuais' },
                         { id: 'links', label: 'Links Internos/URLs', icon: Globe, count: 'Site e Blog' },
                         { id: 'base', label: 'Texto Base (Prompt)', icon: Type, count: 'Instruções diretas' },
                       ].map(item => {
                         const Icon = item.icon;
                         const isSelected = wizardData.knowledge.includes(item.id);
                         return (
                           <button
                             key={item.id}
                             onClick={() => {
                               const current = wizardData.knowledge;
                               if (isSelected) setWizardData({ ...wizardData, knowledge: current.filter(i => i !== item.id) });
                               else setWizardData({ ...wizardData, knowledge: [...current, item.id] });
                             }}
                             className={`p-6 rounded-[32px] border-2 transition-all flex items-center gap-4 ${
                               isSelected ? 'border-emerald-500 bg-emerald-50/50 shadow-lg shadow-emerald-50' : 'border-slate-100 bg-white hover:border-slate-200'
                             }`}
                           >
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                 <Icon className="w-6 h-6" />
                              </div>
                              <div className="text-left">
                                <p className="font-black text-slate-800 text-sm tracking-tight">{item.label}</p>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.count}</p>
                              </div>
                              {isSelected && <Check className="w-5 h-5 text-emerald-500 ml-auto" />}
                           </button>
                         );
                       })}
                    </div>
                  </div>
                )}

                {wizardStep === 6 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">O que ele pode fazer no CRM?</h4>
                      <p className="text-slate-400 font-medium text-sm">Assinale as ações que o agente tem autonomia para disparar.</p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                       {[
                         { id: 'create_lead', label: 'Criar Leads', icon: UserPlus },
                         { id: 'kanban', label: 'Mover Kanban', icon: Layout },
                         { id: 'agenda', label: 'Agendar', icon: Calendar },
                         { id: 'docs', label: 'Enviar Doc', icon: FileText },
                         { id: 'follow-up', label: 'Criar Follow-up', icon: MessageSquare },
                         { id: 'handoff', label: 'Chamar Humano', icon: User },
                       ].map(action => {
                         const Icon = action.icon;
                         const isSelected = wizardData.allowedActions.includes(action.id);
                         return (
                           <button
                             key={action.id}
                             onClick={() => {
                               const current = wizardData.allowedActions;
                               if (isSelected) setWizardData({ ...wizardData, allowedActions: current.filter(i => i !== action.id) });
                               else setWizardData({ ...wizardData, allowedActions: [...current, action.id] });
                             }}
                             className={`p-5 rounded-3xl border-2 transition-all flex flex-col gap-3 ${
                               isSelected ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-50' : 'border-slate-100 bg-white hover:border-slate-200'
                             }`}
                           >
                              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isSelected ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                 <Icon className="w-4 h-4" />
                              </div>
                              <p className="font-black text-slate-800 text-[10px] uppercase tracking-widest text-left">{action.label}</p>
                           </button>
                         );
                       })}
                    </div>
                  </div>
                )}

                {wizardStep === 7 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Teste Rápido</h4>
                      <p className="text-slate-400 font-medium text-sm">Veja como o agente responderia à uma pergunta comum.</p>
                    </div>
                    <div className="max-w-2xl mx-auto border border-slate-100 rounded-[40px] bg-slate-50/50 overflow-hidden shadow-sm">
                       <div className="bg-white border-b border-slate-100 p-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100" />
                          <div className="h-2 w-24 bg-slate-100 rounded-full" />
                       </div>
                       <div className="p-8 space-y-4">
                          <div className="flex justify-end">
                             <div className="bg-indigo-600 text-white px-5 py-3 rounded-2xl rounded-tr-none text-xs font-medium shadow-md animate-in slide-in-from-right-4">
                                Oi! Como funcionam os preços?
                             </div>
                          </div>
                          <div className="flex justify-start">
                             <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl rounded-tl-none text-xs font-medium text-slate-700 shadow-sm animate-in slide-in-from-left-4 delay-700 fill-mode-both">
                                <div className="flex gap-1 mb-2">
                                  <div className="w-1.5 h-1.5 bg-slate-200 rounded-full animate-bounce" />
                                  <div className="w-1.5 h-1.5 bg-slate-200 rounded-full animate-bounce [animation-delay:0.2s]" />
                                  <div className="w-1.5 h-1.5 bg-slate-200 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                                <span className="opacity-0 animate-in fade-in delay-1000 fill-mode-forwards">
                                   Olá! Nossos planos começam em R$ 99,00. Gostaria de ver a tabela comparativa?
                                </span>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                )}

                {wizardStep === 8 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center max-w-lg mx-auto mb-10">
                      <h4 className="text-xl font-black text-slate-800 mb-2">Pronto para começar!</h4>
                      <p className="text-slate-400 font-medium text-sm">Escolha como deseja salvar seu novo agente.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
                       <button
                         onClick={() => setWizardData({ ...wizardData, status: 'Rascunho' })}
                         className={`p-8 rounded-[40px] border-2 transition-all flex flex-col items-center gap-4 text-center ${
                           wizardData.status === 'Rascunho' ? 'border-slate-900 bg-slate-900 text-white shadow-2xl' : 'border-slate-100 bg-white hover:border-slate-200'
                         }`}
                       >
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${wizardData.status === 'Rascunho' ? 'bg-white/10' : 'bg-slate-50 text-slate-400'}`}>
                             <FileText className="w-7 h-7" />
                          </div>
                          <div>
                            <p className="font-black text-lg">Salvar Rascunho</p>
                            <p className={`text-xs font-medium mt-1 ${wizardData.status === 'Rascunho' ? 'text-slate-400' : 'text-slate-400'}`}>O agente ficará guardado para ajustes futuros.</p>
                          </div>
                       </button>

                       <button
                         onClick={() => setWizardData({ ...wizardData, status: 'Ativo' })}
                         className={`p-8 rounded-[40px] border-2 transition-all flex flex-col items-center gap-4 text-center ${
                           wizardData.status === 'Ativo' ? 'border-indigo-600 bg-indigo-600 text-white shadow-2xl' : 'border-slate-100 bg-white hover:border-slate-200'
                         }`}
                       >
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${wizardData.status === 'Ativo' ? 'bg-white/10' : 'bg-slate-50 text-slate-400'}`}>
                             <Rocket className="w-7 h-7 text-indigo-100" />
                          </div>
                          <div>
                            <p className="font-black text-lg">Ativar Agente</p>
                            <p className={`text-xs font-medium mt-1 ${wizardData.status === 'Ativo' ? 'text-indigo-200' : 'text-slate-400'}`}>O agente começará a atender leads imediatamente.</p>
                          </div>
                       </button>
                    </div>

                    <div className="mt-10 p-8 border border-indigo-100 bg-indigo-50/50 rounded-[40px] max-w-2xl mx-auto flex items-center gap-6">
                       <div className="w-16 h-16 bg-white rounded-3xl border border-indigo-100 flex items-center justify-center shadow-sm shrink-0">
                          <Wand2 className="w-8 h-8 text-indigo-500" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-800 mb-1">Criação Otimizada</p>
                          <p className="text-xs text-indigo-800 font-medium">Você poderá editar cada detalhe, adicionar novos campos ou mudar o comportamento a qualquer momento no painel de controle.</p>
                       </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Wizard Footer */}
              <div className="p-8 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <button
                  disabled={wizardStep === 1}
                  onClick={() => setWizardStep(prev => prev - 1)}
                  className="px-8 py-4 bg-white text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-100 hover:bg-slate-50 disabled:opacity-0 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Voltar
                </button>
                
                {wizardStep < 8 ? (
                  <button
                    onClick={() => setWizardStep(prev => prev + 1)}
                    className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all flex items-center gap-2 shadow-xl shadow-slate-200"
                  >
                    Próximo Passo <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleCreateAgentFromWizard}
                    className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl shadow-indigo-100"
                  >
                    <Rocket className="w-5 h-5" /> Concluir e Criar
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFollowUpModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFollowUpModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                       <Zap className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-slate-800">{editingFollowUpStep ? 'Editar Etapa' : 'Nova Etapa'}</h3>
                       <p className="text-slate-400 text-sm font-medium">Configure a mensagem e o tempo de envio.</p>
                    </div>
                 </div>
                 <button 
                   onClick={() => setShowFollowUpModal(false)}
                   className="p-2 hover:bg-slate-50 rounded-xl transition-colors"
                 >
                    <Plus className="w-6 h-6 text-slate-400 rotate-45" />
                 </button>
              </div>

              <div className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome da Etapa</label>
                       <input 
                         value={newFollowUpStep.name}
                         onChange={(e) => setNewFollowUpStep({ ...newFollowUpStep, name: e.target.value })}
                         placeholder="Ex: Reaquecimento N1"
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Quando enviar (Pós-gatilho)</label>
                       <select 
                         value={newFollowUpStep.delay}
                         onChange={(e) => setNewFollowUpStep({ ...newFollowUpStep, delay: e.target.value })}
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                       >
                          <option value="1 hora">1 hora</option>
                          <option value="2 horas">2 horas</option>
                          <option value="4 horas">4 horas</option>
                          <option value="1 dia">1 dia</option>
                          <option value="2 dias">2 dias</option>
                          <option value="3 dias">3 dias</option>
                          <option value="7 dias">7 dias</option>
                       </select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Conteúdo da Mensagem</label>
                       <div className="flex gap-1">
                          <button className="px-2 py-1 bg-slate-100 rounded-lg text-[8px] font-black text-slate-500 hover:bg-indigo-50 hover:text-indigo-600">NOME_LEAD</button>
                          <button className="px-2 py-1 bg-slate-100 rounded-lg text-[8px] font-black text-slate-500 hover:bg-indigo-50 hover:text-indigo-600">NOME_AGENTE</button>
                       </div>
                    </div>
                    <textarea 
                      value={newFollowUpStep.content}
                      onChange={(e) => setNewFollowUpStep({ ...newFollowUpStep, content: e.target.value })}
                      placeholder="Escreva a mensagem que o agente enviará..."
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                    />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Canal de Envio</label>
                       <div className="flex gap-2">
                          {['WhatsApp', 'E-mail', 'SMS'].map((channel) => (
                            <button 
                              key={channel}
                              onClick={() => setNewFollowUpStep({ ...newFollowUpStep, channel: channel as any })}
                              className={`flex-1 py-3 rounded-xl border transition-all font-black text-[10px] uppercase tracking-widest ${
                                newFollowUpStep.channel === channel 
                                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                                  : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                              }`}
                            >
                              {channel}
                            </button>
                          ))}
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tags a Aplicar ao Enviar</label>
                       <input 
                         value={newFollowUpStep.tagsToApply?.join(', ')}
                         onChange={(e) => setNewFollowUpStep({ ...newFollowUpStep, tagsToApply: e.target.value.split(',').map(t => t.trim()).filter(t => t) })}
                         placeholder="tag1, tag2, tag3"
                         className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                       />
                    </div>
                 </div>

                 <div className="flex items-center gap-4 pt-6">
                    <button 
                      onClick={() => setShowFollowUpModal(false)}
                      className="flex-1 h-14 bg-slate-50 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
                    >
                       Cancelar
                    </button>
                    <button 
                      onClick={handleSaveFollowUpStep}
                      className="flex-1 h-14 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all"
                    >
                       {editingFollowUpStep ? 'Salvar Alterações' : 'Criar Etapa'}
                    </button>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
