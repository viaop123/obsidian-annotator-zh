// The selection bar keeps English source strings as stable keys. A missing
// translation must fall back to that source text, and named placeholders must
// be filled without consuming Obsidian template words such as {{title}}.
import test from 'node:test';
import assert from 'node:assert/strict';
import { selectionText } from '../src/selection-i18n.ts';

test('selection bar controls are translated', () => {
    assert.equal(selectionText('Annotation actions'), '批注操作');
    assert.equal(selectionText('Note'), '笔记');
    assert.equal(selectionText('Underline'), '下划线');
    assert.equal(selectionText('Shift-click to mark it and copy its link.'), '按住 Shift 点击可标记并复制其链接。');
});

test('selection bar sentences fill named values', () => {
    assert.equal(selectionText('Annotate selection ({key})', { key: 'a' }), '标注所选内容（a）');
    assert.equal(
        selectionText('Mark style: {style} ({key})', { style: '下划线', key: 's' }),
        '标记样式：下划线（s）'
    );
    assert.equal(
        selectionText('{action} in {colour} ({key})', { action: '下划线', colour: '黄色', key: '1' }),
        '用黄色下划线（1）'
    );
});

test('missing translations and template words fall back without loss', () => {
    assert.equal(selectionText('A control added upstream'), 'A control added upstream');
    assert.equal(
        selectionText('A {{title}} with a {key} field.', { title: 'wrong', key: 'a' }),
        'A {{title}} with a a field.'
    );
});

test('the host can ask for the English source text', () => {
    const scope = /** @type {{ __annotatorTextLanguage?: string }} */ (globalThis);
    scope.__annotatorTextLanguage = 'en';
    try {
        assert.equal(
            selectionText('Mark style: {style} ({key})', { style: 'Underline', key: 's' }),
            'Mark style: Underline (s)'
        );
        assert.equal(
            selectionText('{action} in {colour} ({key})', { action: 'Strike out', colour: 'Yellow', key: 'h' }),
            'Strike out in Yellow (h)'
        );
        assert.equal(selectionText('Annotate selection ({key})', { key: 'a' }), 'Annotate selection (a)');
    } finally {
        delete scope.__annotatorTextLanguage;
    }
    assert.equal(selectionText('Note'), '笔记');
});
