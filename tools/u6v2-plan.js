/* ===========================================================================
   ENGLISH 4 MISSION CONTROL — tools/u6v2-plan.js
   Unit 6 v2 (30 Nov 2026): the module plan after the scope was cut to
   10 words and the causative passive ("Who really did it?").
   tools/build-u6v2.js reads this plan and the Unit 6 v2 item bank
   (Claude-E4-project\Unit 6\Data\U6v2-bank.json, kept on Chris's PC, never in
   this public repo) and writes data/topic-u6.js (Unit 6), data/topic-u6x.js
   (Unit 6 extra) and the Unit 6 papers in data/tests.js.

   Items are placed BY ID, so every module, check and paper is reviewed as a
   set. Held-out (test) items are refused by the builder even if listed.
   Stage `extra: true` = shown in the "Unit 6 extra" tab only, never counted
   in readiness, checks or ranks.
   =========================================================================== */

var GRAMMAR_TAG = {           /* bank tag2 -> app tag (REMEDIATION key in content.js) */
  'cp-vs-passive': 'cp-vs-passive', 'cp-form': 'cp-form', 'cp-experience': 'cp-experience',
  'cp-tense': 'cp-tense', 'cp-dosupport': 'cp-dosupport', 'cp-vs-perfect': 'cp-vs-perfect'
};
var WORD_TAG = {
  amenities: 'u6v-ad', complimentary: 'u6v-ad', eligible: 'u6v-ad',
  hospitality: 'u6v-host', etiquette: 'u6v-host', heritage: 'u6v-host',
  'live up to': 'u6v-review', drawback: 'u6v-review', sarcastic: 'u6v-review', ambivalent: 'u6v-review',
  courteous: 'u6x-words', attire: 'u6x-words', 'cater to': 'u6x-words', nostalgic: 'u6x-words',
  skeptical: 'u6x-words', bespoke: 'u6x-words', 'gig economy': 'u6x-words'
};

