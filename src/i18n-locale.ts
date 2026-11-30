/**
 * Which language the plugin's own text is shown in.
 *
 * The plugin speaks Chinese. The tests of the host's own behaviour still read
 * the English source: their fixture (test/support/obsidian.ts) asks for it
 * through the global below, so an assertion about a label is about the host,
 * not about the translation. Nothing in the app sets it.
 */
export type TextLanguage = 'zh' | 'en';

export function textLanguage(): TextLanguage {
    const asked = (globalThis as { __annotatorTextLanguage?: unknown }).__annotatorTextLanguage;
    return asked === 'en' ? 'en' : 'zh';
}

/** Fill `{name}` placeholders, leaving Obsidian's own `{{title}}` template words alone. */
export function fillPlaceholders(template: string, values: Readonly<Record<string, string | number>>): string {
    return template.replace(
        /\{([A-Za-z][A-Za-z0-9]*)\}/g,
        (placeholder, name: string, offset: number, whole: string) => {
            if (whole[offset - 1] === '{' || whole[offset + placeholder.length] === '}') return placeholder;
            return Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : placeholder;
        }
    );
}
