const puppeteer = require("puppeteer");

async function scrapeGoogleMaps(searchTerm) {
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--no-sandbox"],
    defaultViewport: null,
  });

  try {
    const page = await browser.newPage();

    await page.goto(
      `https://www.google.com/maps/search/${encodeURIComponent(searchTerm)}`,
      {
        waitUntil: "networkidle2",
        timeout: 60000,
      }
    );

    await new Promise((resolve) => setTimeout(resolve, 10000));

    const businesses = await page.evaluate(() => {
      const results = [];

      const elements = document.querySelectorAll('a[href*="/place/"]');

      elements.forEach((el) => {
        const name = el.getAttribute("aria-label");

        if (name && !results.includes(name)) {
          results.push(name);
        }
      });

      return results.slice(0, 20);
    });

    console.log("Businesses Found:");
    console.log(businesses);

    return {
      success: true,
      searchTerm,
      businesses,
    };
  } catch (error) {
    console.error("Scraper Error:", error);

    return {
      success: false,
      error: error.message,
    };
  } finally {
    await browser.close();
  }
}

module.exports = scrapeGoogleMaps;