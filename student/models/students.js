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

export function getStudents() {
    const data = readData();
    return data.students;
}

export function createStudent(body) {
    const data = readData();
    const maxId = data.students.length > 0 ? Math.max(...data.students.map(s => s.id || 0)) : 0;
    const newStudent = { id: maxId + 1, ...body};
    data.students.push(newStudent);
    writeData(data);
    return newStudent;
}