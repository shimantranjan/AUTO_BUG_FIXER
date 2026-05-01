import { analyzeWithAI } from './aiService.js';

export const getRefactoredCode = async (code) => {
    const result = await analyzeWithAI(code);
    return result.refactoredCode || code;
};
