const express = require("express");
const path = require("path");
const wasteService = require("../services/WasteService");

const router = express.Router();

function showWasteRegisterPage(req, res) {
  res.sendFile(path.join(__dirname, "../views/waste/register.html"));
}

function submitWasteRegister(req, res) {
  try {
    const wasteInfo = wasteService.registerWaste(req.body);
    res.status(201).json({
      message: "폐기물 정보가 등록되었습니다.",
      data: wasteInfo,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

function showWasteRequestPage(req, res) {
  res.sendFile(path.join(__dirname, "../views/waste/request.html"));
}

function submitWasteRequest(req, res) {
  try {
    const wasteInfo = wasteService.requestWasteProcessing(req.body.wasteId);
    res.status(200).json({
      message: "폐기물 처리 요청 상태가 대기로 전환되었습니다.",
      data: wasteInfo,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

router.get("/register", showWasteRegisterPage);
router.post("/register", submitWasteRegister);
router.get("/request", showWasteRequestPage);
router.post("/request", submitWasteRequest);

module.exports = router;
