# Leila Jabali — five website concepts

Five independent Persian RTL responsive sites, implemented from the supplied design references. The sole practitioner portrait is the real user-supplied photo, without a generated replacement.

- `design-1/`: three-column introduction, portrait and appointment form.
- `design-2/`: personal letter and online session booking.
- `design-3/`: long narrative page with about, topics, steps, FAQ and booking.
- `design-4/`: topic selection, introduction video slot, calendar, FAQ and journal.
- `design-5/`: real Three.js glass objects with gentle motion and pointer response.

Run `python3 -m http.server 8123` from this directory. No build or external runtime dependency. Fonts, photographs and Three.js are hosted locally. JavaScript dates use the current date and Persian calendar; past dates cannot be selected.

## Publishing

Publish this repository to GitHub, enable Settings → Pages → GitHub Actions, then run the included workflow. Five separate public URLs use the `/design-1/` through `/design-5/` paths.

## Preview boundaries

This is a visual and interactive preview. Appointment forms validate locally but do not send personal data, save records or reserve real slots. Calendar slots are illustrative, not actual availability. No patient information is persisted. A real booking service and contact information have not been supplied.

The video poster matches the reference aspect ratio (1.84) and uses a proportional circular play control. No actual video was supplied; the dialog clearly explains this and supports local video selection without upload. Articles are identified as awaiting final content.

Reference artwork contains generated lettering and does not specify actual font files. Vazirmatn and Noto Nastaliq approximate the reference; pixel-identical typography is not claimed. Replacing the portrait changes the original reference image composition, as requested. Reference text is transcribed where legible; FAQ text avoids unverified clinical promises. No invented credentials, prices, contact details or testimonials.

## Accessibility

Keyboard-visible focus, semantic headings, labeled controls, accessible dialogs, mobile menu, reduced-motion preference, WebGL fallback and date-selection state.

## Dependencies and licenses

Vazirmatn and Noto fonts: SIL Open Font License. Three.js: MIT. Generated image crops are drawn from the user's selected design references. The supplied portrait is used at the user's direction.
