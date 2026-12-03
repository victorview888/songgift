import { test } from "node:test";
import assert from "node:assert/strict";
import { christmasGiftDemoAudio, christmasGiftDemoPath, findChristmasGiftDemo } from "../src/lib/christmas-gift-demo.ts";

test("the Christmas gift uses only the canonical public, fictional Christmas sample", () => {
  const sample = { title: "The Orange Cake Call", demo: true, url: christmasGiftDemoAudio, occasion: " Christmas " };
  const alternatives = [
    { ...sample, url: "/api/gifts/private-token/audio" },
    { ...sample, url: "https://example.test/christmas.mp3" },
    { ...sample, occasion: "Birthday" },
    { ...sample, demo: false },
  ];
  assert.equal(findChristmasGiftDemo(alternatives), undefined);
  assert.equal(findChristmasGiftDemo([...alternatives, sample]), sample);
  assert.equal(findChristmasGiftDemo([]), undefined);
  assert.equal(christmasGiftDemoPath, "/occasions/christmas/gift-demo");
});
