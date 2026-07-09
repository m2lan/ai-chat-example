/** 消息角色 */
export type MessageRole = 'user' | 'assistant';
/** 聊天消息 */
export interface ChatMessage {
    id: string;
    role: MessageRole;
    content: string;
    /** 工具调用结果（AI 回复时可能携带） */
    toolCalls?: ToolCallInfo[];
    /** 用户发送的图片 URL */
    imageUrls?: string[];
    /** 用户发送的文件 URL */
    fileUrls?: string[];
    timestamp: string;
}
/** 工具调用信息 */
export interface ToolCallInfo {
    name: string;
    arguments?: string;
    result?: string;
    success?: boolean;
    executionTime?: number;
}
/** 会话 */
export interface ChatSession {
    id: string;
    title: string;
    messages: ChatMessage[];
    createdAt: string;
    updatedAt: string;
}
/** 聊天请求 */
export interface ChatRequest {
    message: string;
    sessionId?: string;
    imageUrls?: string[];
    fileUrls?: string[];
}
/** 流式响应块 */
export interface StreamChunk {
    type: 'content' | 'tool_call' | 'done' | 'error';
    content?: string;
    toolCall?: ToolCallInfo;
    sessionId?: string;
    error?: string;
}
/** 同步聊天响应 */
export interface ChatResponse {
    sessionId: string;
    message: string;
    toolCalls?: ToolCallInfo[];
    timestamp: number;
}
/**
 * API 适配器 — 唯一需要宿主实现的接口
 *
 * 提供 HTTP 通信能力，widget 内部不关心认证方式和 baseURL。
 */
export interface ChatApiAdapter {
    /** 同步发送消息，返回完整响应 */
    sendMessage(req: ChatRequest): Promise<ChatResponse>;
    /** 流式发送消息，返回原始 Response（widget 内部处理 SSE 解析） */
    sendMessageStream(req: ChatRequest): Promise<Response>;
    /** 获取用户会话列表（可选） */
    getSessions?(): Promise<ChatSession[]>;
    /** 创建新会话（可选） */
    createSession?(title?: string): Promise<ChatSession>;
    /** 删除会话（可选） */
    deleteSession?(sessionId: string): Promise<void>;
    /** 获取会话历史（可选） */
    getHistory?(sessionId: string): Promise<ChatMessage[]>;
    /** 上传文件，返回可访问 URL（可选） */
    uploadFile?(file: File): Promise<string>;
}
/**
 * 实体链接路由映射
 * key: entityType（如 'customer'）
 * value: 路由路径（如 '/system/customer/detail'）
 */
export type EntityRouteMap = Record<string, string>;
/**
 * Widget 全局配置
 */
export interface ChatWidgetConfig {
    /** API 适配器（必填） */
    api: ChatApiAdapter;
    /** 实体链接路由映射（可选，不提供则实体链接不可点击） */
    entityRoutes?: EntityRouteMap;
    /** 实体链接点击回调（可选，优先于 entityRoutes） */
    onEntityClick?: (entityId: string, entityType: string) => void;
    /** 助手名称 */
    assistantName?: string;
    /** 助手头像 URL */
    assistantAvatar?: string;
    /** 欢迎语 */
    welcomeMessage?: string;
    /** 快捷操作按钮 */
    quickActions?: QuickAction[];
    /** 是否启用流式响应（默认 true） */
    streaming?: boolean;
    /** 会话持久化 key（默认 'agentx_sessions'，设为 false 禁用持久化） */
    storageKey?: string | false;
    /** 抽屉默认高度，支持任意 CSS 单位（默认 '600px'） */
    height?: string;
    /** 隐藏右下角悬浮按钮（由外部控制开关时使用，默认 false） */
    hideFab?: boolean;
    /** 是否启用图片上传（默认：当 api.uploadFile 存在时为 true） */
    enableImages?: boolean;
    /** 是否启用文件上传（默认：当 api.uploadFile 存在时为 true） */
    enableFiles?: boolean;
    /** 最大图片数量（默认 5） */
    maxImages?: number;
    /** 最大文件数量（默认 5） */
    maxFiles?: number;
    /** 单个文件最大大小，字节（默认 50MB） */
    maxFileSize?: number;
    /** 文件上传 accept 属性（默认常见文档格式） */
    acceptFileTypes?: string;
}
/** 快捷操作 */
export interface QuickAction {
    label: string;
    prompt: string;
    icon?: string;
}
