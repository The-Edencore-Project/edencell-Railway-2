export const REPUTATION_VERSION = '1.0.0';

export const DEFAULT_WEIGHT_STRATEGY = {
    minWeight: 0.5,
    maxWeight: 1.5,
    neutralPoint: 0.5,
    sensitivity: 0.25
};

export function updatePerformance(council, evaluation = { supportedKeys: [] }) {
    const supportedKeys = evaluation.supportedKeys || [];

    return council.map(c => {
        const supported = supportedKeys.includes(c.key) ? 1 : 0;
        const newSupported = c.performance.supported + supported;
        const newTotal = c.performance.total + 1;
        const accuracy = newTotal > 0 ? newSupported / newTotal : 0.5;
        
        let weight = 1.0 + (accuracy - DEFAULT_WEIGHT_STRATEGY.neutralPoint) * DEFAULT_WEIGHT_STRATEGY.sensitivity * 2;
        weight = Math.max(DEFAULT_WEIGHT_STRATEGY.minWeight, Math.min(DEFAULT_WEIGHT_STRATEGY.maxWeight, weight));

        return {
            ...c,
            weight,
            performance: { supported: newSupported, total: newTotal }
        };
    });
}
