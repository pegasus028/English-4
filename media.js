/* ===========================================================================
   ENGLISH 4 MISSION CONTROL — media.js
   Podcast, video and slide links per stage. Loaded after the unit files and
   before content-export.js. A FIELD LEFT EMPTY MEANS NO BUTTON, so episodes
   can be added one at a time as Chris exports them from NotebookLM and
   uploads the videos to YouTube.

   Stage ids:  u5g  Unit 5 Grammar Ladder   u5w  Unit 5 Words in Action
               u6c  Unit 6 Grammar (v2)     u6v  Unit 6 Words (v2)
               u6g / u6x  Unit 6 extra (extra: true, shown in the Unit 6 extra tab)
               u7g / u7w / u8g / u8w        Phase 2

   podcast: a relative MP3 path (audio/u5-5a.mp3). The Grammar Ladder of a
   unit has three grammar episodes (5a, 5b, 5c) — put the first one here and
   the others in `more` so the Podcasts page lists them all.
   video:   any YouTube link (youtu.be/…, watch?v=…, /embed/…), or an MP4 kept
            in video/ (video/u6-6a.mp4), which plays in the browser's player.
   slides:  a URL that serves a PDF directly (slides/E4-L02.pdf).
   duration: m:ss shown beside the title; transcript: a plain-text file
   (audio/u5-5a.txt) opened under the player. Both optional.
   =========================================================================== */
var MEDIA = {
  u5g: { title: 'Unit 5 · The passive in flood news', podcast: 'audio/u5-5a.mp3', duration: '5:55', transcript: 'audio/u5-5a.txt', slides: '', video: 'https://youtu.be/7NGNBmux0eA',
         more: [ { title: '5a Passive tenses and the agent', podcast: 'audio/u5-5a.mp3', duration: '5:55', transcript: 'audio/u5-5a.txt', video: '' },
                 { title: '5b Modal passive, infinitives and gerunds', podcast: 'audio/u5-5b.mp3', duration: '4:54', transcript: 'audio/u5-5b.txt', video: '' },
                 { title: '5c Reduced relatives and the impersonal passive', podcast: 'audio/u5-5c.mp3', duration: '4:56', transcript: 'audio/u5-5c.txt', video: '' } ] },
  u5w: { title: 'Unit 5 · Fifteen flood words (5v)', podcast: 'audio/u5-5v.mp3', duration: '5:44', transcript: 'audio/u5-5v.txt', slides: '', video: 'https://youtu.be/nsm5Dsf_D_A' },
  /* Unit 6 v2 (30 Nov 2026): the causative passive and the ten words. */
  u6c: { title: 'Unit 6 · Who really did it? The causative passive (6A)', podcast: 'audio/u6v2-6a.mp3', duration: '4:12', transcript: 'audio/u6v2-6a.txt', slides: '', video: 'https://youtu.be/4f0A5uhMKvQ' },
  u6v: { title: 'Unit 6 · Ten words for visitors (6V)', podcast: 'audio/u6v2-6v.mp3', duration: '5:27', transcript: 'audio/u6v2-6v.txt', slides: '', video: 'https://youtu.be/LAiOFcQ0-s4' },
  /* Unit 6 extra (extra: true): the October episodes and videos, out of scope since 30 Nov 2026.
     podTitle / vidTitle name the stage's own episode and video in the Unit 6 extra tab. */
  u6g: { extra: true, title: 'Unit 6 extra · 6b have sb do / be made to / need doing', podTitle: '6b have sb do / be made to / need doing (October)',
         podcast: 'audio/u6-6b.mp3', duration: '6:05', transcript: 'audio/u6-6b.txt', slides: '',
         video: 'https://youtu.be/D_zyMWJZ_A8', vidTitle: '6a Plain passive vs causative (October version)',
         more: [ { title: '6c Object verb patterns and tone (October)', podcast: 'audio/u6-6c.mp3', duration: '4:15', transcript: 'audio/u6-6c.txt' },
                 { title: '6a Plain passive vs causative (October version)', podcast: 'audio/u6-6a.mp3', duration: '4:46', transcript: 'audio/u6-6a.txt' } ] },
  u6x: { extra: true, title: 'Unit 6 extra · Fifteen hospitality words (October 6v)', podTitle: 'Fifteen hospitality words (October 6v)',
         podcast: 'audio/u6-6v.mp3', duration: '4:50', transcript: 'audio/u6-6v.txt', slides: '',
         video: 'https://youtu.be/71ZtH8iiDKQ', vidTitle: 'Fifteen hospitality words (October version)' }
};
/* Minutes of listening per stage (all its episodes), rounded. */
var MEDIA_MINUTES = { u5g: 16, u5w: 6, u6c: 4, u6v: 5, u6g: 15, u6x: 5 };
