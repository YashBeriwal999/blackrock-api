"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const csv_parse_1 = require("csv-parse");
console.log("dirname:", __dirname);
const csvFilePath = path_1.default.resolve(__dirname, 'data.csv');
const jsonOutputPath = path_1.default.resolve(__dirname, 'output.json');
const records = [];
fs_1.default.createReadStream(csvFilePath)
    .pipe((0, csv_parse_1.parse)({
    columns: true,
    trim: true,
    skip_empty_lines: true
}))
    .on('data', (row) => {
    records.push(row);
})
    .on('end', () => {
    fs_1.default.writeFileSync(jsonOutputPath, JSON.stringify(records, null, 2));
    console.log(`JSON written to ${jsonOutputPath}`);
})
    .on('error', (err) => {
    console.error('Error while parsing CSV:', err);
});
//# sourceMappingURL=csvToJson.js.map