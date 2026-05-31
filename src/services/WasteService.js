const wasteInfoRepository = require("../repositories/WasteInfoRepository");

const allowedWasteTypes = new Set([
  "CHEMICAL",
  "BIOLOGICAL",
  "GENERAL",
  "SHARP",
  "폐시약",
  "폐액",
  "고체폐기물",
  "감염성폐기물",
  "일반폐기물",
]);

function registerWaste(wasteInfo) {
  if (!wasteInfo) {
    throw new Error("폐기물 정보가 필요합니다.");
  }

  const typeId = wasteInfo.typeId || wasteInfo.typeName || wasteInfo.type;
  const quantity = Number(wasteInfo.quantity);

  if (!allowedWasteTypes.has(typeId)) {
    throw new Error("허가되지 않은 폐기물 종류입니다.");
  }

  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw new Error("폐기물 수량은 0보다 커야 합니다.");
  }

  const wasteId = wasteInfo.wasteId || `WASTE-${Date.now()}`;
  const savedWasteInfo = {
    ...wasteInfo,
    wasteId,
    typeId,
    quantity,
    status: wasteInfo.status || "등록",
  };

  return wasteInfoRepository.saveWasteInfo(savedWasteInfo);
}

function requestWasteProcessing(wasteId) {
  if (!wasteId) {
    throw new Error("폐기물 식별자가 필요합니다.");
  }

  const wasteInfo = wasteInfoRepository.findWasteInfoById(wasteId);

  if (!wasteInfo) {
    throw new Error("폐기물 정보를 찾을 수 없습니다.");
  }

  if (wasteInfo.status === "완료") {
    throw new Error("이미 완료된 요청은 다시 처리 요청할 수 없습니다.");
  }

  const requestedWasteInfo = {
    ...wasteInfo,
    status: "대기",
    requestedAt: new Date().toISOString(),
  };

  return wasteInfoRepository.saveWasteInfo(requestedWasteInfo);
}

module.exports = {
  registerWaste,
  requestWasteProcessing,
};
