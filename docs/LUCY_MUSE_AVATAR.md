# Lucy: Muse-inspired face-to-face guide

## Product target
Inspired by Meta's Muse Realtime Avatar: an expressive, responsive face with natural conversational turns, real lip synchronization, blinking, breathing, gaze and listening/thinking/speaking states. Lucy is an explicitly fictional clinic guide, not an impersonation of a doctor.

Sources for technical evaluation: [Meta Realtime Avatar](https://research.meta.ai/blog/bringing-your-muse-to-life), [TalkingHead](https://github.com/met4citizen/TalkingHead), [MuseTalk](https://github.com/TMElyralab/MuseTalk).

### Stage 1 (this branch)
The website has an opt-in face view: a compact original portrait, a larger video-call-like portrait presentation with responsive states driven by real microphone/typing/speech events, text captions still visible, speed/mute control and reduced-motion fallback. Label it **Portrait preview**. This is not generated video, rigged facial animation, true lip-sync or a clone of Meta's model.

The public guide intentionally answers clinic navigation, care plans and bookings from local approved content instead of forwarding free text to a model. Standard Gemini Developer API terms prohibit clinical advice and free-tier sensitive information, so a key is not a public healthcare chatbot launch criterion. A separate adult-only, nonclinical synthetic evaluation is possible without any patient data; do not broaden the existing clinical provider approval registry.

Public voice input requires on-device recognition support and is not automatically submitted. Closing the launcher unmounts the frame and ends the chat rather than leaving a microphone or voice session hidden. The protected Vercel preview does not currently permit mic access under the production-only permissions policy; verify listening on an approved test host before release.

### Stage 2 (genuine realtime expression)
1. Evaluate a browser-rendered licensed GLB head with facial blendshapes and Three.js (TalkingHead or equivalent). Secure a clinic-owned or commercial-use-cleared asset with a distinct Lucy appearance, ARKit/Oculus viseme shapes, blink, gaze and subtle expression channels. Audit licensing of code and artwork separately.
2. Use a TTS provider capable of delivering actual audio PCM and viseme timings; regular device Web Speech synthesis does not expose its audio to a renderer. Evaluate cost, latency, EN-IN/HI-IN/MR-IN pronunciation and privacy before choosing a provider. An audio-driven local lip-sync adapter can be tested with non-sensitive phrases. Keep credentials on the server. Do not transmit patient reports, identities or clinical details to an avatar service unless appropriately authorized and designed for that data.
3. For near-photorealistic video, evaluate an isolated GPU-based image/video animation service (e.g. MuseTalk) versus a licensed commercial realtime avatar API. It is not suitable to assume GPU inference will run inside the current Vercel Hobby website function. No service signup, purchase, deployment or data transfer is part of this branch.
4. Add the renderer behind the same public face-view interface and feature flag; maintain a portrait/text fallback on slow devices. Lazy-load only on explicit user interaction, keep booking and care plans accessible, stop audio/mic/animation when closed, and never start camera or audio automatically.
5. Before release, verify lip alignment and phoneme timing in English, Hindi and Marathi with an approved listening and visual test, interrupt-and-resume behavior, low-end mobile Safari/Android memory and network loss, permission boundaries, and screen-reader/reduced-motion access. Treat a visual pulse or speaking badge as insufficient to pass the lip-sync acceptance criterion.

The clinical portal, care plans and production aliases remain untouched. Use the existing public website-only preview and release process, not a shared-main merge.

### Stage 1.1: Ishita speech pack (protected preview)
Lucy can play a fixed set of 15 first-party audio clips using Sarvam Bulbul v4 Flash persona `ishita_enhi_companion` in English, Hindi and Marathi. No visitor text goes to Sarvam; unmatched text, device incompatibility and audio errors use the existing browser voice. Mute, page close and typing cancel audio. A temporary dedicated `LUCY_SARVAM_RENDER_KEY` is a sensitive website-only Preview branch variable; the build renders at most 4,000 public characters, and only on the exact Lucy preview branch. No runtime API endpoint or key exposure. After the first successful preview, export and verify licensed MP3 clips, commit the static pack, then remove the temporary variable and render hook to avoid ongoing generation cost. Do not enable this key in Production or the portal. Audio playback and pronunciation require a real listening test; portrait speaking state is not lip-sync.


Render attempt on December 23, 2026 returned Sarvam HTTP 402 (credits exhausted); zero clips were generated. The automatic build hook has been removed pending explicit authorization and available credits. Keep the browser-voice fallback; do not rerender automatically.