/* ----------------------------------------------------------------- grammar */
var U6C = {
  id: 'u6c', code: 'Unit 6 · Grammar', art: 'stack', cefr: 'B1–C1',
  name: 'Who really did it? The causative passive',
  blurb: 'Did she do it herself, did the thing receive it, or did a person arrange it? Ploy cleaned the room · The room was cleaned · Ploy had the room cleaned.',
  levels: [
    { id: 'u6c1', n: 1, name: 'Who really did it?', cefr: 'B1',
      blurb: 'Three answers to one question: active, be + V3, or have + thing + V3.',
      check: { name: 'Level check · Who really did it?', items: [] },
      subs: [
        { id: 'u6c1s1', name: 'Did she do it herself, or did the thing receive it?', cefr: 'B1', items: [],
          theory: {
            key: 'Ask who really did the action. If the subject did it herself, use the active. If the subject is a thing that received the action, use be + V3, the Unit 5 passive.',
            body: [
              'Start every gap with one question: <strong>who really did it?</strong> <em>Ploy <b>cleaned</b> the room</em>: Ploy did the work herself, so the verb is active. <em>The room <b>was cleaned</b></em>: the subject is a thing, and the thing received the action, so we use <em>be</em> + V3, the passive from Unit 5.',
              'Clues such as <em>herself</em>, <em>by herself</em>, <em>she enjoys it</em> or <em>she is trained to do it</em> tell you she did the job herself: active. When the subject is a thing, ask: did it do the action or receive it? A gate, a menu or a carpet does not lock, print or clean anything; someone does that to it. It received the action, so it takes <em>be</em> + V3. (A thing can be a doer: <em>The storm damaged the roof</em>. Then the verb is active.)',
              'The time goes on <em>be</em>: <em>was washed</em> (past), <em>were washed</em> (past, plural), <em>will be washed</em> (future). The V3 never changes. A thing that received the action never takes <em>had</em> + V3: <s>the gate had locked by the guard</s> is wrong; say <em>the gate <b>was locked</b> by the guard</em>.'
            ],
            simple: ['She did it herself: active. The thing received it: be + V3.'],
            examples: [
              { s: 'Nam is a good cook, so she <b>makes</b> her own lunch.', g: 'she did it herself: active.' },
              { s: 'The museum clock <b>was mended</b> last year.', g: 'a thing received the action: be + V3.' },
              { s: 'The new menus <b>will be printed</b> next week.', g: 'the time goes on be: will be + V3.' }
            ] } },
        { id: 'u6c1s2', name: 'A person arranged it: have or get + thing + V3', cefr: 'B1', items: [],
          theory: {
            key: 'When a person arranged for someone else to do a job on her thing, use have + the thing + V3. Get + the thing + V3 means the same and is more informal.',
            body: [
              'Sometimes the subject is a person, but she did not do the job. She <strong>arranged</strong> it: she paid, asked or booked someone else. Then the order is <em>have</em> + the thing + V3: <em>Bow <b>had her bike repaired</b></em>. A mechanic did the repair; Bow arranged it.',
              'Keep the three slots in this order: <em>have</em> · the thing · V3. The thing comes before the V3, never after it: <em>had <b>it</b> repaired</em>, <em>have <b>the curtains</b> washed</em>. The last slot is always V3, the past participle, even when two jobs share it: <em>had the gate <b>cleaned and painted</b></em>, never <s>clean and paint</s>.',
              '<em>Get</em> works in the same way and is a little more informal: <em>You can <b>get your keys copied</b> in five minutes</em>. Shops and hotels use the pattern for their services: <em>guests can <b>have their shoes cleaned</b></em>. If you need to say who did the job, add <em>by</em> + the person: <em>had the invitations designed <b>by a famous artist</b></em>.'
            ],
            simple: ['A person arranged it: have or get + thing + V3.'],
            examples: [
              { s: 'Fah <b>had her bike repaired</b> on Saturday.', g: 'a mechanic did it; Fah arranged it.' },
              { s: 'You can <b>get your keys copied</b> while you wait.', g: 'get means the same as have, a little more informal.' },
              { s: 'They <b>had the invitations designed by a famous artist</b>.', g: 'by + the doer only when you need to say who.' }
            ] } },
        { id: 'u6c1s3', name: 'Something bad happened to her thing: had her bag stolen', cefr: 'B1+', items: [],
          theory: {
            key: 'The same pattern also reports a bad experience: have + her thing + V3 means something was done to her thing, and she did not want it.',
            body: [
              '<em>Praew <b>had her wallet stolen</b></em> does not mean she arranged the theft. It means a bad thing happened to <em>her</em> wallet. The person is the subject, the thing comes next, then V3: <em>had her window broken</em>, <em>had their tent blown away</em>.',
              'Reviews and stories use it to put the person first: <em>Several visitors <b>have had their bikes damaged</b> this year</em> is about the visitors and their loss. The time goes on <em>have</em>, as always: <em>had</em> (past), <em>have had</em> (present perfect, up to now).',
              'If you want the thing to be the subject instead, go back to be + V3: <em>Her wallet <b>was stolen</b></em>. Both are correct; they start from a different subject.'
            ],
            simple: ['A bad thing happened to her thing: had her wallet stolen.'],
            examples: [
              { s: 'Praew <b>had her wallet stolen</b> at the station.', g: 'a bad experience, not an arrangement.' },
              { s: 'Several visitors <b>have had their bikes damaged</b> this year.', g: 'present perfect: up to now.' },
              { s: 'Her wallet <b>was stolen</b>.', g: 'the thing as the subject: be + V3.' }
            ] } }
      ] },
    { id: 'u6c2', n: 2, name: 'The time goes on have', cefr: 'B2',
      blurb: 'Change have for the tense; the thing and the V3 never change. Questions and negatives need do.',
      check: { name: 'Level check · The time goes on have', items: [] },
      subs: [
        { id: 'u6c2s1', name: 'Now, then and up to now: is having it fixed, had it fixed, has had it fixed', cefr: 'B1+', items: [],
          theory: {
            key: 'In the causative passive only have changes for the tense, exactly as be does in the passive. The thing and the V3 stay the same.',
            body: [
              'Read the time words, then choose the form of <em>have</em>. <em>Right now</em>, <em>this week</em>, <em>at the moment</em>: <em>is / are <b>having</b> it repaired</em>. <em>Yesterday</em>, <em>last month</em>, <em>last Saturday</em>: <em><b>had</b> it repaired</em>. A result that matters now, or <em>since</em>: <em><b>has had</b> it repaired</em>.',
              'The present continuous needs <em>be</em> + <em>having</em>: <em>They\'re <b>having</b> the garden redesigned</em>. The V3 slot stays V3 in every tense: <em>They\'re having the garden <b>redesigned</b></em>, never <s>redesigning</s>.',
              'A finished past time needs the past simple <em>had</em>, not <em>has</em>: <em>She <b>had</b> her car serviced yesterday</em>. <em>Got</em> works in the past as well: <em>I <b>got</b> my glasses fixed in May</em>.'
            ],
            simple: ['Change have for the time: is having · had · has had. V3 never changes.'],
            examples: [
              { s: 'We <b>are having</b> the fire alarm checked at the moment.', g: 'now: are having.' },
              { s: 'She <b>had</b> her car serviced yesterday.', g: 'finished past time: had.' },
              { s: 'The café <b>has had</b> its logo redrawn.', g: 'present perfect: the result matters now.' }
            ] } },
        { id: 'u6c2s2', name: 'Plans, offers and needs: going to have, can have, need to have', cefr: 'B1+', items: [],
          theory: {
            key: 'Put have after a modal, going to or to, and keep the thing and the V3: will have it cleaned, can have it fixed, need to have it checked.',
            body: [
              'Plans and promises: <em>I\'m <b>going to have</b> my blood pressure checked</em>; <em>we <b>will have</b> fresh flowers put in your room</em>. Offers and services: <em>we <b>can have</b> your tickets delivered</em>. Advice: <em>you <b>should have</b> that tooth looked at</em>. After <em>will</em>, <em>can</em> and <em>should</em>, use plain <em>have</em>.',
              'After <em>need</em> use <em>to have</em>: <em>Your passport is too old. You <b>need to have</b> it renewed</em>. After <em>after</em> or <em>before</em> use <em>having</em>: <em>Before <b>having</b> the walls painted, they moved the furniture</em>.',
              'To rewrite a sentence about a future job done by someone else, keep the person who arranged it as the subject: <em>A painter will paint Mai\'s fence tomorrow</em> becomes <em>Tomorrow Mai <b>will have</b> her fence <b>painted</b></em>.'
            ],
            simple: ['going to have · will have · can have · need to have · after having + thing + V3.'],
            examples: [
              { s: 'I\'m <b>going to have</b> my blood pressure checked on Friday.', g: 'a plan.' },
              { s: 'We <b>can have</b> your tickets delivered.', g: 'a service offer.' },
              { s: 'You <b>need to have</b> your passport renewed.', g: 'need + to have.' }
            ] } },
        { id: 'u6c2s3', name: 'Questions and negatives: Did you have it fixed? She didn\'t have it fixed.', cefr: 'B2', items: [],
          theory: {
            key: 'In the causative passive have is an ordinary verb, so questions and negatives use do, does or did.',
            body: [
              'Do not move <em>have</em> to the front: <s>Had you your umbrella mended?</s> is wrong. Use <em>do</em>, <em>does</em> or <em>did</em>, as with any normal verb: <em><b>Did</b> you <b>have</b> your umbrella mended?</em> <em><b>Does</b> your mother <b>have</b> her dresses made by hand?</em>',
              'Negatives work the same way: <em>She <b>didn\'t have</b> the dog washed, so it still smelled of the river</em>; <em>we <b>don\'t have</b> the windows cleaned very often</em>. After <em>did</em> and <em>didn\'t</em> the verb is plain <em>have</em>, never <em>had</em>.',
              'Check the time: <em>did / didn\'t</em> for the past, <em>do / does / don\'t / doesn\'t</em> for habits now. The clue is often in the rest of the sentence: if the result shows the job was not done, choose the negative.'
            ],
            simple: ['Questions: Did you have it fixed? Negatives: She didn\'t have it fixed.'],
            examples: [
              { s: '<b>Did</b> you <b>have</b> your umbrella mended?', g: 'a past question with did.' },
              { s: 'She <b>didn\'t have</b> the dog washed.', g: 'a past negative: didn\'t have.' },
              { s: '<b>Does</b> she <b>have</b> her dresses made by hand?', g: 'a habit now: does + have.' }
            ] } }
      ] },
    { id: 'u6c3', n: 3, name: 'Traps in ads and reviews', cefr: 'B2–C1',
      blurb: 'had it made is not had made it; a thing that received the action takes be + V3; read the whole review.',
      check: { name: 'Level check · Traps in ads and reviews', items: [] },
      subs: [
        { id: 'u6c3s1', name: 'had it made is not had made it', cefr: 'B2', items: [],
          theory: {
            key: 'Word order changes the meaning. had + thing + V3: someone else did it. had + V3 + thing: she did it herself, earlier (the past perfect).',
            body: [
              '<em>She <b>had a cake made</b></em>: a baker made it; she arranged it. <em>She <b>had made a cake</b></em>: she made it herself, before another past moment. Same words, different order, different person doing the work.',
              'Look for the clue about who did the work. If she cannot do it, if she went to a shop, a clinic or a salon, or if the sentence says it was done <em>by</em> someone else, choose <em>had + thing + V3</em>.',
              'If the sentence says <em>herself</em> or <em>all by herself</em>, and there is a later past moment (<em>by the time the party started</em>, <em>before her friends came</em>), she did it herself, earlier: the past perfect <em>had + V3 + thing</em>: <em>Bow <b>had baked the bread</b> herself before her friends came</em>.'
            ],
            simple: ['had it made: someone else did it. had made it: she did it herself, earlier.'],
            examples: [
              { s: 'Bow <b>had her bread baked</b> at the shop on the corner.', g: 'the baker did it.' },
              { s: 'Bow <b>had baked the bread</b> herself before her friends came.', g: 'past perfect: she did it, earlier.' },
              { s: 'Mai <b>had her portrait painted</b> by a street artist.', g: 'by + the doer: someone else painted it.' }
            ] } },
        { id: 'u6c3s2', name: 'The thing received it: were cleaned, not had cleaned', cefr: 'B2', items: [],
          theory: {
            key: 'When a thing is the subject and received the action, the verb is be + V3. had + V3 after a thing is a common mistake.',
            body: [
              'Reviews often make a thing the subject: <em>the sheets</em>, <em>the noodles</em>, <em>the bikes</em>. These things did not do the action and cannot arrange a job; they received it, so they take <em>be</em> + V3: <em>the sheets <b>were changed</b> every day</em>; <em>the noodles <b>were made</b> by hand</em>.',
              'Do not write <s>had cleaned</s> after a thing that received the action: <em>The bikes <b>were checked</b> before the tour</em>, or with an earlier past time, <em>the bikes <b>had been checked</b></em> (past perfect passive: <em>had been</em> + V3). <em>Had</em> + V3 alone is active: it says the subject did the action. The bikes did not check anything, so <s>the bikes had checked</s> is wrong.',
              'And when a person did the job herself, use the active: <em>Our host <b>sews</b> the cushion covers herself</em>.'
            ],
            simple: ['A thing received it: was / were + V3, or had been + V3. A thing that received the action: never had + V3.'],
            examples: [
              { s: 'The sheets <b>were changed</b> every day.', g: 'a thing received the action.' },
              { s: 'The bikes <b>had been checked</b> before the tour.', g: 'past perfect passive: had been + V3.' },
              { s: 'Our host <b>sews</b> the cushion covers herself.', g: 'she did it: active.' }
            ] } },
        { id: 'u6c3s3', name: 'Services and bad luck in ads and reviews', cefr: 'B2', items: [],
          theory: {
            key: 'Ads use have + thing + V3 for services; reviews use it for bad experiences. Read the whole text before you choose.',
            body: [
              'An advert sells a service the guest can arrange: <em>guests can <b>have their photos printed</b> at the desk</em>; <em>you can <b>get your initials sewn</b> on any bag</em>. A habit uses the present simple: <em>She <b>gets her shoes polished</b> every Friday</em>.',
              'A review may report bad luck: <em>We <b>had our tent flooded</b> on the first night</em>. If the writer is sarcastic, a praise word (<em>Wonderful service!</em>) means the opposite; the grammar still reports something unwanted done to their things.',
              'To rewrite a sentence about bad luck, keep the person as the subject: <em>A wave soaked Nam\'s camera</em> becomes <em>Nam <b>had her camera soaked</b> by a wave</em>.'
            ],
            simple: ['Ads: you can have your photos printed. Reviews: we had our tent flooded.'],
            examples: [
              { s: 'Guests can <b>have their photos printed</b> at the desk.', g: 'a service in an advert.' },
              { s: 'She <b>gets her shoes polished</b> every Friday.', g: 'a habit: present simple.' },
              { s: 'Nam <b>had her camera soaked</b> by a wave.', g: 'bad luck: the person first.' }
            ] } }
      ] }
  ]
};

