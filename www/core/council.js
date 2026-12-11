export const COUNCIL_VERSION = '1.0.0';

const CANONICAL_COUNCILLORS = Object.freeze([
    Object.freeze({
        id: 0,
        key: 'solon',
        name: 'Solon',
        emoji: '🐚',
        role: 'Possibilities'
    }),
    Object.freeze({
        id: 1,
        key: 'vertex',
        name: 'Vertex',
        emoji: '⚙️',
        role: 'Structure'
    }),
    Object.freeze({
        id: 2,
        key: 'suma',
        name: 'Suma',
        emoji: '⚖️',
        role: 'Resources'
    }),
    Object.freeze({
        id: 3,
        key: 'lumen',
        name: 'Lumen',
        emoji: '💡',
        role: 'Insight'
    }),
    Object.freeze({
        id: 4,
        key: 'prism',
        name: 'Prism',
        emoji: '🔭',
        role: 'Perspective'
    })
]);

export function getCanonicalCouncillors() {
    return CANONICAL_COUNCILLORS;
}

export function findCouncillor(key) {
    return CANONICAL_COUNCILLORS.find(c => c.key === key);
}

export function createCouncil(overrides = {}) {
    return CANONICAL_COUNCILLORS.map(base => ({
        ...base,
        weight: 1.0,
        vote: null,
        performance: { supported: 0, total: 0 },
        memory: {
            observations: [],
            decisions: [],
            outcomes: [],
            patterns: [],
            hypotheses: []
        },
        ...overrides
    }));
}

export function resetCouncilState(council) {
    return createCouncil();
}
