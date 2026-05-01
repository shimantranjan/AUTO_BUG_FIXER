import { analyzeWithAI } from './aiService.js';

export const extractBugInfo = async (code) => {
    const result = await analyzeWithAI(code);
    return {
        bugs: result.bugs || [],
        explanation: result.explanation || ""
    };
};
