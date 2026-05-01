import { readFileContent, deleteFile } from '../utils/fileUtil.js';
import { extractBugInfo } from '../services/bugService.js';
import { getRefactoredCode } from '../services/refactorService.js';
import { generateCodeDiff } from '../utils/diffUtil.js';

/**
 * File analysis HTTP pipeline 
 */
export const analyzeCode = async (req, res, next) => {
    let filePath = null;
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        filePath = req.file.path;
        console.log(`[INFO] Received file: ${req.file.originalname}`);

        const originalCode = await readFileContent(filePath);

        if (!originalCode || originalCode.trim() === '') {
            return res.status(400).json({ success: false, message: 'Uploaded file is empty' });
        }

        console.log(`[INFO] Analysis started for: ${req.file.originalname}`);

        // Parallel resolution of distinct analytics 
        const [bugInfo, refactoredCode] = await Promise.all([
            extractBugInfo(originalCode),
            getRefactoredCode(originalCode)
        ]);

        const diffOutput = generateCodeDiff(originalCode, refactoredCode);

        console.log(`[INFO] Analysis completed for: ${req.file.originalname}`);

        return res.status(200).json({
            success: true,
            data: {
                bugs: bugInfo.bugs,
                explanation: bugInfo.explanation,
                refactoredCode: refactoredCode,
                diff: diffOutput
            }
        });

    } catch (error) {
        next(error); // Trigger standard JSON error response internally mapped
    } finally {
        if (filePath) {
            await deleteFile(filePath);
        }
    }
};
