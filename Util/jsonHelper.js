import fs from 'fs';
export function readJSON(filepath){
    const data = fs.readFileSync(filepath,'utf-8');
    return JSON.parse(data);
}
