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

export function getInstructors() {
    const data = readData();
    return data.instructors;
}

export function createInstructor(body) {
    const data = readData();
    const maxId = data.instructors.length > 0 ? Math.max(...data.instructors.map(i => i.id || 0)) : 100;
    const newInstructor = { id: maxId + 1, ...body};
    data.instructors.push(newInstructor);
    writeData(data);
    return newInstructor;
}