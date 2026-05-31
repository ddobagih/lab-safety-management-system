const assert = require("node:assert/strict");
const { test } = require("node:test");

const wasteService = require("../../src/services/WasteService");

test("TC-UC-04-01 폐기물 정보 등록 성공", () => {
  const wasteInfo = wasteService.registerWaste({
    wasteId: "W-UC04-01",
    typeId: "CHEMICAL",
    labId: "LAB-101",
    quantity: 3,
    unit: "L",
    generatedAt: "2026-05-31",
  });

  assert.equal(wasteInfo.wasteId, "W-UC04-01");
  assert.equal(wasteInfo.typeId, "CHEMICAL");
  assert.equal(wasteInfo.quantity, 3);
  assert.equal(wasteInfo.status, "등록");
});

test("TC-UC-04-02 허가되지 않은 폐기물 종류 입력 오류", () => {
  assert.throws(
    () =>
      wasteService.registerWaste({
        wasteId: "W-UC04-02",
        typeId: "UNAPPROVED",
        labId: "LAB-101",
        quantity: 1,
        unit: "kg",
      }),
    /허가되지 않은 폐기물 종류/
  );
});

test("TC-UC-05-01 폐기물 처리 요청 상태 대기 전환", () => {
  wasteService.registerWaste({
    wasteId: "W-UC05-01",
    typeId: "GENERAL",
    labId: "LAB-102",
    quantity: 2,
    unit: "kg",
  });

  const wasteInfo = wasteService.requestWasteProcessing("W-UC05-01");

  assert.equal(wasteInfo.wasteId, "W-UC05-01");
  assert.equal(wasteInfo.status, "대기");
  assert.ok(wasteInfo.requestedAt);
});

test("TC-UC-05-02 이미 완료된 요청 재요청 오류", () => {
  wasteService.registerWaste({
    wasteId: "W-UC05-02",
    typeId: "GENERAL",
    labId: "LAB-102",
    quantity: 2,
    unit: "kg",
    status: "완료",
  });

  assert.throws(
    () => wasteService.requestWasteProcessing("W-UC05-02"),
    /이미 완료된 요청/
  );
});
