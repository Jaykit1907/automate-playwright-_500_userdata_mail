const { chromium } = require("playwright");



async function startBrowser() {
    const browser = await chromium.launch({
        headless: false
    })

    const page = await browser.newPage();
    return { browser, page };
}
async function DoWork(page, fname, lname, phone, pass, i) {

    let index = i - 1;
    await page.goto("http://localhost:5173/contact?");
    await page.fill("#fn", fname);
    await page.fill("#ln", lname);
    await page.fill("#pn", phone);
    await page.fill("#ps", pass);
    await page.screenshot({
        path: `screenshot/photo${index}.png`,
        fullpage: true
    })

    console.log(index)
    await page.click("#submit");


}

module.exports = { startBrowser, DoWork };