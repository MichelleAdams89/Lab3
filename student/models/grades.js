import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filepath = path.join(__dirname, "../data.json");

const readData = () => {
    return JSON.parse(fs.readFileSync(filepath, "utf-8"));
}

const writeData = (data) => {
    fs.writeFileSync(filepath, JSON.stringify(data));
}

export function getGrades() {
    const data = readData();
    return data.grades;
}

export function createGrade(body) {
    const data = readData();
    const maxId = data.grades.length > 0 ? Math.max(...data.grades.map(g => g.id || 0)) : 500;
    const newGrade = { id: maxId + 1, ...body};
    data.grades.push(newGrade);
    writeData(data);
    return newGrade;
}