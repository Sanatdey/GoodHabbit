import fs from "fs/promises";
import path from "path";


export async function ReadFile(filename : string){
    const filePath = path.join(process.cwd(),filename);
    console.log(process.cwd(), filePath);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
};


export async function WriteFile(fileName : string, data :any ) {
    const strData = JSON.stringify(data,null,2);
    await fs.writeFile(fileName, strData , "utf-8");
}