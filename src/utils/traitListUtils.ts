export interface ParsedTraitItem {
    name: string;
    note?: string;
}

/**
 * Parses a trait/list field stored either as a JSON array (`[{ name, note }]` or `string[]`)
 * or as a legacy plain-text string (newline-, semicolon-, or comma-separated).
 */
export function parseTraitList(raw: string | undefined): ParsedTraitItem[] {
    if (!raw || !raw.trim()) return [];
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            const items = parsed.flatMap((item: any): ParsedTraitItem[] => {
                const name: string = typeof item === 'string' ? item : (item?.name || item?.title || '');
                const note: string | undefined = typeof item === 'object' && item?.note ? String(item.note) : undefined;
                if (!note && name.includes(',') && name.split(',').length > 2) {
                    return name
                        .split(',')
                        .map(s => ({ name: s.trim().replace(/^[•\-\*]\s*/, '').replace(/\.$/, '') }))
                        .filter(i => i.name.length > 0);
                }
                return [{ name: name.trim(), note }];
            }).filter(i => i.name.trim().length > 0);
            if (items.length > 0) return items;
        }
    } catch {
        // Fall back to plain-text splitting
    }

    const parts = raw.includes('\n')
        ? raw.split('\n')
        : raw.includes(';')
            ? raw.split(';')
            : raw.split(',');

    return parts
        .map(s => s.trim().replace(/^[•\-\*]\s*/, '').replace(/\.$/, ''))
        .filter(Boolean)
        .map(line => {
            const split = line.split(/:\s*(.+)/);
            return {
                name: split[0]?.trim() || line,
                note: split[1]?.trim() || undefined,
            };
        });
}
