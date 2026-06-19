const excelJS = require("exceljs");
const { startBrowser, DoWork } = require("./automation.js");
const { start } = require("node:repl");


async function readData() {
    const { browser, page } = await startBrowser();

    const workbook = new excelJS.Workbook();
    await workbook.xlsx.readFile("./ExcelData.xlsx");
    const worksheet = workbook.getWorksheet("Users");

    for (let i = 2; i <= worksheet.rowCount; i++) {
        let row = worksheet.getRow(i);
        if (row.hasValues) {
            let fname = row.getCell(1).value;
            let lname = row.getCell(2).value;
            let phone = row.getCell(3).value;
            let pass = row.getCell(4).value;
            await DoWork(page, fname, lname, phone, pass, i);
        }


    }
    await browser.close();
}

module.exports = readData;