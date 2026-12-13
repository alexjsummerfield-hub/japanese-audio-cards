# Japanese audio cards

Audio-first Japanese for travellers practice, with 177 cards across seventeen lessons from the supplied course handouts.

## Practice on iPhone

Open the GitHub Pages site in Safari. Choose a lesson and open its preparation list. Each phrase has romaji, contextual keyword meanings and audio buttons for both whole phrases and keywords. Autoplay is the first and default practice option. Choose **Listen and repeat** to hear English followed by Japanese after a half-second pause, or **Recall and say** to answer an English prompt from memory. Select the Japanese keyboard and use its microphone to dictate into the answer field. Press Return or Check answer, listen to the model, then tap Next.

No script reading is required. Romaji is shown as an optional aid; Japanese script can be enabled in settings. Browser speech synthesis supplies audio. Settings offer voice previews, normal (100%), slower (75%) and extra slow (60%) Japanese speech, and a default 1.5-second pause after submission to let keyboard dictation release its audio session.

## Learning history

Progress stays in this browser on this device under the separate `japanese-travel-pilot-v1` storage key. Dictated answer text is not saved. Listen-and-repeat practice does not advance recall intervals. Independent recall reviews use 1, 3, 7, 14 and 30 days; assisted answers and same-session repairs remain due for later review. Skipping does not record a failure. Session summaries count unique phrases, including manually accepted matches.

## Development

A static HTML, CSS and JavaScript app with no dependencies or build step. Serve the repository root with any static HTTP server. GitHub Pages uses the root of the main branch. Lessons are selected separately, with an optional mixed revision pool. Original hotel IDs and all existing device history are retained. See CONTENT-NOTES.md for source mapping and completed placeholder patterns.

The scheduler is reused from the Italian audio cards app. The Italian app and its history are unchanged. Accepted Japanese alternatives are explicit reviewed spellings, not a general semantic or pronunciation grader.

Run checks with `node tests/check-pilot.cjs`. Browser checks covered matching, manual acceptance, skipped-card summaries, both modes and the 390px phone layout. Actual iPhone dictation, keyboard behaviour and audio quality still require device testing.

## Autoplay

Autoplay uses the existing browser voices with the selected Japanese speed. It plays the full selected lesson (or all lessons in course order for mixed revision) three times: once in lesson order, then twice shuffled without replacement. English is followed by a 500ms pause and Japanese. Japanese plays twice on the first pass, separated by 800ms, and once on the two shuffled passes. A 2-second pause precedes the next card. Play/Pause replaces Next; resuming during a phrase restarts that phrase. A pause after completed Japanese continues with the next phrase. The page pauses when hidden; background and lock-screen playback are not included. Autoplay does not write attempts or change recall history. No prerecorded audio or runtime dependencies are used.

## Voices and dimmed controls

Settings offer an English voice chooser and preview using the voices Safari exposes. The initial choice is Australian English · system default: it requests en-AU without assigning a named voice, mirroring the Japanese default. Automatic selection requests Australian English and prefers an exposed Australian default voice, then an Australian Premium or Enhanced voice. If none is exposed, it requests the system’s en-AU default without forcing a US voice. An explicit choice is remembered. Accessibility’s selected voice is not necessarily exposed to web pages. Compare Japanese speeds plays the same phrase at 100% and then the chosen slower rate (75% when Normal is selected).

During autoplay, **Dim & lock screen** covers the page and blocks its controls without stopping speech. Dimming activates only when you tap its button. Tap once to wake the shield, then separately tap **Unlock controls**. It dims the page rather than adjusting hardware brightness. A supported browser is asked to keep the screen awake during playback; this can be refused by the device. Keep Safari visible: OS lock and background playback are not supported.

After the opening hiragana section, two lessons teach basic numbers in short sequences (including alternative readings) and building larger numbers through 12,345. Models use explicit kana for predictable pronunciation.

## Narrated introductions and phrase practice

The two number lessons and four counter lessons include **Listen to the lesson** introductions. Explanations use the English voice; explicitly marked examples use the Japanese voice and selected Japanese speed. Pause/Resume repeats the current section; Start again restarts the introduction. Opening settings, choosing another audio item or lesson, starting practice, or hiding the page stops narration. Narration does not change recall history.

Basic counting uses six grouped sequences instead of isolated 0–10 cards, followed by nine teen cards. Matching accepts kana, digits, kanji and mixed transcriptions of each sequence. The former standalone yes/no cards are replaced by natural replies, “Yes, please” and “No, I’m all right, thank you.” New IDs avoid inheriting mastery from the former single-word cards; old stored history is retained. Short functional greetings remain complete everyday utterances. Individual keyword buttons remain preparation aids, not dictation exercises.

The system-default Australian preference is applied once on this upgrade; later explicit voice choices stay remembered. The browser can expose a different voice set from iOS Accessibility, so actual downloaded-voice availability still requires iPhone testing. See [the Web Speech voice documentation](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/voice) for language-default behaviour.

## Hiragana opening section

Three lessons introduce 40 whole words of two or three Japanese sound beats, beginning with ゆき (yuki, snow). Preparation shows large hiragana, romaji and a sign-by-sign breakdown; Listen and repeat shows these aids before dictation. Recall and say keeps them hidden until revealing or checking the answer. Hiragana remains visible in the model and Autoplay for these lessons regardless of the general script setting; romaji can still be hidden.

Whole-word audio uses the existing Japanese voice and speed. Normal kanji transcriptions such as 雪, 猫 and 駅 are accepted. Homophones can still confuse keyboard dictation, so manual acceptance remains available. The word set covers 45 basic signs; を is taught in a full request and included in the 46-sign reference chart. Narrated bilingual introductions accompany all three lessons. This is a reading introduction, with voiced marks and small kana left for a later step. Existing card IDs and learning history are preserved.
