const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch({args:['--no-sandbox','--disable-setuid-sandbox']});
  const page = await browser.newPage();
  await page.goto('http://localhost:5173', {waitUntil:'networkidle2'});
  await page.waitForSelector('.search-input', {timeout:5000});
  await page.click('.search-input');
  await page.type('.search-input', 'Tokyo');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);
  await page.screenshot({path:'/Users/nengtaowang/学习创建app/search_result.png'});
  await browser.close();
})();
