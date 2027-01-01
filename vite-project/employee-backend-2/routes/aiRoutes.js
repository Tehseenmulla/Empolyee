const express = require("express");
const router = express.Router();
const { askAI, predictInsights, scanResume, compareResumes } = require("../controllers/aiController");
const upload = require("../middleware/upload");

router.post("/ask", askAI);
router.get("/predict", predictInsights);
router.post("/scan-resume", upload.single("resume"), scanResume);
router.post("/compare-resumes", upload.array("resumes", 10), compareResumes);

module.exports = router;
