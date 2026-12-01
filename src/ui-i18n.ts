import { fillPlaceholders, textLanguage } from './i18n-locale.ts';

/**
 * Chinese text for the note composer and the page-appearance panel.
 *
 * English source text is the key. Text added upstream therefore falls back to
 * its English source until a translation is added here. Placeholders such as
 * {key} are filled from the values given to `uiText`.
 */
const UI_ZH: Readonly<Record<string, string>> = {
    // ── Note composer ────────────────────────────────────────────────────
    'Write a note…': '撰写笔记…',
    'Type the words for the page…': '输入页面上的文字…',
    'New note': '新建笔记',
    Edit: '编辑',
    Reply: '回复',
    'Page note': '页面笔记',
    'Text box · page {page}': '文本框 · 第 {page} 页',
    'Area · page {page}': '区域 · 第 {page} 页',
    Picture: '图片',
    'Edit note': '编辑笔记',
    'Highlight colour': '高亮颜色',
    'Use {colour}': '使用{colour}',
    'Close (keeps what you typed)': '关闭（保留已输入的内容）',
    'Tags, separated by commas': '标签，用逗号分隔',
    'Suggested tags': '建议的标签',
    Save: '保存',
    Cancel: '取消',
    '{key} ↵ to save · Esc to close': '按 {key} ↵ 保存 · Esc 关闭',
    Yellow: '黄色',
    Orange: '橙色',
    Pink: '粉色',
    Purple: '紫色',
    Blue: '蓝色',
    Green: '绿色',

    // ── Page appearance ──────────────────────────────────────────────────
    'Page colour': '页面颜色',
    'Page appearance': '页面外观',
    Auto: '自动',
    Light: '浅色',
    Sepia: '棕褐色',
    Dark: '深色',
    'Match Obsidian: light in a light theme, dark in a dark one':
        '跟随 Obsidian：浅色主题用浅色页面，深色主题用深色页面',
    'White page': '白色页面',
    'Warm paper': '暖色纸张',
    'Dark page, light text': '深色页面，浅色文字',
    '{label} page': '{label}页面',
    'Darken pictures too': '同时压暗图片',
    'On a dark page: shows line drawings that vanish. Photographs look like negatives.':
        '在深色页面上：显示原本会消失的线条图。照片会看起来像负片。'
};

/** Translate note-composer and page-appearance text, falling back to the English source. */
export function uiText(source: string, values: Readonly<Record<string, string | number>> = {}): string {
    if (textLanguage() === 'en') return fillPlaceholders(source, values);
    return fillPlaceholders(UI_ZH[source] ?? source, values);
}
