export type AgentType = 'Comercial' | 'Suporte' | 'Agendamento' | 'Reativação' | 'Personalizado';
export type AgentStatus = 'Ativo' | 'Pausado' | 'Rascunho' | 'training';
export type ChannelType = 'WhatsApp' | 'Chat' | 'Interno';
export type RuleType = 'Segurança' | 'Atendimento' | 'Comercial' | 'Linguagem' | 'Escopo';
export type RulePriority = 'Alta' | 'Média' | 'Baixa';

export interface Rule {
  id: string;
  title: string;
  description: string;
  type: RuleType;
  priority: RulePriority;
  isActive: boolean;
  fallbackMessage?: string;
}

export type CRMAction = 
  | 'add_tag' 
  | 'remove_tag' 
  | 'move_kanban' 
  | 'create_lead'
  | 'update_note'
  | 'change_responsible' 
  | 'create_activity' 
  | 'create_followup' 
  | 'create_appointment' 
  | 'send_doc' 
  | 'send_image' 
  | 'transfer_human'
  | 'pause_agent';

export interface CRMPermission {
  action: CRMAction;
  enabled: boolean;
}

export interface CRMAutomationRule {
  id: string;
  trigger: string; // Intent, behavior or condition
  action: CRMAction;
  value: string; // Tag name, Stage ID, User ID, etc.
  isActive: boolean;
}

export interface PromptConfig {
  persona: string;
  objective: string;
  companyContext: string;
  tone: string;
  doList: string[];
  dontList: string[];
  securityRules: string;
  unknownResponse: string;
  fallbackPhrase: string;
  whatsappInstructions: string;
}

export type FAQCategory = 'Comercial' | 'Suporte' | 'Preços' | 'Documentos' | 'Agenda' | 'Políticas' | 'Kanban';

export type DocumentType = 'PDF' | 'DOCX' | 'Imagem' | 'Planilha' | 'Link' | 'Texto';
export type DocumentStatus = 'Ativo' | 'Inativo' | 'Processando';

export interface DocumentPermission {
  canUseAsBase: boolean;
  canSendToClient: boolean;
  hideSource: boolean;
  internalOnly: boolean;
}

export interface AgentDocument {
  id: string;
  name: string;
  type: DocumentType;
  category: string;
  status: DocumentStatus;
  uploadDate: string;
  agentIds: string[];
  permissions: DocumentPermission;
  size?: string;
}

export interface FAQ {
  id: string;
  question: string;
  variations: string[];
  answer: string;
  category: FAQCategory;
  tags: string[];
  isActive: boolean;
  priority: 'Alta' | 'Média' | 'Baixa';
  agentIds: string[];
}

export interface AgentStep {
  id: string;
  name: string;
  objective: string;
  guideMessage: string;
  mainQuestion: string;
  advanceCondition: string;
  conclusionAction: string;
  allowedTools: string[];
  tagsToAdd: string[];
  kanbanStage?: string;
  isActive: boolean;
}

export type ToolCategory = 'Conhecimento' | 'Mídia' | 'Agenda' | 'Kanban/CRM';

export interface AgentTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  enabled: boolean;
  whenToUse: string;
  requiredFields: string[];
  successMessage?: string;
  errorMessage?: string;
}

export interface HumanHandoffConfig {
  conditions: {
    userRequested: boolean;
    userIrritated: boolean;
    outOfScope: boolean;
    discountRequest: boolean;
    sensitiveNegotiation: boolean;
    noAnswerFound: boolean;
    vipLead: boolean;
    requiresManualAnalysis: boolean;
    specificTag: boolean;
    tagName?: string;
  };
  actions: {
    addWaitingTag: boolean;
    moveKanban: boolean;
    kanbanStage?: string;
    createActivity: boolean;
    pauseAgent: boolean;
    notifyResponsible: boolean;
  };
}

export interface FollowUpStep {
  id: string;
  name: string;
  delay: string; // e.g., "2 horas", "1 dia"
  content: string;
  channel: 'WhatsApp' | 'E-mail' | 'SMS';
  condition?: string;
  isActive: boolean;
  actionAfterSend?: string;
  tagsToApply: string[];
}

export interface FollowUpConfig {
  enabled: boolean;
  maxAttempts: number;
  intervalDays: number;
  allowedTimes: { start: string; end: string };
  allowedDays: string[]; // ['Seg', 'Ter', ...]
  stopOnReply: boolean;
  stopOnMeeting: boolean;
  stopOnStatusChange: boolean;
  stopOnHandoff: boolean;
  steps: FollowUpStep[];
}

export type CalendarAction = 
  | 'view_availability' 
  | 'create_appointment' 
  | 'reschedule' 
  | 'cancel' 
  | 'send_reminder' 
  | 'mark_done' 
  | 'mark_no_show';

export interface CalendarPermission {
  action: CalendarAction;
  enabled: boolean;
}

export interface CalendarConfig {
  permissions: CalendarPermission[];
  defaultResponsible: string;
  defaultDurationMinutes: number;
  defaultServiceType: string;
  defaultChannel: 'WhatsApp' | 'Telefone' | 'Online' | 'Presencial';
  allowedTimes: { start: string; end: string };
  confirmationMessage: string;
  reminderMessage: string;
  reschedulingRules: string;
  cancellationRules: string;
}

