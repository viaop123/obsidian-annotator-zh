import { fillPlaceholders, textLanguage } from './i18n-locale.ts';

/**
 * Chinese text for the bar shown beside a selection.
 *
 * English source text is the key. Text added upstream therefore falls back to
 * its English source until a translation is added here. Placeholders such as
 * {key} are filled from the values given to `selectionText`.
 */
const SELECTION_ZH: Readonly<Record<string, string>> = {
    'Annotation actions': '批注操作',
    'Shift-click to mark it and copy its link.': '按住 Shift 点击可标记并复制其链接。',
    Note: '笔记',
    Highlight: '高亮',
    Underline: '下划线',
    'Strike-out': '删除线',
    Squiggly: '波浪线',
    'Strike out': '删除线',
    'Squiggly underline': '波浪下划线',
    Yellow: '黄色',
    Orange: '橙色',
    Pink: '粉色',
    Purple: '紫色',
    Blue: '蓝色',
    Green: '绿色',
    'Annotate selection ({key})': '标注所选内容（{key}）',
    'Mark style: {style} ({key})': '标记样式：{style}（{key}）',
    'Mark style: {style}': '标记样式：{style}',
    '{action} in {colour} ({key})': '用{colour}{action}（{key}）'
};

/** Translate selection-bar text, falling back to the English source when no translation exists. */
export function selectionText(source: string, values: Readonly<Record<string, string | number>> = {}): string {
    if (textLanguage() === 'en') return fillPlaceholders(source, values);
    return fillPlaceholders(SELECTION_ZH[source] ?? source, values);
}
