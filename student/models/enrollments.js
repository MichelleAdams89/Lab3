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

export function getEnrollments() {
    const data = readData();
    return data.enrollments;
}

export function createEnrollment(body) {
    const data = readData();
    const maxId = data.enrollments.length > 0 ? Math.max(...data.enrollments.map(e => e.id || 0)) : 300;
    const newEnrollment = { id: maxId + 1, ...body};
    data.enrollments.push(newEnrollment);
    writeData(data);
    return newEnrollment;
}