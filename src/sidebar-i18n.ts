import { fillPlaceholders, textLanguage } from './i18n-locale.ts';

/**
 * Chinese text for the annotations sidebar.
 *
 * English source text is the key. Text added upstream therefore falls back to
 * its English source until a translation is added here. Placeholders such as
 * {count} are filled from the values given to `sidebarText`; Obsidian template
 * words such as {{title}} are left alone.
 */
const SIDEBAR_ZH: Readonly<Record<string, string>> = {
    // ── Header ───────────────────────────────────────────────────────────
    Annotations: '批注',
    'This video’s notes are on its page, under the transcript.': '此视频的笔记位于其页面中，在转录文字下方。',
    'Open {path}': '打开 {path}',
    'Page {page} of {source}': '{source} 的第 {page} 页',
    'Pages {first} to the end of {source}': '{source} 的第 {first} 页至末尾',
    'Pages {first}–{last} of {source}': '{source} 的第 {first}–{last} 页',
    'Page {page} of {source}: in no annotation note': '{source} 的第 {page} 页：不在任何标注笔记中',
    'Hide highlights': '隐藏高亮',
    'Show highlights': '显示高亮',
    'New page note': '新建页面笔记',
    'More actions': '更多操作',
    'Add note to selection': '为所选内容添加笔记',
    'Open annotation note': '打开标注笔记',
    'Copy all as Markdown': '全部复制为 Markdown',
    'Export to a summary note…': '导出到摘要笔记…',
    'Highlight every match…': '高亮所有匹配项…',
    "Add the PDF's details to the note": '将 PDF 的详细信息添加到笔记',
    'New annotation note for pages…': '为页面范围新建标注笔记…',
    'Citations on this page': '此页面上的引文',
    "Take in the PDF's own annotations…": '收录 PDF 自带的批注…',
    'Recognise text…': '识别文字…',
    'Recognise text again in another language…': '用其他语言重新识别文字…',
    "Take in links to this PDF's passages…": '收录指向此 PDF 段落的链接…',
    'Export PDF with annotations…': '导出带批注的 PDF…',
    'Export PDF with annotations drawn in…': '导出将批注绘制在页面上的 PDF…',
    'Export as individual notes + Base…': '导出为独立笔记 + Base…',
    'Recover unfinished drafts ({count})': '恢复未完成的草稿（{count}）',

    // ── Search, tabs and filters ─────────────────────────────────────────
    'Search…': '搜索…',
    'Clear search': '清除搜索',
    'Annotation categories': '批注分类',
    'Page Notes': '页面笔记',
    'By location': '按位置',
    'Newest first': '最新优先',
    'Oldest first': '最早优先',
    'Filter annotations': '筛选批注',
    'Showing only what has a note; show everything': '当前仅显示有笔记的批注；显示全部',
    'Show only what has a note ({count})': '仅显示有笔记的批注（{count}）',
    'Showing {colour}; show all colours': '当前显示{colour}；显示所有颜色',
    'Show only {colour}': '仅显示{colour}',

    // ── Notices ──────────────────────────────────────────────────────────
    'This PDF holds {count} annotations made in another program.': '这份 PDF 中有 {count} 条由其他程序创建的批注。',
    'This PDF holds an annotation made in another program.': '这份 PDF 中有 1 条由其他程序创建的批注。',
    'Take it in': '收录',
    'Take them in': '全部收录',
    'Copies them into your annotation note as highlights, areas and drawings. The PDF file is not changed.':
        '将它们作为高亮、区域和绘图收录到你的标注笔记中。PDF 文件不会改变。',
    'New note for pages…': '为页面范围新建笔记…',
    '{count} parts of the annotation note are damaged. The annotations that can be read are shown; nothing can be changed here until the note is repaired.':
        '{count} 处标注笔记内容已损坏。能读取的批注仍会显示；在笔记修复之前，此处无法进行任何修改。',
    'One part of the annotation note is damaged. The annotations that can be read are shown; nothing can be changed here until the note is repaired.':
        '标注笔记有 1 处内容已损坏。能读取的批注仍会显示；在笔记修复之前，此处无法进行任何修改。',
    'Line {line}': '第 {line} 行',
    '…and {count} more.': '……另有 {count} 处。',
    'Read the note again': '重新读取笔记',
    'Retry loading annotations': '重试加载批注',
    'Updated from Annotator 0.2? Your notes work as they are.': '从 Annotator 0.2 升级而来？你的笔记可照常使用。',
    Check: '检查',
    Dismiss: '忽略',
    '{count} unfinished drafts saved': '{count} 个未完成草稿已保存',
    '{count} unfinished draft saved': '{count} 个未完成草稿已保存',
    Review: '查看',

    // ── Composer ─────────────────────────────────────────────────────────
    Edit: '编辑',
    Reply: '回复',
    'Text box · page {page}': '文本框 · 第 {page} 页',
    'Page note': '页面笔记',
    'New note': '新建笔记',
    'Highlight colour': '高亮颜色',
    'Use {colour}': '使用{colour}',
    'Add a note… (optional)': '添加笔记…（可选）',
    'Type the words for the page…': '输入页面上的文字…',
    'Write a note…': '撰写笔记…',
    Preview: '预览',
    'Tags, separated by commas': '标签，用逗号分隔',
    'Suggested tags': '建议的标签',
    'Save changes': '保存修改',
    'Save annotation': '保存批注',
    Cancel: '取消',
    'Changed elsewhere · Compare': '已在别处修改 · 比较',
    'This annotation was changed outside this editor. Compare before saving.':
        '这条批注已在编辑器之外被修改。保存前请先比较。',
    'Use current selection': '使用当前选择',
    'Attach this draft to the passage currently selected in its source': '将此草稿附加到来源中当前选中的段落',
    'Save with {key}+Enter, cancel with Escape': '按 {key}+Enter 保存，按 Escape 取消',
    Bold: '粗体',
    Italic: '斜体',
    Link: '链接',
    Quote: '引用',

    // ── Cards and menus ──────────────────────────────────────────────────
    'Hide replies ({count})': '隐藏回复（{count}）',
    'Show replies ({count})': '显示回复（{count}）',
    'Message not available.': '消息不可用。',
    'Unavailable annotation': '不可用的批注',
    'Go to passage': '前往段落',
    'Edit quote…': '编辑引文…',
    'Rename heading…': '重命名标题…',
    'Change the drawing': '修改绘图',
    'Copy quote': '复制引文',
    'Quote copied.': '引文已复制。',
    'Copy as Markdown': '复制为 Markdown',
    'Copy annotation link': '复制批注链接',
    'Recognise its words again…': '重新识别其中的文字…',
    'Recognise its words…': '识别其中的文字…',
    'Delete…': '删除…',
    '{place}: go there': '{place}：前往该处',
    'Picture: go to it': '图片：前往查看',
    'Picture: {about}: go to it': '图片：{about}，前往查看',
    Picture: '图片',
    'About the picture: {about}': '图片说明：{about}',
    Drawing: '绘图',
    'Text box': '文本框',
    Area: '区域',
    '{what} on page {page}: go to it': '{what}，第 {page} 页：前往查看',
    'Text in the area: {inside}': '区域内的文字：{inside}',
    'The drawing': '绘图',
    'Go to highlighted passage': '前往高亮段落',
    'Quote edited': '引文已编辑',
    'Quote edited. Show or change it.': '引文已编辑。可以显示或修改。',
    More: '更多',
    Less: '收起',
    'Show annotations tagged {tag}': '显示标记为 {tag} 的批注',
    'Rename tag in this source…': '在此来源中重命名标签…',
    'Open the source to locate this annotation.': '打开来源以定位这条批注。',
    'Change colour ({colour})': '更改颜色（{colour}）',
    'Choose highlight colour': '选择高亮颜色',
    'Change style ({style})': '更改样式（{style}）',
    'Choose mark style': '选择标记样式',
    Highlight: '高亮',
    Underline: '下划线',
    'Strike-out': '删除线',
    Squiggly: '波浪线',
    'Delete this annotation?': '删除这条批注？',
    Delete: '删除',
    Yellow: '黄色',
    Orange: '橙色',
    Pink: '粉色',
    Purple: '紫色',
    Blue: '蓝色',
    Green: '绿色',
    'Not located': '未定位',

    // ── Results and overview strip ───────────────────────────────────────
    '{count} results in annotations and page notes': '批注和页面笔记中共 {count} 条结果',
    '{count} result in annotations and page notes': '批注和页面笔记中共 {count} 条结果',
    '{count} highlights': '{count} 处高亮',
    '{count} highlight': '{count} 处高亮',
    '{index} of {total}: {text}': '第 {index} 个，共 {total} 个：{text}',
    annotation: '批注',
    '{count} highlights across the source': '整个来源中共 {count} 处高亮',
    '{count} highlight across the source': '整个来源中共 {count} 处高亮',
    '{count} highlights; arrow keys step through them': '共 {count} 处高亮；用方向键逐条浏览',
    '{count} highlight; arrow keys step through them': '共 {count} 处高亮；用方向键逐条浏览',

    // ── Empty states ─────────────────────────────────────────────────────
    'No matching annotations.': '没有匹配的批注。',
    'Try fewer words, or clear the filter.': '请少输入几个词，或清除筛选。',
    'No page notes yet.': '还没有页面笔记。',
    'Page notes are thoughts about the whole source. Use the note button above.':
        '页面笔记是关于整个来源的想法。请使用上方的笔记按钮。',
    'Nothing open to annotate': '没有可批注的内容',
    'Open a PDF, a book, a saved web page or a video note and its annotations appear here.':
        '打开 PDF、书籍、已保存的网页或视频笔记，其批注会显示在这里。',
    'No selectable text here': '此处没有可选择的文字',
    'This PDF is pictures of pages (a scan), so there are no words to highlight. Mark an area to keep a picture of part of a page with a note, draw on the page, or type on it.':
        '这份 PDF 是页面的图片（扫描件），没有可高亮的文字。可以标记区域，将页面某部分的图片与笔记一起保存；也可以在页面上绘图或输入文字。',
    'Mark an area': '标记区域',
    'Draw on the page': '在页面上绘图',
    'Add text box': '添加文本框',
    'Select text to highlight it': '选择文字以高亮',
    'Pick a colour from the bar that appears, or choose Note to write about the passage. From the keyboard: ':
        '在出现的操作栏中选择颜色，或选择“笔记”来撰写关于该段落的笔记。键盘操作：',
    ' to highlight, ': ' 高亮，',
    ' to add a note, or ': ' 添加笔记，或 ',
    ' for a colour.': ' 选择颜色。',
    'One page of this PDF is a picture of a page, with no words to select.':
        '这份 PDF 中有 1 页是页面图片，没有可供选择的文字。',
    '{count} pages of this PDF are pictures of pages, with no words to select.':
        '这份 PDF 中有 {count} 页是页面图片，没有可供选择的文字。',

    // ── Labels read out and shown as tooltips ────────────────────────────
    'Sort annotations': '排序批注',
    'Open the note at line {line}': '打开第 {line} 行的笔记',
    'Edit annotation': '编辑批注',
    'Reply to annotation': '回复批注',
    'Delete annotation': '删除批注',
    'Confirm annotation deletion': '确认删除批注',
    'Search annotations · narrow with tag:idea, text:…, quote:… or since:7day':
        '搜索批注 · 可用 tag:idea、text:…、quote:… 或 since:7day 缩小范围'
};

/** Translate sidebar text, falling back to the English source when no translation exists. */
export function sidebarText(source: string, values: Readonly<Record<string, string | number>> = {}): string {
    if (textLanguage() === 'en') return fillPlaceholders(source, values);
    return fillPlaceholders(SIDEBAR_ZH[source] ?? source, values);
}
