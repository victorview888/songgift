export const christmasGiftDemoPath = "/occasions/christmas/gift-demo";
export const christmasGiftDemoAudio = "/api/samples/christmas-demo/audio";

export function findChristmasGiftDemo<T extends { demo?: boolean; url: string; occasion: string }>(samples: readonly T[]) {
  return samples.find(sample => sample.demo === true &&
    sample.url === christmasGiftDemoAudio && sample.occasion.trim().toLowerCase() === "christmas");
}
