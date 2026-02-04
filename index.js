import express from "express";
import fetch from "node-fetch";
import cheerio from "cheerio";

const app = express();

app.get("/instagram", async (req, res) => {
    const url = req.query.url;
    if (!url) return res.json({ error: "Missing url" });

    try {
        const r = await fetch(url, {
            headers: {
                "User-Agent": "Mozilla/5.0",
                "Accept": "text/html"
            }
        });

        const html = await r.text();
        const $ = cheerio.load(html);

        const videos = [];
        const images = [];

        $("meta[property='og:video']").each((i, el) => {
            const v = $(el).attr("content");
            if (v) videos.push(v);
        });

        $("meta[property='og:image']").each((i, el) => {
            const img = $(el).attr("content");
            if (img) images.push(img);
        });

        res.json({ videos, images });

    } catch (e) {
        res.json({ error: e.toString() });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Proxy running");
});
