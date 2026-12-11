export const STORAGE_VERSION = '1.0.0';
export const STORAGE_KEY = 'edencell_council_v1.0';

export function saveState(council) {
    try {
        const payload = {
            version: STORAGE_VERSION,
            timestamp: Date.now(),
            council
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        return true;
    } catch (e) {
        console.warn('Storage save failed:', e);
        return false;
    }
}

export function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        console.warn('Storage load failed:', e);
        return null;
    }
}

export function clearState() {
    localStorage.removeItem(STORAGE_KEY);
}
