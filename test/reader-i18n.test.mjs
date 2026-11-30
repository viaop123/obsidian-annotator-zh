// Reader toolbars keep English source strings as stable keys. A missing
// translation must fall back to that source text, and named placeholders must
// be filled without consuming Obsidian template words such as {{title}}.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readerText } from '../src/reader-i18n.ts';

test('reader toolbar buttons and titles are translated', () => {
    assert.equal(readerText('Page colour'), '页面颜色');
    assert.equal(readerText('Scroll'), '滚动');
    assert.equal(readerText('New annotation'), '新建批注');
    assert.equal(readerText('Save annotation'), '保存批注');
});

test('reader translations fill named values', () => {
    assert.equal(readerText('Page {page}', { page: 3 }), '第 3 页');
    assert.equal(readerText('Back to page {page}', { page: 7 }), '返回第 7 页');
    assert.equal(readerText('{title}, {count} annotations', { title: '第一章', count: 2 }), '第一章，2 条批注');
});

test('missing translations and template words fall back without loss', () => {
    assert.equal(readerText('A reader label added upstream'), 'A reader label added upstream');
    assert.equal(
        readerText('A note about {{title}} and a {count} field.', { title: 'wrong', count: 2 }),
        'A note about {{title}} and a 2 field.'
    );
    assert.equal(readerText('{{title}}', { title: 'wrong' }), '{{title}}');
});

test('the host can ask for the English source text', () => {
    const scope = /** @type {{ __annotatorTextLanguage?: string }} */ (globalThis);
    scope.__annotatorTextLanguage = 'en';
    try {
        assert.equal(readerText('Page colour'), 'Page colour');
        assert.equal(readerText('Page {page}', { page: 3 }), 'Page 3');
        assert.equal(readerText('{count} passage.', { count: 1 }), '1 passage.');
    } finally {
        delete scope.__annotatorTextLanguage;
    }
    assert.equal(readerText('Save annotation'), '保存批注');
});
