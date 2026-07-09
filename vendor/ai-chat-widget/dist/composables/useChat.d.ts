import type { ChatWidgetConfig } from '../types';
import type { SessionManager } from './useSession';
export type ChatStatus = 'idle' | 'loading' | 'streaming' | 'error';
/**
 * 核心聊天逻辑 composable
 * 协调 API 调用、流式解析、会话管理
 */
export declare function useChat(config: ChatWidgetConfig, sessionManager: SessionManager): {
    status: import("vue").Ref<ChatStatus, ChatStatus>;
    loading: import("vue").Ref<boolean, boolean>;
    error: import("vue").Ref<string | null, string | null>;
    send: (content: string, imageUrls?: string[], fileUrls?: string[]) => Promise<boolean>;
    clearError: () => void;
};
