// The main flow's notices keep English source strings as stable keys. A missing
// translation must fall back to that source text, and named placeholders must
// not consume Obsidian template words such as {{title}}.
import test from 'node:test';
import assert from 'node:assert/strict';
import { flowText } from '../src/flow-i18n.ts';

test('main-flow notices are translated', () => {
    assert.equal(flowText('Open a source to annotate first.'), '请先打开要批注的来源。');
    assert.equal(flowText('Select an annotation first.'), '请先选择一条批注。');
    assert.equal(flowText('Annotation saved to Markdown.'), '批注已保存到 Markdown。');
    assert.equal(flowText('Source bytes are unchanged.'), '来源字节未改变。');
});

test('notice sentences fill named values', () => {
    assert.equal(flowText('Opening {host} in Annotator…', { host: 'example.com' }), '正在 Annotator 中打开 example.com…');
    assert.equal(flowText('Summary saved to {path}', { path: 'notes/summary.md' }), '摘要已保存到 notes/summary.md');
    assert.equal(flowText('{count} highlights removed.', { count: 2 }), '已移除 2 处高亮。');
});

test('missing translations and template words fall back without loss', () => {
    assert.equal(flowText('A notice added upstream'), 'A notice added upstream');
    assert.equal(
        flowText('A note about {{title}} and a {key} field.', { title: 'wrong', key: 'Ctrl' }),
        'A note about {{title}} and a Ctrl field.'
    );
});

test('the host can ask for the English source text', () => {
    const scope = /** @type {{ __annotatorTextLanguage?: string }} */ (globalThis);
    scope.__annotatorTextLanguage = 'en';
    try {
        assert.equal(flowText('Open a source to annotate first.'), 'Open a source to annotate first.');
        assert.equal(flowText('{count} highlights removed.', { count: 2 }), '2 highlights removed.');
        assert.equal(flowText('Opening {host} in Annotator…', { host: 'example.com' }), 'Opening example.com in Annotator…');
    } finally {
        delete scope.__annotatorTextLanguage;
    }
    assert.equal(flowText('Open a source to annotate first.'), '请先打开要批注的来源。');
});
