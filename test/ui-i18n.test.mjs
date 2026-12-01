// The note composer and page-appearance panel keep English source strings as
// stable keys. A missing translation must fall back to that source text, and
// named placeholders must not consume Obsidian template words such as
// {{title}}.
import test from 'node:test';
import assert from 'node:assert/strict';
import { uiText } from '../src/ui-i18n.ts';

test('composer and appearance controls are translated', () => {
    assert.equal(uiText('Write a note…'), '撰写笔记…');
    assert.equal(uiText('Save'), '保存');
    assert.equal(uiText('Cancel'), '取消');
    assert.equal(uiText('Auto'), '自动');
    assert.equal(uiText('White page'), '白色页面');
});

test('composer and appearance sentences fill named values', () => {
    assert.equal(uiText('Text box · page {page}', { page: 3 }), '文本框 · 第 3 页');
    assert.equal(uiText('Use {colour}', { colour: '黄色' }), '使用黄色');
    assert.equal(uiText('{key} ↵ to save · Esc to close', { key: 'Ctrl' }), '按 Ctrl ↵ 保存 · Esc 关闭');
    assert.equal(uiText('{label} page', { label: '自动' }), '自动页面');
});

test('missing translations and template words fall back without loss', () => {
    assert.equal(uiText('A composer field added upstream'), 'A composer field added upstream');
    assert.equal(
        uiText('A note about {{title}} and a {key} field.', { title: 'wrong', key: 'Ctrl' }),
        'A note about {{title}} and a Ctrl field.'
    );
});

test('the host can ask for the English source text', () => {
    const scope = /** @type {{ __annotatorTextLanguage?: string }} */ (globalThis);
    scope.__annotatorTextLanguage = 'en';
    try {
        assert.equal(uiText('Darken pictures too'), 'Darken pictures too');
        assert.equal(uiText('Page colour'), 'Page colour');
        assert.equal(uiText('{label} page', { label: 'Auto' }), 'Auto page');
        assert.equal(uiText('Text box · page {page}', { page: 3 }), 'Text box · page 3');
    } finally {
        delete scope.__annotatorTextLanguage;
    }
    assert.equal(uiText('Save'), '保存');
});
