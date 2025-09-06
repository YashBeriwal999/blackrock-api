import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse';

interface RecordType {
    [key: string]: string;
}
console.log("dirname:", __dirname)
const csvFilePath = path.resolve(__dirname, 'data.csv'); //csv file to parse
const jsonOutputPath = path.resolve(__dirname, 'output.json'); //output file

const records: RecordType[] = [];

fs.createReadStream(csvFilePath)
    .pipe(parse({
        columns: true,       // treat first row as headers
        trim: true,          // remove surrounding whitespaces
        skip_empty_lines: true
    }))
    .on('data', (row: RecordType) => {
        records.push(row);
    })
    .on('end', () => {
        fs.writeFileSync(jsonOutputPath, JSON.stringify(records, null, 2));
        console.log(`JSON written to ${jsonOutputPath}`);
    })
    .on('error', (err) => {
        console.error('Error while parsing CSV:', err);
    });