export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: string;
  minutes: number;
  publishedOn: string;
  updatedOn?: string;
  startLabel?: string;
  example?: { heading: string; brief: string; before: string; after: string; explanation: string };
  sections: {
    title: string;
    paragraphs: string[];
    checklist?: string[];
    examples?: { href: string; label: string }[];
  }[];
  faq: { q: string; a: string }[];
  occasion?: string;
};
export const guides: Guide[] = [
  {
    slug: "turn-memories-into-a-song",
    title: "How to turn a memory into a song",
    description:
      "Turn a real memory into a personalized song. Use a sample story brief, then start with a free lyric draft you can review and edit.",
    category: "Writing your story",
    minutes: 5,
    publishedOn: "2026-11-13",
    updatedOn: "2026-12-21",
    startLabel: "Start your free lyric draft",
    sections: [
      {
        title: "Start with one memory",
        paragraphs: [
          "Pick one moment and say who it is about. Include a detail you can picture, like a familiar phrase, a place or something they did.",
          "Write what you want them to hear and choose a mood for the song. Start with a free lyric draft, check names and story details, and save your edits before creating the music.",
        ],
      },
      {
        title: "Choose one feeling to leave behind",
        paragraphs: [
          "Before listing achievements or dates, decide what the listener should feel: appreciated, reassured, celebrated or remembered. That choice gives the song a direction. Pick the occasion that fits the memory, whether you're saying thank you, marking an anniversary or sharing a moment just because.",
          "Write one plain sentence: “I want my sister to know how much her steady support means.” You can return to that sentence when deciding which memories belong. There is no need to make the whole story rhyme. The story form is a brief for the lyrics, not the finished performance.",
        ],
      },
      {
        title: "Pick a scene you can actually describe",
        paragraphs: [
          "A small scene often does more than a large claim. Describe a place, a habit and an action: the train station where you met, the tea someone made after a long shift, or a joke that still makes you both laugh. Include what happened and why you remember it.",
          "For example, instead of “You have always been there for me,” try “You waited at the kitchen table with tea when I came home after every late shift.” Replace this example with a memory of your own.",
        ],
        checklist: [
          "For a thank-you song, recall something they did when nobody asked.",
          "For an anniversary, describe a routine or place that the two of you still share.",
          "For a remembrance song, pick an ordinary moment that brings the person to mind.",
        ],
      },
      {
        title: "Separate essential facts from optional atmosphere",
        paragraphs: [
          "Mark the details you want to check in the lyrics: the recipient’s name, your relationship, a relevant date and the main message. Keep chronology clear and explain unfamiliar nicknames. If a detail matters only to you, a brief explanation helps it become understandable in a verse.",
          "Leave out addresses, private account information and facts the recipient would not want shared. When mentioning someone else, consider whether you have permission. A warm song does not need identifying details about everyone in a family.",
        ],
      },
      {
        title: "Match the musical mood to the memory",
        paragraphs: [
          "Describe the mood in ordinary words such as warm, gentle, upbeat or reflective. A style preference can guide the arrangement, but it does not guarantee a particular artist’s voice or an exact musical result. Avoid requests to impersonate a real singer.",
          "Read the generated lyrics before paying for music. Check that the story is accurate, the point of view is consistent and the chorus says what you mean. Keep a copy of any important edits and use Save lyrics before creating the song.",
        ],
        examples: [{ href: "/guides/choose-a-song-style", label: "Choose a mood and music style for your story" }],
      },
      {
        title: "A short brief you can adapt",
        paragraphs: [
          "Try this structure: “This song is for [name], my [relationship], for [occasion]. I remember [one specific scene]. A little thing I love is [habit or phrase]. I want them to hear [main message]. The mood should feel [mood], with [style preference].” Fill it with your own words rather than inventing milestones.",
          "Fictional thank-you brief: “This is for Sam, my friend. When it rained on our camping trip, Sam made toast on a tiny stove and called it a room-service breakfast. I want the chorus to thank Sam for finding something to laugh about. Keep it warm and playful, with an acoustic guitar feel.” One moment gives the verse a scene and the chorus something to say.",
          "After the song is finished, listen from beginning to end and download a backup. Choose a moment when the recipient can actually hear it. A simple private listening moment can be more comfortable than an unexpected public performance.",
        ],
        examples: [{ href: "/occasions", label: "Explore song ideas for different occasions" }],
      },
    ],
    faq: [
      {
        q: "How long should my story be?",
        a: "Include enough context to explain a few real details. songforalways accepts 20–8,000 characters; a focused brief is usually easier to review than an entire life history.",
      },
      {
        q: "Do I need to write rhyming lyrics?",
        a: "No. Describe the memory naturally, then review and edit the generated lyrics before music creation.",
      },
      {
        q: "Can I include a surprise or a sensitive memory?",
        a: "Consider the recipient’s comfort and permission. Leave out identifying or sensitive details that do not need to become part of a song.",
      },
    ],
  },
  {
    slug: "choose-a-song-style",
    title: "How to choose a style for a personalized song",
    description:
      "Choose a mood and music direction for your custom song, with ideas for a quiet thank-you, an anniversary or a celebration.",
    category: "Choosing the sound",
    minutes: 3,
    publishedOn: "2026-12-21",
    startLabel: "Start your free lyric draft",
    sections: [
      {
        title: "Think about the first listen",
        paragraphs: [
          "Imagine where the recipient will first hear the song. If your friend opens the gift quietly after work, you might want the words to feel close and conversational. If your family will play it while celebrating together, you might want a brighter chorus people can remember.",
          "Before choosing a genre, finish this sentence in your own words. “When they hear the chorus, I hope they feel ___.” Use that feeling to choose the mood.",
        ],
        examples: [{ href: "/#samples", label: "Listen to public song examples" }],
      },
      {
        title: "Match a mood with a music direction",
        paragraphs: [
          "The form has separate controls for mood and music direction. Mood describes the feeling you want to convey. Music direction gives the arrangement a starting point. Try one of these combinations or choose your own.",
        ],
        checklist: [
          "Warm and heartfelt with Acoustic pop suits a direct thank-you or an everyday memory.",
          "Romantic and intimate with Soft piano ballad can fit a quiet anniversary surprise.",
          "Nostalgic and gentle with Indie folk can give a reflective story an understated sound.",
          "Joyful and bright with Uplifting pop can fit a group celebration or a playful memory.",
          "Warm and heartfelt with Country inspired can suit a story grounded in familiar places and details.",
        ],
      },
      {
        title: "Make your brief easy to interpret",
        paragraphs: [
          "Add one line about the feel of the song in your own words. For a friend who helped you move, you might write, “Keep the verses easygoing, then let the chorus feel like driving home together after a long day.” Give the song one main direction so the story stays clear.",
          "If a detail matters, describe it in the story and check that it made it into the lyric draft. Exact instrumentation, pacing and pronunciation depend on the recording. Avoid asking for a copy of an existing song or an imitation of a real performer.",
        ],
        examples: [{ href: "/guides/turn-memories-into-a-song", label: "Write a brief from one real memory" }],
      },
    ],
    faq: [
      {
        q: "What if I do not know which style to pick?",
        a: "You can keep the form’s Warm and heartfelt mood and Acoustic pop direction. Listen to the public samples if you want a feel for what a finished song can sound like.",
      },
      {
        q: "When should I decide on the sound?",
        a: "Choose the mood and music direction while filling in your story. Review the words and song details before starting a recording. A recording that has already started cannot be edited into a different arrangement.",
      },
    ],
  },
  {
    slug: "review-lyrics-before-music",
    title: "What to check before turning lyrics into music",
    description:
      "A practical checklist for names, story details, point of view and singable lines before checkout.",
    category: "Review and preparation",
    minutes: 5,
    publishedOn: "2026-11-13",
    updatedOn: "2026-12-21",
    occasion: "anniversary",
    example: {
      heading: "Replace an invented detail with your actual memory",
      brief: "Our first conversation was at a station café. Avery saved the seat beside them and brought me a cup of tea. The brief does not mention a wedding or how many years have passed.",
      before: "Ten summers since our wedding day, you always bring the sunshine.",
      after: "You saved the seat beside you, with a cup of tea for me.",
      explanation: "The revision keeps the seat and tea from the brief, removes an invented wedding and anniversary count, and keeps a consistent speaker. This is a fictional editing example; use details you know are accurate in your own song.",
    },
    sections: [
      {
        title: "Start with facts before polishing the language",
        paragraphs: [
          "Read the lyrics once without judging the rhyme. Check names, relationships, places, dates and who is speaking. A line may sound pleasing while changing an important fact. Correct those details before choosing a more poetic expression.",
          "If a memory involves several people, make sure pronouns still point to the right person. A verse written from a parent’s perspective should not quietly become a verse narrated by a partner. Keep the viewpoint clear all the way through the chorus.",
        ],
      },
      {
        title: "Read every line aloud",
        paragraphs: [
          "Spoken reading helps you notice a line that is crowded or awkward. Break up long lists and remove words that exist only to force a rhyme. Natural wording gives the musical interpretation a clearer starting point.",
          "Say the recipient’s name aloud in context. Uncommon names and nicknames may be pronounced differently by an AI model. A spelling note can help explain your intention, but exact pronunciation and word-for-word singing are not guaranteed. Make any essential name checks again when you hear the audio.",
        ],
      },
      {
        title: "Check the chorus as a message on its own",
        paragraphs: [
          "The chorus should carry the main feeling. Ask whether the recipient would understand the message without knowing every scene in the verses. A simple phrase of thanks or a clear promise can be more effective than another detailed anecdote.",
          "Avoid promising things you do not mean just because the line fits a rhyme. For an anniversary, choose language that sounds like your relationship. For a memorial, keep the wording respectful and leave room for the listener’s feelings.",
        ],
      },
      {
        title: "Confirm the version before checkout",
        paragraphs: [
          "Save the edited lyrics and wait for the success message. Music generation uses the confirmed song input; editing words after a music task has started does not rewrite an already submitted performance. An additional song or remake is not automatically included in a single purchase.",
          "Review the price and the payment details shown for your order. A browser return from a payment page is not by itself proof of payment: the service checks the payment provider’s result. If something looks unclear, open your existing order rather than repeatedly creating a new checkout.",
        ],
        checklist: [
          "Read the chorus aloud and check that it says what you want the recipient to hear.",
          "Check the spelling, timeline and any detail you want to keep private.",
          "Select Save lyrics and wait for confirmation before starting any recording.",
        ],
      },
      {
        title: "Check the saved version before a free audio preview",
        paragraphs: [
          "When your order offers a free audio preview, finish the text edits and select Save lyrics before starting it. Wait for the saved confirmation, then check the opening lines against the recording. The offer is one audio creation per verified account, with up to 60 seconds to replay; it does not renew every day.",
          "Starting the recording locks the approved words. If you purchase that previewed song, you unlock the same complete recording rather than asking the model to make a new version. An excerpt cannot show you every verse or the ending, so review the whole song after purchase before sharing it.",
        ],
        examples: [{ href: "/guides/preview-a-personalized-song", label: "See what you can preview before paying" }],
      },
      {
        title: "Review the finished song separately",
        paragraphs: [
          "Written lyrics and generated audio are different things to check. Once the audio is ready, listen for the name, the main message, language, overall style and whether the song plays from beginning to end. Test the downloaded file as well as the player.",
          "If you need help, keep the order reference and explain the specific issue. Do not paste payment passwords or full card details into a support message. Refund and remedy requests are reviewed under the published policy; this checklist does not promise a free remake or automatic refund.",
        ],
      },
    ],
    faq: [
      {
        q: "Does Save lyrics create the audio?",
        a: "No. It saves the confirmed text. It does not start a recording. Start an available free audio preview or pay for your complete song separately; the order explains which option is available.",
      },
      {
        q: "Can I change a song after music generation starts?",
        a: "Changing text does not change a task already submitted. Contact support about your existing order before requesting another song.",
      },
      {
        q: "Are exact pronunciation and singing guaranteed?",
        a: "No. AI musical interpretation varies, so review the actual audio when it is delivered.",
      },
    ],
  },
  {
    slug: "preview-a-personalized-song",
    title: "How to preview a personalized song before buying",
    description:
      "Compare public demos, your free lyric draft and an available audio preview. Know what to check before paying for the full song.",
    category: "Previewing your song",
    minutes: 3,
    publishedOn: "2026-12-21",
    startLabel: "Start your free lyric draft",
    sections: [
      {
        title: "Listen to a public demo first",
        paragraphs: [
          "Start with the public samples if you want to hear what a complete song sounds like. Pay attention to how a personal detail lands in a verse and how the main message comes through in the chorus. The demos are separate songs made from sample stories.",
        ],
        examples: [{ href: "/#samples", label: "Listen to finished example songs" }],
      },
      {
        title: "Review and save your free lyric draft",
        paragraphs: [
          "Start a song from your own story and verify your email when prompted. You can read and edit the personal draft for free. Look for at least one detail the recipient will recognize, then check the spelling of names and the point of view.",
          "Select Save lyrics and wait for confirmation. The saved text is what the recording uses, so make any important changes before starting the music.",
        ],
        examples: [{ href: "/guides/review-lyrics-before-music", label: "Work through the lyric review checklist" }],
      },
      {
        title: "Check whether your order offers an audio preview",
        paragraphs: [
          "If your order shows a free audio preview, an eligible verified account can start one free recording and listen to up to 60 seconds. Use the excerpt to check the sound and opening words. You can replay that excerpt without starting another recording.",
          "If the preview suits your gift, paying unlocks the same full recording. If no preview is available, you can still decide from the free lyric draft and public demos whether to purchase a full recording.",
        ],
        examples: [{ href: "/help#audio-preview", label: "Read the current preview and eligibility details" }],
      },
      {
        title: "Check the order before paying or sharing",
        paragraphs: [
          "Review the price shown for your existing order. Wait for the order to show payment confirmation and the full audio to become available. If you see a charge with an unpaid order, keep your receipt and ask support to check it.",
          "After the full song is ready, listen to the later verses and the ending. You can play it from your account, download it or enable a gift link for the recipient.",
        ],
        examples: [
          { href: "/pricing", label: "See pricing and what the purchase includes" },
          { href: "/help#payments", label: "Get help with an existing payment" },
          { href: "/guides/give-a-personal-song-gift", label: "Share the full song as a gift" },
        ],
      },
    ],
    faq: [
      {
        q: "Does listening to a public demo use my free preview?",
        a: "No. The homepage samples are public. The preview allowance applies when an eligible account starts its own audio recording.",
      },
      {
        q: "Will checkout make a different version of the song I previewed?",
        a: "Buying the previewed order unlocks that same recording in full. Listen through the finished song before giving it.",
      },
    ],
  },
  {
    slug: "give-a-personal-song-gift",
    title: "How to give a personal song as a thoughtful gift",
    description:
      "Plan the listening moment, use a private gift link and keep a backup of the finished audio.",
    category: "Giving your song",
    minutes: 5,
    publishedOn: "2026-11-13",
    updatedOn: "2026-12-21",
    occasion: "wedding",
    sections: [
      {
        title: "Plan the listening moment",
        paragraphs: [
          "Think about where and how the recipient will hear the song. A quiet room, a walk with headphones or a small gathering can each feel right for a different relationship. Ask whether the person enjoys public surprises before playing a personal song in front of other people.",
          "For a wedding or another scheduled event, test the playback setup beforehand and keep a local copy. An internet connection or a venue’s sound system can fail. Do not rely on a link alone for a moment that cannot easily be repeated.",
        ],
        examples: [
          { href: "/occasions/christmas", label: "Make a Christmas song around a family tradition" },
          { href: "/occasions/birthday", label: "Plan a birthday song for a friend" },
          { href: "/occasions/new-year", label: "Choose a New Year memory to share" },
        ],
      },
      {
        title: "Use the finished audio, not a writing draft",
        paragraphs: [
          "Listen to the completed song yourself before giving it. Review the names, story, musical mood and the start and end of the recording. A lyric preview helps with writing; it is not the same as checking the finished audio.",
          "Give yourself room to handle an issue before an event. Song generation time and output can vary. Avoid making a promise about an exact delivery minute or a particular vocal performance when planning a surprise.",
        ],
      },
      {
        title: "Share only what the recipient needs",
        paragraphs: [
          "songforalways gift sharing is off until the buyer enables it for a finished song. A separate gift link lets someone listen without using the buyer’s account. The gift page shows the selected song, the recipient’s name and an optional short greeting, rather than the private order, original story or payment information.",
          "Anyone who receives the link may be able to listen and forward it. Send it through a channel you trust. If you replace or turn off a gift link, new playback requests through the old link stop; a recording already buffered or saved cannot be taken back.",
        ],
      },
      {
        title: "Create and test the recipient's listening link",
        paragraphs: [
          "Open the completed song from My Songs. In Give this song to someone special, add an optional greeting, confirm you have permission to share, and select Create gift link. Use Copy link to send the recipient that separate listening page. Sharing is off until you take this step.",
          "Open the gift link in a signed-out browser before sending it. Check the greeting and the actual playback. Keep your downloaded audio as a separate backup for an event or an unreliable connection. A copy you send as a file can be played independently of the site; turning off a gift link cannot recall a file already received.",
          "If you select Create a new gift link, earlier links are replaced. Turn off sharing stops future access through the link. Your account page remains your private workspace, so send the gift link or audio file rather than the address of your order page.",
        ],
      },
      {
        title: "Add a short note, then let the song speak",
        paragraphs: [
          "A greeting can explain why you made the song: “For all the ordinary days you made better.” There is no need to retell the entire story in the message. Keep the note suitable for anyone who may receive the link.",
          "If a song touches on grief or a private experience, give the recipient a choice about when to listen. A thoughtful gift includes space for a response, including a response that comes later.",
        ],
        checklist: [
          "For a friend, try “You might remember the night the tent leaked. Here’s what I remember about it.”",
          "For a partner, try “Play this when you have a quiet moment. It starts where we first met.”",
          "For a family remembrance, try “I made something about the Sundays we spent together. Listen whenever you feel ready.”",
        ],
      },
      {
        title: "Keep a backup and respect the setting",
        paragraphs: [
          "Download a copy of the finished audio to your own device. songforalways currently plans long-term audio storage without a scheduled expiry, but keeping your own backup is still sensible. Future access can depend on account and service availability.",
          "A song purchase is for the uses described in the published terms. If you want to put it in an advertisement, distribute it commercially or use it in another public production, check the relevant rights and provider terms first. A gift purchase is not a blanket guarantee of exclusive copyright or commercial clearance.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the recipient need my account?",
        a: "No. An active gift link provides a separate listening page. Never share your login code or account session.",
      },
      {
        q: "Can I turn a gift link off?",
        a: "Yes. The buyer can turn sharing off or replace the link. Audio already received or saved cannot be recalled.",
      },
      {
        q: "Can I use the song during an event?",
        a: "Test the audio and venue setup, keep a local backup and check any rights or permissions needed for your particular use.",
      },
    ],
  },
];
export const guideBySlug = (slug: string) =>
  guides.find((guide) => guide.slug === slug);
