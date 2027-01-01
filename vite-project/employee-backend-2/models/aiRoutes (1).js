const express = require("express");
const router = express.Router();
const { askAI, predictInsights, scanResume } = require("../controllers/aiController");
const upload = require("../middleware/upload");

router.post("/ask", askAI);
router.get("/predict", predictInsights);
router.post("/scan-resume", upload.single("resume"), scanResume);

module.exports = router;
