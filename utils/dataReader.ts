import fs from 'fs';

export function readTestData<T>(filepath: string): T {
    try {
        const data = fs.readFileSync(filepath, 'utf8');
        return JSON.parse(data) as T
    } catch (error) {
        throw new Error(`Error reading test data from ${filepath}: ${error}`)
    }
}


