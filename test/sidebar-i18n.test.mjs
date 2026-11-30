// The sidebar keeps English source strings as stable keys. A missing
// translation must fall back to that source text, and named placeholders must
// be filled without consuming Obsidian template words such as {{title}}.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sidebarText } from '../src/sidebar-i18n.ts';

test('sidebar buttons and titles are translated', () => {
    assert.equal(sidebarText('Annotations'), '批注');
    assert.equal(sidebarText('Hide highlights'), '隐藏高亮');
    assert.equal(sidebarText('Save annotation'), '保存批注');
    assert.equal(sidebarText('No matching annotations.'), '没有匹配的批注。');
});

test('sidebar translations fill named values', () => {
    assert.equal(sidebarText('Page Notes'), '页面笔记');
    assert.equal(
        sidebarText('Page {page} of {source}', { page: 10, source: 'Book' }),
        'Book 的第 10 页'
    );
    assert.equal(sidebarText('{count} unfinished drafts saved', { count: 1 }), '1 个未完成草稿已保存');
    assert.equal(
        sidebarText('Picture: {about}: go to it', { about: 'Bar chart of six trials' }),
        '图片：Bar chart of six trials，前往查看'
    );
});

test('missing translations and template words fall back without loss', () => {
    assert.equal(sidebarText('A sidebar label added upstream'), 'A sidebar label added upstream');
    assert.equal(
        sidebarText('A note about {{title}} and a {count} field.', { title: 'wrong', count: 2 }),
        'A note about {{title}} and a 2 field.'
    );
    assert.equal(sidebarText('{{title}}', { title: 'wrong' }), '{{title}}');
});

test('the host can ask for the English source text', () => {
    const scope = /** @type {{ __annotatorTextLanguage?: string }} */ (globalThis);
    scope.__annotatorTextLanguage = 'en';
    try {
        assert.equal(sidebarText('Save annotation'), 'Save annotation');
        assert.equal(sidebarText('Page {page} of {source}', { page: 10, source: 'Book' }), 'Page 10 of Book');
        assert.equal(sidebarText('Hide replies ({count})', { count: 2 }), 'Hide replies (2)');
    } finally {
        delete scope.__annotatorTextLanguage;
    }
    assert.equal(sidebarText('Save annotation'), '保存批注');
});
