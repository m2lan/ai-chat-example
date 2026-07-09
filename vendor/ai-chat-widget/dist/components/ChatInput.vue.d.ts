type __VLS_Props = {
    disabled?: boolean;
    loading?: boolean;
    placeholder?: string;
    enableImages?: boolean;
    enableFiles?: boolean;
    maxImages?: number;
    maxFiles?: number;
    maxFileSize?: number;
    acceptFileTypes?: string;
};
declare function focus(): void;
declare const _default: import("vue").DefineComponent<__VLS_Props, {
    focus: typeof focus;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    send: (message: string, imageFiles: File[], docFiles: File[]) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSend?: ((message: string, imageFiles: File[], docFiles: File[]) => any) | undefined;
}>, {
    loading: boolean;
    disabled: boolean;
    placeholder: string;
    enableImages: boolean;
    enableFiles: boolean;
    maxImages: number;
    maxFiles: number;
    maxFileSize: number;
    acceptFileTypes: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
export default _default;
