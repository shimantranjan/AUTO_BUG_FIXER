import * as Diff from 'diff';

export const generateCodeDiff = (oldCode, newCode) => {
    try {
        const changes = Diff.diffLines(oldCode, newCode);
        return changes.map(change => ({
            value: change.value,
            added: change.added || false,
            removed: change.removed || false
        }));
    } catch (error) {
        console.error("[ERROR] Diff generation failed:", error.message);
        return [];
    }
};
