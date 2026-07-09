import type { ChatWidgetConfig } from './types';
/** 在顶层组件中注入配置 */
export declare function provideConfig(config: ChatWidgetConfig): void;
/** 在子组件/composable 中获取配置 */
export declare function useConfig(): ChatWidgetConfig;
