import type { ChatApiAdapter, StreamChunk } from '../types';
export interface ChatServiceAdapterOptions {
    /** chat 服务地址，如 'http://localhost:8084' */
    baseUrl: string;
    /** 获取认证 headers 的回调 */
    getHeaders?: () => Record<string, string>;
    /** 默认模型 ID（可选，请求时可覆盖） */
    modelId?: string;
    /** 知识库 ID（可选，指定则启用 RAG） */
    knowledgeBaseId?: string;
}
/**
 * Chat Service 适配器
 * 对接 chat 服务的 /api/v1/chat 端点
 */
export declare function createChatServiceAdapter(options: ChatServiceAdapterOptions): ChatApiAdapter;
/**
 * 解析 chat 服务的 SSE 流为 StreamChunk
 * chat 服务格式: data: {"delta":"...", "done":false}
 */
export declare function parseChatServiceStream(response: Response): ReadableStream<StreamChunk>;
