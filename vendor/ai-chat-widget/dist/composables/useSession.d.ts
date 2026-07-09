import type { ChatSession, ChatMessage } from '../types';
/**
 * 会话管理 composable（单例）
 * 支持 localStorage 持久化，通过 storageKey 控制
 */
export declare function createSessionManager(storageKey?: string | false): {
    sessions: import("vue").Ref<{
        id: string;
        title: string;
        messages: {
            id: string;
            role: import("..").MessageRole;
            content: string;
            toolCalls?: {
                name: string;
                arguments?: string | undefined;
                result?: string | undefined;
                success?: boolean | undefined;
                executionTime?: number | undefined;
            }[] | undefined;
            imageUrls?: string[] | undefined;
            fileUrls?: string[] | undefined;
            timestamp: string;
        }[];
        createdAt: string;
        updatedAt: string;
    }[], ChatSession[] | {
        id: string;
        title: string;
        messages: {
            id: string;
            role: import("..").MessageRole;
            content: string;
            toolCalls?: {
                name: string;
                arguments?: string | undefined;
                result?: string | undefined;
                success?: boolean | undefined;
                executionTime?: number | undefined;
            }[] | undefined;
            imageUrls?: string[] | undefined;
            fileUrls?: string[] | undefined;
            timestamp: string;
        }[];
        createdAt: string;
        updatedAt: string;
    }[]>;
    activeSessionId: import("vue").Ref<string | null, string | null>;
    activeSession: import("vue").ComputedRef<{
        id: string;
        title: string;
        messages: {
            id: string;
            role: import("..").MessageRole;
            content: string;
            toolCalls?: {
                name: string;
                arguments?: string | undefined;
                result?: string | undefined;
                success?: boolean | undefined;
                executionTime?: number | undefined;
            }[] | undefined;
            imageUrls?: string[] | undefined;
            fileUrls?: string[] | undefined;
            timestamp: string;
        }[];
        createdAt: string;
        updatedAt: string;
    } | null>;
    createSession: (title?: string) => ChatSession;
    deleteSession: (sessionId: string) => void;
    switchSession: (sessionId: string) => void;
    addMessage: (data: Omit<ChatMessage, "id" | "timestamp">) => ChatMessage | null;
    updateLastAssistantMessage: (content: string) => void;
    clearAll: () => void;
};
export type SessionManager = ReturnType<typeof createSessionManager>;