/* ------------------------------------------------------------------- words */
function wordSubs(prefix, words, ad) {
  var list = words.join(', ');
  return [
    { id: prefix + 's1', name: 'Meaning: ' + list, cefr: 'B1', kinds: ['meaning'], items: [],
      theory: { key: 'Words: ' + list + '. Know what each one means and find the closest meaning in a sentence.',
        body: ['Say the word, say what it means in a short phrase, then use it in a sentence about visitors to Thailand. The questions ask for the closest meaning of the word in brackets.'],
        simple: ['Say it. Give the meaning. Use it in one sentence.'], examples: [] } },
    { id: prefix + 's2', name: 'Family and collocation', cefr: 'B2', kinds: ['family'], items: [],
      theory: { key: 'Words: ' + list + '. Choose the right form (noun, adjective, verb) and the words that go with it.',
        body: ['Every word has relatives and partners. Learn the family together with the words that usually sit next to it. The questions test the right form in the right slot.'],
        simple: ['Right form, right partner.'], examples: [] } },
    { id: prefix + 's3', name: ad ? 'In ads and fine print' : 'In reviews and notices', cefr: 'B2+', kinds: ['context'], items: [],
      theory: { key: 'Words: ' + list + '. Read the whole sentence, decide what the gap needs, then choose.',
        body: ['The words inside real ads, notices and guest reviews, the way the unit test meets you with them. Read the whole text first: the meaning around the gap decides the word.'],
        simple: ['Read the whole sentence first.'], examples: [] } }
  ];
}
var U6V = {
  id: 'u6v', code: 'Unit 6 · Words', art: 'lexicon', cefr: 'B1–C1',
  name: 'Ten words for visitors',
  blurb: 'amenities, complimentary, eligible · hospitality, etiquette, heritage · live up to, drawback, sarcastic, ambivalent.',
  levels: [
    { id: 'u6v1', n: 1, name: 'What the ad promises', cefr: 'B1–B2', blurb: 'amenities, complimentary, eligible',
      check: { name: 'Level check · What the ad promises', items: [] }, subs: wordSubs('u6v1', ['amenities', 'complimentary', 'eligible'], true) },
    { id: 'u6v2', n: 2, name: 'How a good host behaves', cefr: 'B1–B2', blurb: 'hospitality, etiquette, heritage',
      check: { name: 'Level check · How a good host behaves', items: [] }, subs: wordSubs('u6v2', ['hospitality', 'etiquette', 'heritage'], false) },
    { id: 'u6v3', n: 3, name: 'What the reviewer thinks', cefr: 'B2–C1', blurb: 'live up to, drawback, sarcastic, ambivalent',
      check: { name: 'Level check · What the reviewer thinks', items: [] }, subs: wordSubs('u6v3', ['live up to', 'drawback', 'sarcastic', 'ambivalent'], false) }
  ]
};

