const express = require("express");
const router = express.Router();

const scrapeGoogleMaps = require("../scraper/googleMapsScraper");

router.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    const results = await scrapeGoogleMaps(query);

    res.json(results);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Scraper failed",
    });
  }
});

module.exports = router;