export type MessageConfig = {
  chunkingEnabled: boolean;
  maxBlockSize: number;
  intervalBetweenBlocksMs: number;
  maxBlocksPerResponse: number;
  preserveLists: boolean;
  preserveLinks: boolean;
  preserveLineBreaks: boolean;
  avoidLongMessages: boolean;
  allowEmojis: boolean;
  emojiLimitPerResponse: number;
  allowImages: boolean;
  allowDocuments: boolean;
  allowAudio: boolean;
};

export type KanbanActionType = 
  | 'create_lead'
  | 'add_tag'
  | 'remove_tag'
  | 'move_stage'
  | 'change_responsible'
  | 'create_activity'
  | 'create_follow_up'
  | 'update_note'
  | 'mark_won'
  | 'mark_lost';

export interface KanbanPermission {
  action: KanbanActionType;
  enabled: boolean;
}

export interface KanbanAutomationRule {
  id: string;
  condition: string;
  action: string;
  isActive: boolean;
}

export interface KanbanConfig {
  permissions: KanbanPermission[];
  rules: KanbanAutomationRule[];
}

export type MCPAuthType = 'Nenhuma' | 'Token' | 'Header Customizado';

export interface MCPConfig {
  isEnabled: boolean;
  serverName: string;
  serverUrl: string;
  authType: MCPAuthType;
  authValue?: string;
  allowedTools: string[];
  status: 'Conectado' | 'Desconectado' | 'Erro';
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  avatar: string;
  role: string;
  type: AgentType;
  channel: ChannelType;
  prompt: string;
  promptConfig: PromptConfig;
  rules: Rule[];
  steps: AgentStep[];
  faq: FAQ[];
  documents: AgentDocument[];
  tools: AgentTool[];
  handoffConfig: HumanHandoffConfig;
  followUpConfig: FollowUpConfig;
  calendarConfig: CalendarConfig;
  kanbanConfig: KanbanConfig;
  messageConfig: MessageConfig;
  mcpConfig: MCPConfig;
  kanbanActions: string[];
  calendarActions: string[];
  status: AgentStatus;
  permissions: CRMPermission[];
  crmRules: CRMAutomationRule[];
  allowedSegments: string[];
  allowedTags: string[];
  blockedTags: string[];
  allowedStages: string[];
  allowedPipelines: string[];
  allowedOrigins: string[];
  allowedStatuses: string[];
  blockOnHumanRequest: boolean;
  blockOnActiveClient: boolean;
  blockOnWonLost: boolean;
  objective: string;
  tone: 'Profissional' | 'Consultivo' | 'Direto' | 'Amigável' | 'Formal' | 'WhatsApp humano';
  internalResponsible: string;
  model: string;
  temperature: number;
  language: string;
  stats: {
    conversationsToday: number;
    leadsQualified: number;
    appointmentsCreated: number;
    humanTransfers: number;
    recentErrors: number;
  };
  lastUpdate: string;
}

export interface Segmentation {
  id: string;
  name: string;
  description: string;
  leadsCount: number;
  status: 'Ativa' | 'Inativa';
  createdAt: string;
  conditions: {
    field: 'tags' | 'kanban_step' | 'pipeline' | 'origin' | 'status' | 'owner' | 'no_activity' | 'followup_late' | 'appointment';
    operator: 'contains_any' | 'contains_all' | 'not_contains' | 'equals' | 'not_equals' | 'is_true' | 'is_false';
    value: any;
  }[];
}

export type FallbackAction = 'default_agent' | 'transfer_human' | 'no_response';

export interface RoutingRule {
  id: string;
  name: string;
  conditionId: string;
  agentId: string;
  priority: number;
  status: 'Ativo' | 'Inativo';
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  pipeline: string;
  kanbanStage: string;
  segmentIds: string[];
  tags: string[];
  origin: string;
  status: string;
  owner: string;
}

export type ExecutionStatus = 'Sucesso' | 'Erro' | 'Avisos';

export interface ExecutionLog {
  id: string;
  timestamp: string;
  leadId: string;
  leadName: string;
  leadTags: string[];
  segmentNames: string[];
  agentId: string;
  agentName: string;
  channel: ChannelType;
  receivedMessage: string;
  sentResponse: string;
  toolCalled?: string;
  actionsPerformed: string[];
  status: ExecutionStatus;
  errorMessage?: string;
  executionTimeMs: number;
  routingRuleApplied?: string;
  rulesApplied: string[];
  promptSummary?: string;
}

export interface MessageTemplate {
  id: string;
  name: string;
  content: string;
  category: string;
}

export interface AgentTemplate {
  id: string;
  name: string;
  type: AgentType | 'Atendimento inicial';
  description: string;
  indicatedFor: string;
  suggestedSegments: string[];
  suggestedTools: string[];
  basePrompt: string;
}

export type TabType = 'overview' | 'agentes' | 'segmentação' | 'roteamento' | 'biblioteca' | 'teste';
export type AgentSubTab = 
  | 'visao_geral' 
  | 'publico_alvo' 
  | 'prompt' 
  | 'regras' 
  | 'etapas' 
  | 'faq' 
  | 'documentos' 
  | 'ferramentas' 
  | 'acoes_crm' 
  | 'direcionamento_humano'
  | 'follow_up' 
  | 'agenda' 
  | 'kanban' 
  | 'mensagens' 
  | 'mcp' 
  | 'testes' 
  | 'execucoes';
