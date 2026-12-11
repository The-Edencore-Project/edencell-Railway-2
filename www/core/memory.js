export const MEMORY_VERSION = '1.0.0';

export const MEMORY_CATEGORIES = Object.freeze({
    OBSERVATIONS: 'observations',
    DECISIONS: 'decisions',
    OUTCOMES: 'outcomes',
    PATTERNS: 'patterns',
    HYPOTHESES: 'hypotheses'
});

export const MAX_RECORDS = 100;

export function recordMemory(council, councillorKey, category, item, timestamp = Date.now()) {
    const councillor = council.find(c => c.key === councillorKey);
    if (!councillor) return council;

    if (!Object.values(MEMORY_CATEGORIES).includes(category)) {
        throw new Error(`Unknown memory category: ${category}`);
    }

    const newRecord = { timestamp, ...item };
    const updatedCouncillor = { ...councillor };
    updatedCouncillor.memory = { ...councillor.memory };
    updatedCouncillor.memory[category] = [
        ...updatedCouncillor.memory[category],
        newRecord
    ].slice(-MAX_RECORDS);

    return council.map(c => c.key === councillorKey ? updatedCouncillor : c);
}
