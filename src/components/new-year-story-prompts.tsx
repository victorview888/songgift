"use client";

import { useState } from "react";

const prompts = [
  {
    title: "New Year’s Eve countdown",
    text: "This song is for [name or group] to play during our countdown. This year we [describe one funny or memorable moment]. We still laugh about [a detail they will recognize]. I want a joyful chorus that everyone can sing along to, with a wish for [something you hope to share next year].",
  },
  {
    title: "New Year’s Day thank-you",
    text: "This song is for [name], my [relationship]. When [describe one moment this year], you [say what they did and why it mattered]. I want to thank you for [one specific kindness] and say that next year I hope we can [one thing you want to do together]. Keep it warm and gentle.",
  },
];

export function NewYearStoryPrompts() {
  const [message, setMessage] = useState("");

  async function copyPrompt(title: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(`Copied the ${title.toLowerCase()} prompt.`);
    } catch {
      setMessage("Select the prompt text to copy it manually.");
    }
  }

  return <section className="occasion-guide" id="new-year-story-prompts" aria-labelledby="new-year-prompts-heading">
    <div className="occasion-section-heading">
      <h2 id="new-year-prompts-heading">Two ways to start your New Year song</h2>
      <p>Copy a prompt into the story field and replace the brackets with your own details.</p>
    </div>
    <div className="occasion-prompt-grid">
      {prompts.map(({ title, text }) => <article key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
        <button type="button" className="text-button" onClick={() => void copyPrompt(title, text)} aria-label={`Copy ${title} prompt`}>Copy prompt</button>
      </article>)}
    </div>
    <p className="occasion-prompt-status" role="status">{message}</p>
  </section>;
}
