import type { EntityRouteMap } from '../types';
/**
 * 将原始消息内容渲染为安全 HTML
 * - <a data-id data-type> → 保留为实体链接（白名单属性，XSS 安全）
 * - 其他内容 → HTML 转义 + 基础 Markdown
 */
export declare function renderMessageContent(raw: string): string;
/**
 * 实体链接点击处理（事件委托）
 */
export declare function createEntityClickHandler(entityRoutes?: EntityRouteMap, onEntityClick?: (entityId: string, entityType: string) => void, navigate?: (path: string, query: Record<string, string>) => void): (event: MouseEvent) => void;
