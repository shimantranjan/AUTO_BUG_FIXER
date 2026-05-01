import fs from 'fs';
import path from 'path';

export const ensureUploadsDir = () => {
    const dirPath = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};

export const readFileContent = async (filePath) => {
    try {
        return await fs.promises.readFile(filePath, 'utf-8');
    } catch (error) {
        throw new Error("File formatting mapping failure or reading lock conflict encountered");
    }
};

export const deleteFile = async (filePath) => {
    try {
        if (fs.existsSync(filePath)) {
            await fs.promises.unlink(filePath);
        }
    } catch (error) {
        console.error(`[WARN] Failed to delete trace file context: ${filePath}`);
    }
};
