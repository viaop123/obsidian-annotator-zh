import { fillPlaceholders, textLanguage } from './i18n-locale.ts';

/**
 * Chinese text for the notices the main flow shows.
 *
 * English source text is the key. Text added upstream therefore falls back to
 * its English source until a translation is added here. Placeholders such as
 * {path} are filled from the values given to `flowText`; Obsidian template
 * words such as {{title}} are left alone.
 */
const FLOW_ZH: Readonly<Record<string, string>> = {
    // ── Opening and reading sources ──────────────────────────────────────
    'Another plugin already answers "annotator-open" addresses, so Annotator cannot. The rest of Annotator works as usual.':
        '另一个插件已在响应 “annotator-open” 地址，因此 Annotator 无法响应。Annotator 的其余功能照常可用。',
    'Some saved drafts could not be loaded. Their original data is retained in plugin settings.':
        '部分已保存的草稿无法加载。其原始数据仍保留在插件设置中。',
    'Open a video note first.': '请先打开视频笔记。',
    'Drag over the part of the page to keep. Escape cancels.': '在页面上拖拽要保留的部分。按 Escape 取消。',
    'Open a PDF to mark an area, or a book or a web page to keep one of its pictures.':
        '打开 PDF 以标记区域，或打开书籍、网页以保留其中一张图片。',
    'Open a source to annotate first.': '请先打开要批注的来源。',
    'Open a source with annotations first.': '请先打开带有批注的来源。',
    'Draw on the page. Done keeps it; Escape leaves.': '在页面上绘图。点击“完成”保留；按 Escape 退出。',
    'Tap where the words go. Cancel leaves.': '点按文字要放置的位置。点击“取消”退出。',
    'Click where the words go, or drag to set the width. Escape leaves.':
        '点击文字要放置的位置，或拖拽设定宽度。按 Escape 退出。',
    'Open a PDF, book, page or video to read it full screen.': '打开 PDF、书籍、页面或视频以全屏阅读。',
    'Select an annotation first.': '请先选择一条批注。',
    "This file was renamed outside the vault, and its annotation note still names it as {original}. To read it with its annotations again, point the note's annotation-target at {path}.":
        '此文件已在库外重命名，而其标注笔记仍将其记录为 {original}。若要再次连同批注一起读取它，请将笔记的 annotation-target 指向 {path}。',
    '{message} To annotate it, move or copy it into the vault.': '{message} 若要批注它，请将其移入或复制到库中。',
    'Open a web page first.': '请先打开网页。',
    'The template for new annotation notes was not found; the note starts with its heading instead.':
        '未找到新建标注笔记所用的模板；笔记将改为从标题开始。',
    'The template for new annotation notes cannot be used as it is; the note starts with its heading instead.':
        '新建标注笔记所用的模板无法按原样使用；笔记将改为从标题开始。',
    'Open a PDF to make an annotation note for some of its pages.': '打开 PDF 以针对其中若干页新建标注笔记。',
    'This file is outside your vault. Move or copy it into the vault to annotate it.':
        '此文件位于你的库之外。请将其移入或复制到库中再进行批注。',
    '{name} made for {pages} of {source}.': '已为 {source} 的 {pages} 创建 {name}。',
    'Open a PDF, a book, a saved reading copy or the core Web viewer first.':
        '请先打开 PDF、书籍、已保存的阅读副本或核心 Web 查看器。',
    'No highlights in this source yet.': '此来源中还没有高亮。',
    'Select a reference in a PDF first.': '请先在 PDF 中选择一条参考文献。',
    'Draft kept. Reopen it from “unfinished drafts”.': '草稿已保留。可从“未完成草稿”重新打开。',

    // ── Headings, areas and pictures ─────────────────────────────────────
    '{count} heading added to {note}.': '已向 {note} 添加 {count} 个标题。',
    '{count} headings added to {note}.': '已向 {note} 添加 {count} 个标题。',
    'No annotation in {note} is without a heading.': '{note} 中没有缺少标题的批注。',
    'No heading is set to move annotations under. Name one in Annotator\'s settings, in "Write new annotations under this heading" (for example "## Highlights"), then run this command again. Nothing was moved.':
        '未设置用于归置批注的标题。请在 Annotator 设置的“将新标注写入此标题下”（例如“## Highlights”）中指定一个标题，然后再次运行此命令。未移动任何内容。',
    'Every annotation in {note} is under “{heading}” already.': '{note} 中的每条批注都已归在“{heading}”之下。',
    'The annotations of {note} are back where they were.': '{note} 的批注已回到原来的位置。',
    'Still saving the last change; mark the area again in a moment.': '仍在保存上一处修改；请稍后重新标记区域。',
    'This page gave no picture to keep; the area is saved without one.':
        '此页面未提供可保留的图片；该区域将在不附带图片的情况下保存。',
    'Still saving the last change; choose the picture again in a moment.': '仍在保存上一处修改；请稍后重新选择图片。',
    'This picture could not be taken from the page; its note is saved without it.':
        '无法从页面中获取此图片；其笔记将在不附带图片的情况下保存。',
    'This picture could not be read from the book; its note is saved without it.':
        '无法从书中读取此图片；其笔记将在不附带图片的情况下保存。',
    'Still saving the last change; the drawing was not deleted.': '仍在保存上一处修改；绘图未被删除。',
    'Still saving the last change; the drawing was not changed. Try again in a moment.':
        '仍在保存上一处修改；绘图未修改。请稍后再试。',
    "Go to the drawing's page to change it.": '前往绘图所在页面以修改它。',
    'Still saving the last change; the drawing was not kept. Draw it again in a moment.':
        '仍在保存上一处修改；绘图未保留。请稍后重新绘制。',

    // ── Saving, restoring and linking annotations ────────────────────────
    'Annotation updated.': '批注已更新。',
    'Annotation saved to Markdown.': '批注已保存到 Markdown。',
    'Picture copied.': '图片已复制。',
    'Annotation restored.': '批注已恢复。',
    'Renamed “{from}” to “{next}” on {count} annotation.': '已将 {count} 条批注上的“{from}”重命名为“{next}”。',
    'Renamed “{from}” to “{next}” on {count} annotations.': '已将 {count} 条批注上的“{from}”重命名为“{next}”。',
    'No annotation here is tagged “{from}”.': '此处的批注都没有“{from}”标签。',
    'Draft restored. Re-select a passage if its source context has changed; the comment and tags remain recoverable.':
        '草稿已恢复。若其来源上下文已改变，请重新选择段落；评论和标签仍可恢复。',
    'Imported {count} annotations. Original JSON retained in {archive}':
        '已导入 {count} 条批注。原始 JSON 保留在 {archive}',
    'Exported Hypothesis JSON to {path}': '已将 Hypothesis JSON 导出到 {path}',
    'Annotation link copied.': '批注链接已复制。',
    'The annotation note {note} has a damaged block (line {line}). Nothing was changed. Repair the note, then try again.':
        '标注笔记 {note} 有一处损坏的内容块（第 {line} 行）。未更改任何内容。请修复笔记后重试。',
    'The annotation note has a damaged block (line {line}). Nothing was changed. Repair the note, then try again.':
        '标注笔记有一处损坏的内容块（第 {line} 行）。未更改任何内容。请修复笔记后重试。',

    // ── Taking in PDF annotations and links ───────────────────────────────
    'Open a PDF to take in the annotations it holds.': '打开 PDF 以收录其中包含的批注。',
    'Still saving the last change; try again in a moment.': '仍在保存上一处修改；请稍后再试。',
    'Reading the annotations in the PDF…': '正在读取 PDF 中的批注…',
    'This PDF is encrypted; the annotations inside it cannot be read.': '此 PDF 已加密；无法读取其中的批注。',
    '{error} Nothing was taken in.': '{error} 未收录任何内容。',
    "All {count} of the PDF's annotations are in your notes already.": '此 PDF 的全部 {count} 条批注均已在你的笔记中。',
    "None of the PDF's {count} annotations could be placed.": '此 PDF 的 {count} 条批注均无法放置。',
    'The only annotations in this PDF are ones this reader exported.': '此 PDF 中仅有的批注是由此阅读器导出的。',
    'This PDF holds no annotations from other programs.': '此 PDF 中没有来自其他程序的批注。',
    "None of the PDF's {count} annotations is on a page one of its annotation notes holds, so none was taken in.":
        '此 PDF 的 {count} 条批注均不在其任何标注笔记所涵盖的页面上，因此未收录任何内容。',
    '{count} annotation taken in from the PDF.': '已从 PDF 收录 {count} 条批注。',
    '{count} annotations taken in from the PDF.': '已从 PDF 收录 {count} 条批注。',
    ' {count} was here already.': ' 已有 {count} 条在此。',
    ' {count} were here already.': ' 已有 {count} 条在此。',
    ' {count} could not be placed.': ' {count} 条无法放置。',
    ' {count} on pages none of its annotation notes holds was left out.':
        ' {count} 条位于其标注笔记未涵盖的页面上，已略过。',
    ' {count} on pages none of its annotation notes holds were left out.':
        ' {count} 条位于其标注笔记未涵盖的页面上，已略过。',
    ' The PDF file is unchanged.': ' PDF 文件未改变。',
    'Open a PDF to take in the links to its passages.': '打开 PDF 以收录指向其段落的链接。',
    'No note links to a passage of this PDF.': '没有笔记链接到此 PDF 的段落。',
    'Reading the links to this PDF…': '正在读取指向此 PDF 的链接…',
    'All {count} linked place is in your notes already.': '全部 {count} 个链接位置均已在你的笔记中。',
    'All {count} linked places are in your notes already.': '全部 {count} 个链接位置均已在你的笔记中。',
    'None of the {count} linked place could be placed: {reason}': '{count} 个链接位置均无法放置：{reason}',
    'None of the {count} linked places could be placed: {reason}': '{count} 个链接位置均无法放置：{reason}',
    "None of the {count} linked place is on a page one of this PDF's annotation notes holds, so none was taken in.":
        '{count} 个链接位置均不在此 PDF 的任何标注笔记所涵盖的页面上，因此未收录任何内容。',
    "None of the {count} linked places are on a page one of this PDF's annotation notes holds, so none was taken in.":
        '{count} 个链接位置均不在此 PDF 的任何标注笔记所涵盖的页面上，因此未收录任何内容。',
    " {count} on pages none of this PDF's annotation notes holds was left out.":
        ' {count} 条位于此 PDF 的标注笔记未涵盖的页面上，已略过。',
    " {count} on pages none of this PDF's annotation notes holds were left out.":
        ' {count} 条位于此 PDF 的标注笔记未涵盖的页面上，已略过。',

    // ── Highlighting every match ─────────────────────────────────────────
    'Every match can be highlighted in PDFs and books. A video has no text to look through.':
        '在 PDF 和书籍中可以高亮所有匹配项。视频没有可供查找的文字。',
    'Every match can be highlighted in PDFs and books; web pages are not looked through yet.':
        '在 PDF 和书籍中可以高亮所有匹配项；网页暂不支持查找。',
    'Open a PDF or a book to highlight every match of a word or phrase.':
        '打开 PDF 或书籍以高亮某个词或短语的所有匹配项。',
    'This PDF has no text to look through: its pages are pictures (a scan). Mark an area or draw on it instead.':
        '此 PDF 没有可供查找的文字：其页面是图片（扫描件）。请改为标记区域或在页面上绘图。',
    'Looking for “{words}”…': '正在查找“{words}”…',
    'The document’s text is still being read; try again in a moment.': '文档文字仍在读取中；请稍后再试。',
    '“{words}” occurs in more than {limit} places: too many to highlight in one step. Nothing was highlighted.':
        '“{words}”出现超过 {limit} 处：一次高亮过多。未高亮任何内容。',
    'Every match of “{words}” is highlighted already.': '“{words}”的所有匹配项都已高亮。',
    'No match of “{words}” here.': '此处没有“{words}”的匹配项。',
    'None of the {count} matches of “{words}” could be anchored; nothing was highlighted.':
        '“{words}”的 {count} 个匹配项均无法锚定；未高亮任何内容。',
    "None of the {count} matches of “{words}” is on a page one of this PDF's annotation notes holds; nothing was highlighted.":
        '“{words}”的 {count} 个匹配项均不在此 PDF 的任何标注笔记所涵盖的页面上；未高亮任何内容。',
    '{count} highlight removed.': '已移除 {count} 处高亮。',
    '{count} highlights removed.': '已移除 {count} 处高亮。',
    ' {count} was changed since and was kept.': ' {count} 处此后有改动，已保留。',
    ' {count} were changed since and were kept.': ' {count} 处此后有改动，已保留。',

    // ── PDF details, text recognition and export ─────────────────────────
    'Open a PDF to add its details to its note.': '打开 PDF 以将其详细信息添加到笔记。',
    'This PDF says nothing about itself: no title, author or date is recorded in it.':
        '此 PDF 没有关于自身的信息：其中未记录标题、作者或日期。',
    'Added to the note: {details}.': '已添加到笔记：{details}。',
    'The note already has every detail this PDF records.': '笔记已包含此 PDF 记录的所有详细信息。',
    'Open a scanned PDF to recognise its text.': '打开扫描版 PDF 以识别其文字。',
    'Text is being recognised in {file}. Stop that first.': '正在识别 {file} 中的文字。请先停止该操作。',
    'Text cannot be recognised on this device. A searchable copy made on another device can be read here.':
        '此设备上无法识别文字。在另一台设备上生成的可搜索副本可在此处阅读。',
    'The PDF is still being read; try again in a moment.': 'PDF 仍在读取中；请稍后再试。',
    'Every page of this PDF has text already, so there is nothing to recognise.':
        '此 PDF 的每一页都已有文字，因此无需识别。',
    'The copy, {path}, has the words of every scanned page already. To read them in another language, open it and use "Recognise text again in another language…".':
        '副本 {path} 已包含每一扫描页的文字。要换一种语言读取，请打开它并使用“用其他语言重新识别文字…”。',
    'Open the copy': '打开副本',
    'This PDF holds no recognised text to read again. Recognise its text first.':
        '此 PDF 中没有可重新读取的已识别文字。请先识别其文字。',
    'This copy has been changed by another program since its text was recognised, so that text cannot be taken out of it again. Recognise the original PDF instead.':
        '此副本自文字识别后被其他程序修改过，因此无法再次从中提取文字。请改为识别原始 PDF。',
    'Stopped. The copy is as it was.': '已停止。副本保持原状。',
    'No words were recognised in {language}, so the copy is as it was.':
        '在 {language} 中未识别出任何文字，因此副本保持原状。',
    ' No copy was written.': ' 未写入任何副本。',
    'The area could not be drawn to be read.': '无法绘制该区域以供读取。',
    'No words were recognised in this area.': '此区域未识别出任何文字。',
    'No page could be written.': '无法写入任何页面。',
    '{path} is not in the vault any more: it was moved to the trash or deleted.':
        '{path} 已不在库中：它被移到回收站或已删除。',
    'Open a PDF to export it with its annotations.': '打开 PDF 以导出带批注的版本。',
    'Still saving the last change; export again in a moment.': '仍在保存上一处修改；请稍后重新导出。',
    'Drawing annotations into a copy of the PDF…': '正在将批注绘制到 PDF 副本中…',
    'Writing annotations into a copy of the PDF…': '正在将批注写入 PDF 副本中…',
    'None of the {count} annotations could be placed in this PDF, so there is nothing to export.':
        '{count} 条批注均无法放置在此 PDF 中，因此没有可导出的内容。',
    'This PDF has no annotations to export.': '此 PDF 没有可导出的批注。',
    '{error} Nothing was exported.': '{error} 未导出任何内容。',
    'Summary saved to {path}': '摘要已保存到 {path}',
    '{count} annotation notes written to {folder}': '已将 {count} 份标注笔记写入 {folder}',
    '{path} made. It lists every note that has an annotation-target or a “{alias}” property.':
        '已生成 {path}。它列出所有带有 annotation-target 或“{alias}”属性的笔记。',
    '{path} made. It lists every note that has an annotation-target.':
        '已生成 {path}。它列出所有带有 annotation-target 的笔记。',
    'The property is now “{renamed}”. Open the note again, or run “Switch between reader and Markdown note”.':
        '属性现已改为“{renamed}”。请重新打开笔记，或运行 “Switch between reader and Markdown note”。',
    'Nothing to rename: the note has changed since.': '没有可重命名的内容：笔记此后已发生变化。',

    // ── Opening files, addresses and sources ─────────────────────────────
    'Too many files were asked for at once. Annotator takes the first twenty and leaves the rest.':
        '一次请求的文件过多。Annotator 只处理前二十个，其余略过。',
    '{refusal} "Open with Annotator", installed from Annotator\'s settings, carries the key.':
        '{refusal} 从 Annotator 设置中安装的“Open with Annotator”带有密钥。',
    'The address names a folder, not a file. Nothing was opened.': '该地址指向文件夹而非文件。未打开任何内容。',
    'Waiting for the file to appear in the vault… Click this message to stop waiting.':
        '正在等待文件出现在库中… 点击此消息可停止等待。',
    "The file is in the vault's folder, but Obsidian has not taken it in yet. Open it from the file list when it appears.":
        '文件已在库的文件夹中，但 Obsidian 尚未将其收录。等它出现后，请从文件列表中打开。',
    'No such file appeared in the vault. Nothing was opened.': '库中未出现此文件。未打开任何内容。',
    'Opening {host} in Annotator…': '正在 Annotator 中打开 {host}…',
    'Copied “{note}” into the vault.': '已将“{note}”复制到库中。',
    'This file has changed since it was copied into the vault. The copy is shown. "Refresh cached PDF or EPUB" in the command palette takes the new version in.':
        '此文件在复制到库中后已发生变化。当前显示的是副本。使用命令面板中的 “Refresh cached PDF or EPUB” 可获取新版本。',
    'Preparing {kind} for reading…': '正在准备 {kind} 以供阅读…',
    'Downloading {kind} for reading…': '正在下载 {kind} 以供阅读…',
    'Open a source that is read where it is, outside the vault, first.': '请先打开一个在库外就地读取的来源。',
    'Copied into the vault as {path}. Its annotations are the same; the file outside the vault is no longer read for this note.':
        '已作为 {path} 复制到库中。其批注保持不变；此笔记不再读取库外的文件。',
    '{removed} download removed; {kept} open in a tab kept.':
        '已移除 {removed} 个下载；{kept} 个在标签页中打开的已保留。',
    '{removed} download removed.': '已移除 {removed} 个下载。',
    '{removed} downloads removed; {kept} open in a tab kept.':
        '已移除 {removed} 个下载；{kept} 个在标签页中打开的已保留。',
    '{removed} downloads removed.': '已移除 {removed} 个下载。',
    'The download cache is empty.': '下载缓存为空。',
    'One annotation of this note was made on another version of this PDF: the file has changed since. Passages are found by their words and marked in the list; areas and drawings from the other version are not placed. Annotate a copy in the vault to keep one version fixed.':
        '此笔记中有 1 条批注是在此 PDF 的另一个版本上创建的：文件此后已发生变化。段落会按其文字找到并在列表中标记；另一个版本中的区域和绘图不会被放置。若要固定使用一个版本，请对库中的副本进行批注。',
    '{count} annotations of this note were made on another version of this PDF: the file has changed since. Passages are found by their words and marked in the list; areas and drawings from the other version are not placed. Annotate a copy in the vault to keep one version fixed.':
        '此笔记中有 {count} 条批注是在此 PDF 的另一个版本上创建的：文件此后已发生变化。段落会按其文字找到并在列表中标记；另一个版本中的区域和绘图不会被放置。若要固定使用一个版本，请对库中的副本进行批注。',
    'Reading a new {kind} revision for review…': '正在读取新的 {kind} 修订版本以供查看…',
    'Source bytes are unchanged.': '来源字节未改变。',
    'Source revision selected. The earlier download stays in the cache, and the notes are unchanged.':
        '已选择来源修订版本。较早的下载仍保留在缓存中，笔记未改变。',
    'Source revision selected. Previous cached files and all annotation notes were retained.':
        '已选择来源修订版本。先前缓存的文件和所有标注笔记均已保留。',
    'This revision is already selected.': '已选择此修订版本。',
    'A reading copy of {name} was made beside it. The HTML file is unchanged.':
        '已在其旁边生成 {name} 的阅读副本。HTML 文件未改变。',
    'Offline Markdown reading copy saved.': '离线 Markdown 阅读副本已保存。',
    'Draft comment copied.': '草稿评论已复制。'
};

/** Translate main-flow notice text, falling back to the English source when no translation exists. */
export function flowText(source: string, values: Readonly<Record<string, string | number>> = {}): string {
    if (textLanguage() === 'en') return fillPlaceholders(source, values);
    return fillPlaceholders(FLOW_ZH[source] ?? source, values);
}
