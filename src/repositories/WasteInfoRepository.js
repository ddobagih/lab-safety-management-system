const wasteInfos = [];

function saveWasteInfo(wasteInfo) {
  if (!wasteInfo || !wasteInfo.wasteId) {
    throw new Error("폐기물 식별자가 필요합니다.");
  }

  const savedWasteInfo = { ...wasteInfo };
  const index = wasteInfos.findIndex((waste) => waste.wasteId === savedWasteInfo.wasteId);

  if (index >= 0) {
    wasteInfos[index] = savedWasteInfo;
  } else {
    wasteInfos.push(savedWasteInfo);
  }

  return { ...savedWasteInfo };
}

function findWasteInfoById(wasteId) {
  const wasteInfo = wasteInfos.find((waste) => waste.wasteId === wasteId);
  return wasteInfo ? { ...wasteInfo } : null;
}

module.exports = {
  saveWasteInfo,
  findWasteInfoById,
};
