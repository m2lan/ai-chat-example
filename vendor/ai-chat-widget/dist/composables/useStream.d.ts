import type { ToolCallInfo } from '../types';
/**
 * SSE 流式响应解析
 * 兼容多种后端格式：AgentX StreamResponse / Spring AI ChatResponse / 纯文本
 */
export declare function useStream(): {
    streaming: import("vue").Ref<boolean, boolean>;
    error: import("vue").Ref<string | null, string | null>;
    currentContent: import("vue").Ref<string, string>;
    toolCalls: import("vue").Ref<{
        name: string;
        arguments?: string | undefined;
        result?: string | undefined;
        success?: boolean | undefined;
        executionTime?: number | undefined;
    }[], ToolCallInfo[] | {
        name: string;
        arguments?: string | undefined;
        result?: string | undefined;
        success?: boolean | undefined;
        executionTime?: number | undefined;
    }[]>;
    processStream: (response: Response, onChunk: (content: string) => void, onToolCall?: (tc: ToolCallInfo) => void, onDone?: () => void) => Promise<void>;
};
