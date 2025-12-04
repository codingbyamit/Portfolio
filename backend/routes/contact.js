const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
router.post("/", async (req, res) => {
    const { name, email, message } = req.body;
    try {
        const c = new Contact({ name, email, message });
        await c.save();
        res.json({ ok: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});
module.exports = router;
