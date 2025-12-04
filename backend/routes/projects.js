const express = require("express");
const router = express.Router();

const projects = [
    {
        id: 1,
        title: "Carbide Management System",
        tech: ["Node.js", "Express", "React", "SQL", "Google API", "Tailwind"],
        desc: "Automates carbide material planning and stock visibility in real time, with procurement workflows and vendor integration.",
        link: "https://your-live-demo-link.com", // ⭐ NEW
        github: "https://github.com/yourrepo1", // ⭐ OPTIONAL
        images: [
            // ⭐ OPTIONAL SLIDER SUPPORT
            "/images/carbide1.png",
            "/images/carbide2.png",
        ],
    },
    {
        id: 2,
        title: "Order Summary Dashboard",
        tech: [
            "Node.js",
            "Express",
            "React",
            "MS Access",
            "Rechart",
            "Tailwind",
        ],
        desc: "Provides real-time customer-wise orders, delay UIDs, rejection analysis and downloadable reports.",
        link: "https://your-ordersummary-demo.com", // ⭐ NEW
        github: "https://github.com/yourrepo2",
        images: [
            "https://unsplash.com/photos/a-multicolored-tile-wall-with-a-pattern-of-small-squares-jR4Zf-riEjI",
            "/images/order2.png",
        ],
    },
    {
        id: 3,
        title: "Work Entry System",
        tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
        desc: "Operator-facing work entry app for capturing production events and tracking productivity.",
        link: "https://your-workentry-demo.com", // ⭐ NEW
        github: "https://github.com/yourrepo3",
        images: ["/images/work1.png"],
    },
];

router.get("/", (req, res) => res.json(projects));

router.get("/:id", (req, res) => {
    const p = projects.find((x) => x.id === +req.params.id);
    if (!p) return res.status(404).send({ msg: "Not found" });
    res.json(p);
});

module.exports = router;
