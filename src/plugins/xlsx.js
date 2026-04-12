import {utils, writeFile} from 'xlsx';
import {camelCaseToWords} from 'netsuite-shared-modules';

export function exportWorkBook(excelRows, workBookName, workSheetName = 'Report', headerMapping = {}) {
    const workbook = utils.book_new();
    const worksheet = utils.json_to_sheet(excelRows);
    const headers = Object.keys(excelRows[0]).map(i => headerMapping[i] || camelCaseToWords(i))

    utils.sheet_add_aoa(worksheet, [headers], { origin: "A1" });
    utils.sheet_add_json(worksheet, excelRows, { origin: 'A2', skipHeader: true });
    utils.book_append_sheet(workbook, worksheet, workSheetName);

    writeFile(workbook, workBookName, { compression: true });
}
