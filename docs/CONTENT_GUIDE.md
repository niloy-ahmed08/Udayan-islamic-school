# Content Management Guide

All school information and bilingual copy (`bn` / `en`) live in **`src/data/siteData.ts`**.

## 1. Basic School Details
Inside `SITE_INFO` update:
- `address` / `addressEn`
- `phone`, `whatsappDisplay`, `whatsappNumber`, `primaryPhoneTel`, `secondaryPhoneTel`
- `email`
- `facebookUrl`, `messengerUrl`
- `classHours`

## 2. Principal's Photo & Message
- Replace `/public/images/principal-placeholder.svg` with the principal's real photo.
- Update `SITE_INFO.principal.name`, `messageShort`, and `messageFull`.

## 3. Hero Videos (Quran Tilawat & Spoken English)
Update YouTube video IDs under `SITE_INFO.heroVideos`:
- `tilawat.youtubeId`
- `english.youtubeId`

## 4. Campus Showcase Video
Set `SITE_INFO.videoEmbedUrl` to a real YouTube embed URL (for example `https://www.youtube.com/embed/VIDEO_ID`). When empty, the built-in interactive campus showcase reel plays automatically.

## 5. Logo & Admission Flyers
- Logo & favicon: `/public/logo.png`
- Main admission flyer: `/public/images/admission-flyer-official.png`
- Notices, academic calendar, classes, syllabi, and FAQs can all be edited in their respective arrays inside `src/data/siteData.ts`.
