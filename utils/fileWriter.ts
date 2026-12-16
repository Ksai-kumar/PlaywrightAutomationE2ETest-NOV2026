import fs from 'fs';

export class FileWriter{
    static writeToFile(filePath: string, data: string): void{
        try{
            fs.writeFileSync(filePath,data, 'utf8');
            console.log(`Data written to file: ${filePath}`)
        }
        catch(error) {
            console.error(`Error writen to file: ${error}`)
        }
    }

    //Append data to the file
    static appendToFile(filePath: string, data: string): void{
        try{
            fs.writeFileSync(filePath, data, 'utf8');
            console.log(`Data append to file: ${filePath}`)
        }
        catch(error) {
            console.error(`Error appending to file: ${error}`)
        }
    }

    //
    static writeJsonToFile(filePath: string, jsonData: object): void{
        try{
            const data = JSON.stringify(jsonData, null, 2);  //pretty print with 2spaces
            fs.writeFileSync(filePath,data, 'utf8');
            console.log(`Data writen to file: ${filePath}`)
        }
        catch(error) {
            console.error(`Error to file: ${error}`)
        }
    }
}