/* ------------------------------------------------------------ Unit 6 extra */
var U6X = {
  id: 'u6x', code: 'Unit 6 extra · Words', art: 'lexicon', cefr: 'B1–C1', extra: true,
  name: 'Seven more words',
  blurb: 'courteous, attire, cater to, nostalgic, skeptical, bespoke, gig economy. Not on the Unit 6 test.',
  levels: [
    { id: 'u6x1', n: 1, name: 'Seven more words', cefr: 'B1–C1', blurb: 'Practice only: these words were dropped from the Unit 6 test.',
      check: { name: 'Level check · Seven more words', items: [] },
      subs: [
        { id: 'u6x1s1', name: 'courteous, attire, cater to', cefr: 'B1–B2', words: ['courteous', 'attire', 'cater to'], items: [] },
        { id: 'u6x1s2', name: 'nostalgic, skeptical', cefr: 'B1–B2', words: ['nostalgic', 'skeptical'], items: [] },
        { id: 'u6x1s3', name: 'bespoke, gig economy', cefr: 'B1–B2', words: ['bespoke', 'gig economy'], items: [] }
      ] }
  ]
};
/* The October grammar that is out of scope (naming the doer, verb patterns,
   tone words) keeps its stage id u6g and its level and module ids, so the
   lesson texts, recordings and any progress students made stay valid.
   Its items come from tools/u6-oct-grammar.json (a snapshot of the October
   build, 29 Oct 2026). */
var U6G_EXTRA = {
  id: 'u6g', code: 'Unit 6 extra · Grammar', art: 'stack', cefr: 'B2–C1', extra: true,
  name: 'Naming the doer and verb patterns',
  blurb: 'have sb do, get sb to do, be made to, be allowed to; allow / prevent patterns; need doing; tone words. Not on the Unit 6 test.'
};

var PAPERS = {
  triage: { id: 'u6v2-triage', name: 'Unit 6 Triage', minutes: 18,
    blurb: 'One question for each Unit 6 module: the ten words and the causative passive. What you miss becomes your checklist.' },
  check: { id: 'u6v2-check', name: 'Unit 6 Unit Check', minutes: 20,
    blurb: 'Test format: 5 vocabulary, 5 cloze, 5 error identification, 5 closest in meaning. Twenty minutes, like the real paper.' }
};

module.exports = { GRAMMAR_TAG: GRAMMAR_TAG, WORD_TAG: WORD_TAG, U6C: U6C, U6V: U6V, U6X: U6X, U6G_EXTRA: U6G_EXTRA, PAPERS: PAPERS };
