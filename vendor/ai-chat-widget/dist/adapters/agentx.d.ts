import type { ChatApiAdapter } from '../types';
export interface AgentxAdapterOptions {
    /** 后端 baseURL，如 '/api' 或 'http://localhost:8080' */
    baseUrl: string;
    /** AgentX 端点前缀（默认 '/agentx'） */
    basePath?: string;
    /** 获取认证 headers 的回调 */
    getHeaders?: () => Record<string, string>;
}
/**
 * AgentX 后端预置适配器
 * 对接 agent-spring-boot-starter 暴露的标准端点
 */
export declare function createAgentxAdapter(options: AgentxAdapterOptions): ChatApiAdapter;
