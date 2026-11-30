/* ===========================================================================
   ENGLISH 4 MISSION CONTROL — lesson-levels.js
   The explanation for every lesson in the Stages tab at three reading levels:
   B1 · B2 · C1. student.js shows the level the student picks with the buttons
   on each lesson page (or in Settings); the Listen button reads that level
   aloud in Sonia's recorded voice (audio/lessons/, tools/make-lesson-audio.py).
   Every level teaches everything the lesson's questions test; only the English
   changes. Checked 29 Oct 2026: a blind reader answered all 198 questions
   correctly from each level's text alone. Unit 6 v2 (u6c, u6v; 30 Nov 2026):
   blind reader 62/62 and 67/67 at every level (Fable 5.2).
   Shape: { subId: { B1: { key, body:[paragraph…], examples:[{s, g}…] }, B2, C1 } }
   Allowed tags: <em> <b> <strong> <s> (a struck-out wrong form, read as "…, wrong").
   After an edit: push — GitHub re-records the changed clips by itself.
   =========================================================================== */
window.E4_LESSON_LEVELS = {
 "u5g1s1": {
  "B1": {
   "key": "A passive is <strong>be</strong> plus the <strong>past participle</strong> (V3, the third form of the verb). Only <em>be</em> changes for the tense; the V3 never changes.",
   "body": [
    "Use the <strong>passive</strong> when the subject <strong>receives</strong> the action (something is done to it). A road cannot repair itself. A letter cannot write itself. So we say <em>the road <b>was repaired</b></em>. First ask: does the subject do the action, or receive it? If it receives it, use the passive.",
    "The passive has two parts. First comes a form of <em>be</em>: <em>am, is, are, was, were, has been, have been</em>. Then comes the V3. Only <em>be</em> shows the time. <em>Be</em> must also <strong>agree</strong> with the subject (match it). One thing takes <em>is</em> or <em>was</em>. Two or more things take <em>are</em> or <em>were</em>.",
    "Read the <strong>time words</strong> first. <em>Every week, every day, usually</em>: present simple, <em>is</em> or <em>are</em> plus V3. <em>Yesterday, last month, in 2019</em>: finished past time, so past simple, <em>was</em> or <em>were</em> plus V3. Do not use <em>has been</em> with finished past time. If a sentence has both kinds of time words, like <em>every morning last week</em>, the finished time wins: use the past simple. Words for this very moment, like <em>now, at the moment</em> or <em>Listen!</em>: present continuous, <em>is being</em> or <em>are being</em> plus V3. Latest news with no finished time: <em>has been</em> or <em>have been</em> plus V3.",
    "Many verbs are <strong>irregular</strong> (they do not add -ed). Learn all three forms: <em>build, built, built</em>; <em>make, made, made</em>; <em>give, gave, given</em>; <em>take, took, taken</em>; <em>write, wrote, written</em>. After <em>be</em>, always use the third form (V3), not the second form (V2). Write <em>was written</em>, not <s>was wrote</s>. There is no <s>builded</s>.",
    "Watch for four more mistakes. One: V3 with no <em>be</em> when the sentence has no other verb, like <s>The food delivered every day</s>. Two: <em>be</em> plus the base form, like <s>are deliver</s>. Three: <em>be</em> plus -ing, like <em>were delivering</em>. That is active: it means the subject did the delivering. Four: <em>has</em> or <em>have</em> plus V3 without <em>been</em>, like <em>have delivered</em>. That is active too.",
    "When two passive verbs share one subject, you can say <em>be</em> only once: <em>the bags <b>were filled</b> and carried to the river</em>. But the first verb still needs <em>be</em>."
   ],
   "examples": [
    {
     "s": "Rice and water <b>are delivered</b> to the shelter every morning.",
     "g": "Present simple: a regular action. Plural subject, so <em>are</em>."
    },
    {
     "s": "The canal near Mint’s house <b>was cleaned</b> last Friday.",
     "g": "Past simple: <em>last Friday</em> is finished time."
    },
    {
     "s": "At the moment, the flooded cars <b>are being pulled</b> out of the water.",
     "g": "Present continuous: happening now, so <em>are being</em> plus V3."
    },
    {
     "s": "Twenty provinces <b>have been affected</b> by the floods.",
     "g": "Present perfect: the news is still true now."
    },
    {
     "s": "The first warning <b>was written</b> in Thai and English.",
     "g": "Irregular verb: write, wrote, written. V3 after <em>be</em>."
    }
   ]
  },
  "B2": {
   "key": "A passive is <em>be</em> plus the past participle (V3). The tense and agreement are carried by <em>be</em>; the participle never changes.",
   "body": [
    "Choose the passive when the subject is the <strong>receiver</strong> of the action, not the doer. A road, a letter or a phone cannot perform the verb, so the sentence needs <em>be</em> plus V3. The first check is always: does the subject do this, or is it done to the subject?",
    "News on 26 September said that all 50 Bangkok districts <b>were declared</b> disaster areas. Later reports said that thousands of people <b>had been evacuated</b> and that many households <b>had been affected</b>. Different tenses, one shape: a form of <em>be</em>, then V3. <em>Be</em> also agrees with the subject: <em>was</em> or <em>is</em> for a singular subject, <em>were</em> or <em>are</em> for a plural one.",
    "Let the <strong>time marker</strong> choose the tense of <em>be</em>. Habits and regular events (<em>every week, every rainy season</em>) take the present simple: <em>are checked</em>. Finished past time (<em>yesterday, last month, in 2019</em>) takes the past simple: <em>was checked</em>; the present perfect clashes with a finished time. When a frequency phrase sits inside a finished period (<em>every morning last week</em>), the finished period decides: past simple. An action in progress now (<em>now, at the moment, Listen!</em>) takes the present continuous: <em>is being checked</em>. The latest news with no finished time takes the present perfect: <em>has been checked</em>.",
    "After <em>be</em> you need the past participle, not the past simple. Irregular verbs are where this goes wrong: <em>build, built, built</em>; <em>give, gave, given</em>; <em>take, took, taken</em>; <em>make, made, made</em>; <em>write, wrote, written</em>. So <em>was written</em>, not <s>was wrote</s>; and never invent a regular form like <s>builded</s>.",
    "Four errors to rule out: a bare V3 when the clause has no other finite verb (<s>The meals delivered every day</s>); <em>be</em> plus the base form (<s>is deliver</s>); <em>be</em> plus -ing, which makes the subject the doer (<em>were delivering</em>); V2 in place of V3 (<s>was wrote</s>); and a perfect without <em>been</em> (<em>have delivered</em>), which is active. In a list of two passive verbs, <em>be</em> can be shared: <em>the relief boxes <b>were packed</b> at the school and delivered by noon</em>."
   ],
   "examples": [
    {
     "s": "Floodwater <b>is pumped</b> out of the city every rainy season.",
     "g": "Present simple passive: a regular, general fact."
    },
    {
     "s": "All 50 Bangkok districts <b>were declared</b> disaster areas on 26 September.",
     "g": "Past simple passive: one finished, dated event."
    },
    {
     "s": "At the moment, a broken-down bus <b>is being towed</b> away.",
     "g": "Present continuous passive: in progress now."
    },
    {
     "s": "Free meals <b>have been served</b> at the temple for families who lost their homes.",
     "g": "Present perfect passive: recent news, no finished time."
    },
    {
     "s": "The first warning <b>was written</b> in Thai and English.",
     "g": "Irregular: write, wrote, written. V3, not V2, after <em>be</em>."
    }
   ]
  },
  "C1": {
   "key": "A passive is <em>be</em> plus V3. Tense, aspect and agreement all live in <em>be</em>; the participle is fixed, so every error is either the wrong <em>be</em> or the wrong participle.",
   "body": [
    "The passive is chosen when the grammatical subject is the <strong>patient</strong> of the action (the receiver), typically because the doer is unknown, obvious or beside the point. News on 26 September: <em>All 50 Bangkok districts <b>were declared</b> disaster areas</em>. Later: <em>almost 4,900 people <b>had been evacuated</b></em>, and around 329,000 households <b>had been affected</b>. Three tenses, one shape.",
    "The tense lives in <em>be</em>. <em>Is declared</em>: present simple, for routines, general facts and headlines. <em>Was declared</em>: past simple, for a finished event anchored by a past time marker. <em>Has been declared</em>: present perfect, the news tense for ‘the latest’, which cannot co-occur with a finished time such as <em>last month</em> or <em>in 2019</em>; a frequency adverbial inside a finished period (<em>every morning last week</em>) still takes the past simple. <em>Is being declared</em>: present continuous, for something visibly in progress (<em>now, at the moment</em>). Agreement follows the head noun: singular <em>was, is, has</em>; plural <em>were, are, have</em>.",
    "Read the time marker first, choose the tense and number of <em>be</em>, then add V3. That order prevents the four classic errors: a bare V3 standing in for a finite verb (<s>The meals delivered every day</s>), <em>be</em> plus the base form (<s>is deliver</s>), <em>be</em> plus -ing, which turns the subject into the doer (<em>were delivering</em>), and the past simple where the participle is required (<s>was wrote</s>). A perfect without <em>been</em> (<em>have delivered</em>) is simply an active perfect.",
    "Irregular participles need to be known cold: <em>built, made, given, taken, written, run, done, seen</em>. Thai learners often regularise them, but there is no <s>builded</s> or <s>taked</s>. When two passive verbs share one subject, <em>be</em> is usually stated once and understood with the second: <em>the relief boxes <b>were packed</b> at the school and delivered by noon</em>. The first verb still needs its <em>be</em>; only the second may drop it."
   ],
   "examples": [
    {
     "s": "Floodwater <b>is pumped</b> out of the city every rainy season.",
     "g": "Present simple: a routine; the pumpers are obvious."
    },
    {
     "s": "All 50 Bangkok districts <b>were declared</b> disaster areas on 26 September.",
     "g": "Past simple: a dated, finished event."
    },
    {
     "s": "At the moment, a broken-down bus <b>is being towed</b> away.",
     "g": "Present continuous: in progress at the moment of speaking."
    },
    {
     "s": "Twenty provinces <b>have been affected</b> by the floods.",
     "g": "Present perfect: current relevance, no finished time marker."
    },
    {
     "s": "The relief boxes <b>were packed</b> at the school and delivered by noon.",
     "g": "Coordinated passives: <em>were</em> is shared by both participles."
    }
   ]
  }
 },
 "u5g1s2": {
  "B1": {
   "key": "Continuous passives use <strong>being</strong>; perfect passives use <strong>been</strong>. Both still end with the V3.",
   "body": [
    "The <strong>continuous passive</strong> shows an action <strong>in progress</strong> (happening at that moment). The shape is <em>be</em>, then <em>being</em>, then V3. Now: <em>is being</em> or <em>are being</em> plus V3. At a moment in the past: <em>was being</em> or <em>were being</em> plus V3. If the rest of the sentence is about the past, the action in progress is past too: <em>The boats <b>were being repaired</b> when the second storm arrived</em>.",
    "The <strong>present perfect passive</strong> is <em>has been</em> or <em>have been</em> plus V3. Use it with <em>since</em> (a starting point, like <em>since June</em>) and <em>for</em> (a length of time). These words join the past to now, so do not use the past simple with them. One thing takes <em>has</em>; many things take <em>have</em>. Read the whole subject: <em>the pump at the market</em> is one pump.",
    "The <strong>past perfect passive</strong> is <em>had been</em> plus V3. Use it for an action finished <strong>before</strong> another moment in the past. Look for <em>by the time</em> plus a past verb, or <em>by</em> plus a past date. Use <em>had</em>, not <em>have</em>, because that moment is in the past: <em>By the time Ploy got home, her books <b>had been moved</b> upstairs</em>.",
    "Don’t forget <em>been</em>. Without it the verb becomes <strong>active</strong> (the subject does the action). <em>The family has moved</em>: the family did it. <em>The family has been moved</em>: somebody moved them. In the same way, <em>be</em> plus -ing (<em>were moving</em>) makes the subject the doer. And every passive ends with the V3, never the base form (<s>were move</s>).",
    "Some verbs, like <em>close</em> and <em>open</em>, are quick actions. A quick action cannot continue for days. So with <em>since</em> or <em>for</em>, talk about the <strong>state</strong> (the situation) that continues: <em>The shop <b>has been closed</b> for a week</em>, not <s>The shop has closed for a week</s>. Also learn <em>be left without</em> something: it means you have no water, power or food after something happened. It works in any tense: <em>is left, was left, has been left</em>.",
    "Two very rare forms exist: <em>has been being built</em> and <em>will be being repaired</em>. You will not need them."
   ],
   "examples": [
    {
     "s": "Relief <b>is still being delivered</b> to families in Nonthaburi.",
     "g": "Present continuous passive: happening now."
    },
    {
     "s": "While the bridge <b>was being inspected</b>, the buses waited on the other side.",
     "g": "Past continuous passive: a background action in the past."
    },
    {
     "s": "Since June, two new pumping stations <b>have been built</b> in our district.",
     "g": "Present perfect: from June until now; plural, so <em>have</em>."
    },
    {
     "s": "By the time the water went down, Fern’s school <b>had been closed</b> for two weeks.",
     "g": "Past perfect: before a past moment."
    },
    {
     "s": "After the storm, the whole village <b>was left without</b> clean water.",
     "g": "Past simple passive: <em>be left without</em> means it had none."
    }
   ]
  },
  "B2": {
   "key": "Continuous passives add <em>being</em>; perfect passives add <em>been</em>. Choose the form from the time marker and make <em>be</em> agree with the subject.",
   "body": [
    "The continuous passive (<em>be</em> plus <em>being</em> plus V3) shows an action in progress. <em>Relief <b>is still being delivered</b></em> describes now; <em>the levels <b>were being monitored</b></em> describes a moment in the past. In a sentence with <em>while</em> or <em>when</em>, the two clauses share the same time frame: if the other clause is past, the passive background action is past continuous too, <em>was being</em> or <em>were being</em>.",
    "The present perfect passive (<em>has been</em> or <em>have been</em> plus V3) links the past to now, so it is the natural choice with <em>since</em> plus a starting point and <em>for</em> plus a period. The past simple does not fit with <em>since</em>. Agreement matters: find the head noun (<em>the tunnel</em>, <em>the families</em>) and choose <em>has</em> or <em>have</em> from it.",
    "The past perfect passive (<em>had been</em> plus V3) places one action before another past moment, typically signalled by <em>by the time</em> plus a past simple verb, or <em>by</em> plus a past date. <em>Have been</em> would wrongly connect the action to now.",
    "Leaving out <em>been</em> changes the voice: <em>has moved</em> or <em>had flooded</em> is active, so the subject becomes the doer and the verb needs an object. Likewise <em>be</em> plus -ing (<em>were moving</em>) makes the subject perform the action. And every passive ends in V3, never the base form (<s>were move</s>).",
    "Watch quick-action verbs like <em>close, open</em> and <em>leave</em>. The action is over in a moment, so it cannot last <em>since last week</em>; what lasts is the resulting state, expressed with a perfect passive: <em>the gym <b>has been closed</b> for ten days</em>, not <s>has closed for ten days</s>. <em>Be left without</em> describes a resulting lack, and it works in any tense: <em>is left, was left, has been left without</em> something.",
    "The perfect continuous passive (<em>has been being built</em>) and future continuous passive (<em>will be being repaired</em>) exist but are avoided; use the simple perfect or simple future."
   ],
   "examples": [
    {
     "s": "Relief <b>is still being delivered</b> to families in Nonthaburi.",
     "g": "Present continuous passive: in progress now."
    },
    {
     "s": "While the bridge <b>was being inspected</b>, buses waited on the other bank.",
     "g": "Past continuous passive matching a past background."
    },
    {
     "s": "Since the start of the rainy season, three new pumping stations <b>have been built</b>.",
     "g": "Present perfect with <em>since</em>; plural subject, <em>have</em>."
    },
    {
     "s": "By the time the water went down, Fern’s school <b>had been closed</b> for two weeks.",
     "g": "Past perfect: a state lasting up to a past moment."
    },
    {
     "s": "After the storm, the village <b>was left without</b> clean water for days.",
     "g": "Past simple passive describing the resulting lack."
    }
   ]
  },
  "C1": {
   "key": "Aspect in the passive is carried by <em>being</em> (continuous) and <em>been</em> (perfect); drop either and you change the meaning or the voice.",
   "body": [
    "<em>Relief <b>is still being delivered</b> to people forced from their homes</em>: present continuous passive, an action in progress now. <em>Discharges from the dam <b>were being increased</b></em>: past continuous, in progress at a past moment, which is why it often sets the background to another past action in a <em>while</em> or <em>when</em> sentence. The marker of a continuous passive is <em>being</em> between <em>be</em> and V3, and both clauses of such a sentence share one time frame.",
    "Perfect passives add <em>been</em>. The present perfect (<em>has</em> or <em>have been</em> plus V3) is required with <em>since</em> and <em>for</em> because they measure a period running up to now; agreement is with the head noun, not with the nearest noun. The past perfect (<em>had been</em> plus V3) locates completion before a past reference point, typically <em>by the time</em> plus past simple. The future perfect (<em>will have been reopened by Monday</em>) does the same for a future point.",
    "Without <em>been</em>, a perfect is active: <em>had flooded</em>, <em>have moved</em> and the like make the subject the agent and demand an object; <em>be</em> plus -ing does the same, and <em>be</em> plus a base form is not a passive at all. With non-durative verbs such as <em>close</em>, <em>open</em> or <em>leave</em>, a period adverbial measures the resulting state, not the event, so English uses the perfect passive (stative reading): <em>the gym <b>has been closed</b> for ten days</em>, not <s>has closed for ten days</s>. <em>Be left without</em> plus a noun reports a resulting deprivation (<em>left without power</em>, meaning having none), in any tense.",
    "Two forms exist but are avoided in writing: the perfect continuous passive (<em>has been being built</em>) and the future continuous passive (<em>will be being repaired</em>). Never choose them; prefer the simple perfect or the simple future."
   ],
   "examples": [
    {
     "s": "Relief <b>is still being delivered</b> to families in Nonthaburi.",
     "g": "Present continuous passive: ongoing now."
    },
    {
     "s": "While the bridge <b>was being inspected</b>, buses waited on the other bank.",
     "g": "Past continuous passive as a past background action."
    },
    {
     "s": "By 27 September, almost 4,900 people <b>had been evacuated</b>.",
     "g": "Past perfect passive: completed before a past date."
    },
    {
     "s": "The canal path <b>has been closed</b> for ten days.",
     "g": "Perfect passive of a state; <em>has closed for ten days</em> is impossible."
    },
    {
     "s": "The road <b>will have been reopened</b> by Monday.",
     "g": "Future perfect passive: complete before a future point."
    }
   ]
  }
 },
 "u5g1s3": {
  "B1": {
   "key": "Ask if the subject <strong>does</strong> or <strong>receives</strong> the action. Things can be doers. Use <strong>by</strong> only when the doer is new or important.",
   "body": [
    "Ask one question: does the subject <strong>do</strong> the action, or <strong>receive</strong> it? A thing can be a doer. <em>The storm <b>damaged</b> the roof</em> is active: the storm did it, and <em>the roof</em> is the <strong>object</strong> (the thing that receives the action). If an object comes straight after the verb, the verb is usually active. So don’t think ‘the subject is a thing, so it must be passive.’ And don’t put <em>be</em> in an active sentence: <s>The girl was cleaned the room</s>.",
    "The <strong>agent</strong> (the doer) comes after <strong>by</strong>: <em>the roof was damaged <b>by</b> the storm</em>. <em>By</em> can introduce a person, or a thing that caused the action, like a storm or a fire. No other small word can do this job. Words like <em>at, in, on, of</em> or <em>for</em> show other things, such as a place, a time or a reason.",
    "Most passives have <strong>no</strong> <em>by</em> phrase. Leave it out when the doer is unknown, obvious or not important. Never add <s>by people</s> or <s>by someone</s>: they tell the reader nothing. Also remember that a passive always needs <em>be</em>. A passive with no <em>be</em> is not correct English, and an empty doer only makes a sentence longer.",
    "Keep <em>by</em> when the doer is <strong>new or surprising</strong>, the real news: <em>The relief kitchen <b>was started by</b> a ninety-year-old grandmother</em>. A reader wants to know that. But <em>the fire was put out by firefighters</em> tells us nothing new, because firefighters always do that. Ask: would the reader be surprised by this doer? If not, drop the <em>by</em> phrase.",
    "After <em>known, seen, described, regarded</em>, a role, a name or a label (what something is called, or what it stands for) takes <strong>as</strong>, not <em>by</em>: <em>Ayutthaya is known <b>as</b> the old capital</em>. Use <em>by</em> only for the doer. No other small word gives the role.",
    "Learn these irregular verbs: <em>take, took, taken</em>; <em>run, ran, run</em>; <em>draw, drew, drawn</em>. After <em>be</em>, always use the third form, never the second (<s>was drew</s>). <em>Run</em> can mean manage (be in charge of): <em>the night market <b>was run</b> by Praew’s aunt for ten years</em>. Two forms make the subject the doer: <em>be</em> plus -ing, and <em>has</em> or <em>have</em> plus V3 without <em>been</em>."
   ],
   "examples": [
    {
     "s": "Extreme weather <b>inundated</b> the drainage system.",
     "g": "Active: the weather did it. The system is the object."
    },
    {
     "s": "Many canals <b>are blocked</b> with rubbish.",
     "g": "Passive with no <em>by</em>: who blocked them is unknown."
    },
    {
     "s": "The relief kitchen <b>was started by</b> a ninety-year-old grandmother.",
     "g": "<em>By</em> kept: a surprising doer."
    },
    {
     "s": "The night market <b>was run</b> by Praew’s aunt for ten years.",
     "g": "Run, ran, run: <em>is run</em>. The doer is useful news."
    },
    {
     "s": "Wat Arun is known <b>as</b> the Temple of Dawn.",
     "g": "<em>Known as</em> plus a name or role, not <em>by</em>."
    }
   ]
  },
  "B2": {
   "key": "Decide the voice by asking whether the subject does or receives the action; inanimate subjects can be doers. Include a <em>by</em>-phrase only when the agent is new or important.",
   "body": [
    "<em>Extreme weather <b>inundated</b> the drainage system</em> has an inanimate subject and an active verb, because the weather performed the action and <em>the drainage system</em> follows as the object. ‘The subject is a thing, so use the passive’ is not a rule. If a direct object follows the verb, it is active; and an active sentence never takes <em>be</em> before the main verb (<s>Someone was cleaned the room</s>).",
    "In a passive, the doer or cause is introduced by <em>by</em>: <em>knocked down <b>by</b> the wind</em>. No other preposition marks the agent; words like <em>at, in, of</em> and <em>for</em> express place, time, purpose or reason.",
    "Most passives carry no <em>by</em>-phrase at all, about four in five in real news. Drop it when the doer is unknown, obvious or unimportant, and never add empty agents like <s>by people</s> or <s>by someone</s>. A passive always keeps its <em>be</em>; only the agent is optional.",
    "Keep the agent when it is the news: surprising, new or essential to the meaning. <em>The relief kitchen <b>was started by</b> a ninety-year-old grandmother</em> earns its <em>by</em>-phrase; <em>the fire was put out by firefighters</em> does not, because the doer is predictable from the verb. Test it by asking whether a reader would be surprised.",
    "After <em>known, seen, regarded, described</em>, a role, label or symbol takes <em>as</em>: <em>Ayutthaya is known <b>as</b> the old capital</em>. <em>By</em> would introduce the people doing the seeing or knowing; no other preposition gives a role. Finally, check irregular participles: <em>take, took, taken</em>; <em>run, ran, run</em>; <em>draw, drew, drawn</em>. <em>Run</em> can mean manage: <em>the night market <b>was run</b> by Praew’s aunt</em>. Three forms are not passives: V3 with no <em>be</em>; <em>be</em> plus -ing, which makes the subject the doer; and <em>have</em> plus V3 without <em>been</em>, which is active."
   ],
   "examples": [
    {
     "s": "Extreme weather <b>inundated</b> the drainage system.",
     "g": "Active with a thing as doer; an object follows."
    },
    {
     "s": "Many canals <b>are blocked</b> with rubbish.",
     "g": "Agentless passive: the doer is unknown."
    },
    {
     "s": "The dam’s discharge figures <b>were released by</b> the Royal Irrigation Department.",
     "g": "Agent kept: the source is the news."
    },
    {
     "s": "The night market <b>was run</b> by Praew’s aunt for ten years.",
     "g": "<em>Run</em> meaning managed; irregular V3."
    },
    {
     "s": "Wat Arun is known <b>as</b> the Temple of Dawn.",
     "g": "Role or name after <em>known</em> takes <em>as</em>."
    }
   ]
  },
  "C1": {
   "key": "Voice is decided by the subject’s role, not its animacy; the agent is included only when it carries new or important information.",
   "body": [
    "<em>Extreme weather <b>inundated</b> the drainage system</em>: an inanimate subject with an active verb, because the weather is the causer and <em>the drainage system</em> occupies the object slot. The only question is whether the subject performs or undergoes the action, and a following direct object is decisive evidence for the active. Inserting <em>be</em> into such a clause (<s>Someone was cleaned the classroom</s>) produces neither voice.",
    "The agent or cause is introduced by <em>by</em> (<em>knocked down <b>by</b> the wind</em>); no other preposition can mark it. Yet most passives are agentless: corpus studies put the figure at around 80 per cent or more in news. The agent is omitted when it is unknown, obvious from the verb or irrelevant, and vague agents (<s>by people</s>, <s>by someone</s>) are always redundant. A passive without <em>be</em> fails on grammar; one with an empty agent fails on style.",
    "The agent earns its place through <strong>end-focus</strong>: English puts new information last, so a <em>by</em>-phrase is worth keeping when the doer is surprising or newsworthy (<em>started <b>by</b> a ninety-year-old grandmother</em>), and redundant when it is predictable from the verb (a fire put out by firefighters, a test marked by a teacher, meals served by waiters).",
    "After verbs of classification (<em>known, seen, regarded, described</em>), the complement naming a role or category takes <em>as</em>; <em>by</em> would introduce the perceivers, and no other preposition expresses the role. Irregular participles must be exact (<em>taken, run, drawn</em>, never the V2), and <em>run</em> often means managed. Note that an active perfect (<em>have</em> plus V3) or a progressive (<em>be</em> plus -ing) would recast the subject as the agent."
   ],
   "examples": [
    {
     "s": "Extreme weather <b>inundated</b> the drainage system.",
     "g": "Active: inanimate causer, object present."
    },
    {
     "s": "Many canals <b>are blocked</b> with rubbish.",
     "g": "Agentless: the doer is unknown and irrelevant."
    },
    {
     "s": "The dam’s discharge figures <b>were released by</b> the Royal Irrigation Department.",
     "g": "Agent as end-focus: the source is the news."
    },
    {
     "s": "The night market <b>was run</b> by Praew’s aunt for ten years.",
     "g": "Irregular participle <em>run</em>; informative agent."
    },
    {
     "s": "Wat Arun is known <b>as</b> the Temple of Dawn.",
     "g": "Classification verb plus <em>as</em> plus a name or role."
    }
   ]
  }
 },
 "u5g2s1": {
  "B1": {
   "key": "After a modal, the passive is <strong>be</strong> plus V3. For the past, it is <strong>have been</strong> plus V3.",
   "body": [
    "<strong>Modals</strong> are small verbs like <em>can, could, must, should, may, might, will</em>. After a modal, use the base form <em>be</em>, never <em>is</em> or <em>was</em>. Then add V3: <em>the pumps <b>can be fixed</b></em>, <em>the school <b>will be closed</b></em>. Use this for now or the future. If nothing comes after the verb and the subject receives the action, you need the passive, not the active. Also, modal plus <em>be</em> plus -ing (<em>could be cleaning</em>) is active: the subject is doing it.",
    "To talk about the <strong>past</strong>, use the modal, then <em>have been</em>, then V3: <em>could have been saved</em>. After a modal, always write <em>have</em>, never <em>had</em> or <em>has</em>. Don’t forget <em>been</em>. <em>Could have closed</em> is active (the subject closed something). <em>Could have been closed</em> is passive.",
    "Each modal has its own meaning. <em>Must</em>: it is necessary. <em>Should</em>: it is a good idea. <em>Can, could, may, might</em>: it is possible. <em>Must</em> is much stronger than <em>may</em> or <em>might</em>. So when you change an active sentence into a passive, keep the <strong>same modal</strong>. If the modal changes, for example from <em>should</em> to <em>can</em>, the meaning changes too. When you compare two sentences, look at the modal first.",
    "In the past, the modals mean this. <em>Could have been</em> plus V3: it was possible, but it did not happen. <em>Should have been</em> plus V3: it was the right thing, but it did not happen (a criticism). <em>Must have been</em> plus V3: I am almost sure it happened, because I can see the result (a confident guess). <em>May</em> or <em>might have been</em> plus V3: perhaps it happened. A past time phrase, or an <em>if</em> clause about the past, tells you to use the past form.",
    "To change active to passive: the object becomes the subject; keep the modal and the time; add <em>be</em> or <em>have been</em>; add V3; add <em>by</em> plus the doer if needed. <em>A careless driver could have caused the accident</em> becomes <em>The accident <b>could have been caused</b> by a careless driver</em>. Don’t swap the doer and the receiver.",
    "Common mistakes: <s>must cleaned</s>, <s>can be repair</s>, <s>should been checked</s>, <s>could had been</s>, <s>could being</s>, <s>could have be</s>. The right order is always: modal, then <em>be</em> or <em>have been</em>, then V3."
   ],
   "examples": [
    {
     "s": "More <b>must be done</b> to protect the city from floods.",
     "g": "Modal plus <em>be</em> plus V3: necessary, now or future."
    },
    {
     "s": "The canals <b>should be cleared</b> before the rainy season.",
     "g": "<em>Should</em>: a recommendation about the future."
    },
    {
     "s": "The traffic chaos <b>could have been avoided</b>.",
     "g": "Past: it was possible, but it did not happen."
    },
    {
     "s": "Mint’s phone has a new screen, so it <b>must have been repaired</b>.",
     "g": "<em>Must have been</em>: a confident guess about the past."
    },
    {
     "s": "The accident <b>could have been caused</b> by a careless driver.",
     "g": "Active to passive: same modal, same time."
    }
   ]
  },
  "B2": {
   "key": "Modal plus <em>be</em> plus V3 for the present and future; modal plus <em>have been</em> plus V3 for a judgement about the past. The modal itself carries the meaning, so it never changes in a transformation.",
   "body": [
    "<em>Critics say more <b>must be done</b> to mitigate future flooding</em>. After a modal, the passive is bare <em>be</em> plus V3: <em>should be repaired, can be pumped, will be reopened, might be extended</em>. When nothing follows the verb and the subject undergoes the action, the passive is required; an active such as <em>could close</em> would leave the verb without its object, and a progressive such as <em>could be closing</em> makes the subject the doer.",
    "For the past, the modal takes <em>have been</em> plus V3: <em>the canals <b>should have been cleared</b></em>. After a modal the auxiliary is always bare <em>have</em>, never <em>had</em>; and dropping <em>been</em> (<em>could have closed</em>) makes the subject the doer.",
    "The modal sets the meaning. <em>Could have been</em> plus V3: possible in the past but did not happen, often with an <em>if</em> clause about the past or a phrase saying what could have been different. <em>Should have been</em>: criticism. <em>Must have been</em>: deduction, a confident conclusion from present evidence, not obligation. <em>May</em> or <em>might have been</em>: a possibility. A past time phrase, or a condition about the past, rules out the present form <em>must be</em> or <em>could be</em>.",
    "In an active-to-passive transformation, only the voice changes: the object becomes the subject, the modal and the time stay identical, and the agent may follow <em>by</em>. <em>A careless driver could have caused the accident</em> becomes <em>The accident <b>could have been caused</b> by a careless driver</em>. Changing the modal, for example <em>should</em> (advisable) to <em>can</em> (possible), or <em>might</em> (possible) to <em>will</em> (certain), changes the meaning, even if the passive is perfectly formed; so does moving from a past form to a present one, or swapping doer and receiver.",
    "Every error is a missing or wrong slot in the sequence modal, <em>be</em> or <em>have been</em>, V3: <s>must evacuated</s>, <s>could be prevent</s>, <s>should been repaired</s>, <s>could had been</s>, <s>could have be</s>."
   ],
   "examples": [
    {
     "s": "More <b>must be done</b> to mitigate future flooding.",
     "g": "Obligation about the future."
    },
    {
     "s": "The embankment <b>should be raised</b> before next year.",
     "g": "Recommendation: modal plus <em>be</em> plus V3."
    },
    {
     "s": "The traffic chaos <b>could have been avoided</b>.",
     "g": "Past possibility that was not realised."
    },
    {
     "s": "Mint’s phone has a new screen, so it <b>must have been repaired</b>.",
     "g": "Deduction about the past from present evidence."
    },
    {
     "s": "The accident <b>could have been caused</b> by a careless driver.",
     "g": "Transformation keeps the same modal and time."
    }
   ]
  },
  "C1": {
   "key": "Modal plus <em>be</em> plus V3 for present and future reference; modal plus <em>have been</em> plus V3 for past reference. The modal encodes the speaker’s stance, so it is never altered when the voice changes.",
   "body": [
    "<em>Critics say more <b>must be done</b> to mitigate future flooding</em>. After a modal, the passive is bare <em>be</em> plus V3: <em>should be repaired, can be pumped, will be reopened, might be extended</em>. In a clause with no following object and a patient subject, the modal passive is the only grammatical option; an active (<em>could close</em>) or progressive (<em>could be closing</em>) recasts the subject as agent.",
    "For past reference the modal takes the perfect infinitive, <em>have been</em> plus V3: <em>the chaos <b>could have been avoided</b></em>. This is the form of retrospective evaluation, exactly what an analysis piece needs. Modals are followed only by bare infinitives, so <s>could had been</s> is impossible, and omitting <em>been</em> yields an active perfect.",
    "Stance is carried by the modal. <em>Could have been</em> plus V3 denotes an unrealised past possibility, typically with a counterfactual condition (<em>if the warning had come earlier</em>). <em>Should have been</em> criticises. <em>Must have been</em> is epistemic: a confident inference from evidence, not an obligation. <em>May</em> or <em>might have been</em> is tentative. A past time adverbial excludes the simple modal passive.",
    "Transformation preserves everything but voice. <em>A stray dog might have knocked over the bins</em> has an exact passive counterpart only with <em>the bins might have been knocked over by a stray dog</em>; substituting a stronger modal turns a possibility into near-certainty, a present-reference form loses the past, swapping the noun phrases reverses who did what, and a shift between deontic and epistemic modals (necessity versus possibility) alters the proposition entirely. When comparing two versions, look first at the modal: that is usually where the meaning has moved."
   ],
   "examples": [
    {
     "s": "More <b>must be done</b> to mitigate future flooding.",
     "g": "Deontic <em>must</em>: present or future necessity."
    },
    {
     "s": "The traffic chaos <b>could have been avoided</b>.",
     "g": "Unrealised past possibility."
    },
    {
     "s": "The canals <b>should have been cleared</b> months ago.",
     "g": "Retrospective criticism."
    },
    {
     "s": "Mint’s phone has a new screen, so it <b>must have been repaired</b>.",
     "g": "Epistemic <em>must</em>: inference from evidence."
    },
    {
     "s": "The bins <b>might have been knocked over</b> by a stray dog.",
     "g": "Voice changes; modal and time reference do not."
    }
   ]
  }
 },
 "u5g2s2": {
  "B1": {
   "key": "If the subject <strong>receives</strong> the action, use the passive infinitive: <strong>to be</strong> plus V3.",
   "body": [
    "The <strong>infinitive</strong> is <em>to</em> plus a verb: <em>to help</em>. The <strong>passive infinitive</strong> is <em>to be</em> plus V3: <em>to be helped</em>. Use it when the person or thing receives the action. <em>Nan wants to help</em>: Nan does the helping. <em>Nan wants to be helped</em>: somebody helps her. Some verbs always need an object, for example <em>compensate</em> (pay somebody for something they lost). So if a person receives the money, use the passive: <em>the shop owners <b>were compensated</b></em>.",
    "Some verbs take a to-infinitive straight after them: <em>expect, hope, want, need, plan</em>. <em>Ploy expects <b>to be chosen</b> for the team</em>: somebody will choose her. Other verbs take an <strong>object</strong> first, then the to-infinitive: <em>want, allow, ask, expect</em> plus object plus <em>to</em>. <em>The teacher allowed the test <b>to be taken</b> again</em>. Don’t drop <em>to</em>, and don’t use -ing after these verbs. (<em>Need</em> has one special -ing pattern: see below.)",
    "After a noun, especially after <em>the first, the last, the next</em> or <em>the only</em>, we often use the passive infinitive: <em>the first student <b>to be interviewed</b></em> means the first student who was interviewed. <em>The next canal <b>to be cleaned</b></em> means the next canal that will be cleaned.",
    "Check each part. After <em>to</em>, use the base form <em>be</em>: never <s>to been</s> or <s>to being</s>. After <em>be</em>, use V3: never <s>to be fix</s>. And <em>to have</em> plus V3 without <em>been</em> is active: <em>to have sent</em> means the subject sent something.",
    "<em>Need</em> works the same way. <em>I need to wash my shirt</em>: I do it. <em>My shirt needs <b>to be washed</b></em>: a shirt cannot wash anything. Don’t write <s>My shirt needs to wash</s>. In British English you can also say <em>my shirt needs washing</em>, with the same passive meaning.",
    "Decide by the <strong>doer</strong>, not by the verb before the gap. <em>The villagers hope to return</em>: they do the returning, so it is active. <em>The villagers hope to be rescued</em>: somebody else rescues them, so it is passive."
   ],
   "examples": [
    {
     "s": "The roads <b>are expected to be repaired</b> by November.",
     "g": "The roads receive the repairing: <em>to be</em> plus V3."
    },
    {
     "s": "The new rule allows phones <b>to be used</b> in the library.",
     "g": "<em>Allow</em> plus object plus <em>to be</em> plus V3."
    },
    {
     "s": "Fern was the last student <b>to be interviewed</b> for the job.",
     "g": "Noun after <em>the last</em> plus passive infinitive."
    },
    {
     "s": "Ploy’s bike needs <b>to be fixed</b> this weekend.",
     "g": "A bike cannot fix itself: <em>needs to be fixed</em>."
    },
    {
     "s": "Villagers hope <b>to return</b> home this week.",
     "g": "Active infinitive: the villagers do the returning."
    }
   ]
  },
  "B2": {
   "key": "When the subject or object of the infinitive receives the action, the infinitive is <em>to be</em> plus V3.",
   "body": [
    "<em>The roads <b>are expected to be repaired</b> by November</em>. The roads do not repair anything; they receive the action, so the infinitive is passive. The same reasoning applies to people: <em>compensate</em> (pay somebody for a loss) is transitive, so the person who receives the money is its object: <em>the shop owners <b>were compensated</b></em>, never <s>the shop owners compensated</s> with that meaning.",
    "Know the verb patterns. <em>Expect, hope, need, want, plan</em> and <em>be likely, be due, be about</em> take a to-infinitive directly. <em>Want, allow, ask, expect, need</em> can also take an object and then a to-infinitive: <em>officials allowed water <b>to be released</b></em>. These verbs do not take an -ing form here (the one exception, <em>need</em> plus -ing, comes below), and they do not drop <em>to</em>; <em>allow</em> plus object plus bare <em>be</em> is wrong.",
    "After a noun, especially one modified by <em>the first, the last, the next, the only</em>, a passive infinitive identifies which one undergoes the action: <em>the first dam <b>to be opened</b></em>, <em>the next district <b>to be declared</b></em> a disaster area. This pattern has appeared in A-Level papers.",
    "Check the form part by part: <em>to</em>, then bare <em>be</em> (never <s>to been</s>, <s>to being</s>), then V3 (never <s>to be repair</s>). <em>To have</em> plus V3 without <em>been</em> is an active perfect infinitive.",
    "<em>Need</em> is a classic error point: <s>The fan needs to fix</s> says the fan will do the fixing. The correct form is <em>needs to be fixed</em>, or in British English <em>needs fixing</em>, which has the same passive meaning. Always decide by the doer: <em>residents expect to return</em> stays active because the residents act."
   ],
   "examples": [
    {
     "s": "The roads <b>are expected to be repaired</b> by November.",
     "g": "The subject receives the action."
    },
    {
     "s": "The new rule allows phones <b>to be used</b> in the library.",
     "g": "Verb plus object plus passive infinitive."
    },
    {
     "s": "Fern was the last student <b>to be interviewed</b> for the job.",
     "g": "Noun plus passive infinitive after <em>the last</em>."
    },
    {
     "s": "The school roof needs <b>to be checked</b>, or needs <b>checking</b>.",
     "g": "Two ways to express a passive need."
    },
    {
     "s": "Villagers hope <b>to return</b> home this week.",
     "g": "Active: the villagers perform the action."
    }
   ]
  },
  "C1": {
   "key": "The infinitive takes the passive, <em>to be</em> plus V3, whenever its understood subject is the patient; the governing verb tells you the pattern, but only the doer tells you the voice.",
   "body": [
    "<em>The roads <b>are expected to be repaired</b> by November</em>. The understood subject of <em>repair</em> is <em>the roads</em>, which cannot be agents, so the infinitive is passive. The same applies to human subjects of transitive verbs: <em>compensate</em> (pay somebody for a loss) requires an object, so the people paid are its patient: <em>the shop owners <b>were compensated</b></em>.",
    "Governing verbs fix the complement pattern, not the voice. <em>Expect, hope, need, want, plan, be likely, be due</em> take a to-infinitive; <em>want, allow, ask, expect, need</em> also take object plus to-infinitive (<em>allowed water <b>to be released</b></em>). None of these takes a gerund in this slot except <em>need</em> (see below), and <em>allow</em> or <em>want</em> plus object cannot drop <em>to</em>.",
    "The post-nominal passive infinitive after <em>the first, the last, the next, the only</em> or a superlative identifies a member of a series by what happens to it: <em>the first dam <b>to be opened</b></em>, <em>the next foundation to be questioned</em>, an exhibit from the A-Level 2569 paper. Form errors cluster in the non-finite chain: <s>to been</s>, <s>to being</s>, <s>to be repair</s>; and <em>to have</em> plus V3 without <em>been</em> is an active perfect.",
    "<em>Need</em> takes either <em>to be</em> plus V3 or, in British English, a gerund with passive meaning (<em>the gutters need clearing</em>); the two are effectively equivalent. <s>The gutters need to clear</s>: this makes the gutters the agent. Decide by the doer every time: <em>residents expect to return</em> remains active."
   ],
   "examples": [
    {
     "s": "The roads <b>are expected to be repaired</b> by November.",
     "g": "Patient subject, passive infinitive."
    },
    {
     "s": "The new rule allows phones <b>to be used</b> in the library.",
     "g": "Object plus passive infinitive after <em>allow</em>."
    },
    {
     "s": "Fern was the last student <b>to be interviewed</b> for the job.",
     "g": "Post-nominal passive infinitive after <em>the last</em>."
    },
    {
     "s": "The gutters need <b>clearing</b> before the storm.",
     "g": "<em>Need</em> plus gerund: passive meaning, British usage."
    },
    {
     "s": "Villagers hope <b>to return</b> home this week.",
     "g": "Agentive subject, active infinitive."
    }
   ]
  }
 },
 "u5g2s3": {
  "B1": {
   "key": "If a place in the sentence needs an <strong>-ing</strong> form and the subject receives the action, use <strong>being</strong> plus V3.",
   "body": [
    "Some places in a sentence need the <strong>-ing form</strong> (a <strong>gerund</strong>, a verb used like a noun). First, after a <strong>preposition</strong> (a small word like <em>about, after, before, without, of, for, despite</em>). Second, after some verbs: <em>avoid, mind</em> (be unhappy about; <em>I don’t mind</em> means it is OK for me), <em>enjoy, risk, remember, keep, deny</em> (say you did not do something). <em>Like</em> and <em>hate</em> can take -ing too. After a preposition, and after <em>avoid, mind</em> and <em>deny</em>, don’t use <em>to</em> plus a verb.",
    "Then ask: does the subject do the action or receive it? If she does it, use the normal -ing form: <em>Fern enjoys <b>helping</b> at the shelter</em>. If she receives it, use <em>being</em> plus V3: <em>Praew doesn’t mind <b>being photographed</b></em> (somebody photographs her).",
    "Use <em>being</em>, not <em>been</em>, after a preposition or these verbs: <em>after <b>being rescued</b></em>, never <s>after been rescued</s>. Don’t use V3 alone either: <s>without told</s> should be <em>without being told</em>. Don’t use <em>be</em> plus V3 here (<s>avoid be seen</s>). Keep the small word of a phrasal verb: <em>being picked up</em>, <em>being turned away</em> (sent away).",
    "Sometimes the passive action happened <strong>before</strong> the main verb. Then you can use <em>having been</em> plus V3 (the perfect passive gerund). <em>The student denied <b>having been shown</b> the answers</em>: she says nobody showed them to her before. <em>Having shown</em> is active: she showed them to somebody. Never write <s>having being</s>.",
    "So, two steps. One: does this place need -ing? Two: does the subject receive the action? Yes and yes: <em>being</em> plus V3. Only the first yes: normal -ing (<em>avoid driving</em>). If the place needs <em>to</em>, use <em>to be</em> plus V3 instead."
   ],
   "examples": [
    {
     "s": "Mint was upset about <b>being ignored</b> in the group chat.",
     "g": "After the preposition <em>about</em>; she received the action."
    },
    {
     "s": "After <b>being rescued</b>, the dog was taken to a vet.",
     "g": "After a preposition: <em>being</em>, not <em>been</em>."
    },
    {
     "s": "Drivers should avoid <b>being caught</b> in deep water.",
     "g": "<em>Avoid</em> plus -ing; passive meaning."
    },
    {
     "s": "Praew doesn’t mind <b>being photographed</b>.",
     "g": "<em>Mind</em> plus -ing; somebody photographs her."
    },
    {
     "s": "The student denied <b>having been shown</b> the answers.",
     "g": "Earlier action, passive: <em>having been</em> plus V3."
    }
   ]
  },
  "B2": {
   "key": "Where the slot needs an -ing form and the meaning is passive, use <em>being</em> plus V3; for an earlier passive action, <em>having been</em> plus V3.",
   "body": [
    "Two kinds of slot need a gerund. After a preposition (<em>about, after, before, without, despite, for, of</em>) English uses -ing, never a to-infinitive. Certain verbs also take a gerund: <em>avoid, mind, enjoy, risk, remember, keep, deny</em>; <em>like</em> and <em>hate</em> accept either a gerund or a to-infinitive. <em>Avoid, mind</em> and <em>deny</em> never take <em>to</em>.",
    "If the subject receives the action, the gerund is passive: <em>being</em> plus V3. <em>Praew doesn’t mind <b>being photographed</b></em>; <em>drivers should avoid <b>being caught</b> in deep water</em>. An active gerund (<em>photographing, catching</em>) would make the subject the doer. A bare V3, <em>been</em> plus V3, or <em>be</em> plus V3 are all wrong in a gerund slot. Phrasal verbs keep their particle: <em>being turned away</em>, <em>being picked up</em>.",
    "When the passive action is earlier than the main verb, use the perfect passive gerund, <em>having been</em> plus V3. <em>Deny</em> often takes it: <em>The student denied <b>having been shown</b> the answers in advance</em>. <em>Having shown</em> is active, <em>having being</em> is malformed, and <em>deny</em> does not take <em>to have been</em>.",
    "Two decisions, in order. Does this slot need -ing? Does the subject receive the action? Both yes: <em>being</em> plus V3. Only the first: an active gerund. Only the second, but the slot needs an infinitive: <em>to be</em> plus V3, as in the previous lesson."
   ],
   "examples": [
    {
     "s": "Mint was upset about <b>being ignored</b> in the group chat.",
     "g": "Preposition plus passive gerund."
    },
    {
     "s": "After <b>being rescued</b>, the family moved to a shelter.",
     "g": "Passive gerund opening a sentence."
    },
    {
     "s": "Drivers should avoid <b>being caught</b> in deep water.",
     "g": "<em>Avoid</em> plus gerund, passive meaning."
    },
    {
     "s": "Praew doesn’t mind <b>being photographed</b>.",
     "g": "<em>Mind</em> plus passive gerund."
    },
    {
     "s": "The student denied <b>having been shown</b> the answers in advance.",
     "g": "Perfect passive gerund: earlier and passive."
    }
   ]
  },
  "C1": {
   "key": "In a gerund slot, passive meaning requires <em>being</em> plus V3, and anteriority plus passive meaning requires <em>having been</em> plus V3.",
   "body": [
    "Gerund slots arise after prepositions (<em>about, after, without, despite, for, of</em>) and after verbs that select -ing complements: <em>avoid, mind, enjoy, risk, deny, keep, resent, remember</em>; <em>like</em> and <em>hate</em> accept both gerund and infinitive. A to-infinitive is impossible after a preposition and after <em>avoid, mind, deny</em>.",
    "When the understood subject of the gerund is its patient, the gerund is passive: <em>Praew doesn’t mind <b>being photographed</b></em>, <em>drivers should avoid <b>being caught</b> in deep water</em>. The usual errors are predictable: an active gerund (agent reading), a bare V3 (no gerund), <em>been</em> plus V3 (perfect without its auxiliary) and <em>be</em> plus V3 (an infinitive in a gerund slot). Phrasal verbs retain their particle (<em>being turned away</em>, <em>being picked up</em>).",
    "If the passive event precedes the main verb, the perfect passive gerund, <em>having been</em> plus V3, marks both anteriority and voice: <em>the student denied <b>having been shown</b> the answers in advance</em>. <em>Having shown</em> reverses the roles; <em>having being</em> is malformed; <em>deny</em> does not license a to-infinitive. In practice a simple passive gerund is also common when the time relation is obvious, but the perfect form makes it explicit.",
    "The decision is two-stage: first the slot (gerund or infinitive), then the voice (agent or patient). Both answers together give you <em>being</em> plus V3, <em>having been</em> plus V3, <em>to be</em> plus V3, or an active form."
   ],
   "examples": [
    {
     "s": "Mint was upset about <b>being ignored</b> in the group chat.",
     "g": "Preposition plus passive gerund."
    },
    {
     "s": "After <b>being rescued</b>, the family moved to a shelter.",
     "g": "Passive gerund in a fronted adverbial."
    },
    {
     "s": "Drivers should avoid <b>being caught</b> in deep water.",
     "g": "Gerund-taking verb, patient subject."
    },
    {
     "s": "The student denied <b>having been shown</b> the answers in advance.",
     "g": "Anterior passive: <em>having been</em> plus V3."
    }
   ]
  }
 },
 "u5g3s1": {
  "B1": {
   "key": "A <strong>reduced relative clause</strong> is a short form: drop <em>who, which</em> or <em>that</em> plus <em>be</em>, and keep only the V3 after the noun.",
   "body": [
    "A <strong>relative clause</strong> gives more information about a noun: <em>the students <b>who were evacuated</b> from the dormitory</em>. News writers make it shorter. They drop <em>who were</em> and keep only the V3: <em>the students <b>evacuated</b> from the dormitory</em>. This is a <strong>reduced passive clause</strong>. The meaning is the same.",
    "First, find the <strong>main verb</strong> (the verb that makes the sentence complete). One subject needs only one main verb. In <em>The students evacuated from the dormitory <b>are sleeping</b> in the gym</em>, the main verb is <em>are sleeping</em>. So the space after the noun cannot hold a second main verb like <s>were evacuated</s> or <s>is located</s>. Use V3 alone.",
    "Second, ask: does the noun do the action or receive it? Receives it: use V3 (<em>photos <b>taken</b> by Mint</em>). Does it: use -ing (<em>a girl <b>taking</b> photos</em>). Be careful with <em>who</em> or <em>which</em> plus V3 with no <em>be</em>. <em>The girl who painted the wall</em> means she did the painting. If the noun receives the action, keep the whole clause (<em>which was painted</em>) or drop both words (<em>painted</em>). <s>a song which written by Ploy</s> is wrong.",
    "The short clause can go straight after the noun, or between commas for extra information: <em>Our gym, <b>painted</b> only last year, is now full of mud</em>. It also works for the present: <em>a temple <b>located</b> on higher ground</em> means a temple that is located there. Here <em>located</em> means ‘in this place’, not ‘found’.",
    "You can also add a noun plus V3 after a <strong>complete sentence</strong> and a comma. It gives the whole event a name: <em>The lights went out for six hours, <b>a problem caused</b> by a fallen tree</em>. You need both the noun (<em>a problem</em>) and the V3 (<em>caused</em>). Don’t start a new main verb after the comma (<s>a problem was caused</s>), and don’t use -ing for a passive meaning.",
    "In exams, this V3 often looks like a past tense verb. It is not. Count the main verbs first."
   ],
   "examples": [
    {
     "s": "The students <b>evacuated</b> from the dormitory are sleeping in the gym.",
     "g": "Means ‘who were evacuated’. Main verb: <em>are sleeping</em>."
    },
    {
     "s": "Schools <b>affected</b> by the floods will reopen on Monday.",
     "g": "Means ‘which were affected’. Main verb: <em>will reopen</em>."
    },
    {
     "s": "Our gym, <b>painted</b> only last year, is now full of mud.",
     "g": "Extra information between commas."
    },
    {
     "s": "The lights went out for six hours, <b>a problem caused</b> by a fallen tree.",
     "g": "Noun plus V3 after a complete sentence: a label."
    }
   ]
  },
  "B2": {
   "key": "A passive relative clause can drop <em>who</em> or <em>which</em> plus <em>be</em>, leaving the noun followed directly by V3.",
   "body": [
    "<em>Relief is still being delivered to people <b>forced</b> from their homes</em>. The full clause is <em>people who were forced from their homes</em>; news drops <em>who were</em> and keeps the participle. <em>One street vendor, <b>forced</b> to close for 15 days, has reopened</em> shows the same reduction between commas, adding non-essential information.",
    "The test is the finite verb. If the sentence already has its main verb (<em>is being delivered</em>, <em>has reopened</em>, <em>will reopen</em>), the gap after the noun cannot hold a second one: no <em>was</em> or <em>is</em> plus V3. And it cannot be -ing, because -ing is active: the noun would be doing the action. V3 is the passive choice. A present state works the same way: <em>a temple <b>located</b> on higher ground</em> stands for <em>that is located</em>.",
    "Keep or drop the relative word as a pair. <em>Which was painted</em> and <em>painted</em> are both passive; <em>which painted</em> is active (the noun did the painting) and <s>which written</s> has no finite verb at all.",
    "After a complete clause, a noun plus a reduced passive can sum up the whole event: <em>The lights went out for six hours, <b>a problem caused</b> by a fallen tree</em>. This avoids a comma splice: <s>a problem was caused</s> would add a second main clause without a conjunction.",
    "In an exam passage this is the trap of the bare participle that ‘looks like past tense’: <em>a trend <b>known</b> as…</em>, <em>products <b>made</b> in Thailand</em>, <em>schools <b>affected</b> by the floods</em>. All are reduced passives after a noun."
   ],
   "examples": [
    {
     "s": "Relief is being delivered to people <b>forced</b> from their homes.",
     "g": "Means ‘who were forced’; main verb <em>is being delivered</em>."
    },
    {
     "s": "One street vendor, <b>forced</b> to close for 15 days, has reopened.",
     "g": "Non-essential reduced clause between commas."
    },
    {
     "s": "Schools <b>affected</b> by the floods will reopen on Monday.",
     "g": "Means ‘which were affected’."
    },
    {
     "s": "The lights went out for six hours, <b>a problem caused</b> by a fallen tree.",
     "g": "Summative noun plus participle after a full clause."
    }
   ]
  },
  "C1": {
   "key": "A reduced passive relative is noun plus V3, standing for noun plus relative pronoun plus <em>be</em> plus V3; it is only possible because the clause already has its finite verb.",
   "body": [
    "<em>Relief is still being delivered to people <b>forced</b> from their homes</em>: the full form is <em>who were forced</em>, and news writing deletes the relative pronoun and <em>be</em> together. Between commas, the same reduction carries non-defining information: <em>One street vendor, <b>forced</b> to close for 15 days, has reopened</em>. Stative participles reduce in the same way: <em>a temple <b>located</b> on higher ground</em>, where <em>located</em> means situated, not discovered.",
    "The decisive test is finiteness. Once the clause has its main verb, the post-nominal slot cannot host a second finite verb (<em>was</em> or <em>is</em> plus V3), and an -ing participle would assign an active role to the noun. A relative pronoun plus V3 without <em>be</em> is either an active relative (<em>which painted</em>: the noun as agent) or ungrammatical (<s>which written</s>). Pronoun and <em>be</em> stand or fall together.",
    "A related structure is the <strong>summative appositive</strong>: after a complete clause, a noun phrase with a reduced passive labels the whole preceding event. <em>The lights went out for six hours, <b>a problem caused</b> by a fallen tree</em>. Both the head noun and the participle are required; a finite verb after the comma creates a comma splice.",
    "In exam passages these bare participles ‘look like past tense’, and that is the trap: <em>a trend <b>known</b> as…</em>, <em>products <b>made</b> in Thailand</em>. Count the finite verbs before choosing."
   ],
   "examples": [
    {
     "s": "Relief is being delivered to people <b>forced</b> from their homes.",
     "g": "Defining reduction of ‘who were forced’."
    },
    {
     "s": "One street vendor, <b>forced</b> to close for 15 days, has reopened.",
     "g": "Non-defining reduction; finite verb <em>has reopened</em>."
    },
    {
     "s": "A temple <b>located</b> on higher ground now shelters 200 people.",
     "g": "Stative participle: ‘that is located’."
    },
    {
     "s": "The lights went out for six hours, <b>a problem caused</b> by a fallen tree.",
     "g": "Summative appositive labelling the whole event."
    }
   ]
  }
 },
 "u5g3s2": {
  "B1": {
   "key": "Two ways to report what people say or think: <strong>It is said that</strong> plus a sentence, or <strong>Subject is said to</strong> plus a verb.",
   "body": [
    "News often reports what people say, think or know, without saying who. <strong>Shape one</strong>: <em>It</em>, then a passive reporting verb, then <em>that</em>, then a full sentence. <em><b>It is believed that</b> the old bridge is unsafe.</em> Here <em>it</em> is empty (it means nothing). Because <em>it</em> is singular, use <em>is, was</em> or <em>has been</em>, then V3: <em>It <b>has been reported</b> that</em>…, never <s>It have been reported</s>.",
    "<strong>Shape two</strong>: the real subject comes first, then the passive reporting verb, then a <strong>to-infinitive</strong> (to plus a verb). <em>The old bridge <b>is believed to be</b> unsafe.</em> After <em>is said, is believed, are reported, is thought</em>, always use <em>to</em>, never -ing (<s>is said being</s>).",
    "Choose the infinitive by <strong>time</strong>. Same time: <em>to be</em>, or <em>to</em> plus a verb. In progress: <em>to be</em> plus -ing. <strong>Earlier</strong> than the reporting (a past time, or a period from the past until now, like <em>for ten years</em> or <em>since then</em>): <em>to have</em> plus V3. Earlier <strong>and</strong> passive (the subject received the action): <em>to have been</em> plus V3. <em>The temple <b>is thought to have been built</b> 300 years ago</em>: people think so now, the building was long ago, and somebody built it.",
    "Inside the infinitive, still ask: did the subject do it or receive it? Some words show that a person did the action, for example <em>deliberately</em> (by choice: a person chose to do it). <em>The fire is thought <b>to have been started</b> deliberately</em>: somebody started it. <em>To have started</em> would make the fire the doer. And <em>to be</em> plus -ing would also make the subject the doer.",
    "With <em>there</em>: <em>There <b>is said to be</b> a problem</em>. <em>There <b>are believed to be</b> more than 500 dogs at the shelter.</em> Choose <em>is</em> or <em>are</em> by the noun after <em>to be</em>, because that is the real subject.",
    "Verbs for both shapes: <em>say, think, believe, know, report, expect, find, consider</em>. <em>Announce</em> and <em>suggest</em> use shape one: <em>It <b>was announced</b> that</em>… But <em>tell, inform</em> (give information) and <em>warn</em> need a person as the subject: <em>Parents <b>were informed</b> that</em>…, <em>We <b>were warned</b> that</em>… These three verbs never follow an empty <em>it</em>: never write <s>It was warned that</s>."
   ],
   "examples": [
    {
     "s": "<b>It is known that</b> many canals are blocked with rubbish.",
     "g": "Shape one: <em>It</em> plus passive plus <em>that</em> plus a sentence."
    },
    {
     "s": "The old bridge <b>is believed to be</b> unsafe.",
     "g": "Shape two: subject plus passive plus to-infinitive."
    },
    {
     "s": "The temple <b>is thought to have been built</b> 300 years ago.",
     "g": "Earlier and passive: <em>to have been</em> plus V3."
    },
    {
     "s": "There <b>are believed to be</b> more than 500 dogs at the shelter.",
     "g": "<em>Are</em> agrees with <em>dogs</em>, the real subject."
    },
    {
     "s": "<b>It was reported that</b> the night market would reopen on Sunday.",
     "g": "<em>Report</em> works with <em>It</em>; <em>inform</em> and <em>tell</em> do not."
    }
   ]
  },
  "B2": {
   "key": "The reporting passive has two shapes: <em>It</em> plus passive plus <em>that</em>-clause, or subject plus passive plus to-infinitive, with the infinitive chosen by time and voice.",
   "body": [
    "Shape one: <em><b>It is known that</b> many canals are blocked with rubbish</em>. <em>It</em> is an empty subject, so <em>be</em> is singular (<em>is, was, has been</em>), followed by V3 and a full <em>that</em>-clause. The reporter does not say who knows, which creates distance from the claim.",
    "Shape two moves the topic to the front and turns the claim into a to-infinitive: <em>The old bridge <b>is believed to be</b> unsafe</em>. Reporting passives are followed by <em>to</em>, not by an -ing form or a perfect participle.",
    "The infinitive shows time relative to the reporting verb. Same time: <em>to be</em> or <em>to</em> plus verb. In progress: <em>to be</em> plus -ing. Earlier: <em>to have</em> plus V3. Earlier and passive: <em>to have been</em> plus V3, as in <em>households <b>were found to have been affected</b></em>. A past time phrase, or a period running from the past up to now, signals the perfect infinitive. Voice is decided as usual: a word such as <em>deliberately</em> (by choice) implies a human agent, so <em>the fire is thought <b>to have been started</b> deliberately</em>, not <em>to have started</em>, which would make the fire the doer. A continuous active infinitive (<em>to be starting</em>) also makes the subject the doer.",
    "<em>There</em> also has a reporting form: <em>There <b>are thought to be</b> too many obstacles</em>. The verb agrees with the noun after <em>to be</em>, the notional subject.",
    "Verb choice matters. <em>Say, think, believe, know, report, expect, find, consider</em> work in both shapes. <em>Announce</em> and <em>suggest</em> work only in shape one (<em>It was announced that</em>…; never <s>is suggested to</s>). <em>Tell, inform</em> and <em>warn</em> need the person as subject: <em>Residents <b>were informed</b> that</em>…, not <s>It was informed that</s>."
   ],
   "examples": [
    {
     "s": "<b>It is known that</b> many canals are blocked with rubbish.",
     "g": "Shape one: empty <em>it</em>, that-clause."
    },
    {
     "s": "Villages upstream <b>are said to be paying</b> a heavy price.",
     "g": "Shape two with a continuous infinitive: ongoing now."
    },
    {
     "s": "About 329,000 households <b>were found to have been affected</b>.",
     "g": "Perfect passive infinitive: affected before the finding."
    },
    {
     "s": "There <b>are believed to be</b> more than 500 dogs at the shelter.",
     "g": "<em>There</em> pattern; <em>are</em> agrees with <em>dogs</em>."
    },
    {
     "s": "Residents <b>were informed that</b> the water would be cut off.",
     "g": "<em>Inform</em> needs a person subject."
    }
   ]
  },
  "C1": {
   "key": "Reporting passives distance the writer from a claim: <em>It</em> plus passive plus <em>that</em>-clause, or subject plus passive plus to-infinitive, whose form encodes time and voice relative to the report.",
   "body": [
    "<em><b>It is known that</b> many canals are blocked with rubbish</em>. Shape one uses an anticipatory <em>it</em>, so <em>be</em> is singular, followed by V3 and a finite <em>that</em>-clause; in academic register <em>It has been found that</em>… and <em>It can be argued that</em>… are typical. The agent of the reporting verb is suppressed, which is the point: the writer neither owns nor attributes the claim.",
    "Shape two raises the subject of the reported clause: <em>Villages upstream <b>are said to be paying</b> the price</em>. The infinitive marks time relative to the reporting verb: simultaneous (<em>to be</em>), progressive (<em>to be paying</em>), anterior (<em>to have started</em>), anterior and passive (<em>to have been affected</em>). A past time adverbial, or a period running up to now, requires the perfect infinitive. Voice inside the infinitive follows the usual test: an adverbial of intention (<em>deliberately, intentionally</em>) presupposes a human agent, so a patient subject needs <em>to have been</em> plus V3 (<em>the fire is thought to have been started deliberately</em>). Reporting passives never take a participle complement (<s>is said having been</s>).",
    "Existential <em>there</em> can also be raised: <em>There <b>are thought to be</b> too many obstacles</em>. Agreement is with the notional subject after <em>to be</em>.",
    "Verb restrictions matter. <em>Say, think, believe, know, report, expect, find, consider</em> take both shapes. <em>Announce, suggest, propose, recommend</em> take only shape one. <em>Inform, tell, warn, remind, reassure</em> are never used with anticipatory <em>it</em>, because their person object must become the passive subject: <em>We <b>have been informed</b> that</em>…, not <s>It has been informed that</s>."
   ],
   "examples": [
    {
     "s": "<b>It has been found that</b> the pumps were switched off too early.",
     "g": "Academic <em>it</em>-passive; singular <em>has</em>."
    },
    {
     "s": "Villages upstream <b>are said to be paying</b> a heavy price.",
     "g": "Raised subject, progressive infinitive."
    },
    {
     "s": "About 329,000 households <b>were found to have been affected</b>.",
     "g": "Anterior passive infinitive."
    },
    {
     "s": "There <b>are thought to be</b> too many obstacles to a quick recovery.",
     "g": "Raised <em>there</em>; agreement with <em>obstacles</em>."
    },
    {
     "s": "Residents <b>were informed that</b> the water would be cut off.",
     "g": "<em>Inform</em>: person subject only."
    }
   ]
  }
 },
 "u5g3s3": {
  "B1": {
   "key": "A verb with no <strong>object</strong> has no passive. Some verbs have two objects. Some <em>be</em> plus V3 forms are just states.",
   "body": [
    "The passive turns an <strong>object</strong> (the thing that receives the action) into the subject. So a verb with no object has <strong>no passive</strong>. These verbs never take an object: <em>happen, occur</em> (happen), <em>die, arrive, appear, disappear, rise, fall, exist, become, seem</em>. Write <em>The accident happened</em>, never <s>was happened</s> or <s>has been occurred</s>. Also find the real subject: in <em>The lights in the classroom go off</em>, the subject is <em>lights</em> (plural), not <em>classroom</em>.",
    "For a passive meaning, use a different verb that takes an object. <em>Die</em> has no object, but <em>kill</em> does: <em>Our goldfish <b>died</b></em>, or <em>The plants <b>were killed</b> by the frost</em>. In the active, <em>kill</em> needs an object after it. Another pair: <em>rise</em> (rose, risen) has no object: <em>the water <b>rose</b></em>. <em>Raise</em> (raised, raised) needs one: <em>workers <b>raised</b> the road</em>. If an object comes after the verb, the verb must be active, so use <em>raise</em>. A passive verb does not have an object straight after it. And <em>rise</em> has no passive at all.",
    "Some verbs work both ways: <em>melt, grow, open, close, break, increase, change</em>. Ask: did it happen <strong>by itself</strong>? Then use the active: <em>The chocolate <b>melted</b> in the hot car</em>. Did a person do it? Then you can use the passive: <em>The butter <b>was melted</b> in a pan</em>. After <em>had</em>, use the V3, not the base form or -ing: <em>had grown</em>.",
    "<strong>State verbs</strong> (verbs about a situation, not an action) have no passive and are not usually continuous: <em>belong to, resemble</em> (look like), <em>lack</em> (not have), <em>suit</em>, <em>have</em> (own). Write <em>This bag <b>belongs</b> to Fern</em>, never <s>is belonged</s> or <s>is belonging</s>.",
    "Some verbs have two objects, a person and a thing: <em>give, send, offer, show, tell, teach</em>. In the passive, the person can be the subject: <em>Each student <b>was given</b> a map</em>; <em>Nan <b>was offered</b> a place at the university</em>. But <em>explain, describe, suggest, say</em> need <em>to</em> before the person, so the person cannot be the subject: <em>The rules <b>were explained to</b> us</em>, never <s>We were explained the rules</s>.",
    "Some <em>be</em> plus V3 forms describe a state, like adjectives: <em>is located</em> (is in a place), <em>are worried</em>, <em>was submerged</em> (under water). They are correct. You don’t need a <em>by</em> phrase."
   ],
   "examples": [
    {
     "s": "Floodwaters slowly <b>subside</b> in the capital.",
     "g": "Active only: <em>subside</em> (go down) has no object."
    },
    {
     "s": "The river <b>rose</b> by half a metre overnight.",
     "g": "<em>Rise</em>, rose, risen: no object, no passive."
    },
    {
     "s": "The chocolate <b>melted</b> in the hot car.",
     "g": "It happened by itself, so active."
    },
    {
     "s": "Each student <b>was given</b> a map of the safe routes.",
     "g": "Two-object verb: the person is the subject."
    },
    {
     "s": "The dam <b>is located</b> 100 kilometres upstream.",
     "g": "A state, like an adjective. No <em>by</em> needed."
    }
   ]
  },
  "B2": {
   "key": "No object means no passive; two-object verbs usually make the person the passive subject; and some <em>be</em> plus V3 forms are adjectival states.",
   "body": [
    "<em>Floodwaters slowly <b>subside</b></em>. You cannot <em>subside something</em>, so the verb has no object to promote and no passive. The same is true of <em>happen, occur, rise, fall, die, arrive, appear, disappear, exist, become, seem</em>: <s>was happened</s> and <s>has been occurred</s> are impossible. Find the true subject for agreement; in <em>the roof of the old houses leaks</em>, the head is <em>roof</em>, not <em>houses</em>.",
    "To get a passive meaning, switch to a transitive verb: <em>die</em> versus <em>kill</em> (<em>were killed</em>; but active <em>killed</em> needs an object), <em>happen</em> versus <em>cause</em> (<em>was caused by heavy rain</em>). <em>Rise</em> (rose, risen) is intransitive; <em>raise</em> (raised, raised) is transitive. An object after the verb demands an active transitive verb, so <em>raise</em>; and <em>rise</em> has no passive at all.",
    "Two-way verbs such as <em>melt, grow, open, close, break, increase</em> are active when the change happens by itself (<em>the chocolate <b>melted</b></em>) and passive only when an outside doer is stated or clearly implied (<em>the butter was melted in a pan</em>). Ask: by itself, or by someone?",
    "State verbs like <em>belong, resemble, lack, suit</em> and <em>have</em> (own) have no passive and are not normally continuous.",
    "Verbs with two objects (<em>give, send, offer, show, tell, teach</em>) allow two passives, and the person-first version is more common: <em>Families <b>were given</b> food parcels</em>; <em>Mint <b>was sent</b> a link to the new timetable</em>. But <em>explain, describe, suggest, say, report</em> take <em>to</em> before the person, so the person cannot be the subject: <em>The plan <b>was explained to</b> residents</em>, not <s>Residents were explained the plan</s>.",
    "Finally, forms like <em>is located, were submerged, are worried</em> describe states. They are correct as they stand; do not force a <em>by</em>-phrase or a continuous form onto them."
   ],
   "examples": [
    {
     "s": "Floodwaters slowly <b>subside</b> in the capital.",
     "g": "Intransitive: no passive is possible."
    },
    {
     "s": "The flooding <b>was caused</b> by three days of heavy rain.",
     "g": "Use a transitive verb for a passive meaning."
    },
    {
     "s": "Workers <b>raised</b> the road by 30 centimetres.",
     "g": "<em>Raise</em> takes an object; <em>rise</em> cannot."
    },
    {
     "s": "Families <b>were given</b> food parcels at the shelter.",
     "g": "Two-object verb, person as subject."
    },
    {
     "s": "The dam <b>is located</b> 100 kilometres upstream.",
     "g": "Adjectival state; no event, no agent."
    }
   ]
  },
  "C1": {
   "key": "Only transitive uses passivise: intransitive and stative verbs have no passive, two-way verbs passivise only with an external agent, and two-object verbs differ in which object can be promoted.",
   "body": [
    "<em>Floodwaters slowly <b>subside</b></em>. The passive promotes an object to subject, so verbs with no object have none: unaccusatives such as <em>happen, occur, arise, rise, fall, die, arrive, appear, disappear, emerge</em> and linking verbs such as <em>become, seem</em>. <em>Appear, happen</em> and <em>occur</em> are among the verbs Thai learners most often wrongly passivise. Agreement goes with the head noun, not with a noun inside a following prepositional phrase.",
    "Where a passive meaning is wanted, choose a transitive partner: <em>die</em> and <em>kill</em>, <em>happen</em> and <em>cause</em>, <em>rise</em> (rose, risen) and <em>raise</em> (raised, raised). A following object rules out the intransitive member and also the passive, which has no object slot left; the transitive member in the active must have its object.",
    "Ergative or two-way verbs (<em>melt, grow, open, close, break, increase, sink</em>) are active when the change is spontaneous and passive only with an external, at least implied, agent: <em>the chocolate in Fern’s bag <b>had melted</b></em> is spontaneous; <em>the chocolate was melted over hot water</em> has a cook. Stative verbs (<em>belong, resemble, lack, suit, have</em> meaning own) resist both the passive and the progressive.",
    "Ditransitives (<em>give, send, offer, show, tell, teach</em>) allow either object to be promoted, and English prefers the person: <em>Families <b>were given</b> food parcels</em>; <em>Mint <b>was sent</b> a link to the new timetable</em>. Verbs that take a <em>to</em>-phrase for the person (<em>explain, describe, suggest, say, report, mention</em>) allow only the thing to be promoted: <em>The plan <b>was explained to</b> residents</em>. Finally, adjectival passives (<em>is located, were submerged, are worried</em>) describe states; read them as adjectives and leave them without an agent."
   ],
   "examples": [
    {
     "s": "Floodwaters slowly <b>subside</b> in the capital.",
     "g": "Unaccusative: nothing to promote."
    },
    {
     "s": "The flooding <b>was caused</b> by three days of heavy rain.",
     "g": "Transitive partner supplies the passive."
    },
    {
     "s": "Workers <b>raised</b> the road by 30 centimetres.",
     "g": "Transitive <em>raise</em> with its object."
    },
    {
     "s": "The plan <b>was explained to</b> residents at the temple.",
     "g": "<em>Explain</em>: only the thing can be subject."
    },
    {
     "s": "The dam <b>is located</b> 100 kilometres upstream.",
     "g": "Adjectival passive: a state."
    }
   ]
  }
 },
 "u5w1s1": {
  "B1": {
   "key": "Five flood words: two are about people leaving (evacuate, displaced), two are about water covering things (submerged, inundate), and one is the time after (aftermath).",
   "body": [
    "For each word, learn four things. Learn its meaning and its <strong>part of speech</strong> (word type: noun, verb or adjective). Learn a close word, and a word people often confuse it with. The questions put the word in a sentence and ask for the closest meaning. First, read the whole sentence. Then ask: which option says the same thing? Some wrong options fit a flood story, but they do not mean the same.",
    "<strong>Evacuate</strong> (verb) means to leave a dangerous place quickly, or to move everyone out of it. It works in two ways. When <strong>residents</strong> (the people who live there) evacuate their village, they <strong>leave</strong> it for safety. When officials evacuate a building, they get everyone out, so the building is <strong>emptied</strong> (made empty) of people. It is about people going out. Nobody stays inside.",
    "<strong>Submerged</strong> (adjective, from the verb <em>submerge</em>) means completely <strong>under water</strong>. A close word is <strong>underwater</strong>. A submerged road has water over the top of it. The road may also be damaged, but that is a result, not the meaning. Submerged tells you one thing only: the water is over it.",
    "<strong>Inundate</strong> (verb) has two meanings. First, it means to <strong>flood</strong> a place, to cover it with a lot of water. Second, it means to give somebody <strong>far too much</strong> of something. A close word for this is <strong>swamped</strong>. We say ‘be inundated <strong>with</strong>’ emails, questions or requests. This meaning is about the huge number, not about water.",
    "<strong>Displaced</strong> (adjective) describes people who were <strong>forced to leave their homes</strong>, for example by a flood or a war. Displaced families often stay in shelters or with relatives for a while. We use it for people, not for places. A street is submerged, but a family is displaced.",
    "<strong>Aftermath</strong> (noun) means <strong>the period after</strong> a bad event. In this time, people deal with its effects, like cleaning and repairs. It always comes after the event. The usual phrase is ‘in the aftermath of’ a storm, a fire or a flood."
   ],
   "examples": [
    {
     "s": "<b>evacuate</b> (verb)",
     "g": "When the canal rose, Ploy’s family <b>evacuated</b> their house and went to stay with her aunt."
    },
    {
     "s": "<b>submerged</b> (adjective)",
     "g": "The football pitch behind our school was <b>submerged</b>, so PE moved indoors."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "After the school changed the exam dates, the teachers were <b>inundated</b> with messages from worried parents."
    },
    {
     "s": "<b>displaced</b> (adjective)",
     "g": "Mint’s class collected rice and blankets for <b>displaced</b> people at the temple shelter."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the market fire, the traders spent months rebuilding their stalls."
    }
   ]
  },
  "B2": {
   "key": "Evacuate and displaced are about people leaving home, submerged and inundate are about being covered or overwhelmed, and aftermath is the difficult period after a disaster.",
   "body": [
    "In this lesson each question gives you a word inside a sentence and asks for its closest meaning. Read the whole sentence, decide what job the word is doing there, then pick the option that could replace it without changing the meaning. Watch out for options that fit the situation, or describe a result, but do not mean the same thing.",
    "<strong>Evacuate</strong> (verb) means to leave a dangerous place, or to move everyone out of it, for safety. It works in two directions. When residents evacuate a district, they <strong>leave</strong> it. When the authorities evacuate a building, they <strong>empty</strong> it of people, so ‘empty’ is the closest meaning when the object is a building. Evacuation is always about getting people out. Collocations: evacuate residents, evacuate an area, an evacuation order.",
    "<strong>Submerged</strong> (adjective, from the verb <em>submerge</em>) means completely under water, so <strong>underwater</strong> is the closest meaning. A submerged street may also be damaged, but that is a possible result, not the meaning. Collocations: fully submerged, partly submerged, submerged roads.",
    "<strong>Inundate</strong> (verb) has two meanings. The literal one is to flood an area with a large amount of water. The second, very common in the news, is to give somebody more of something than they can deal with: <em>be inundated with</em> emails, complaints or requests. Here the closest meaning is <strong>swamped</strong> or overwhelmed. The point is the huge number.",
    "<strong>Displaced</strong> (adjective) describes people forced to leave their homes by a disaster or a conflict. It is used for people and communities, not for places: houses are submerged, but families are displaced. Collocations: displaced families, displaced residents.",
    "<strong>Aftermath</strong> (noun) is the period after a bad event, when people deal with its effects. It always comes after the event, never before or during it. It almost always appears in the phrase <em>in the aftermath of</em> a flood, fire or crisis."
   ],
   "examples": [
    {
     "s": "<b>evacuate</b> (verb)",
     "g": "Rescue teams <b>evacuated</b> the riverside condo block before the second wave of water arrived."
    },
    {
     "s": "<b>submerged</b> (adjective)",
     "g": "Only the roof of the bus stop was visible; the rest was <b>submerged</b>."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "The new bubble-tea shop was <b>inundated</b> with orders on its opening day."
    },
    {
     "s": "<b>displaced</b> (adjective)",
     "g": "Volunteers set up a free clinic for <b>displaced</b> residents at the district office."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the fire, the community raised money to rebuild the library."
    }
   ]
  },
  "C1": {
   "key": "These five words trace a flood story: people are moved out (evacuate), the land goes under water (submerged, inundate), families lose their homes (displaced), and recovery follows (aftermath).",
   "body": [
    "In closest-meaning questions the test is substitution: the right option can replace the word without changing what the sentence asserts. Distractors usually name a consequence or a related situation, not the meaning itself, so check each option against the sentence rather than against the topic.",
    "<strong>Evacuate</strong> (verb) means to leave, or to remove people from, a place of danger. Its object can be the place, as in <em>evacuate the building</em>, which is close to <em>empty</em> it of people, or the people, as in <em>evacuate residents</em>, often in the passive. Used of the residents themselves, it simply means <strong>leave</strong>. Its core is removal: nobody remains. Collocations: an evacuation order, evacuate to higher ground.",
    "<strong>Submerged</strong> (adjective or past participle, from <em>submerge</em>; the Latin <em>sub</em> means under) means completely beneath the surface of water, so <strong>underwater</strong> is the exact paraphrase. Damage may accompany submersion, but it is a consequence, not the meaning. Collocations: fully or partially submerged, remain submerged for days.",
    "<strong>Inundate</strong> (verb, rather formal) literally means to flood land with water. Its figurative sense is just as frequent: to overwhelm somebody with more than they can handle, nearly always in the passive with <em>with</em>: <em>be inundated with</em> applications, complaints or enquiries. The closest paraphrase is <strong>swamped</strong>, itself a water metaphor. The point is volume, not water.",
    "<strong>Displaced</strong> (adjective) describes people forced from their homes by disaster or conflict, as in <em>displaced families</em> or the formal <em>internally displaced persons</em>. It is a people word: land is submerged or inundated, whereas people are displaced.",
    "<strong>Aftermath</strong> (noun) means the period following a damaging event, together with the consequences people must deal with in it. It is fixed after the event, never before or during it, and nearly always appears as <em>in the aftermath of</em> plus the event. It implies difficulty: nobody speaks of the aftermath of a birthday party."
   ],
   "examples": [
    {
     "s": "<b>evacuate</b> (verb)",
     "g": "Hospital staff <b>evacuated</b> the ground-floor wards overnight, moving every patient to the upper floors."
    },
    {
     "s": "<b>submerged</b> (adjective)",
     "g": "Fern’s scooter remained <b>submerged</b> for three days and never started again."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "The admissions office was <b>inundated</b> with enquiries as soon as the scholarship was announced."
    },
    {
     "s": "<b>displaced</b> (adjective)",
     "g": "The temple became home to more than two hundred <b>displaced</b> villagers for most of October."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the landslide, the main concern was clean drinking water."
    }
   ]
  }
 },
 "u5w1s2": {
  "B1": {
   "key": "Devastate means destroy, resilient means tough and quick to recover, mitigate means reduce, exacerbate means make worse, and prolonged means lasting a long time.",
   "body": [
    "Read the whole sentence before you choose. Many wrong options could appear in a flood story. But they do not mean the same as the word. Ask: can this option replace the word and keep the meaning?",
    "<strong>Devastate</strong> (verb) means to damage something very badly, or to <strong>destroy</strong> it. It is a very strong word. ‘Affect’ (change something in some way) is much too weak. A storm that devastates a village leaves it in ruins. Note: a person who feels <em>devastated</em> is very, very sad.",
    "<strong>Resilient</strong> (adjective) describes people or things that can <strong>recover quickly</strong> (become normal again) after a hard time. A close word is <strong>tough</strong>. Resilient people get up again after a problem and start again. The key idea is <strong>recovery</strong>: coming back after trouble.",
    "<strong>Mitigate</strong> (verb) means to make something bad <strong>less harmful</strong> or less serious. A close word is <strong>reduce</strong>. We mitigate the effects, the damage or the risk. Its opposite is exacerbate (make worse).",
    "<strong>Exacerbate</strong> (verb) means to make a bad situation <strong>worse</strong>. A close word is <strong>worsen</strong>. It is the opposite of mitigate. Be careful: exacerbate does not mean cause. First, the problem already exists. Then something else makes it bigger. Rain causes a flood; other things can exacerbate it.",
    "<strong>Prolonged</strong> (adjective) means <strong>lasting a long time</strong>, often longer than you want. A close word is <strong>long</strong>. It describes <strong>time</strong> (how long something lasts): a prolonged drought, a prolonged stay in hospital. Short is the opposite."
   ],
   "examples": [
    {
     "s": "<b>devastate</b> (verb)",
     "g": "The fire <b>devastated</b> the old wooden market, and almost nothing was left."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "Nan is very <b>resilient</b>: she lost the speech contest but entered again the next month."
    },
    {
     "s": "<b>mitigate</b> (verb)",
     "g": "Ploy wears a hat and sunscreen to <b>mitigate</b> the effects of the strong sun."
    },
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "Staying up late <b>exacerbated</b> Fern’s cold, and she felt much worse the next day."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "After a <b>prolonged</b> power cut, all the food in our fridge went bad."
    }
   ]
  },
  "B2": {
   "key": "Devastate is stronger than affect, resilient is about bouncing back, mitigate and exacerbate are opposites (reduce and worsen), and prolonged is about length of time.",
   "body": [
    "For each question, test every option by putting it in place of the word. The right one keeps the meaning; the wrong ones usually describe something else that might happen in the same story, or the opposite meaning.",
    "<strong>Devastate</strong> (verb) means to damage very badly or <strong>destroy</strong>. Its strength matters: <em>affect</em> is much too weak, because a place can be affected only slightly. A person can also feel <em>devastated</em>, meaning extremely upset. Collocations: devastate a region, devastate a crop.",
    "<strong>Resilient</strong> (adjective) describes people, communities or systems that can recover quickly from difficulty. The closest everyday word is <strong>tough</strong>. Resilience is about bouncing back after trouble, so it describes strength, not the bad luck that caused the trouble.",
    "<strong>Mitigate</strong> (verb) means to make something bad less harmful or less serious, so <strong>reduce</strong> or lessen is closest. Typical objects are the effects, the damage, the impact and the risk. Its opposite is exacerbate or increase.",
    "<strong>Exacerbate</strong> (verb) means to make a problem worse: <strong>worsen</strong> is closest. The key point is that the problem already exists. Exacerbate does not mean cause: heavy rain causes the flooding, while a high tide or a broken pump can exacerbate it. It is the opposite of reduce.",
    "<strong>Prolonged</strong> (adjective) means lasting a long time, often longer than expected or wanted, so <strong>long</strong> is closest. It describes duration, and short is its opposite. Collocations: a prolonged drought, a prolonged absence, a prolonged illness."
   ],
   "examples": [
    {
     "s": "<b>devastate</b> (verb)",
     "g": "The typhoon <b>devastated</b> the island’s coconut farms, and it took years for them to recover."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "Small street-food businesses in our soi are remarkably <b>resilient</b>; most reopen within days of any crisis."
    },
    {
     "s": "<b>mitigate</b> (verb)",
     "g": "Planting trees along the road can <b>mitigate</b> the heat in the hottest months."
    },
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "Scrolling on her phone at midnight only <b>exacerbated</b> Mint’s exam stress."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "The <b>prolonged</b> drought forced the farmers to change crops."
    }
   ]
  },
  "C1": {
   "key": "Devastate denotes destruction, not mere effect; resilient means able to recover; mitigate and exacerbate act on an existing problem in opposite directions; prolonged concerns duration.",
   "body": [
    "Each question asks for the closest paraphrase in context. Distractors tend to be either too weak, a related idea from the same scenario, or the antonym, so judge by intensity and direction as well as by topic.",
    "<strong>Devastate</strong> (verb) means to cause severe damage or total destruction, so <strong>destroy</strong> is the nearest paraphrase. Intensity is the trap: <em>affect</em> is neutral and could describe minor damage. Figuratively, <em>devastated</em> describes a person who is overwhelmed with grief or shock, but the verb applied to a place is about physical ruin. Family note: <em>devastating</em> describes the cause, <em>devastated</em> the victim.",
    "<strong>Resilient</strong> (adjective) describes the capacity to recover quickly from adversity, whether in people, communities, materials or systems; <strong>tough</strong> captures it in everyday English. It denotes recovery, a quality of the people or system, not the misfortune they suffered.",
    "<strong>Mitigate</strong> (verb, formal) means to make something harmful less severe; <strong>reduce</strong> or alleviate is closest. It collocates with <em>effects, impact, damage, risk</em> and <em>consequences</em>. It implies the problem cannot be removed entirely, only lessened. Its antonym is increase or exacerbate. Do not confuse it with <em>militate</em> (to work against), a different word.",
    "<strong>Exacerbate</strong> (verb, formal) means to make an existing problem, condition or tension worse; <strong>worsen</strong> or aggravate is the paraphrase. The presupposition is essential: exacerbate never means cause, because the problem must already be there. A storm causes flooding; a high tide or a failed pumping station exacerbates it. It is therefore the opposite of mitigate.",
    "<strong>Prolonged</strong> (adjective) means continuing for a long time, usually longer than is wanted or expected, so <strong>long</strong> is the plain paraphrase. It is a duration word, and short is its antonym. Strong collocations: a prolonged drought, prolonged negotiations, a prolonged absence."
   ],
   "examples": [
    {
     "s": "<b>devastate</b> (verb)",
     "g": "A single night of hail <b>devastated</b> the orchid nursery, wiping out a whole season’s stock."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "Coral that survives warm seasons tends to be more <b>resilient</b> when the next heatwave arrives."
    },
    {
     "s": "<b>mitigate</b> (verb)",
     "g": "Rotating shifts helped <b>mitigate</b> the exhaustion of the volunteers at the shelter."
    },
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "The rumour <b>exacerbated</b> the panic that the power cut had already caused."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "<b>Prolonged</b> exposure to loud music can permanently damage your hearing."
    }
   ]
  }
 },
 "u5w1s3": {
  "B1": {
   "key": "Subside means go down or get weaker, relief can be the good feeling when worry ends, unprecedented means never before, discharge means let water out, and trying times are hard times.",
   "body": [
    "As before, read the whole sentence first. Then try each option in place of the word. The right option keeps the meaning. Some wrong options are opposites, and some are just about something different.",
    "<strong>Subside</strong> (verb) means to <strong>go down</strong> or to <strong>become less strong</strong>. Close words are <strong>fall</strong> and <strong>ease</strong> (become less bad). We use it for water, and also for pain, storms, wind and anger. When floodwater subsides, the level falls. When a pain subsides, it gets better. Its opposite is rise or grow stronger.",
    "<strong>Relief</strong> (noun) has two meanings. First, it is help for people in trouble, like food, water and money. Second, it is the <strong>good feeling when a worry ends</strong>. A close word is <strong>comfort</strong>. People say ‘What a relief!’ when bad news does not come. Relief always needs a worry first; a surprise does not.",
    "<strong>Unprecedented</strong> (adjective) means <strong>never happened before</strong>. A close word is <strong>record</strong>, as in a record level: the highest ever. Be careful: it is about <strong>history</strong> (nothing like it before), not about how bad or risky something is.",
    "<strong>Discharge</strong> (verb) means to <strong>let water or another liquid flow out</strong>. Dams, pipes and factories discharge water. A close word is <strong>release</strong>. Its opposite is to keep the water in.",
    "<strong>Trying times</strong> (phrase) means a <strong>difficult and stressful period</strong>. Here, <em>trying</em> is an adjective that means hard. It is common in speeches, the news and formal messages."
   ],
   "examples": [
    {
     "s": "<b>subside</b> (verb)",
     "g": "Ice waited in the car until the thunderstorm <b>subsided</b>, then ran into the school."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "Praew felt huge <b>relief</b> when she found her lost phone in the library."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "The concert sold out in two minutes, which was <b>unprecedented</b> for our school."
    },
    {
     "s": "<b>discharge</b> (verb)",
     "g": "The pump station <b>discharges</b> water from the canal into the river."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "Our class group chat kept everyone smiling in those <b>trying times</b>."
    }
   ]
  },
  "B2": {
   "key": "Subside means fall or ease, relief can mean comfort after worry, unprecedented means never seen before, discharge means release a liquid, and trying times are difficult periods.",
   "body": [
    "Substitute each option into the sentence. The key keeps the meaning; distractors are usually opposites (rise, store, normal) or words for a different idea (a different feeling, a different quality).",
    "<strong>Subside</strong> (verb) means to go down or become less intense, so <strong>fall</strong> or <strong>ease</strong> is closest. It is used for water levels, but also for pain, storms, wind, noise and anger. It is the opposite of rise or grow stronger. It has no object: water subsides; you cannot subside something.",
    "<strong>Relief</strong> (noun) has two meanings. The first is practical help for victims: relief supplies, flood relief. The second is the pleasant feeling when anxiety or pain ends, so <strong>comfort</strong> is close. It differs from surprise, which is about something unexpected rather than a worry ending. Collocations: a sigh of relief, to everyone’s relief, what a relief.",
    "<strong>Unprecedented</strong> (adjective) means never having happened or existed before, so <strong>record</strong> is the closest choice when we talk about levels or numbers. It is about being the first time ever, not about how risky or serious something is.",
    "<strong>Discharge</strong> (verb) means to let a liquid or gas flow out of something, so <strong>release</strong> is closest. Dams, pipes and factories discharge water. The opposite is hold back.",
    "<strong>Trying times</strong> (phrase) means a difficult, stressful period. The adjective <em>trying</em> means testing your patience or strength. The phrase is common in speeches, the news and formal messages."
   ],
   "examples": [
    {
     "s": "<b>subside</b> (verb)",
     "g": "Mint’s anger <b>subsided</b> once her friend explained what had really happened."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "To everyone’s <b>relief</b>, the school bus arrived safely after the storm."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "The number of applicants this year is <b>unprecedented</b>; nobody has seen so many before."
    },
    {
     "s": "<b>discharge</b> (verb)",
     "g": "The new treatment plant will <b>discharge</b> only clean water into the canal."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "The noodle shop stayed open through those <b>trying times</b>, even when customers were few."
    }
   ]
  },
  "C1": {
   "key": "Subside denotes falling or easing, relief is either aid or the release from anxiety, unprecedented means without earlier example, discharge means release, and trying times are periods that test endurance.",
   "body": [
    "These items reward precise denotation. Distractors are typically antonyms or neighbouring ideas from the same scene, so confirm that your choice matches both the direction and the type of meaning.",
    "<strong>Subside</strong> (verb, intransitive) means to sink to a lower level or become less intense; <strong>fall</strong> or <strong>ease</strong> is the paraphrase depending on the subject. Floodwater, swelling, pain, storms, unrest and anger all subside. Its antonyms are rise and intensify. Because it takes no object, it has no passive.",
    "<strong>Relief</strong> (noun) is polysemous. In disaster contexts it often means aid: food, water and money for victims, as in <em>relief operations</em>. Its other sense is the release from anxiety or pain, where <strong>comfort</strong> is the closest paraphrase. That sense depends on a worry ending, which distinguishes it from surprise (mere unexpectedness). Collocations: breathe a sigh of relief, to her great relief.",
    "<strong>Unprecedented</strong> (adjective) literally means having no precedent, no earlier example. Applied to levels or figures it is equivalent to <strong>record</strong>. Note the trap: something can be serious or risky without being unprecedented; the word concerns historical comparison, not risk. It is often overused in the media, which is worth noticing.",
    "<strong>Discharge</strong> (verb) means to release a liquid or gas, so <strong>release</strong> is closest; the antonym is retain. It has other senses in other fields: a hospital discharges a patient (lets her go home), and a debt or duty can be discharged. All share the idea of letting something go.",
    "<strong>Trying times</strong> (phrase) means a difficult period that tests people’s patience and strength. The adjective <em>trying</em> comes from the older sense of <em>try</em>, to test or strain, not from <em>try</em> meaning attempt; it means hard to bear. The phrase is slightly formal and typical of speeches, editorials and official notices."
   ],
   "examples": [
    {
     "s": "<b>subside</b> (verb)",
     "g": "The swelling in Fern’s ankle took a week to <b>subside</b> after the netball match."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "Nan breathed a sigh of <b>relief</b> when the last name on the list was hers."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "Sales of electric scooters in Bangkok grew at an <b>unprecedented</b> rate last year."
    },
    {
     "s": "<b>discharge</b> (verb)",
     "g": "The plant was fined for <b>discharging</b> untreated waste into the river."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "The principal reminded the staff that <b>trying times</b> call for calm leadership."
    }
   ]
  }
 },
 "u5w2s1": {
  "B1": {
   "key": "Find the slot first: a noun after ‘the’ and before ‘of’, the base verb after a modal, and always ‘in the aftermath of’.",
   "body": [
    "First, look at the words around the gap. They tell you the <strong>part of speech</strong> (word type) you need. Between <em>the</em> and <em>of</em>, you need a <strong>noun</strong>. A noun can be the <strong>subject</strong> (the ‘who’ or ‘what’ before the main verb). After a <strong>modal</strong> (can, will, must, should), use the <strong>base form</strong>: the verb with no -s, -ed or -ing. Then choose the family member that fits.",
    "The <strong>evacuate</strong> family has four members. <em>Evacuate</em> is the verb. <em>Evacuation</em> (noun) is the process of moving everyone out. <em>Evacuee</em> (noun) is a person who is moved out. <em>Evacuated</em> is a verb form or adjective. Be careful with the two nouns. The evacuation is the action. An evacuee is a person. If the sentence is about the action itself, use <em>evacuation</em>. If it is about the people who were moved, use <em>evacuee</em>.",
    "The <strong>submerge</strong> family: <em>submerge</em> (verb, to cover with water) and <em>submerged</em> (adjective or past participle, under water). After a modal, always use the base form. Write <em>will submerge</em> and <em>might submerge</em>. Do not write <s>will submerges</s>, <s>will submerged</s> or <s>will submerging</s>.",
    "The <strong>inundate</strong> family: <em>inundate</em> (verb), <em>inundation</em> (noun, flooding) and <em>inundated</em> (verb form or adjective). <em>Inundate</em>, <em>inundates</em> and <em>inundated</em> are verb forms. A verb form cannot sit between <em>the</em> and <em>of</em>. Only the noun ending in <strong>-ion</strong> can.",
    "The <strong>displace</strong> family: <em>displace</em> (verb, force people out of their homes), <em>displacement</em> (noun) and <em>displaced</em> (adjective, as in displaced people). The noun ends in <strong>-ment</strong>. Do not use <em>displace</em>, <em>displaces</em> or <em>displaced</em> as the subject.",
    "<strong>Aftermath</strong> is only a noun. It lives in one fixed phrase: <strong>in the aftermath of</strong> plus an event. Always use <em>in</em>. Do not write <s>at the aftermath</s>, <s>on the aftermath</s> or <s>by the aftermath</s>."
   ],
   "examples": [
    {
     "s": "<b>evacuation</b> (noun)",
     "g": "Everyone had practised the fire drill, so the <b>evacuation</b> of our condo was calm."
    },
    {
     "s": "<b>submerge</b> (verb)",
     "g": "A king tide will <b>submerge</b> the beach path twice this week."
    },
    {
     "s": "<b>inundation</b> (noun)",
     "g": "The <b>inundation</b> of the night market forced the vendors to move to the temple car park."
    },
    {
     "s": "<b>displacement</b> (noun)",
     "g": "The flood caused the <b>displacement</b> of many villagers, and the local school was almost empty."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "<b>In the aftermath of</b> the power cut, Praew’s family bought a small generator."
    }
   ]
  },
  "B2": {
   "key": "Read the slot: a determiner before the gap and ‘of’ after it need a noun, a modal needs the base form, and aftermath only works in ‘in the aftermath of’.",
   "body": [
    "Word-family questions test the right form in the right slot. Check the grammar around the gap: <em>the … of</em> and a gap that is the subject of the sentence both need a <strong>noun</strong>; a modal verb (can, could, will, may, must) needs the <strong>bare infinitive</strong>, with no -s, -ed or -ing. Once you know the part of speech, the suffix usually tells you which option it is.",
    "<strong>evacuate</strong> (verb), <strong>evacuation</strong> (noun: the process), <strong>evacuee</strong> (noun: a person), <strong>evacuated</strong> (past participle or adjective). The two nouns are the trap. If the sentence describes the operation itself, you need the process noun ending in -tion; the -ee noun is for the people moved.",
    "<strong>submerge</strong> (verb), <strong>submerged</strong> (adjective or past participle). After a modal, use the base form: <em>could submerge, may submerge</em>. Third-person -s, the past participle and the -ing form are all wrong straight after a modal.",
    "<strong>inundate</strong> (verb), <strong>inundation</strong> (noun, flooding), <strong>inundated</strong> (participle or adjective). In the slot <em>the … of</em> the noun is required; none of the verb forms can be the head of a subject noun phrase.",
    "<strong>displace</strong> (verb), <strong>displacement</strong> (noun), <strong>displaced</strong> (adjective). The -ment noun names the event of people being forced from their homes and can be the subject of a sentence; <em>displaced</em> goes before a noun (<em>displaced families</em>) or after <em>be</em>.",
    "<strong>aftermath</strong> (noun only) is used in the fixed phrase <strong>in the aftermath of</strong> plus an event. The preposition is always <em>in</em>; <s>at the aftermath</s>, <s>on the aftermath</s> and <s>by the aftermath</s> are not used."
   ],
   "examples": [
    {
     "s": "<b>evacuation</b> (noun)",
     "g": "The <b>evacuation</b> of the night market went smoothly thanks to clear signs."
    },
    {
     "s": "<b>submerge</b> (verb)",
     "g": "Engineers warned that a high tide could <b>submerge</b> the new pier."
    },
    {
     "s": "<b>inundation</b> (noun)",
     "g": "The <b>inundation</b> of the industrial estate halted production for a month."
    },
    {
     "s": "<b>displacement</b> (noun)",
     "g": "The <b>displacement</b> of riverside communities is a recurring problem in the rainy season."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "<b>In the aftermath of</b> the scandal, the company replaced its whole board."
    }
   ]
  },
  "C1": {
   "key": "Identify the slot before the word: a noun head after a determiner and before ‘of’, a bare infinitive after a modal, and the fixed frame ‘in the aftermath of’.",
   "body": [
    "Each item isolates one syntactic slot. A gap that heads a noun phrase, especially between a determiner and an <em>of</em>-phrase, or a gap that functions as the subject, demands a noun; a gap after a modal demands the bare infinitive. Suffixes then do the rest: <em>-tion</em> and <em>-ment</em> mark nouns, <em>-ee</em> marks a person, <em>-ed</em> marks a participle or adjective.",
    "<strong>evacuate</strong> (verb) gives <strong>evacuation</strong> (the process or operation), <strong>evacuee</strong> (the person evacuated, like <em>employee</em> or <em>trainee</em>) and <strong>evacuated</strong>. Choose between the nouns by meaning: an event or operation is an evacuation; a person is an evacuee, so it cannot be described as taking place or going smoothly.",
    "<strong>submerge</strong> (verb) and <strong>submerged</strong> (participle or adjective), with the rarer noun <em>submersion</em>. After a modal only the bare infinitive is grammatical; an inflected form (-s, -ed, -ing) is an agreement or form error.",
    "<strong>inundate</strong> (verb), <strong>inundation</strong> (noun, the flooding of an area) and <strong>inundated</strong>. As the head of a subject noun phrase, only the nominalisation works; nominalisations like this are typical of formal and academic reporting.",
    "<strong>displace</strong> (verb), <strong>displacement</strong> (noun) and <strong>displaced</strong> (adjective or participle). The -ment noun can head the subject and take an <em>of</em>-phrase naming the people affected; it is the standard term in humanitarian reports.",
    "<strong>aftermath</strong> is a noun used almost exclusively in the frame <strong>in the aftermath of</strong> plus an event; <em>immediate</em> often modifies it. The preposition is fixed: <s>at</s>, <s>on</s> and <s>by the aftermath</s> are not idiomatic."
   ],
   "examples": [
    {
     "s": "<b>evacuation</b> (noun)",
     "g": "The <b>evacuation</b> of the island’s tourists was completed before the ferry service stopped."
    },
    {
     "s": "<b>submerge</b> (verb)",
     "g": "Rising sea levels may eventually <b>submerge</b> parts of the coastal highway."
    },
    {
     "s": "<b>inundation</b> (noun)",
     "g": "Seasonal <b>inundation</b> of the plains has always shaped farming in the region."
    },
    {
     "s": "<b>displacement</b> (noun)",
     "g": "Prolonged <b>displacement</b> disrupts children’s schooling long after the water has gone."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "<b>In the immediate aftermath of</b> the earthquake, phone networks collapsed."
    }
   ]
  }
 },
 "u5w2s2": {
  "B1": {
   "key": "Find the slot: a noun after a possessive, after ‘a’ plus an adjective, or after ‘for’; the base verb after ‘to’; and an -ing adjective for the cause.",
   "body": [
    "First, find the slot. After a <strong>possessive</strong> (a word with ’s, like the city’s or Ploy’s), use a <strong>noun</strong>. After <em>a</em> or <em>an</em> plus an adjective, like ‘a big’, use a noun. After <em>to</em>, as in ‘want to’ or ‘need to’, use the <strong>base form</strong>. That is the verb with no -s, -ed or -ing. After <em>be</em>, you often need an <strong>adjective</strong> (a describing word).",
    "The <strong>devastate</strong> family: <em>devastate</em> (verb), <em>devastation</em> (noun), <em>devastating</em> and <em>devastated</em> (adjectives). Here is the key rule. The <strong>-ing</strong> adjective describes the <strong>cause</strong>, the thing that does the damage. The <strong>-ed</strong> adjective describes the <strong>receiver</strong>: people who feel very upset, or places that were badly damaged. So a storm is devastating, and the families are devastated. After <em>be</em>, choose an adjective, not the verb or the noun.",
    "The <strong>resilient</strong> family: <em>resilient</em> (adjective), <em>resilience</em> (noun, the ability to recover) and <em>resiliently</em> (adverb). After a possessive, use the noun ending in <strong>-ence</strong>. ‘A resilient’ is not complete; it needs a noun after it.",
    "The <strong>mitigate</strong> family: <em>mitigate</em> (verb) and <em>mitigation</em> (noun, work to make something less harmful). Two nouns can sit together, like ‘school bus’. So we say <strong>risk mitigation</strong> and <em>mitigation plans</em>. After ‘for’, you need a noun, not a verb.",
    "The <strong>exacerbate</strong> family: <em>exacerbate</em> (verb) and <em>exacerbation</em> (noun, a worsening). After <em>a</em> plus an adjective, like ‘a sudden’, the gap needs a noun. <em>Exacerbated</em> and <em>exacerbating</em> are verb forms, so they cannot go there.",
    "The <strong>prolong</strong> family: <em>prolong</em> (verb, to make something last longer) and <em>prolonged</em> (adjective, long-lasting). After <em>to</em>, use the base form <em>prolong</em>. Do not add -s, -ed or -ing after <em>to</em>."
   ],
   "examples": [
    {
     "s": "<b>devastating</b> (adjective)",
     "g": "The news of the fire was <b>devastating</b>, and the <b>devastated</b> owner cried on TV."
    },
    {
     "s": "<b>resilience</b> (noun)",
     "g": "Nan’s <b>resilience</b> after her injury inspired the whole volleyball team."
    },
    {
     "s": "<b>mitigation</b> (noun)",
     "g": "Shade trees are a cheap form of heat <b>mitigation</b> in our district."
    },
    {
     "s": "<b>exacerbation</b> (noun)",
     "g": "Doctors noticed a sharp <b>exacerbation</b> of breathing problems during the haze season."
    },
    {
     "s": "<b>prolong</b> (verb)",
     "g": "The teacher decided to <b>prolong</b> the break because the hall was too hot."
    }
   ]
  },
  "B2": {
   "key": "A possessive, a determiner plus adjective, or a noun-modifier slot needs a noun; ‘to’ needs the base verb; and -ing adjectives describe causes while -ed adjectives describe those affected.",
   "body": [
    "Identify the slot before looking at the options. A possessive (<em>the region’s</em>) and a determiner plus adjective (<em>a sudden</em>) are followed by a <strong>noun</strong>; a preposition such as <em>for</em> also needs a noun phrase, which can be a compound of two nouns. <em>To</em> after verbs like <em>hope, plan, need</em> takes the <strong>base form</strong>. After <em>be</em>, a gap describing the subject usually needs an <strong>adjective</strong>.",
    "<strong>devastate</strong> (verb), <strong>devastation</strong> (noun), <strong>devastating</strong> and <strong>devastated</strong> (adjectives), <strong>devastatingly</strong> (adverb). The -ing adjective describes the cause of the damage or shock; the -ed adjective describes those who suffer it: people who are very upset, or places that are badly damaged. A subject that causes the destruction therefore takes the -ing form after <em>be</em>; the noun and the verb cannot follow <em>be</em> to describe it.",
    "<strong>resilient</strong> (adjective), <strong>resilience</strong> (noun), <strong>resiliently</strong> (adverb). After a possessive you need the noun; the adverb modifies a verb, and <em>a resilient</em> is incomplete without a following noun.",
    "<strong>mitigate</strong> (verb), <strong>mitigation</strong> (noun). The noun forms common compounds: <em>risk mitigation, mitigation measures, heat mitigation</em>. After a preposition, the verb forms are impossible.",
    "<strong>exacerbate</strong> (verb), <strong>exacerbation</strong> (noun, a worsening). After a determiner plus adjective the head must be a noun; <em>exacerbated</em> and <em>exacerbating</em> are verb forms and cannot head the phrase.",
    "<strong>prolong</strong> (verb, to make something last longer), <strong>prolonged</strong> (adjective, lasting a long time). After <em>to</em> use the base form; the past form and the -ing form are wrong in that slot."
   ],
   "examples": [
    {
     "s": "<b>devastating</b> (adjective)",
     "g": "The <b>devastating</b> wildfire left hundreds of <b>devastated</b> families without homes."
    },
    {
     "s": "<b>resilience</b> (noun)",
     "g": "The team’s <b>resilience</b> in the second half turned a heavy defeat into a draw."
    },
    {
     "s": "<b>mitigation</b> (noun)",
     "g": "The city has invested heavily in heat <b>mitigation</b>, from green roofs to shaded walkways."
    },
    {
     "s": "<b>exacerbation</b> (noun)",
     "g": "The haze caused a noticeable <b>exacerbation</b> of asthma cases in the district."
    },
    {
     "s": "<b>prolong</b> (verb)",
     "g": "The organisers hope to <b>prolong</b> the festival by two days next year."
    }
   ]
  },
  "C1": {
   "key": "Read each gap as a syntactic slot: noun heads after possessives, determiner-plus-adjective and prepositions; the bare infinitive after ‘to’; participial adjectives chosen by cause versus experiencer.",
   "body": [
    "These items test morphology in context. A possessive determiner, a determiner followed by an adjective, and a preposition all require a noun head, sometimes inside a noun-noun compound. An infinitive marker requires the base verb. After a copula, the gap typically takes an adjective, and with participial adjectives the choice depends on whether the subject causes or experiences the state.",
    "<strong>devastate</strong> gives <strong>devastation</strong>, <strong>devastating</strong>, <strong>devastated</strong> and <strong>devastatingly</strong>. The present participle adjective is causative in meaning: a devastating storm causes ruin. The past participle adjective describes the experiencer or patient: devastated survivors, a devastated coastline. So a subject that inflicts destruction takes <em>devastating</em> after the copula; the bare verb and the noun cannot function as complements here.",
    "<strong>resilient</strong>, <strong>resilience</strong>, <strong>resiliently</strong>. After a possessive only the noun can head the phrase; the adverb has no head to attach to, and <em>a resilient</em> lacks one too.",
    "<strong>mitigate</strong>, <strong>mitigation</strong>. The nominalisation is standard in policy language and readily forms compounds: <em>climate mitigation, risk mitigation, mitigation strategies</em>. A preposition cannot be followed by a finite verb form.",
    "<strong>exacerbate</strong>, <strong>exacerbation</strong>. The noun, meaning a worsening, often appears in the frame <em>an exacerbation of</em> plus the problem and takes adjectives such as <em>sharp, sudden</em> or <em>further</em>. After such an adjective the verb forms, finite or non-finite, are impossible.",
    "<strong>prolong</strong> (verb, to extend in time) and <strong>prolonged</strong> (adjective). After <em>to</em>, including in frames such as <em>is likely to</em> or <em>is set to</em>, only the bare infinitive is grammatical."
   ],
   "examples": [
    {
     "s": "<b>devastating</b> (adjective)",
     "g": "The report described the cyclone as <b>devastating</b> and the coastal towns as utterly <b>devastated</b>."
    },
    {
     "s": "<b>resilience</b> (noun)",
     "g": "Bangkok’s <b>resilience</b> depends as much on its communities as on its pumps."
    },
    {
     "s": "<b>mitigation</b> (noun)",
     "g": "Most climate <b>mitigation</b> funding goes to energy rather than to adaptation."
    },
    {
     "s": "<b>exacerbation</b> (noun)",
     "g": "Analysts warned of a sharp <b>exacerbation</b> of inequality after the factory closures."
    },
    {
     "s": "<b>prolong</b> (verb)",
     "g": "The heavy fighting is likely to <b>prolong</b> the shortage of medicine in the region."
    }
   ]
  }
 },
 "u5w2s3": {
  "B1": {
   "key": "After ‘was’ for a passive and after ‘has’ use the past participle; after ‘very’ or ‘so’ use an adjective; after ‘no’ use a noun.",
   "body": [
    "First, look at the word before the gap. After <em>was</em> or <em>were</em> in a <strong>passive</strong> (the subject receives the action), use the <strong>past participle</strong> (V3). After <em>has</em> or <em>have</em>, also use V3. After <em>very</em>, <em>so</em> or <em>felt</em>, you usually need an <strong>adjective</strong>. After <em>a</em>, <em>the</em> or <em>no</em>, you need a <strong>noun</strong>.",
    "<strong>Discharge</strong> is a verb (let water flow out) and also a noun. Its V3 is <em>discharged</em>. Water does not let itself out; people or a dam let it out. So when the doer comes after <em>by</em>, use the passive: <em>was</em> plus <em>discharged</em>. Do not write <s>was discharge</s>. <em>Was discharging</em> is wrong here too, because it makes the water the doer.",
    "<strong>Trying</strong> (adjective) means <strong>difficult and stressful</strong>, as in <em>trying times</em>. The other forms are different: <em>try</em> (verb or noun), <em>tries</em> (verb or plural noun) and <em>tried</em> (verb form). None of them can describe a hard period. So when the gap needs an adjective for a hard time, only <em>trying</em> works.",
    "<strong>Unprecedented</strong> is built from <em>un-</em> (not), <em>precedent</em> and <em>-ed</em>. A <strong>precedent</strong> (noun) is an earlier example. So something <em>without precedent</em> never happened before. People can also <em>set a precedent</em> (do something first, so others can follow). Do not confuse it with <em>president</em> (a leader of a country), which sounds similar. <em>Precedence</em> (noun) means priority, as in ‘take precedence over’. After <em>a</em>, <em>the</em> or <em>no</em>, you need the noun, not the adjective <em>unprecedented</em>.",
    "The <strong>relief</strong> family: <em>relief</em> (noun), <em>relieve</em> (verb, make pain or worry less) and <em>relieved</em> (adjective). Use <strong>relieved</strong> for <strong>how a person feels</strong> after a worry ends. An <em>-ing</em> form would describe the situation, not the feeling. After <em>so</em>, the noun and the verb do not fit.",
    "<strong>Subside</strong> (verb, go down). Its forms are <em>subside</em>, <em>subsides</em>, <em>subsided</em> and <em>subsiding</em>. In the <strong>present perfect</strong> (has or have plus V3), use <em>has subsided</em>. Subside has no object, so it has <strong>no passive</strong>. Do not write <s>was subsided</s>."
   ],
   "examples": [
    {
     "s": "<b>discharged</b> (past participle)",
     "g": "Waste water is <b>discharged</b> into the sea through a long pipe."
    },
    {
     "s": "<b>trying</b> (adjective)",
     "g": "Exam week was a <b>trying</b> time for Ice, but she stayed calm."
    },
    {
     "s": "<b>precedent</b> (noun)",
     "g": "Mint’s request set a <b>precedent</b>: now every class can ask for a longer lunch on sports day."
    },
    {
     "s": "<b>relieved</b> (adjective)",
     "g": "Fern was <b>relieved</b> to see her name on the results board."
    },
    {
     "s": "<b>subsided</b> (past participle)",
     "g": "The ferries are running again because the wind has <b>subsided</b>."
    }
   ]
  },
  "B2": {
   "key": "Passive be and the present perfect both take the past participle, ‘very’ or ‘so’ before a gap usually signals an adjective, and ‘no’ signals a noun.",
   "body": [
    "Check the word just before the gap. A passive (<em>was, were, is being</em>) and the perfect (<em>has, have, had</em>) both need the <strong>past participle</strong>. Degree words like <em>very</em> and <em>so</em> point to an <strong>adjective</strong>; for feelings, use the -ed adjective. A quantifier such as <em>no</em> points to a <strong>noun</strong>.",
    "<strong>discharge</strong> is both a verb (let liquid flow out) and a noun (a discharge of water). Water is let out by a dam or by engineers, so with a <em>by</em>-agent the clause is passive: <em>be</em> plus <em>discharged</em>. The base form and the -s form are wrong after <em>was</em>, and <em>was discharging</em> is active: it would present the water as the doer.",
    "<strong>trying</strong> (adjective) means difficult and stressful; <em>trying times</em> is the fixed phrase, and <em>a trying day</em> or <em>a trying period</em> are also common. <em>Try</em>, <em>tries</em> and <em>tried</em> are verb (or noun) forms, and <em>tried</em> does not describe a difficult period.",
    "<strong>unprecedented</strong> contains the noun <strong>precedent</strong>, an earlier example of the same kind. Something <em>without precedent</em> has never happened before; you can also <em>set a precedent</em> or <em>break with precedent</em>. Do not confuse it with <em>president</em>, a leader, or <em>precedence</em>, which means priority (<em>take precedence over</em>). After a determiner such as <em>a</em>, <em>the</em> or <em>no</em>, the noun is needed, not the adjective.",
    "<strong>relief</strong> (noun), <strong>relieve</strong> (verb), <strong>relieved</strong> (adjective: how someone feels). After <em>so</em> or <em>felt</em>, describing people, use the -ed adjective. <em>Relieving</em> would describe the situation, not the feeling, and is rare in this sense.",
    "<strong>subside</strong> (verb) has the forms <em>subside, subsides, subsided, subsiding</em>. The present perfect needs <em>has subsided</em>. Because subside is intransitive, it has no passive: <s>was subsided</s> is impossible."
   ],
   "examples": [
    {
     "s": "<b>discharged</b> (past participle)",
     "g": "Treated water is <b>discharged</b> into the river every night after testing."
    },
    {
     "s": "<b>trying</b> (adjective)",
     "g": "The three-hour delay at the airport was a very <b>trying</b> experience for the team."
    },
    {
     "s": "<b>precedent</b> (noun)",
     "g": "The court’s decision created a <b>precedent</b> for similar cases in the future."
    },
    {
     "s": "<b>relieved</b> (adjective)",
     "g": "Praew was hugely <b>relieved</b> to hear that the X-ray was clear."
    },
    {
     "s": "<b>subsided</b> (past participle)",
     "g": "Now that the protests have <b>subsided</b>, the shops on the main road are open again."
    }
   ]
  },
  "C1": {
   "key": "Let the left context decide: auxiliary be or perfect have selects the past participle, a degree adverb selects an adjective, and the quantifier ‘no’ selects a noun.",
   "body": [
    "In these items the word immediately before the gap is decisive. Passive <em>be</em> and perfect <em>have</em> both select the <strong>past participle</strong>. Degree adverbs (<em>very, so, extremely</em>) select an <strong>adjective</strong>, and for emotional states the -ed participle adjective describes the experiencer. The negative quantifier <em>no</em> selects a <strong>noun</strong>.",
    "<strong>discharge</strong> (verb and noun). With a <em>by</em>-phrase naming the people who release the water, the structure is passive: <em>be</em> plus <em>discharged</em>. <em>Was discharging</em> would be an active progressive, and presenting the water as the agent of its own release contradicts the <em>by</em>-agent. The bare and -s forms cannot follow auxiliary <em>be</em>.",
    "<strong>trying</strong> (adjective) means taxing or stressful, a meaning distinct from the verb <em>try</em> (attempt). It collocates with <em>times, period, day, circumstances</em>. Only the adjective fits after <em>very</em>; <em>tried</em> works as an adjective mainly in <em>tried and tested</em>, meaning proven, which is the wrong meaning here.",
    "<strong>unprecedented</strong> derives from <strong>precedent</strong>, a previous instance used as a model or comparison: <em>set a precedent</em>, <em>without precedent</em>, <em>break with precedent</em>. Beware the paronyms: <em>president</em> (a head of state) and <em>precedence</em> (priority, as in <em>take precedence over</em>). The adjective cannot head a noun phrase after a determiner or quantifier.",
    "<strong>relief</strong> (noun), <strong>relieve</strong> (verb), <strong>relieved</strong> (adjective, the experiencer’s feeling). The -ing form describes a stimulus rather than a feeling and is marginal in this sense, so after <em>so</em> describing people, the -ed adjective is required.",
    "<strong>subside</strong> is intransitive, so it forms the perfect (<em>has subsided</em>) but never the passive: <s>was subsided</s> is ungrammatical, like <s>was happened</s>. If you need a passive, change the verb: the water <em>was pumped out</em>."
   ],
   "examples": [
    {
     "s": "<b>discharged</b> (past participle)",
     "g": "Excess water is <b>discharged</b> from the reservoir only when levels approach the safety limit."
    },
    {
     "s": "<b>trying</b> (adjective)",
     "g": "Two months in a relative’s spare room made it a <b>trying</b> period for Nan."
    },
    {
     "s": "<b>precedent</b> (noun)",
     "g": "There is little <b>precedent</b> for a student council negotiating directly with the ministry."
    },
    {
     "s": "<b>relieved</b> (adjective)",
     "g": "The organisers were so <b>relieved</b> that the rain held off until the final speech."
    },
    {
     "s": "<b>subsided</b> (past participle)",
     "g": "Public anger has largely <b>subsided</b> since the minister apologised."
    }
   ]
  }
 },
 "u5w3s1": {
  "B1": {
   "key": "In a sentence, check two things: what kind of thing the word goes with (people, a place, water, a problem, a time), and whether the word needs an object.",
   "body": [
    "Here the words sit in real sentences. Choose by meaning and by grammar. First, ask what the word is about: people, a place, water, a problem or a period of time. Then ask if the verb needs an <strong>object</strong> (a thing after the verb). News often uses the <strong>passive</strong> (be plus V3) with these words. The passive puts the people or places that suffer first.",
    "<strong>Evacuate</strong> takes <strong>people or a place</strong> as its object. Officials evacuate <strong>residents</strong> (the people who live there). Staff evacuate a building, which means they get everyone out quickly. In the passive: the residents <em>were evacuated</em>, the building <em>was evacuated</em>. A place is evacuated <strong>of</strong> people, never ‘with’ things. The subject is people, like officials or staff, never water or weather.",
    "<strong>Inundate</strong> has two uses. First, water or rain inundates a <strong>place</strong>: it floods low land. Second, <strong>be inundated with</strong> something means you get far too much of it, like emails, complaints or orders. The passive with ‘with’ is very common for this second meaning.",
    "<strong>Displaced</strong> is for <strong>people</strong> forced to leave their homes: displaced families, displaced residents. In the passive: thousands of people <em>were displaced</em> by the floods. Not places: places are <strong>submerged</strong> (under water). Families are not submerged.",
    "<strong>Aftermath</strong> (noun) is the period after a disaster: <strong>in the aftermath of</strong> the storm. It is a period of time. Do not mix it up with <em>relief</em>, which is help or a good feeling, not a period.",
    "Remember how the other unit words work. <em>Mitigate</em> takes a <strong>problem</strong> as its object, like the damage or the risk. It never takes a place or a person. <em>Devastate</em> means destroy. <em>Subside</em> means go down, and it has <strong>no object</strong>. <em>Prolonged</em> describes events or periods that last a long time. <em>Unprecedented</em> describes events that never happened before, not people."
   ],
   "examples": [
    {
     "s": "<b>were evacuated</b> (passive verb)",
     "g": "Two hundred students <b>were evacuated</b> from the science building after a gas leak."
    },
    {
     "s": "<b>be inundated with</b> (phrase)",
     "g": "Praew’s food stall <b>was inundated with</b> orders after a famous YouTuber visited."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "Every rainy season, the river <b>inundates</b> the rice fields near Ayutthaya."
    },
    {
     "s": "<b>were displaced</b> (passive verb)",
     "g": "Many fishing families <b>were displaced</b> when the sea wall broke."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the floods, Ice’s family slept at the district office for a week."
    }
   ]
  },
  "B2": {
   "key": "Choose by meaning and by grammar: what the word collocates with (people, places, water, problems, periods) and whether it needs an object; several of these words are typically passive in flood news.",
   "body": [
    "In context questions the meaning must fit and so must the grammar. Ask what the subject or object is: people, a place, water, a problem or a period of time. Then ask whether the verb is transitive (needs an object). Flood reports often use these words in the <strong>passive</strong>, because the people and places affected matter more than the doer.",
    "<strong>Evacuate</strong> takes people or a place as object: <em>evacuate residents, evacuate a building</em>, meaning get everyone out quickly. Passive: <em>residents were evacuated, the school was evacuated</em>. A place is evacuated <em>of</em> people, never <em>with</em> things. Residents can also evacuate intransitively, meaning leave, but the subject is always human, never water or weather.",
    "<strong>Inundate</strong> has a literal use, where water or rain inundates a place (floods low land near a river or the sea), and a figurative use, <strong>be inundated with</strong> plus a large number of things such as calls, applications or complaints, meaning receive far more than you can handle. The figurative use is almost always passive.",
    "<strong>Displaced</strong> describes people forced from their homes: <em>displaced families</em>; in the passive, <em>thousands were displaced</em>. It does not describe places or periods. Places are <strong>submerged</strong> (under water); people are not submerged in this sense.",
    "<strong>Aftermath</strong> is the period after a disaster: <em>in the aftermath of</em> plus the event. It names a period, so do not confuse it with <em>relief</em> (aid or a feeling) or <em>discharge</em> (water released from a dam).",
    "How the other unit words behave: <em>mitigate</em> takes a problem as object (effects, damage, risk), never a place or a person; <em>devastate</em> means destroy; <em>subside</em> is intransitive and means go down; <em>prolonged</em> describes long-lasting events or periods; <em>unprecedented</em> describes events never seen before, not people."
   ],
   "examples": [
    {
     "s": "<b>was evacuated</b> (passive verb)",
     "g": "The shopping mall <b>was evacuated</b> within minutes when the fire alarm went off."
    },
    {
     "s": "<b>be inundated with</b> (phrase)",
     "g": "After the video went viral, the café <b>was inundated with</b> bookings for the weekend."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "Seasonal storms regularly <b>inundate</b> the coastal villages south of Hua Hin."
    },
    {
     "s": "<b>were displaced</b> (passive verb)",
     "g": "Around a thousand residents <b>were displaced</b> when the river burst its banks."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the flood, Mint’s school became a distribution centre for supplies."
    }
   ]
  },
  "C1": {
   "key": "Context items combine selection restrictions (what each word can combine with) and valency (whether it takes an object); these words also show which ones news writers habitually passivise.",
   "body": [
    "Decide by semantic fit and by syntax together. Each word has selection restrictions: some take people, some places, some liquids, some problems, some periods. Transitivity matters too, since an intransitive verb cannot take an object or a passive. In flood reporting several of these words occur mainly in the <strong>passive</strong>, because the affected people and places are the topic and the agent is obvious or unimportant.",
    "<strong>Evacuate</strong> is transitive with a human or locative object, <em>evacuate residents, evacuate a ward</em>, and frequently passive: <em>residents were evacuated</em>. The locative passive takes <em>of</em> (<em>the building was evacuated of all staff</em>), never <em>with</em>. Its intransitive use (<em>residents evacuated</em>) requires a human subject; rain or water cannot evacuate anyone.",
    "<strong>Inundate</strong> has a literal sense, water flooding a place (<em>the storm surge inundated the coast</em>), and a figurative sense, <strong>be inundated with</strong> plus a mass of things (requests, complaints, applications), meaning to be overwhelmed by their number. The figurative sense is overwhelmingly passive and at least as frequent as the literal one in general English.",
    "<strong>Displaced</strong> selects human referents: displaced families or communities, and in the passive <em>thousands were displaced by the flooding</em>. It does not apply to places or periods; locations are <strong>submerged</strong>, a word that selects physical objects and land, not people as a group.",
    "<strong>Aftermath</strong> collocates almost exclusively in <em>in the aftermath of</em> plus an event. It denotes a period with its consequences, which is why <em>relief</em> (aid or the end of anxiety) and <em>discharge</em> (a release of liquid) cannot occupy that frame.",
    "The other unit words differ in selection or valency: <em>mitigate</em> needs a problem as object (impact, damage, risk), <em>devastate</em> means destroy, <em>subside</em> is intransitive (go down), <em>prolonged</em> modifies events and periods, and <em>unprecedented</em> modifies events or quantities, not people."
   ],
   "examples": [
    {
     "s": "<b>was evacuated</b> (passive verb)",
     "g": "The entire ward <b>was evacuated</b> of patients before the generators failed."
    },
    {
     "s": "<b>be inundated with</b> (phrase)",
     "g": "The ticket website <b>was inundated with</b> requests within a minute of the concert announcement."
    },
    {
     "s": "<b>inundate</b> (verb)",
     "g": "A tidal surge <b>inundated</b> the low-lying fish farms along the coast."
    },
    {
     "s": "<b>were displaced</b> (passive verb)",
     "g": "Entire communities <b>were displaced</b> when the reservoir was built in the 1970s."
    },
    {
     "s": "<b>aftermath</b> (noun)",
     "g": "In the <b>aftermath</b> of the cyclone, aid agencies struggled to reach the outer islands."
    }
   ]
  }
 },
 "u5w3s2": {
  "B1": {
   "key": "Decide the direction first: does the sentence make a problem worse (exacerbate) or less bad (mitigate)? Then check what each adjective can describe.",
   "body": [
    "First, decide the <strong>direction</strong> of the sentence. Is something bad getting worse, or less bad? Ask: is the subject something harmful, or something people do to help? Next, look at what the word goes with: a problem, people, or a period of time. In the news, these words are often <strong>passive</strong> (be plus V3). For example: <em>was devastated by</em>, <em>was exacerbated by</em>. Use what you know about floods, too. Forests, canals and <strong>wetlands</strong> (low, wet land) hold rainwater like a sponge. Destroying them or covering them with concrete is harmful. Pumps, drains and flood walls help.",
    "<strong>Exacerbate</strong> means make a problem <strong>worse</strong>. Its object is a problem, a risk or a situation. The subject is the thing that makes it worse. For example, cutting down trees can exacerbate landslides. Passive: the problem <em>was exacerbated by</em> something.",
    "<strong>Mitigate</strong> means make a problem <strong>less serious</strong>. Its object is the effect, the damage, the impact or the risk. People and plans mitigate things. Passive: the risk <em>can be mitigated</em>. If the people in the sentence want a smaller bad effect, mitigate fits.",
    "<strong>Devastate</strong> means destroy, and it is often passive: <em>the town was devastated by the storm</em>. <strong>Prolonged</strong> (adjective) means lasting a long time. It goes before words of time or experience: a prolonged period, prolonged rain. <strong>Prolonged exposure</strong> means being in contact with something harmful for a long time.",
    "<strong>Resilient</strong> describes <strong>people, communities or systems</strong> that recover. It cannot describe a period or exposure. <strong>Displaced</strong> describes people forced from home. <strong>Submerged</strong> means under water, so it describes things and places. A period of time or an exposure cannot be under water.",
    "Remember the other unit words: <em>subside</em> (go down) has <strong>no object</strong>. <em>Evacuate</em> takes people or places as its object. <em>Discharge</em> is for <strong>liquids</strong>, like water, not for risks or effects. <em>Inundate</em> means flood."
   ],
   "examples": [
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "Shouting at the referee <b>exacerbated</b> the bad feeling on the court."
    },
    {
     "s": "<b>be mitigated</b> (passive verb)",
     "g": "The heat in the classroom <b>can be mitigated</b> with fans and thick curtains."
    },
    {
     "s": "<b>was devastated</b> (passive verb)",
     "g": "The orchard <b>was devastated</b> by a single night of hail."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "<b>Prolonged</b> use of a phone screen at night can hurt your sleep."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "Fern’s little sister is <b>resilient</b>; she was back at school a week after her operation."
    }
   ]
  },
  "B2": {
   "key": "First establish the direction (worse or less bad), then check selection: exacerbate and mitigate take problems, resilient describes people and systems, prolonged describes durations.",
   "body": [
    "Work out the direction of the sentence first. Is a problem getting worse or being reduced? A harmful action as subject points to worsening; a purpose like <em>to protect</em> or <em>to help</em> points to reducing. Then check what each word can combine with. In the news these words are often passive: <em>was devastated by</em>, <em>was exacerbated by</em>, <em>can be mitigated</em>. Bring in what you know about how floods work: forests, canals and wetlands absorb and carry rainwater, so destroying them or covering them with concrete is harmful, while pumps, drains and embankments are protective.",
    "<strong>Exacerbate</strong> means make an existing problem worse. Its object is a problem or risk (<em>exacerbate the shortage, exacerbate the risk</em>), and its subject is the harmful cause, often a gerund such as <em>cutting down</em> or <em>dumping</em>. Passive: <em>the shortage was exacerbated by panic buying</em>.",
    "<strong>Mitigate</strong> means reduce the harm of something; it takes objects like <em>the effects, the impact, the damage, the risk</em>. People, plans or projects are its subject, and it often follows <em>to</em> when expressing a purpose. Passive: <em>the impact can be mitigated</em>.",
    "<strong>Devastate</strong> means destroy and is typically passive with a <em>by</em>-agent. <strong>Prolonged</strong> modifies durations and experiences: <em>a prolonged period, prolonged rain, prolonged exposure</em>, which means long contact with something harmful. The verb <em>prolong</em> can also be passive: <em>the crisis was prolonged by delays</em>.",
    "<strong>Resilient</strong> describes people, communities or systems that recover, not periods or exposure. <strong>Displaced</strong> describes people forced from home. <strong>Submerged</strong> describes physical things under water, so it cannot describe a period or an exposure.",
    "The other unit words: <em>subside</em> is intransitive, so it cannot take an object; <em>evacuate</em> takes people or places; <em>discharge</em> is used for liquids, not risks or effects; <em>inundate</em> means flood."
   ],
   "examples": [
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "Cutting down the mangroves has <b>exacerbated</b> erosion along the coast."
    },
    {
     "s": "<b>be mitigated</b> (passive verb)",
     "g": "The impact of the haze <b>can be mitigated</b> by wearing proper masks outdoors."
    },
    {
     "s": "<b>was devastated</b> (passive verb)",
     "g": "The small island <b>was devastated</b> by the 2004 tsunami."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "<b>Prolonged</b> sitting without breaks can cause back pain in students."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "A <b>resilient</b> power grid can restore electricity within hours of a storm."
    }
   ]
  },
  "C1": {
   "key": "Determine polarity first, worsening versus alleviation, then apply selection restrictions: exacerbate and mitigate take problems as objects, resilient takes recoverable entities, prolonged takes durations.",
   "body": [
    "Establish the polarity of the clause before reading the options. A harmful activity as subject signals aggravation; purpose clauses with aims like protecting or helping signal alleviation. Then test selection restrictions. In reporting, these verbs frequently appear in the passive, with the cause in a <em>by</em>-phrase when it is new information: <em>was exacerbated by</em>, <em>was devastated by</em>, <em>could be mitigated</em>. Apply real-world knowledge of flood hydrology here: forests, canals and wetlands absorb and channel rainwater, so clearing, filling or paving them aggravates risk, whereas pumping stations, retention ponds and embankments are mitigation measures.",
    "<strong>Exacerbate</strong> takes an existing problem as object (<em>exacerbate the risk, the shortage, tensions</em>); its subject is the aggravating factor, often a gerund clause describing a harmful practice. Passive: <em>the crisis was exacerbated by poor communication</em>.",
    "<strong>Mitigate</strong> takes the harm itself as object (<em>impact, effects, damage, risk</em>) and an agent with an intention, such as researchers, authorities or a scheme; it often appears in a purpose infinitive. Passive: <em>the damage could have been mitigated</em>.",
    "<strong>Devastate</strong> is most common in the passive with a <em>by</em>-agent naming the event. <strong>Prolonged</strong> modifies nouns of duration or experience: <em>a prolonged period, prolonged drought, prolonged exposure</em> (sustained contact with something harmful), a standard medical and scientific collocation. The verb <em>prolong</em> also passivises: <em>the shortage was prolonged by delays</em>.",
    "<strong>Resilient</strong> selects entities capable of recovery: people, communities, ecosystems, infrastructure. <strong>Displaced</strong> selects people. <strong>Submerged</strong> selects physical objects or land; a period or an exposure cannot be under water.",
    "The other unit words differ in valency or selection: <em>subside</em> is intransitive and cannot take a direct object; <em>evacuate</em> takes people or places; <em>discharge</em> takes liquids or gases, not abstract risks or effects; <em>inundate</em> means flood or overwhelm."
   ],
   "examples": [
    {
     "s": "<b>exacerbate</b> (verb)",
     "g": "Paving over the city’s green spaces has <b>exacerbated</b> the urban heat island effect."
    },
    {
     "s": "<b>be mitigated</b> (passive verb)",
     "g": "Much of the economic damage <b>could have been mitigated</b> by earlier warnings."
    },
    {
     "s": "<b>was devastated</b> (passive verb)",
     "g": "The tourist economy of the island <b>was devastated</b> by two years of border closures."
    },
    {
     "s": "<b>prolonged</b> (adjective)",
     "g": "Outdoor workers now take shade breaks every hour to avoid <b>prolonged</b> exposure to the midday heat."
    },
    {
     "s": "<b>resilient</b> (adjective)",
     "g": "Mixed farming makes rural households more <b>resilient</b> to failed harvests."
    }
   ]
  }
 },
 "u5w3s3": {
  "B1": {
   "key": "Check the grammar and the type of meaning: discharge takes a liquid, subside has no object, relief can be a feeling, trying times is a hard period, and unprecedented means never before.",
   "body": [
    "Read the whole sentence. First ask what the gap needs. Is it a verb with an object, or a verb with no object? Is it a feeling, a period of time, or a describing word? Then match the meaning. Some of these words are often <strong>passive</strong> in news: water <em>was discharged</em>, help <em>is being delivered</em>. One word, <em>subside</em>, can <strong>never</strong> be passive.",
    "<strong>Discharge</strong> takes a <strong>liquid</strong> as its object: discharge water, discharge waste. We often say <strong>discharge</strong> something <strong>into</strong> a river or the sea. Passive: the water <em>was discharged</em>. Compare: <em>inundate</em> takes a place as its object, so you cannot ‘inundate water into’ something. <em>Mitigate</em> takes a problem. <em>Devastate</em> means destroy.",
    "<strong>Subside</strong> means go down, and it has <strong>no object</strong>. Water subsides, pain subsides, and a storm subsides. Nothing comes after it, so the sentence can end with it. Do not write <s>was subsided</s>. <em>Inundate</em> and <em>devastate</em> need an object after them. People evacuate, but water does not.",
    "<strong>Relief</strong> can be help for victims, or the <strong>good feeling</strong> when a worry ends. Common phrases are <strong>a sigh of relief</strong> and <strong>a wave of relief</strong>. Some nouns are not feelings. The <em>aftermath</em> is a period after a disaster. <em>Trying times</em> is a difficult period. A <em>discharge</em> is water let out.",
    "<strong>Trying times</strong> (phrase) means a <strong>difficult, stressful period</strong>. It is a set phrase, so do not change the words. It sounds formal and kind, so you find it in speeches, notices and letters. It is never a happy or easy time.",
    "<strong>Unprecedented</strong> means it <strong>never happened before</strong>. Compare: <em>prolonged</em> is about <strong>how long</strong> something lasts, not about the first time. <em>Resilient</em> and <em>displaced</em> describe people."
   ],
   "examples": [
    {
     "s": "<b>discharge</b> (verb)",
     "g": "The farm was told to stop <b>discharging</b> pig waste into the stream."
    },
    {
     "s": "<b>subside</b> (verb)",
     "g": "We waited in the hall for the noise to <b>subside</b> before the show began."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "Ploy felt a wave of <b>relief</b> when her sister’s train arrived on time."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "Our teacher sent the class a kind message about staying strong in <b>trying times</b>."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "Nan’s team scored <b>unprecedented</b> marks; no class had ever done so well."
    }
   ]
  },
  "B2": {
   "key": "Use valency and meaning together: discharge takes a liquid object, subside takes none and has no passive, relief can name a feeling, trying times names a hard period, and unprecedented means never before.",
   "body": [
    "Check what the gap needs grammatically: a transitive verb with an object, an intransitive verb, a noun for a feeling or for a period, or an adjective. Then check the meaning. In flood reporting, <em>discharge</em> and the noun <em>relief</em> often appear in passive clauses (<em>water was discharged, relief is being delivered</em>), while <em>subside</em> can never be passive.",
    "<strong>Discharge</strong> takes a liquid or gas as object, often with <em>into</em>: <em>discharge waste water into the river</em>. Passive: <em>water was discharged</em>. <em>Inundate</em> takes a place, not water, as its object, so ‘inundate water into’ is impossible; <em>mitigate</em> takes a problem; <em>devastate</em> means destroy.",
    "<strong>Subside</strong> is intransitive: the level <em>slowly subsides</em>, and the clause is complete without an object. <s>Was subsided</s> is impossible. By contrast, <em>inundate</em> and <em>devastate</em> need an object, and <em>evacuate</em> is something people do, not water.",
    "<strong>Relief</strong> means aid, or the pleasant feeling when anxiety ends: <em>a sigh of relief, to our relief</em>. Other nouns in the options are not feelings: the <em>aftermath</em> is a period after a disaster, <em>trying times</em> is a difficult period, and a <em>discharge</em> is a release of water.",
    "<strong>Trying times</strong> is a fixed phrase for a difficult, stressful period, often with <em>these</em>. It is typical of formal letters, notices and speeches, and it always implies hardship, never a pleasant or ordinary period.",
    "<strong>Unprecedented</strong> means never having happened before, so it is about history and comparison: nothing like it before. <em>Prolonged</em> concerns duration, not novelty, and <em>resilient</em> and <em>displaced</em> describe people, not events."
   ],
   "examples": [
    {
     "s": "<b>discharge</b> (verb)",
     "g": "The resort was fined for <b>discharging</b> sewage into the bay."
    },
    {
     "s": "<b>subside</b> (verb)",
     "g": "The tour guide said the boat trip would go ahead once the waves <b>subsided</b>."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "To the hotel manager’s <b>relief</b>, the power came back before dinner service."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "Many small guesthouses on the island closed during those <b>trying times</b>."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "The festival attracted an <b>unprecedented</b> crowd; nothing on that scale had been seen before."
    }
   ]
  },
  "C1": {
   "key": "Valency and semantic type decide these items: discharge is transitive with a liquid object, subside is intransitive with no passive, relief can denote a feeling, trying times a hard period, and unprecedented novelty rather than duration.",
   "body": [
    "Analyse the frame around the gap: transitive or intransitive verb, a noun denoting an emotion or a period, or an adjective of novelty versus duration. In flood reporting, <em>discharge</em> and <em>relief</em> are common in passive clauses, as in <em>water was discharged</em> and <em>relief is still being delivered</em>, whereas the intransitive <em>subside</em> has no passive at all.",
    "<strong>Discharge</strong> is transitive with a liquid or gaseous object, frequently with a goal phrase in <em>into</em>: <em>discharge effluent into the sea</em>; passive <em>was discharged</em>. <em>Inundate</em> takes the flooded place as object, so ‘inundate water into’ is ill-formed; <em>mitigate</em> takes a harm; <em>devastate</em> means destroy and cannot take a goal phrase.",
    "<strong>Subside</strong> is intransitive, so it completes a clause on its own (<em>the swell gradually subsided</em>) and cannot be passivised: <s>was subsided</s>. Transitive verbs such as <em>inundate</em> and <em>devastate</em> would be left without their object, and <em>evacuate</em> requires a human subject when intransitive.",
    "<strong>Relief</strong> denotes either aid or the emotional release when anxiety ends, with collocations such as <em>a sigh of relief</em> and <em>to her great relief</em>. Nouns denoting periods or events cannot stand in for an emotion: <em>aftermath</em> and <em>trying times</em> are periods, <em>discharge</em> is a physical release.",
    "<strong>Trying times</strong> is a fixed, slightly formal phrase for a period of hardship, often with the demonstrative <em>these</em>, and conventional in formal letters, notices and speeches. Its defining feature is the implication of hardship: it never describes a neutral or pleasant period.",
    "<strong>Unprecedented</strong> concerns novelty: there has been no earlier comparable case, so it is a claim about historical comparison. <em>Prolonged</em> concerns duration, and <em>resilient</em> and <em>displaced</em> select human referents, not events or phenomena."
   ],
   "examples": [
    {
     "s": "<b>discharge</b> (verb)",
     "g": "Upstream dams began <b>discharging</b> water into the river earlier than usual this year."
    },
    {
     "s": "<b>subside</b> (verb)",
     "g": "The gusts <b>subsided</b> within an hour, and the hikers continued to the summit."
    },
    {
     "s": "<b>relief</b> (noun)",
     "g": "There was an audible sigh of <b>relief</b> in the hall when the examiner announced the extension."
    },
    {
     "s": "<b>trying times</b> (phrase)",
     "g": "In these <b>trying times</b>, the hotel’s owner chose to cut her own salary rather than her staff’s."
    },
    {
     "s": "<b>unprecedented</b> (adjective)",
     "g": "The heatwave produced <b>unprecedented</b> demand for electricity; the grid had never been tested like that."
    }
   ]
  }
 },
 "u6g2s1": {
  "B1": {
   "key": "<strong>have, make</strong> and <strong>let</strong> + person + base verb have no <em>to</em>; most other verbs, like <em>get, ask</em> and <em>allow</em>, need <em>to</em>.",
   "body": [
    "Sometimes we name the person who does the job. Then we use <em>have</em> + person + <strong>base verb</strong> (the simple form, like <em>carry, check, show</em>). <em>The manager <b>had the porter carry</b> our bags.</em> This is an instruction. For an instruction, there is no <em>to</em> and no <em>-ing</em>. Compare: <em>We had our bags carried</em> (a thing, then V3; the doer is not named).",
    "Three verbs take person + base verb: <em>have</em> (give an instruction), <em>make</em> (force) and <em>let</em> (give permission). <em>The coach <b>made us run</b> five laps.</em> <em>Mum <b>lets me stay</b> up late on Fridays.</em> <em>Wouldn't let</em> means somebody refused to give permission: <em>The guard wouldn't let us take photos inside.</em>",
    "Many other verbs take person + <em>to</em> + verb: <em>get</em> (persuade), <em>ask, tell, want, allow, permit, force, persuade</em>. <em>I <b>got my cousin to lend</b> me her camera.</em> <em>The guide <b>asked us to wait</b>.</em> So look at the verb after the person. Base verb? The answer is <em>have, make</em> or <em>let</em>. <em>To</em> + verb? The answer is <em>get, ask, allow</em> and so on. Then choose by meaning.",
    "<em>Make</em> changes in the <strong>passive</strong> (be + V3, the past participle). The <em>to</em> comes back. Active: <em>The coach made us run.</em> Passive: <em>We <b>were made to run</b>.</em> This is true in every tense: <em>had been made to run</em>, <em>will be made to run</em>. Never write <s>were made run</s>.",
    "<em>Let</em> + person + verb has no passive. Use <em>be allowed to</em>: <em>We <b>were allowed to swim</b>.</em> In this passive, the person moves to the front and becomes the subject. So nothing comes between <em>allowed</em> and <em>to</em>. In the active, <em>allow</em> and <em>permit</em> + person need <em>to</em>: <em>The guard allowed us to sit there.</em>"
   ],
   "examples": [
    {
     "s": "The manager <b>had the porter carry</b> our bags upstairs.",
     "g": "have + person + base verb: an instruction, no to."
    },
    {
     "s": "The coach <b>made us run</b> five laps in the rain.",
     "g": "make + person + base verb: force."
    },
    {
     "s": "We <b>were made to run</b> five laps in the rain.",
     "g": "Passive make: be made + to + verb."
    },
    {
     "s": "I finally <b>got my cousin to lend</b> me her camera.",
     "g": "get + person + to + verb: persuade."
    },
    {
     "s": "Guests <b>are not allowed to bring</b> pets into the hotel.",
     "g": "The passive idea of let: be allowed to."
    }
   ]
  },
  "B2": {
   "key": "<strong>have, make</strong> and <strong>let</strong> take person + bare infinitive; <em>get</em> and most other verbs take person + to-infinitive; passive <em>make</em> adds <em>to</em>.",
   "body": [
    "When the doer is named, <em>have</em> takes the person and then the bare infinitive (base verb): <em>The manager <b>had the porter carry</b> our bags upstairs</em>. This is an instruction from someone in charge. Compare <em>We had our bags carried</em>, where the doer is not named and a V3 follows the thing. The form after the object tells you which one you are reading.",
    "Only three common verbs take person + bare infinitive: <em>have</em> (instruct), <em>make</em> (force) and <em>let</em> (permit). <em>The coach <b>made us run</b> five laps</em>; <em>Mum <b>lets me stay</b> up late on Fridays</em>; <em>The guard wouldn't let us take photos inside</em> (she refused permission).",
    "Almost every other causative-type verb takes person + <em>to</em>-infinitive: <em>get</em> (persuade), <em>ask, tell, want, allow, permit, force, persuade</em>. So in a gap before a person, look at what follows: a bare verb points to <em>have</em>, <em>make</em> or <em>let</em>; <em>to</em> + verb points to <em>get</em>, <em>ask</em>, <em>allow</em> or <em>force</em>. Then let the meaning decide — <em>get</em> for persuading somebody reluctant, <em>let</em> for permission, <em>make</em> for force.",
    "In the passive, <em>make</em> takes <em>to</em>: <em>We <b>were made to run</b> five laps</em>. This holds in every tense — <em>had been made to run</em>, <em>will be made to run</em> — and <s>were made run</s> is always wrong.",
    "<em>Let</em> + person + verb has no passive; use <em>be allowed to</em>: <em>We <b>were allowed to swim</b></em>. In the passive the person becomes the subject, so no object can follow <em>allowed</em>: either <em>She didn't allow us to swim</em> (active) or <em>We weren't allowed to swim</em> (passive)."
   ],
   "examples": [
    {
     "s": "The manager <b>had the porter carry</b> our bags upstairs.",
     "g": "Named doer: have + person + bare infinitive."
    },
    {
     "s": "The coach <b>made us run</b> five laps in the rain.",
     "g": "Active make: no to."
    },
    {
     "s": "We <b>were made to run</b> five laps in the rain.",
     "g": "Passive make: to appears."
    },
    {
     "s": "I finally <b>got my cousin to lend</b> me her camera.",
     "g": "get + person + to: persuasion."
    },
    {
     "s": "Guests <b>are not allowed to bring</b> pets into the hotel.",
     "g": "No passive of let: be allowed to instead."
    }
   ]
  },
  "C1": {
   "key": "Only <strong>have, make</strong> and <strong>let</strong> take person + bare infinitive; <em>get</em> and verbs such as <em>ask, allow, force, persuade</em> take the to-infinitive, and passive <em>make</em> restores <em>to</em>.",
   "body": [
    "With a named doer, causative <em>have</em> takes object + bare infinitive: <em>The manager <b>had the porter carry</b> our bags upstairs</em>. It presents the action as an instruction within an expected hierarchy — guest to staff, manager to porter — and is common in service English. Contrast <em>We had our bags carried</em>, where the doer is suppressed and a V3 follows the thing.",
    "The bare infinitive after an object is the signature of a very small set: <em>have</em> (instruction), <em>make</em> (compulsion) and <em>let</em> (permission), plus perception verbs such as <em>see</em> and <em>hear</em>. <em>Wouldn't let</em> expresses refusal of permission, typically by someone in authority: <em>The guard wouldn't let us take photos inside</em>.",
    "Semantically close verbs — <em>get</em> (persuade, often with effort), <em>ask, tell, want, allow, permit, force, persuade, compel</em> — all require the <em>to</em>-infinitive. In a gap before an object, the complement is therefore the deciding evidence: a bare verb leaves only <em>have</em>, <em>make</em> or <em>let</em>, and meaning then selects one; a <em>to</em>-infinitive excludes all three.",
    "Passivisation exposes the difference: <em>make</em> takes a bare infinitive in the active but a <em>to</em>-infinitive in the passive, in every tense — <em>We <b>were made to run</b></em>, <em>had been made to run</em>. <s>were made run</s> is an error.",
    "<em>Let</em> + object + verb has no passive (fixed phrases such as <em>be let in</em> or <em>be let go</em> are a different pattern), so the passive idea is supplied by <em>be allowed to</em>. Since the passive of <em>allow</em> promotes the person to subject, no object can follow <em>allowed</em>, and a sentence with the permission-giver as subject and a passive verb mixes the two voices; the options are <em>She didn't allow us to swim</em> or <em>We weren't allowed to swim</em>."
   ],
   "examples": [
    {
     "s": "The manager <b>had the porter carry</b> our bags upstairs.",
     "g": "Instruction within a hierarchy: bare infinitive."
    },
    {
     "s": "We <b>were made to run</b> five laps in the rain.",
     "g": "Passive make restores to."
    },
    {
     "s": "I finally <b>got my cousin to lend</b> me her camera.",
     "g": "get + object + to: persuasion with effort."
    },
    {
     "s": "The guard <b>wouldn't let us take</b> photos inside the palace.",
     "g": "Refused permission: let + bare infinitive."
    },
    {
     "s": "Guests <b>are not allowed to bring</b> pets into the hotel.",
     "g": "Suppletive passive for let."
    }
   ]
  }
 },
 "u6g2s2": {
  "B1": {
   "key": "<strong>get + person + to + verb</strong> means persuade somebody; <em>have, make</em> and <em>let</em> + person never take <em>to</em>.",
   "body": [
    "<em>Get</em> + person + <em>to</em> + verb means you <strong>persuade</strong> (talk somebody into) doing something, often with some effort. <em>Fern <b>got her grandma to download</b> a ride app.</em> Fern persuaded her grandma, and her grandma downloaded it. Always keep the <em>to</em>. Hotels also use it for jobs they arrange: <em>Last year the resort got a local artist to teach the guests batik.</em>",
    "<em>Have</em> + person + <strong>base verb</strong> (the simple form) gives an instruction. Hotel staff often use it to promise help: <em>The manager will have a porter bring your bags down.</em> Be careful. <em>Have</em> + person + V3 (the past participle) changes the meaning. <em>She had the porter paid</em> means someone paid the porter. So for an instruction, always use the base verb.",
    "<em>Let</em> (permit) and <em>make</em> (force) also take person + base verb, with no <em>to</em>: <em>The guard <b>let us park</b> near the gate.</em> <em>The teacher <b>made us repeat</b> the song.</em> This is still true after a modal verb: <em>Nobody can make my little cousin eat vegetables.</em> Check sentences for this mistake. Look for an extra <em>to</em> after <em>let</em>, <em>have</em> or <em>make</em> + person. Write <em>let us park</em>, not <s>let us to park</s>.",
    "With a thing, <em>get</em> goes back to the V3: <em>She <b>got her key card replaced</b>.</em> So: person after <em>get</em>, use <em>to</em> + verb; thing after <em>get</em>, use V3.",
    "Some questions ask for the closest meaning. Think about who persuaded whom, and who did the action. <em>Get</em> means persuade. <em>Let</em> means give permission, which is different. If the people change places, the meaning changes too. <em>Fern got her grandma to download it</em> is different from <em>Her grandma got Fern to download it</em>."
   ],
   "examples": [
    {
     "s": "Fern <b>got her grandma to download</b> a ride app at last.",
     "g": "get + person + to + verb: Fern persuaded her."
    },
    {
     "s": "The manager will <b>have a porter bring</b> your bags down.",
     "g": "have + person + base verb: an instruction to staff."
    },
    {
     "s": "The guard <b>let us park</b> near the gate.",
     "g": "let + person + base verb: permission, no to."
    },
    {
     "s": "Nobody can <b>make my little cousin eat</b> vegetables.",
     "g": "make + person + base verb, even after a modal."
    },
    {
     "s": "She <b>got her key card replaced</b> at reception.",
     "g": "get + thing + V3: a service."
    }
   ]
  },
  "B2": {
   "key": "<strong>get + person + to-infinitive</strong> means persuade or arrange for someone to act; the <em>to</em> never drops, while <em>have, make</em> and <em>let</em> + person never take it.",
   "body": [
    "<em>Fern <b>got her grandma to download</b> a ride app</em>: <em>get</em> + person + <em>to</em> + verb says the subject persuaded or arranged for a named person to act, often with some effort. Hotels use it for arrangements too: <em>Last year the resort got a local artist to teach the guests batik</em>. The <em>to</em> is obligatory.",
    "<em>Have</em> + person + bare infinitive is the instruction pattern of service English: <em>The manager will have a porter bring your bags down</em>. Keep the base verb; a V3 reverses the roles, so <em>She had the porter paid</em> means somebody paid the porter, not that the porter did anything.",
    "<em>Let</em> and <em>make</em> also take person + bare infinitive, in any tense or after a modal: <em>The guard <b>let us park</b> near the gate</em>; <em>Nobody can make my little cousin eat vegetables</em>. In error-spotting items, the classic mistake is an extra <em>to</em> after <em>let, have</em> or active <em>make</em> + person: <s>let us to park</s>, <s>had the driver to wait</s>.",
    "With a thing as object, <em>get</em> reverts to V3: <em>She <b>got her key card replaced</b> at reception</em>. Person, then <em>to</em> + verb; thing, then V3.",
    "In meaning items, separate the verbs by sense — <em>get</em> means persuade, <em>let</em> means permit, <em>make</em> means force, <em>have</em> means instruct — and check who acts on whom. <em>Fern got her grandma to download it</em> and <em>Her grandma got Fern to download it</em> describe opposite situations."
   ],
   "examples": [
    {
     "s": "Fern <b>got her grandma to download</b> a ride app at last.",
     "g": "Persuasion: get + person + to."
    },
    {
     "s": "The manager will <b>have a porter bring</b> your bags down.",
     "g": "Instruction: have + person + bare infinitive."
    },
    {
     "s": "The guard <b>let us park</b> near the gate.",
     "g": "Permission: no to after let + person."
    },
    {
     "s": "Nobody can <b>make my little cousin eat</b> vegetables.",
     "g": "Active make: bare infinitive after a modal too."
    },
    {
     "s": "She <b>got her key card replaced</b> at reception.",
     "g": "Thing as object: V3."
    }
   ]
  },
  "C1": {
   "key": "<strong>get + person + to-infinitive</strong> expresses persuasion or arrangement and always keeps <em>to</em>; it contrasts in form with <em>have, make</em> and <em>let</em>, which take the bare infinitive.",
   "body": [
    "<em>Fern <b>got her grandma to download</b> a ride app</em> implies that some persuasion was needed. The pattern also covers arranging somebody else's action, as in hotel copy: <em>Last year the resort got a local artist to teach the guests batik</em>. Omitting <em>to</em> (<s>got her grandma try</s>) is the most frequent error in this family.",
    "Causative <em>have</em> with a person is the instruction pattern, typical of staff speaking on behalf of an organisation: <em>The manager will have a porter bring your bags down</em>. Its complement must be a bare infinitive. A V3 here produces a grammatical sentence with the opposite meaning: <em>She had the porter paid</em> makes the porter the one acted upon.",
    "<em>Let</em> (permission) and active <em>make</em> (compulsion) share the bare infinitive, whatever precedes them: <em>The guard <b>let us park</b> near the gate</em>; <em>Nobody can make my little cousin eat vegetables</em>. In error identification, a <em>to</em> inserted after <em>let, have</em> or active <em>make</em> + person is the segment to correct — the governing verb itself is not the error.",
    "With an inanimate object, <em>get</em> switches to the V3 of the service causative: <em>She <b>got her key card replaced</b></em>. Animate doer, <em>to</em>-infinitive; thing acted on, V3.",
    "Paraphrase items turn on lexical meaning and roles: <em>get</em> entails persuasion, <em>let</em> mere permission, <em>make</em> compulsion. Swapping subject and object (<em>Her grandma got Fern to download it</em>) or the verb's sense yields a different proposition, even when the vocabulary overlaps."
   ],
   "examples": [
    {
     "s": "Fern <b>got her grandma to download</b> a ride app at last.",
     "g": "Persuasion implied; to obligatory."
    },
    {
     "s": "The manager will <b>have a porter bring</b> your bags down.",
     "g": "Staff instruction; bare infinitive."
    },
    {
     "s": "The guard <b>let us park</b> near the gate.",
     "g": "Permission; bare infinitive."
    },
    {
     "s": "Nobody can <b>make my little cousin eat</b> vegetables.",
     "g": "Compulsion; bare infinitive after a modal too."
    },
    {
     "s": "She <b>got her key card replaced</b> at reception.",
     "g": "Inanimate object: V3."
    }
   ]
  }
 },
 "u6g2s3": {
  "B1": {
   "key": "<strong>make + person + base verb</strong> becomes <strong>be made to</strong> in the passive; <em>let</em> has no passive, so use <strong>be allowed to</strong>.",
   "body": [
    "<em>Make</em> + person + base verb means <strong>force</strong> somebody: <em>The librarian <b>made us switch off</b> our phones.</em> There is no <em>to</em>. Only three common verbs work like this: <em>make, have</em> and <em>let</em>. Almost every other verb needs <em>to</em>, even when it means the same as <em>make</em>: <em>The rain forced us to stay inside.</em>",
    "In the <strong>passive</strong> (be + V3, the past participle), <em>make</em> takes <em>to</em>: <em>We <b>were made to switch off</b> our phones.</em> Never write <s>were made switch off</s>. <em>Let</em> + person + verb has no passive. Use <em>be allowed to</em>: <em>We <b>were allowed to use</b> the gym.</em>",
    "<em>Have</em> + person + base verb gives an instruction: <em>The manager had the driver wait at the gate.</em> The driver did the waiting. <em>Have</em> + person + V3 (the past participle) changes the meaning. <em>She had the driver paid</em> means someone paid the driver. <em>Have</em> + person + <em>-ing</em> is different again. It means you <strong>cause</strong> people to be doing something for a while: <em>The magician <b>had the children screaming</b> with joy.</em> So after <em>have</em> + person, choose the form by meaning. <em>To</em> is never possible.",
    "Choose the verb by meaning too. <em>Get</em> + person + <em>to</em> means persuade. It often shows effort: you ask again and again until the person says yes. <em>Nan <b>got her sister to lend</b> her a raincoat.</em> <em>Make</em> means force. <em>Let</em> means give permission, and only someone in charge can give it, like a parent, a teacher or a manager.",
    "In meaning questions, find two people: who gave the instruction, and who did the job. <em>The coach had the team captain collect the shirts</em> means the coach told the captain, and the captain collected them. If the two people swap places, the meaning changes. If someone is forced, it changes too. <em>Have</em> + person + verb is a normal instruction, not force.",
    "In a short dialogue, read the next line before you choose. The reply in the gap must make sense with it. What does the next speaker agree to, wait for or answer? Check the time too. If the next line is about now or soon, a reply about the past does not fit."
   ],
   "examples": [
    {
     "s": "The librarian <b>made us switch off</b> our phones.",
     "g": "Active make: force, with no to."
    },
    {
     "s": "We <b>were made to switch off</b> our phones.",
     "g": "Passive make: be made to + verb."
    },
    {
     "s": "We <b>were allowed to use</b> the gym after nine.",
     "g": "No passive of let, so be allowed to."
    },
    {
     "s": "The magician <b>had the children screaming</b> with joy.",
     "g": "have + person + -ing: caused them to be doing it."
    },
    {
     "s": "The manager <b>had the driver wait</b> at the gate.",
     "g": "have + person + base verb: the driver waits."
    }
   ]
  },
  "B2": {
   "key": "Active <strong>make + person + bare verb</strong> becomes <strong>be made to + verb</strong>; <em>let</em> has no passive, so the passive idea is <strong>be allowed to</strong>.",
   "body": [
    "<em>The librarian <b>made us switch off</b> our phones</em>: <em>make</em> + person + bare infinitive expresses force. Its near-synonyms behave differently: <em>force</em>, <em>order</em> and almost every other verb need <em>to</em> (<em>The rain forced us to stay inside</em>). Only <em>make</em>, <em>have</em> and <em>let</em> take person + bare verb.",
    "Turn it round and the <em>to</em> appears: <em>We <b>were made to switch off</b> our phones</em>, never <s>were made switch off</s>. <em>Let</em> + person + verb has no passive at all; use <em>be allowed to</em>: <em>We <b>were allowed to use</b> the gym after nine</em>.",
    "<em>Have</em> + person has three complements with three meanings. Bare infinitive: an instruction, the person acts (<em>The manager had the driver wait at the gate</em>). V3: the person is acted on (<em>She had the driver paid</em>). <em>-ing</em>: the subject causes people to be doing something over a period (<em>The magician <b>had the children screaming</b> with joy</em>). <em>To</em> is never possible.",
    "Meaning narrows the choice further. <em>Get</em> + person + <em>to</em> means persuade, often after some effort: <em>Nan got her sister to lend her a raincoat</em>. <em>Make</em> implies force; <em>let</em> means permission, which only someone with authority over the other person can give.",
    "In paraphrase items, identify who instructed and who acted. <em>The coach had the team captain collect the shirts</em> means the coach gave the instruction and the captain carried it out; swapping the roles, or adding force, changes the meaning.",
    "In dialogue completion, the following line is the key: the gap must make sense as the turn before it, in meaning and in time. Check what the next speaker agrees to, waits for or answers."
   ],
   "examples": [
    {
     "s": "The librarian <b>made us switch off</b> our phones.",
     "g": "make + person + bare infinitive: force."
    },
    {
     "s": "We <b>were made to switch off</b> our phones.",
     "g": "Passive make adds to."
    },
    {
     "s": "We <b>were allowed to use</b> the gym after nine.",
     "g": "be allowed to replaces a passive of let."
    },
    {
     "s": "The magician <b>had the children screaming</b> with joy.",
     "g": "have + person + -ing: caused an ongoing reaction."
    },
    {
     "s": "The manager <b>had the driver wait</b> at the gate.",
     "g": "Bare infinitive: the driver acts."
    }
   ]
  },
  "C1": {
   "key": "<strong>make</strong> takes a bare infinitive in the active and <strong>be made to</strong> in the passive; <em>let</em> has no passive and borrows <strong>be allowed to</strong>; <em>have</em> + person varies its complement with meaning.",
   "body": [
    "<em>The librarian <b>made us switch off</b> our phones</em> — <em>make</em> is the only verb of compulsion with a bare infinitive; <em>force, compel, oblige, order</em>, and the softer verbs of request and persuasion, take <em>to</em>. Apart from <em>have</em>, <em>let</em> and perception verbs, a gap followed by object + bare verb excludes every other verb on form alone.",
    "The passive restores <em>to</em>: <em>We <b>were made to switch off</b> our phones</em> (not <s>were made switch off</s>). <em>Let</em> + object + verb has no passive, so <em>be allowed to</em> fills the gap: <em>We <b>were allowed to use</b> the gym after nine</em>. In reviews these carry the complaint or the praise.",
    "<em>Have</em> + person takes three complements, each with its own meaning: a bare infinitive for an instruction in which the person acts (<em>The manager had the driver wait at the gate</em>); a V3 in which the person is acted upon (<em>She had the driver paid</em>), a reversal often used as a trap; and <em>-ing</em> for causing people to be in an ongoing state or activity (<em>The magician <b>had the children screaming</b> with joy</em>). The <em>to</em>-infinitive is never available after <em>have</em> + object.",
    "Pragmatics settles the remaining options. <em>Get</em> + object + <em>to</em> implies persuasion, typically after some effort (<em>Nan got her sister to lend her a raincoat</em>); <em>make</em> implies coercion; <em>let</em> presupposes authority over the other person, so it cannot describe someone who has no power over the doer.",
    "Paraphrase items test role assignment: in <em>The coach had the team captain collect the shirts</em>, the subject instructs and the object acts, with no implication of coercion. Reversing the arguments or recasting it as compulsion is not equivalent. In dialogue completion, the turn that follows constrains the gap: the line you choose must be one to which the next speaker's words are a natural response, in meaning and in time."
   ],
   "examples": [
    {
     "s": "The librarian <b>made us switch off</b> our phones.",
     "g": "The one compulsion verb with a bare infinitive."
    },
    {
     "s": "We <b>were made to switch off</b> our phones.",
     "g": "Passive restores to."
    },
    {
     "s": "We <b>were allowed to use</b> the gym after nine.",
     "g": "Suppletive passive for let."
    },
    {
     "s": "The magician <b>had the children screaming</b> with joy.",
     "g": "have + object + -ing: induced ongoing activity."
    },
    {
     "s": "She <b>had the driver paid</b> before she left.",
     "g": "have + person + V3: the driver is acted upon."
    }
   ]
  }
 },
 "u6g3s1": {
  "B1": {
   "key": "<strong>allow, require, persuade, encourage</strong> and <strong>enable</strong> take person + <em>to</em> + verb; <strong>ban, stop</strong> and <strong>prevent</strong> take person + <em>from</em> + verb-ing.",
   "body": [
    "Many verbs take a person and then <em>to</em> + verb. Learn this group: <em>allow, permit, enable</em> (make it possible), <em>require</em> (make it a rule), <em>ask, advise, persuade, encourage, expect, remind</em>. <em>The school <b>requires students to wear</b> a name badge.</em> <em>Free Wi-Fi <b>enables guests to work</b> from their rooms.</em>",
    "A second group means the opposite: stop somebody doing something. These verbs take person + <em>from</em> + verb-ing: <em>ban, stop, prevent, discourage, prohibit</em>. <em>The pool <b>bans swimmers from diving</b>.</em> Notice the pairs. <em>Encourage</em> takes <em>to</em>; <em>discourage</em> takes <em>from</em>. <em>Allow</em> takes <em>to</em>; <em>ban</em> takes <em>from</em>.",
    "So in a gap before a person, look at what comes after the person. Is it <em>to</em> + verb? Choose a verb from the first group. Is it <em>from</em> + verb-ing? Choose from the second group. Then check the meaning: is it a rule, a permission or a ban?",
    "Both groups keep their pattern in the <strong>passive</strong> (be + V3, the past participle): <em>Students <b>are required to wear</b> a badge.</em> <em>Swimmers <b>are banned from diving</b>.</em> Hotel notices use these a lot.",
    "<em>Want</em> is special. It has two patterns. If the object does the action, use <em>to</em> + verb: <em>I want my sister to come.</em> Sometimes the object receives the action (somebody else does the job to it). Then use the V3: <em>The chef <b>wants the vegetables chopped</b> by six.</em> You can also say <em>wants the vegetables to be chopped</em>. But <em>to</em> + verb alone makes the vegetables the doer, and vegetables cannot chop. For a job like this, do not use the base verb or <em>-ing</em> after the object."
   ],
   "examples": [
    {
     "s": "The school <b>requires students to wear</b> a name badge.",
     "g": "require + person + to + verb: a rule."
    },
    {
     "s": "The pool <b>bans swimmers from diving</b> at the shallow end.",
     "g": "ban + person + from + verb-ing."
    },
    {
     "s": "Mint's mother <b>encouraged her to enter</b> the speech contest.",
     "g": "encourage + person + to; discourage would take from."
    },
    {
     "s": "Students <b>are required to wear</b> a name badge.",
     "g": "Passive: the to stays."
    },
    {
     "s": "The chef <b>wants the vegetables chopped</b> by six.",
     "g": "want + thing + V3: someone else does the job."
    }
   ]
  },
  "B2": {
   "key": "Verbs of permission, obligation and persuasion take object + <strong>to</strong>-infinitive; verbs of prevention take object + <strong>from</strong> + -ing, and both keep the pattern in the passive.",
   "body": [
    "One family takes object + <em>to</em>-infinitive: <em>allow, permit, enable, require, ask, advise, persuade, encourage, expect, remind, force</em>. <em>The school <b>requires students to wear</b> a name badge</em>; <em>free Wi-Fi <b>enables guests to work</b> from their rooms</em>.",
    "The other family — <em>ban, prevent, stop, discourage, prohibit</em> — takes object + <em>from</em> + -ing: <em>The pool <b>bans swimmers from diving</b></em>. Several pairs are opposites, so meaning and form go together: <em>encourage to</em> versus <em>discourage from</em>, <em>allow to</em> versus <em>ban from</em>.",
    "In a gap before an object, therefore, read the complement first: <em>to</em> + verb means the first family, <em>from</em> + -ing the second. Then check the meaning against the context — a rule, a permission, a ban.",
    "The pattern survives in the passive, which is the shape of etiquette notices and dress codes: <em>Students <b>are required to wear</b> a badge</em>; <em>swimmers <b>are banned from diving</b></em>.",
    "<em>Want</em> takes object + <em>to</em>-infinitive when the object is the doer (<em>I want my sister to come</em>), but object + V3, or object + <em>to be</em> + V3, when the object receives the job (<em>The chef <b>wants the vegetables chopped</b> by six</em>). A plain <em>to</em>-infinitive there would make the vegetables the choppers, and a bare verb or <em>-ing</em> after the object does not express a job done to it."
   ],
   "examples": [
    {
     "s": "The school <b>requires students to wear</b> a name badge.",
     "g": "Obligation: object + to-infinitive."
    },
    {
     "s": "The pool <b>bans swimmers from diving</b> at the shallow end.",
     "g": "Prevention: object + from + -ing."
    },
    {
     "s": "Mint's mother <b>encouraged her to enter</b> the speech contest.",
     "g": "encourage to, opposite discourage from."
    },
    {
     "s": "Students <b>are required to wear</b> a name badge.",
     "g": "Passive keeps to."
    },
    {
     "s": "The chef <b>wants the vegetables chopped</b> by six.",
     "g": "want + object + V3: object receives the job."
    }
   ]
  },
  "C1": {
   "key": "Permission, enablement, obligation and persuasion verbs take object + <strong>to</strong>-infinitive; prevention verbs take object + <strong>from</strong> + gerund — learn each verb with its complement.",
   "body": [
    "The <em>to</em>-infinitive family is broad: <em>allow, permit, enable, require, ask, advise, persuade, encourage, expect, remind, force, oblige</em>. The infinitive points forward to an action the object is made able, obliged or inclined to perform: <em>The school <b>requires students to wear</b> a name badge</em>; <em>free Wi-Fi <b>enables guests to work</b> from their rooms</em>.",
    "The prevention family — <em>ban, bar, prevent, stop, discourage, prohibit, keep</em> — takes object + <em>from</em> + gerund, the preposition encoding separation from the action: <em>The pool <b>bans swimmers from diving</b></em>. Antonymous pairs split across the two families (<em>encourage to</em> against <em>discourage from</em>, <em>allow to</em> against <em>ban from</em>), so a text-completion gap before an object is as much a vocabulary question as a grammar one.",
    "Read the complement before choosing the verb: <em>to</em> + verb rules out the prevention verbs; <em>from</em> + -ing rules out the rest. Context then selects among the survivors.",
    "Both patterns passivise intact, which is why notices are full of them: <em>Students <b>are required to wear</b> a badge</em>; <em>swimmers <b>are banned from diving</b></em>.",
    "<em>Want</em> distinguishes the role of its object: <em>to</em>-infinitive when the object is the agent (<em>I want my sister to come</em>), V3 (or <em>to be</em> + V3) when it is the patient (<em>The chef <b>wants the vegetables chopped</b> by six</em>), a cousin of the causative. A bare infinitive after the object is ungrammatical. <em>Want</em> + object + <em>-ing</em> does exist (<em>I don't want you getting lost</em>), but it describes an ongoing activity of the object, never a job done to it; <em>wants the floor cleaning</em> is northern British dialect, not standard."
   ],
   "examples": [
    {
     "s": "Free Wi-Fi <b>enables guests to work</b> from their rooms.",
     "g": "Enablement: object + to-infinitive."
    },
    {
     "s": "The pool <b>bans swimmers from diving</b> at the shallow end.",
     "g": "Prevention: object + from + gerund."
    },
    {
     "s": "Mint's mother <b>encouraged her to enter</b> the speech contest.",
     "g": "Antonym discourage would need from."
    },
    {
     "s": "Students <b>are required to wear</b> a name badge.",
     "g": "Passive of the to-family."
    },
    {
     "s": "The chef <b>wants the vegetables chopped</b> by six.",
     "g": "want + patient object + V3."
    }
   ]
  }
 },
 "u6g3s2": {
  "B1": {
   "key": "<strong>ban</strong> + person + <strong>from</strong> + verb-ing; <strong>need + verb-ing</strong> means <em>need to be</em> + V3; and some verbs, like <em>suggest, allow</em> and <em>stop</em>, have their own patterns.",
   "body": [
    "<em>Ban, prevent, stop, discourage</em> and <em>prohibit</em> take an object + <em>from</em> + verb-ing. The object (the person or thing) goes straight after the verb, before <em>from</em>: <em>Our school <b>bans students from using</b> phones in class.</em> With <em>ban</em>, you must always use <em>from</em>. Never use <em>to</em> + verb with these verbs.",
    "<em>Allow</em> has two patterns. With a person: <em>allow</em> + person + <em>to</em> + verb. <em>The library allows students to borrow five books.</em> With no person: <em>allow</em> + verb-ing. <em>The hotel allows <b>swimming</b> in the pool only until eight.</em> <em>Permit</em> works the same way.",
    "<em>Suggest</em> takes verb-ing or a <em>that</em> clause: <em>Mint <b>suggested taking</b> the boat.</em> <em>Mint suggested that we take the boat.</em> Do not write <s>suggested to take</s> or <s>suggested us to take</s>.",
    "<em>Stop</em> has two meanings. <em>Stop</em> + verb-ing means you finish or give up an activity: <em>We stopped talking.</em> <em>Stop</em> + <em>to</em> + verb tells you the purpose (why you stopped): <em>We <b>stopped to take</b> photos of the sunset.</em> We stopped walking in order to take photos. <em>Stop</em> + person + <em>from</em> + verb-ing means prevent.",
    "<em>Need</em> + verb-ing has a passive meaning: <em>The curtains <b>need washing</b></em> means they <em>need to be washed</em> (V3 is the past participle). The curtains do not wash anything. Do not write <s>need washed</s> or <s>need wash</s>. <em>Need to wash</em> means the subject does the washing. So use it only for a person: <em>I need to wash my uniform.</em>",
    "Some verbs end in the <strong>preposition</strong> (a small linking word) <em>to</em>: <em>object to</em> (disagree with), <em>look forward to</em>, <em>be used to</em>. After this <em>to</em>, use verb-ing, not the base verb. If the subject receives the action, use <em>being</em> + V3: <em>My cousin objects to <b>being called</b> by her childhood nickname.</em>"
   ],
   "examples": [
    {
     "s": "Our school <b>bans students from using</b> phones in class.",
     "g": "ban + object + from + verb-ing, object straight after ban."
    },
    {
     "s": "The hotel <b>allows swimming</b> in the pool only until eight.",
     "g": "allow + verb-ing when no person is named."
    },
    {
     "s": "Mint <b>suggested taking</b> the boat instead of a taxi.",
     "g": "suggest + verb-ing, never suggest + person + to."
    },
    {
     "s": "We <b>stopped to take</b> photos of the sunset.",
     "g": "stop + to + verb: the purpose of stopping."
    },
    {
     "s": "The old curtains <b>need washing</b>.",
     "g": "need + verb-ing means need to be washed."
    }
   ]
  },
  "B2": {
   "key": "Prevention verbs take object + <strong>from</strong> + -ing; <strong>need + -ing</strong> has a passive meaning; <em>suggest, allow, stop</em> and <em>object to</em> each have patterns worth learning on their own.",
   "body": [
    "<em>Ban, prevent, stop, discourage, prohibit</em> take object + <em>from</em> + -ing, with the object straight after the verb: <em>Our school <b>bans students from using</b> phones in class</em>. <em>Ban</em> always needs <em>from</em>, and none of these verbs takes a <em>to</em>-infinitive or puts its object after the -ing. (With <em>prevent</em> and <em>stop</em>, British English sometimes drops <em>from</em>, but never with <em>ban</em>.)",
    "<em>Allow</em> and <em>permit</em> take person + <em>to</em>-infinitive, but -ing when no person is named: <em>The library allows students to borrow five books</em>; <em>The hotel <b>allows swimming</b> in the pool only until eight</em>. <s>allows to swim</s> is wrong.",
    "<em>Suggest</em> takes -ing or a <em>that</em>-clause, never a <em>to</em>-infinitive or person + <em>to</em>: <em>Mint <b>suggested taking</b> the boat</em>, <em>Mint suggested (that) we take the boat</em> — not <s>suggested us to take</s>.",
    "<em>Stop</em> changes meaning with its complement: <em>stop</em> + -ing is to give up or end an activity; <em>stop</em> + <em>to</em>-infinitive gives the purpose of stopping (<em>We <b>stopped to take</b> photos of the sunset</em>); <em>stop</em> + person + <em>from</em> + -ing means prevent.",
    "<em>Need</em> + -ing is a passive in disguise: <em>The curtains <b>need washing</b></em> means <em>need to be washed</em>. <em>Need washed</em> and <em>need wash</em> are not standard English, and <em>need to wash</em> makes the subject the doer, which only works for a person.",
    "When <em>to</em> is a preposition — <em>object to, look forward to, be used to</em> — a gerund follows. If the subject receives the action, use the passive gerund <em>being</em> + V3: <em>My cousin objects to <b>being called</b> by her childhood nickname</em>."
   ],
   "examples": [
    {
     "s": "Our school <b>bans students from using</b> phones in class.",
     "g": "ban + object + from + -ing."
    },
    {
     "s": "The hotel <b>allows swimming</b> in the pool only until eight.",
     "g": "allow + -ing with no person."
    },
    {
     "s": "Mint <b>suggested taking</b> the boat instead of a taxi.",
     "g": "suggest + -ing."
    },
    {
     "s": "We <b>stopped to take</b> photos of the sunset.",
     "g": "stop + to-infinitive: purpose."
    },
    {
     "s": "My cousin objects to <b>being called</b> by her childhood nickname.",
     "g": "Preposition to + passive gerund."
    }
   ]
  },
  "C1": {
   "key": "Prevention verbs take object + <strong>from</strong> + gerund; <strong>need + -ing</strong> is passive in meaning; and <em>suggest, allow, stop</em> and prepositional <em>to</em> each select their own complement.",
   "body": [
    "<em>Ban, bar, prevent, stop, discourage, prohibit</em> take object + <em>from</em> + gerund, with the object directly after the verb: <em>Our school <b>bans students from using</b> phones in class</em>. <em>Prevent</em> and <em>stop</em> can drop <em>from</em> in British English, but <em>ban</em>, <em>discourage</em> and <em>prohibit</em> cannot, and neither family accepts a <em>to</em>-infinitive or an object placed after the gerund.",
    "<em>Allow, permit</em> (and <em>advise</em>) alternate: object + <em>to</em>-infinitive when the person is named, a bare gerund when it is not — <em>The hotel <b>allows swimming</b> in the pool only until eight</em> versus <em>allows students to borrow five books</em>. <s>allows to swim</s> is the hybrid error.",
    "<em>Suggest</em> (like <em>recommend</em>) takes a gerund or a <em>that</em>-clause, often with the subjunctive: <em>Mint <b>suggested taking</b> the boat</em>; <em>suggested that we take</em>. <s>suggested us to take</s> borrows the pattern of <em>advise</em>.",
    "<em>Stop</em> is one of the verbs whose complement changes the meaning: <em>stop</em> + gerund ends the activity; <em>stop</em> + <em>to</em>-infinitive is an adjunct of purpose (<em>We <b>stopped to take</b> photos</em> — we stopped walking in order to photograph); <em>stop</em> + object + <em>from</em> + gerund means prevent.",
    "<em>Need</em> + gerund carries passive meaning: <em>The curtains <b>need washing</b></em> equals <em>need to be washed</em>. <em>Need washed</em> is regional, not standard, and a bare <em>need wash</em> is wrong; <em>need to wash</em> assigns agency to the subject.",
    "Where <em>to</em> is a preposition — <em>object to, look forward to, be used to, be committed to</em> — the complement is a gerund, and a passive gerund (<em>being</em> + V3) when the subject undergoes the action: <em>My cousin objects to <b>being called</b> by her childhood nickname</em>."
   ],
   "examples": [
    {
     "s": "Our school <b>bans students from using</b> phones in class.",
     "g": "ban never drops from; object precedes from."
    },
    {
     "s": "The hotel <b>allows swimming</b> in the pool only until eight.",
     "g": "No named person: allow + gerund."
    },
    {
     "s": "Mint <b>suggested taking</b> the boat instead of a taxi.",
     "g": "suggest + gerund, not object + to."
    },
    {
     "s": "The old curtains <b>need washing</b>.",
     "g": "Passive meaning: need to be washed."
    },
    {
     "s": "My cousin objects to <b>being called</b> by her childhood nickname.",
     "g": "Prepositional to + passive gerund."
    }
   ]
  }
 },
 "u6g3s3": {
  "B1": {
   "key": "The <strong>tone</strong> of a review is the writer's feeling; find the signal words, then choose the tone word.",
   "body": [
    "The <strong>tone</strong> (the writer's feeling or attitude) is not written as a word. You find it in the details. Use three questions. First: does the writer give good points, bad points, or both? Second: how strong are the feelings? Third: does the writer mean the words, or the opposite?",
    "Only bad points: the writer is <strong>critical</strong> (finds faults). Very angry: <strong>furious</strong>. Only good points: <strong>enthusiastic</strong> (excited and keen), <strong>delighted</strong> (very pleased), <strong>admiring</strong> (shows respect and praise) or <strong>appreciative</strong> (grateful, says thank you). Strong good points and bad points, and the writer cannot decide: <strong>ambivalent</strong> (mixed feelings). A list of faults with no praise is not ambivalent.",
    "Almost no feeling: <strong>indifferent</strong> (doesn't care). Signals are words like <em>it was okay</em>, <em>whatever</em> or <em>it doesn't matter to me</em>. Ambivalent and indifferent are different. An ambivalent writer has strong mixed feelings. An indifferent writer hardly cares at all.",
    "<strong>Skeptical</strong> (British spelling: sceptical) means the writer does not believe a claim, for example an advert's promise. Look for these signals. The claim is in quotation marks. The writer gives facts that show it is not true, or says she doubts it.",
    "<strong>Sarcastic</strong> means the writer says the opposite of what she means, to make fun of something. Look for big praise words about something clearly bad: <em>Wonderful! The air conditioning broke the moment we arrived.</em> Read literally, it sounds admiring. But nobody enjoys that, so it is sarcastic.",
    "Two more words. <strong>Nostalgic</strong> means warm feelings about the past: <em>used to</em>, <em>back when I was a child</em>, <em>just like years ago</em>. If there are no memories of the past, it is not nostalgic. <strong>Sympathetic</strong> means the writer shows she understands somebody else's problem: <em>The staff were clearly exhausted, poor things.</em>"
   ],
   "examples": [
    {
     "s": "The noodle shop is <b>just as it was</b> when Grandma took me there as a child.",
     "g": "Nostalgic: warm memories of the past."
    },
    {
     "s": "The brochure says ‘<b>five-star views</b>’. From our window we saw a wall.",
     "g": "Skeptical: the writer doubts the claim and gives evidence."
    },
    {
     "s": "<b>Fantastic</b>: only one towel for four people. What luxury.",
     "g": "Sarcastic: praise words for something clearly bad."
    },
    {
     "s": "The pool was beautiful, but the rooms smelled awful. <b>Would I go back? I really don't know.</b>",
     "g": "Ambivalent: strong good and bad feelings, no decision."
    },
    {
     "s": "Honestly, the hotel could have been anywhere. <b>It didn't matter to me</b> either way.",
     "g": "Indifferent: the writer hardly cares."
    }
   ]
  },
  "B2": {
   "key": "Tone is read from signals, not stated: decide whether the writer is positive, negative or both, how strongly she feels, and whether she means her words.",
   "body": [
    "Four reviews can agree on every fact and still differ in tone. Ask three questions: Are there good points, bad points, or both? How strong is the feeling? Does the writer mean her words literally?",
    "Negative only: <strong>critical</strong> (pointing out faults, often a list of them) or, more strongly, <strong>furious</strong>. Positive only: <strong>enthusiastic</strong> (excited, keen), <strong>delighted</strong> (very pleased), <strong>admiring</strong> (full of respect and praise) or <strong>appreciative</strong> (grateful). Both, strongly, with no decision: <strong>ambivalent</strong>. A review with no praise at all cannot be ambivalent.",
    "<strong>Indifferent</strong> is the absence of feeling: <em>it was okay</em>, <em>it doesn't matter to me</em>, a shrug rather than an opinion. Do not confuse it with ambivalent, which means strong feelings pulling in two directions.",
    "<strong>Skeptical</strong> (British <em>sceptical</em>) means doubting a claim. Typical signals are quotation marks around the claim, a phrase of doubt, and a fact that contradicts the promise.",
    "<strong>Sarcastic</strong> means saying the opposite of what you mean in order to mock. The signal is praise that is too strong for something obviously bad: <em>Wonderful! The air conditioning broke the moment we arrived.</em> Read literally it sounds admiring; in context it is a complaint.",
    "<strong>Nostalgic</strong> needs memories of the past (<em>used to</em>, <em>when I was a child</em>, <em>just like years ago</em>); without them, rule it out. <strong>Sympathetic</strong> means showing understanding of someone else's difficulty."
   ],
   "examples": [
    {
     "s": "The noodle shop is <b>just as it was</b> when Grandma took me there as a child.",
     "g": "Nostalgic: warm look back."
    },
    {
     "s": "The brochure says ‘<b>five-star views</b>’. From our window we saw a wall.",
     "g": "Skeptical: claim quoted, then contradicted."
    },
    {
     "s": "<b>Fantastic</b>: only one towel for four people. What luxury.",
     "g": "Sarcastic: exaggerated praise for a fault."
    },
    {
     "s": "The pool was beautiful, but the rooms smelled awful. <b>Would I go back? I really don't know.</b>",
     "g": "Ambivalent: strong mixed feelings."
    },
    {
     "s": "Honestly, the hotel could have been anywhere. <b>It didn't matter to me</b> either way.",
     "g": "Indifferent: no real feeling."
    }
   ]
  },
  "C1": {
   "key": "Tone is inferred, not stated: identify the evaluation, its intensity and whether it is meant literally, then match the word that fits all three.",
   "body": [
    "Reviews of one hotel can agree on every fact and diverge entirely in attitude. Three variables separate the tone words: the direction of the evaluation (positive, negative, both), its intensity, and whether it is sincere or ironic.",
    "Negative and sincere: <strong>critical</strong> (an itemised case against something) or, at high intensity, <strong>furious</strong>. Positive and sincere: <strong>enthusiastic</strong>, <strong>delighted</strong>, <strong>admiring</strong> (respect for quality or skill) or <strong>appreciative</strong> (gratitude). Both, strongly held and unresolved: <strong>ambivalent</strong> — a review that offers no praise cannot qualify, however long its list of faults.",
    "<strong>Indifferent</strong> is low intensity in every direction: the writer shrugs (<em>it was okay</em>, <em>it doesn't matter to me</em>). It is the commonest confusion with ambivalent, which requires strong feeling pulling two ways.",
    "<strong>Skeptical</strong> (British <em>sceptical</em>) targets a claim rather than an experience: the writer quotes a promise, signals doubt, and sets a contradicting fact beside it. <strong>Sarcastic</strong> is the ironic register: praise whose literal sense is incompatible with the situation (<em>Wonderful! The air conditioning broke the moment we arrived</em>). A literal reading would label it admiring; the mismatch is the signal.",
    "<strong>Nostalgic</strong> requires a backward look — <em>used to</em>, <em>once</em>, <em>just like years ago</em> — and is ruled out by its absence; <strong>sympathetic</strong> requires another person's difficulty to sympathise with. In the unit's writing task, a manager's reply stays <em>courteous</em> whichever tone the review takes, and the causatives of this unit often supply the reviewer's evidence."
   ],
   "examples": [
    {
     "s": "The noodle shop is <b>just as it was</b> when Grandma took me there as a child.",
     "g": "Nostalgic: affectionate retrospection."
    },
    {
     "s": "The brochure says ‘<b>five-star views</b>’. From our window we saw a wall.",
     "g": "Skeptical: claim quoted and refuted."
    },
    {
     "s": "<b>Fantastic</b>: only one towel for four people. What luxury.",
     "g": "Sarcastic: literal praise, intended censure."
    },
    {
     "s": "The pool was beautiful, but the rooms smelled awful. <b>Would I go back? I really don't know.</b>",
     "g": "Ambivalent: strong, unresolved mixed feelings."
    },
    {
     "s": "Honestly, the hotel could have been anywhere. <b>It didn't matter to me</b> either way.",
     "g": "Indifferent: minimal investment."
    }
   ]
  }
 },
 "u6c1s1": {
  "B1": {
   "key": "Before you choose a verb, ask who really did the action. If the subject did it, use the active. If the subject is a thing and the action was done to it, use <em>be</em> and V3.",
   "body": [
    "Every gap in this unit starts with one question: <strong>who really did it?</strong> There are three answers. One: the subject did the action. Use the <strong>active</strong>: <em>Mint <b>designed</b> the class banner</em>. Two: the subject is a thing, and the action was done to it. Use <em>be</em> and V3, the passive from Unit 5. Three: the subject is a person who <strong>arranged</strong> the job (asked or paid someone else). That is the new pattern in this unit.",
    "Look at the subject first. A thing can be a doer: <em>the heat <b>melted</b> the chocolate</em> is active. But often a thing is the one that <strong>receives</strong> the action. Nobody thinks the school clock mended itself. So we say <em>the school clock <b>was repaired</b> on Monday</em>. A thing can never arrange a job, though. Only a person can. So <s>the posters had them printed</s> is wrong.",
    "The time goes on <em>be</em>. The V3 stays the same. Finished past time, like <em>last week</em> or <em>in 2020</em>: <em>was</em> or <em>were</em> and V3. Every day: <em>is</em> or <em>are</em> and V3. Next month: <em>will be</em> and V3. Up to now, with <em>since</em> or <em>just</em>: <em>has been</em> or <em>have been</em> and V3. Do not drop <em>be</em>. <s>The old swings removed in 2020</s> is wrong. It says the swings did the removing. Write <em>The old swings <b>were removed</b> in 2020</em>.",
    "Some forms look close, but they are active. They say the subject did it. <em>Had removed</em> is the past perfect: the subject did it, earlier. <em>Were removing</em> means the subject was doing it. <em>Will have removed</em> means the subject will finish doing it. So all three are wrong when the thing received the action. For an earlier past with a thing, add <em>been</em>: <em>had been</em> and V3. When <em>by</em> names the doer, the subject did not do it: <em>the desks <b>had been moved</b> by the caretaker</em>.",
    "Sometimes the subject is a person, and she did the job herself. Then use the active. Read the whole sentence for clues. Is the job her skill? Does she love it? Does the sentence say <em>herself</em> (with no help)? These clues tell you <em>who</em>. The time words tell you the <em>tense</em>. <em>Always</em> or <em>every week</em> shows a habit. So use the present simple.",
    "One more check. <em>Be</em> and V3 says the subject received the action. <em>Have</em>, the thing and V3 says someone else did the work. Neither fits when she did the job herself, so keep the active."
   ],
   "examples": [
    {
     "s": "Mint <b>designed</b> the class banner herself.",
     "g": "Active: Mint did the work."
    },
    {
     "s": "The heat <b>melted</b> the chocolate in Fah’s bag.",
     "g": "A thing can be a doer: active."
    },
    {
     "s": "The school clock <b>was repaired</b> last Monday.",
     "g": "Here the thing received the action: <em>was</em> and V3."
    },
    {
     "s": "The desks <b>had been moved</b> by the caretaker before the exam.",
     "g": "Earlier past for a thing: <em>had been</em> and V3, with <em>by</em> and the doer."
    },
    {
     "s": "The school timetable <b>has been updated</b> since Monday.",
     "g": "Up to now, and a thing received it: <em>has been</em> and V3."
    }
   ]
  },
  "B2": {
   "key": "First decide who really did the action: a subject that did it takes the active, and a thing that had the action done to it takes <em>be</em> and V3.",
   "body": [
    "This unit adds a third choice to the two you met in Unit 5, so every gap starts with the same question: <strong>who really did it?</strong> If the subject performed the action, the verb is <strong>active</strong>: <em>Mint <b>designed</b> the class banner</em>. If the subject is a thing that received the action, use the Unit 5 passive, <em>be</em> and V3. If the subject is a person who <strong>arranged</strong> for someone else to do the job, use the new pattern of this unit.",
    "Things can be doers (<em>the heat <b>melted</b> the chocolate</em> is active), so never choose the passive just because the subject is a thing. Ask what the thing did in this sentence. If it received the action, use <em>be</em> and V3: <em>the school clock <b>was repaired</b> on Monday</em>. What a thing can never do is arrange a job, so the new pattern needs a person: <s>the posters had them printed</s> makes no sense.",
    "The tense is carried by <em>be</em>; the V3 stays fixed. Finished time (<em>last week, in 2020</em>) takes <em>was</em> or <em>were</em>; a routine takes <em>is</em> or <em>are</em>; the future takes <em>will be</em>; a period up to now (<em>since, just, so far</em>) takes <em>has been</em> or <em>have been</em>. Dropping <em>be</em> leaves a bare V3 that reads as an active past: <s>The old swings removed in 2020</s> says the swings did the removing.",
    "Several forms look close to the passive but are active, so they make the subject the doer: <em>had removed</em> (past perfect), <em>were removing</em> (past continuous) and <em>will have removed</em> (future perfect). They are wrong whenever the thing received the action. For an action finished before another past moment, the passive is <em>had been</em> and V3. A <em>by</em> phrase that names someone else as the doer also rules out every active form: <em>the desks <b>had been moved</b> by the caretaker</em>.",
    "When the subject is a person who did the job herself, keep the active and take the tense from the time words. The context shows who did it: a skill she has, or <em>herself</em> meaning without help. A present habit takes the present simple. Neither <em>be</em> and V3 (the subject received the action) nor the causative (someone else did the work) fits when she did it herself."
   ],
   "examples": [
    {
     "s": "Mint <b>designed</b> the class banner herself.",
     "g": "Active: the subject is the doer."
    },
    {
     "s": "The heat <b>melted</b> the chocolate in Fah’s bag.",
     "g": "A thing as the doer: still active."
    },
    {
     "s": "The school clock <b>was repaired</b> last Monday.",
     "g": "A thing receives the action: past simple passive."
    },
    {
     "s": "The desks <b>had been moved</b> by the caretaker before the exam.",
     "g": "Past perfect passive; the <em>by</em> phrase names the real doer."
    },
    {
     "s": "The school timetable <b>has been updated</b> since Monday.",
     "g": "Present perfect passive: <em>has been</em> and V3."
    }
   ]
  },
  "C1": {
   "key": "The opening question is always who performed the action: a subject that performs it takes the active, a subject that undergoes it takes <em>be</em> and V3, and only a person who arranged the work can take the causative.",
   "body": [
    "Unit 6 turns the Unit 5 contrast into a three-way choice, settled by one question: <strong>who really did it?</strong> A subject that performs the action takes the active (<em>Mint <b>designed</b> the banner</em>). A subject that undergoes the action takes <em>be</em> and V3. A person who <strong>commissioned</strong> the work (arranged, and usually paid for, someone else to do it) takes the causative, which this unit builds.",
    "Inanimacy is not the test: inanimate subjects are often agents (<em>the heat <b>melted</b> the chocolate</em>). The test is the role the subject plays in this clause. Where it undergoes the action, use <em>be</em> and V3: <em>the school clock <b>was repaired</b> on Monday</em>. What no inanimate subject can do is commission work, so the causative presupposes a human organiser and <s>the posters had them printed</s> is impossible on meaning.",
    "Tense and aspect sit on <em>be</em>; the participle never moves. A finished time adverbial takes <em>was</em> or <em>were</em>, a routine takes <em>is</em> or <em>are</em>, a plan takes <em>will be</em>, a period up to now takes <em>has been</em> or <em>have been</em>, and an action completed before a past reference point takes <em>had been</em>: <em>the desks <b>had been moved</b> by the caretaker</em>. Omitting <em>be</em> (<s>the old swings removed in 2020</s>) leaves an active past with an absurd agent.",
    "The near-misses are all active: <em>had removed</em> (past perfect), <em>were removing</em> (past progressive) and <em>will have removed</em> (future perfect) each make the subject the agent, so each fails when the subject undergoes the action. An explicit <em>by</em> phrase naming another doer confirms this and demands a passive form.",
    "When a person is the subject and the context shows she did the work unaided (a stated skill, a reflexive <em>herself</em>), the active is required, with the tense taken from the adverbials. A passive would make her the patient and a causative would assign the work to someone else, so both contradict the context."
   ],
   "examples": [
    {
     "s": "Mint <b>designed</b> the class banner herself.",
     "g": "Agentive subject: active."
    },
    {
     "s": "The heat <b>melted</b> the chocolate in Fah’s bag.",
     "g": "Inanimate agent: active."
    },
    {
     "s": "The school clock <b>was repaired</b> last Monday.",
     "g": "Inanimate patient: past simple passive."
    },
    {
     "s": "The desks <b>had been moved</b> by the caretaker before the exam.",
     "g": "Past perfect passive; the <em>by</em> phrase rules out the active past perfect."
    },
    {
     "s": "The school timetable <b>has been updated</b> since Monday.",
     "g": "Present perfect passive: a period up to now."
    }
   ]
  }
 },
 "u6c1s2": {
  "B1": {
   "key": "When a person arranged for someone else to do a job, use <em>have</em>, then the thing, then V3. <em>Get</em> works the same way and sounds more casual.",
   "body": [
    "Sometimes the subject is a person, but she did not do the job. She <strong>arranged</strong> it (she asked or paid someone). Fah took her drawings to the art shop. A man there put them in frames, and Fah paid. So we say: <em>Fah <b>had her drawings framed</b></em>. Fah is the subject, but the man did the work.",
    "The pattern has three slots, always in this order. First, <em>have</em>. Second, the thing. Third, the V3. The thing goes in the middle: <em>had <b>them</b> framed</em>, <em>have <b>the clock</b> repaired</em>. Do not move the thing to the end. <em>Had framed them</em> is a different tense, the past perfect. It means she did the job herself.",
    "The past perfect also needs a <strong>later past moment</strong>, like <em>before the exhibition opened</em>. The action happened before that moment. A plain finished time, like <em>in May</em>, has no later moment. Even if we can see the result now, use <em>had</em>, the thing and V3: <em>She had them framed in May.</em>",
    "The last slot is always V3 (the past participle). It is not the base form, it is not -ing, and there is no <em>to</em>. So the base form, the -ing form and <em>to</em> with a verb never go in this slot. One V3 can cover two things: <em>had her certificates and drawings framed</em>. Two V3s can share one thing: <em>had the poster printed and laminated</em>.",
    "The time goes on <em>have</em>. <em>Last month</em> is finished past, so use <em>had</em>, not <em>has</em> or <em>have</em>. To ask for a service, say <em>Could I have</em>, the thing and V3: <em>Could I <b>have these pages copied</b>, please?</em> <em>Get</em> means the same, but it is more <strong>informal</strong> (used with friends and in ads). <em>You can <b>get your plants repotted</b> at the plant shop</em>.",
    "We usually do not say who did the job. Add <em>by</em> and the person only when it is important: <em>Pim had her speech checked <b>by her old English teacher</b></em>."
   ],
   "examples": [
    {
     "s": "Fah <b>had her drawings framed</b> at the art shop.",
     "g": "A man at the shop did it. Fah arranged it."
    },
    {
     "s": "Could I <b>have these pages copied</b>, please?",
     "g": "Asking for a service: <em>have</em>, the thing, V3."
    },
    {
     "s": "You can <b>get your plants repotted</b> at the plant shop.",
     "g": "<em>Get</em>: same meaning, more informal. To repot a plant means to move it into a bigger pot."
    },
    {
     "s": "Mai <b>had the poster printed and laminated</b>.",
     "g": "Two jobs share one thing; both verbs are V3. Laminated means covered in thin plastic."
    },
    {
     "s": "Pim <b>had her speech checked</b> by her old English teacher.",
     "g": "<em>By</em> and the person, only because it matters."
    }
   ]
  },
  "B2": {
   "key": "When a person arranges for someone else to do a job on her thing, use <em>have</em>, the thing, then V3; <em>get</em> has the same meaning and is more informal.",
   "body": [
    "The subject of this pattern is a person who did not do the job but <strong>arranged</strong> it: she booked, asked or paid someone else. <em>Fah <b>had her drawings framed</b></em> tells us that someone at the art shop did the framing and Fah organised it. The focus is on the result, not on the worker.",
    "The order is fixed: <em>have</em>, then the thing, then V3. The thing sits in the middle, whether it is a noun or a pronoun: <em>had <b>them</b> framed</em>, <em>have <b>the clock</b> repaired</em>. If the V3 comes straight after <em>had</em> (<em>had framed them</em>), the sentence becomes a past perfect, and the subject did the job herself.",
    "The past perfect also needs a later past moment that the action came before (<em>before the exhibition opened</em>). A plain finished time such as <em>in May</em> gives it no such moment, even when the result is visible now, so it calls for the past simple causative: <em>she had them framed in May</em>.",
    "The final slot is always the past participle, because the thing receives the action. A base form, an -ing form or a <em>to</em> infinitive are all wrong in this slot. Two things can share one V3 (<em>her certificates and drawings framed</em>), and two V3s can share one thing (<em>the poster printed and laminated</em>); the second V3 confirms the form of the first.",
    "Tense goes on <em>have</em>: a finished past needs <em>had</em>, not <em>has</em> or <em>have</em>. Customers make requests (<em>Could I <b>have these pages copied</b>?</em>) and staff make offers (<em>We can have it done today</em>). <em>Get</em> fills the same slots more informally: <em>you can <b>get your plants repotted</b> in ten minutes</em>. Add <em>by</em> and the doer only when it is important: <em>she had her speech checked <b>by her old English teacher</b></em>."
   ],
   "examples": [
    {
     "s": "Fah <b>had her drawings framed</b> at the art shop.",
     "g": "Past: someone else did it; Fah arranged it."
    },
    {
     "s": "Could I <b>have these pages copied</b>, please?",
     "g": "A request for a service."
    },
    {
     "s": "You can <b>get your plants repotted</b> at the plant shop.",
     "g": "<em>Get</em>: informal, same slots."
    },
    {
     "s": "Mai <b>had the poster printed and laminated</b>.",
     "g": "Two participles sharing one thing."
    },
    {
     "s": "Pim <b>had her speech checked</b> by her old English teacher.",
     "g": "The doer is added because it is important."
    }
   ]
  },
  "C1": {
   "key": "<em>Have</em>, an object and a past participle presents a job that the subject commissioned and someone else carried out; <em>get</em> fills the same frame in a more informal register.",
   "body": [
    "In the causative, the subject is neither the doer nor the receiver of the action but its organiser. <em>Fah <b>had her drawings framed</b></em> foregrounds Fah and the outcome while leaving the framer in the background. The pattern is a close relative of the passive: in both, the grammatical subject is not the agent.",
    "The frame is rigid: <em>have</em>, then the object, then the participle. Pronoun or noun, the object stays in the middle (<em>had <b>them</b> framed</em>, <em>have <b>the clock</b> repaired</em>). Reversing the last two slots (<em>had framed them</em>) yields an active past perfect, which makes the subject the person who did the work.",
    "That past perfect also requires a past reference point for the action to precede (<em>before the exhibition opened</em>). A bare definite past adverbial such as <em>in May</em> supplies none, even where the result is visible now, so the past simple causative is needed: <em>she had them framed in May</em>.",
    "Because the object undergoes the action, the final slot must be a past participle; a bare infinitive, an -ing form or a <em>to</em> infinitive breaks the passive meaning. One participle may govern two objects (<em>her certificates and drawings framed</em>), or two participles may share one object (<em>printed and laminated</em>), the second confirming the form required for the first.",
    "All tense marking falls on <em>have</em>. The frame serves requests (<em>Could I <b>have these pages copied</b>?</em>) and offers (<em>We can have it done today</em>); <em>get</em> is interchangeable in meaning and more colloquial (<em>you can <b>get your plants repotted</b> while you wait</em>). The agent is normally omitted unless it is newsworthy: <em>she had her speech checked <b>by her old English teacher</b></em>."
   ],
   "examples": [
    {
     "s": "Fah <b>had her drawings framed</b> at the art shop.",
     "g": "Commissioned service; the worker stays in the background."
    },
    {
     "s": "Could I <b>have these pages copied</b>, please?",
     "g": "Request frame for a service."
    },
    {
     "s": "You can <b>get your plants repotted</b> at the plant shop.",
     "g": "<em>Get</em>: same frame, informal register."
    },
    {
     "s": "Mai <b>had the poster printed and laminated</b>.",
     "g": "Two coordinated participles, one object."
    },
    {
     "s": "Pim <b>had her speech checked</b> by her old English teacher.",
     "g": "Agent included because it is newsworthy."
    }
   ]
  }
 },
 "u6c1s3": {
  "B1": {
   "key": "The same pattern can also tell a bad story. <em>Have</em>, her thing and V3 can mean that someone or something did a bad thing to her thing.",
   "body": [
    "<em>Have</em>, the thing and V3 has a second meaning. It can describe a <strong>bad experience</strong> (something unwanted that happened to you). <em>Praew <b>had her jacket taken</b> from the changing room.</em> Praew did not arrange this! Someone took it, and Praew lost it. The slots are the same: <em>have</em>, the thing, V3.",
    "Who did the bad thing? Not the subject. It can be a person, an animal or the weather. Read the story for clues. Was she asleep, busy or somewhere else? Then she did not do it. Compare: <em>Praew <b>took</b> a jacket</em> means Praew was the taker. <em>Praew <b>had taken</b> a jacket</em> is the past perfect: she took it herself, earlier. Only <em>had her jacket taken</em> means it happened to her.",
    "The time goes on <em>have</em>. A story in the past: <em>had</em>. Up to now, with words like <em>since</em> or <em>this year</em>: <em>has had</em> or <em>have had</em>. <em>Several students <b>have had</b> their names spelt wrong on certificates this year.</em> Only <em>have</em> or <em>get</em> can start this pattern. No other verb works in that first slot.",
    "Why is <s>Praew was taken her jacket</s> wrong? <em>Be</em> and V3 after a person says the person <strong>herself</strong> received the action. <em>Praew was pushed</em> means somebody pushed Praew. So <em>the singers were pushed off the stage</em> means the singers fell off! After <em>be</em> and V3 there is no place for her thing. To put her thing in the sentence, use <em>have</em>, the thing and V3.",
    "If you want the thing as the subject, use the Unit 5 passive: <em>Praew’s jacket <b>was taken</b></em>. Both sentences are correct. They just start with a different subject. With the person first, the sentence is about her and her bad luck."
   ],
   "examples": [
    {
     "s": "Praew <b>had her jacket taken</b> from the changing room.",
     "g": "A bad experience: someone else took it."
    },
    {
     "s": "Bow <b>had her drawing torn</b> by her little cousin.",
     "g": "Her cousin did it. <em>By</em> names the doer."
    },
    {
     "s": "Several students <b>have had</b> their names spelt wrong on certificates this year.",
     "g": "<em>This year</em>, up to now: <em>have had</em>."
    },
    {
     "s": "Praew’s jacket <b>was taken</b>.",
     "g": "The thing as the subject: Unit 5 passive."
    },
    {
     "s": "Fah <b>had torn</b> the page out herself before the teacher saw it.",
     "g": "Past perfect: Fah did it herself, earlier."
    }
   ]
  },
  "B2": {
   "key": "The same frame, <em>have</em>, the thing and V3, also reports a bad experience: something unwanted was done to the subject’s thing by someone or something else.",
   "body": [
    "Not every use of this pattern is a service. It can also report a <strong>bad experience</strong>: <em>Praew <b>had her jacket taken</b> from the changing room</em> does not mean she arranged anything. Someone else took it, and the sentence is about Praew as the person who suffered. The form is identical; only the context decides the meaning.",
    "The doer is never the subject. It may be a stranger, an animal or the weather, and the story usually shows that the subject could not have done it (she was asleep, away or busy). Compare the active <em>Praew <b>took</b> a jacket</em> (she was the taker) and the past perfect <em>Praew <b>had taken</b> a jacket</em> (she took it herself, earlier). Only <em>had her jacket taken</em> puts her on the receiving end.",
    "Tense sits on <em>have</em>: <em>had</em> for a past story, <em>has had</em> or <em>have had</em> for experiences up to now, typically with <em>since</em>, <em>so far</em> or <em>this year</em>: <em>several students <b>have had</b> their names spelt wrong on certificates this year</em>. Only <em>have</em> or <em>get</em> can open the pattern; no other verb fits that slot.",
    "A form like <s>Praew was taken her jacket</s> fails because <em>be</em> and V3 with a person as subject says that the person herself received the action: <em>the singers <b>were pushed</b> off the stage</em> means the singers fell. With verbs like <em>take, break</em> or <em>tear</em>, that passive leaves no room for her thing after it. To include her thing, you need <em>have</em>, the thing and V3.",
    "If the thing should be the subject, use the Unit 5 passive instead: <em>Praew’s jacket <b>was taken</b></em>. Both versions are correct; they differ only in what the sentence is about, the person or the object."
   ],
   "examples": [
    {
     "s": "Praew <b>had her jacket taken</b> from the changing room.",
     "g": "Bad experience: the doer is someone else."
    },
    {
     "s": "Bow <b>had her drawing torn</b> by her little cousin.",
     "g": "The doer is named with <em>by</em>."
    },
    {
     "s": "Several students <b>have had</b> their names spelt wrong on certificates this year.",
     "g": "Present perfect on <em>have</em>: up to now."
    },
    {
     "s": "Praew’s jacket <b>was taken</b>.",
     "g": "Same event with the thing as the subject."
    },
    {
     "s": "Fah <b>had torn</b> the page out herself before the teacher saw it.",
     "g": "Past perfect: Fah is the doer."
    }
   ]
  },
  "C1": {
   "key": "Beside the service sense, <em>have</em>, an object and V3 has an experiential sense: the subject undergoes an unwanted action on something of hers, caused by an outside agent.",
   "body": [
    "The causative frame has a second, <strong>experiential</strong> reading in which the subject is affected rather than in control: <em>Praew <b>had her jacket taken</b> from the changing room</em>. There is no arrangement here; the sentence centres the person who suffered the loss. The surface form is the same as the service sense, so context alone selects the reading.",
    "The agent is always external (a stranger, an animal, the weather), and narratives usually make clear that the subject could not have done it herself. The contrast with the active (<em>Praew <b>took</b> a jacket</em>) and with the past perfect (<em>Praew <b>had taken</b> a jacket</em>, where she is the earlier doer) is exactly the contrast between being the agent and being affected.",
    "Tense attaches to <em>have</em>: past <em>had</em> for a single incident; present perfect <em>has had</em> or <em>have had</em> for experiences across a period running up to now, cued by <em>since</em>, <em>so far</em> or <em>this year</em>: <em>several students <b>have had</b> their names spelt wrong on certificates this year</em>. Only <em>have</em> or <em>get</em> can head the frame.",
    "<s>Praew was taken her jacket</s> fails because a passive with a person as subject presents that person as the patient (<em>the singers <b>were pushed</b> off the stage</em> describes the singers themselves being moved), and with single-object verbs such as <em>take, break</em> or <em>tear</em> it cannot also carry an object. Verbs with two objects (<em>give, send, show</em>) are the exception, which is why the check is about the verb.",
    "To make the object the subject, revert to the Unit 5 passive (<em>Praew’s jacket <b>was taken</b></em>). The choice is one of topic: the experiential causative keeps the affected person in subject position, which is why reviews and anecdotes favour it."
   ],
   "examples": [
    {
     "s": "Praew <b>had her jacket taken</b> from the changing room.",
     "g": "Experiential sense: an outside agent, an affected subject."
    },
    {
     "s": "Bow <b>had her drawing torn</b> by her little cousin.",
     "g": "External agent, named in a <em>by</em> phrase."
    },
    {
     "s": "Several students <b>have had</b> their names spelt wrong on certificates this year.",
     "g": "Present perfect on <em>have</em> across a period up to now."
    },
    {
     "s": "Praew’s jacket <b>was taken</b>.",
     "g": "Unit 5 passive: the object becomes the topic."
    },
    {
     "s": "Fah <b>had torn</b> the page out herself before the teacher saw it.",
     "g": "Past perfect: Fah is the earlier agent."
    }
   ]
  }
 },
 "u6c2s1": {
  "B1": {
   "key": "In this pattern, only <em>have</em> changes for the time, just as <em>be</em> does in the passive. The thing and the V3 never change.",
   "body": [
    "Read the time words first. Then choose the form of <em>have</em>. The thing and the V3 stay the same in every tense. Here is one job at five different times. A habit: <em>she <b>has</b> the fish tank cleaned every term</em>. Now: <em>she <b>is having</b> it cleaned</em>. Finished past: <em>she <b>had</b> it cleaned</em>. Finished, and the result matters now: <em>she <b>has had</b> it cleaned</em>. Future: <em>she <b>will have</b> it cleaned</em>.",
    "For now, at the moment, or a job that is still going on, use <em>am, is</em> or <em>are</em>, then <em>having</em>. <em>The club <b>is having</b> its logo redrawn (drawn again) at the moment.</em> The word in this slot is always <em>having</em>. No other -ing word can go there. It can also show a fixed plan: <em>The choir <b>is having</b> new robes made next month.</em>",
    "For finished past time, like <em>yesterday, last month</em> or <em>last Saturday</em>, use <em>had</em>. In informal English, use <em>got</em>: <em>Ploy <b>got</b> her guitar restrung last week</em> (given new strings). Do not use <em>has</em> or <em>have</em> with finished past time. A pronoun, like <em>it, them</em> or <em>hers</em>, also goes in the middle slot. Write <em>got <b>them</b> restrung</em>, not <s>got restrung them</s>.",
    "For a finished job that matters now, use <em>has had</em> or <em>have had</em>. Words like <em>since</em> or <em>just</em> can help. <em>The library <b>has had</b> all its old maps scanned (copied into a computer), so students can read them online.</em> Do not use <em>has</em> alone for one finished job. The present simple means a habit, something that happens again and again.",
    "Check who is doing the work. If the subject’s own people do it, use the active: <em>we are building it ourselves</em>. If an outside company or an expert does it for them, use <em>have</em>, the thing and V3. <em>This term, the school <b>is having</b> a climbing wall built in the gym.</em> Keep the order: <em>having it built</em>, not <s>having built it</s>."
   ],
   "examples": [
    {
     "s": "The club <b>is having</b> its logo redrawn at the moment.",
     "g": "Still going on now: <em>is having</em>."
    },
    {
     "s": "The choir <b>is having</b> new robes made next month.",
     "g": "A fixed plan with a future time: <em>is having</em>."
    },
    {
     "s": "Ploy <b>got</b> her guitar restrung last week.",
     "g": "Finished past: <em>got</em>, the informal form of <em>had</em>."
    },
    {
     "s": "The library <b>has had</b> all its old maps scanned.",
     "g": "Finished, and the result matters now: <em>has had</em>."
    },
    {
     "s": "This term, the school <b>is having</b> a climbing wall built in the gym.",
     "g": "Experts do the work for the school."
    }
   ]
  },
  "B2": {
   "key": "Only <em>have</em> carries the tense in this pattern, exactly as <em>be</em> does in the passive; the thing and the V3 stay the same in every tense.",
   "body": [
    "Choose the tense from the time words, then put it on <em>have</em> and leave the rest alone. One job in five tenses: <em>she <b>has</b> the fish tank cleaned every term</em> (a routine), <em>she <b>is having</b> it cleaned</em> (in progress), <em>she <b>had</b> it cleaned</em> (finished past), <em>she <b>has had</b> it cleaned</em> (finished, with a result now) and <em>she <b>will have</b> it cleaned</em> (future).",
    "The present continuous is <em>am, is</em> or <em>are</em> followed by <em>having</em>; no other -ing form fits that slot: <em>the club <b>is having</b> its logo redrawn at the moment</em>. Like any present continuous, it can also express a fixed arrangement when a future time is given: <em>the choir <b>is having</b> new robes made next month</em>.",
    "A finished past time (<em>yesterday, last month, last Saturday</em>) requires the past simple <em>had</em>, or <em>got</em> in informal English: <em>Ploy <b>got</b> her guitar restrung last week</em>. The present perfect clashes with a finished time. Pronouns such as <em>it, them</em> or <em>hers</em> take the middle slot, before the V3: <em>got <b>them</b> restrung</em>, not <s>got restrung them</s>.",
    "A completed job with a result that matters now takes the present perfect, <em>has had</em> or <em>have had</em>: <em>the library <b>has had</b> all its old maps scanned, so students can now read them online</em>. The present simple on its own would describe a repeated habit, which does not fit a single job that is now finished.",
    "Always confirm who is doing the work. If the subject’s own people do it, an active form fits (<em>we are building it ourselves</em>). If outside workers or experts do it, use the causative: <em>this term, the school <b>is having</b> a climbing wall built in the gym</em>. The order never changes: <em>having it built</em>, not <s>having built it</s>."
   ],
   "examples": [
    {
     "s": "The club <b>is having</b> its logo redrawn at the moment.",
     "g": "Present continuous on <em>have</em>: in progress."
    },
    {
     "s": "The choir <b>is having</b> new robes made next month.",
     "g": "Present continuous for a fixed future arrangement."
    },
    {
     "s": "Ploy <b>got</b> her guitar restrung last week.",
     "g": "Past simple with informal <em>get</em>."
    },
    {
     "s": "The library <b>has had</b> all its old maps scanned.",
     "g": "Present perfect: a finished job, a present result."
    },
    {
     "s": "This term, the school <b>is having</b> a climbing wall built in the gym.",
     "g": "Outside doer, so the causative, not the active."
    }
   ]
  },
  "C1": {
   "key": "All tense and aspect marking falls on <em>have</em>, mirroring the role of <em>be</em> in the passive; the object and the participle are invariant.",
   "body": [
    "The causative inflects only on <em>have</em>: <em>has</em> the fish tank cleaned every term (routine), <em>is having</em> it cleaned (in progress), <em>had</em> it cleaned (finished past), <em>has had</em> it cleaned (completed, with present relevance), <em>will have</em> it cleaned (future). The object and the participle never alter, so every tense decision is a decision about <em>have</em>, read from the adverbials.",
    "The progressive requires <em>be</em> and <em>having</em>; no other -ing form can fill that slot: <em>the club <b>is having</b> its logo redrawn at the moment</em>. As with any present progressive, a future time adverbial turns it into a fixed arrangement: <em>the choir <b>is having</b> new robes made next month</em>.",
    "A definite past adverbial (<em>yesterday, last month, last Saturday</em>) selects the past simple, <em>had</em> or colloquial <em>got</em>, and excludes the present perfect: <em>Ploy <b>got</b> her guitar restrung last week</em>. Pronoun objects (<em>it, them, hers</em>) occupy the same medial position as nouns: <em>got <b>them</b> restrung</em>, never <s>got restrung them</s>.",
    "A single completed job with current relevance takes <em>has had</em> or <em>have had</em>: <em>the library <b>has had</b> all its old maps scanned, so students can now read them online</em>. The simple present would recast the job as a recurring practice, which conflicts with a one-off job that is now complete.",
    "Tense alone does not settle the choice; the agent check still applies. An active form (<em>we are building it ourselves</em>) asserts that the subject’s own people do the work. Where outside workers are the doers, the causative is required: <em>this term, the school <b>is having</b> a climbing wall built in the gym</em>, with the object before the participle, not <s>having built it</s>."
   ],
   "examples": [
    {
     "s": "The club <b>is having</b> its logo redrawn at the moment.",
     "g": "Progressive causative: an arrangement in progress."
    },
    {
     "s": "The choir <b>is having</b> new robes made next month.",
     "g": "Progressive with a future adverbial: a fixed arrangement."
    },
    {
     "s": "Ploy <b>got</b> her guitar restrung last week.",
     "g": "Definite past time: past simple, colloquial <em>get</em>."
    },
    {
     "s": "The library <b>has had</b> all its old maps scanned.",
     "g": "Present perfect: one completed job, current relevance."
    },
    {
     "s": "This term, the school <b>is having</b> a climbing wall built in the gym.",
     "g": "External agent: causative rather than active."
    }
   ]
  }
 },
 "u6c2s2": {
  "B1": {
   "key": "Words like <em>will, can, should, going to</em> and <em>need to</em> go before <em>have</em>. After them, keep the same order: <em>have</em>, the thing, V3.",
   "body": [
    "Plans, offers and advice use the same pattern. Put the planning word first, then <em>have</em>, then the thing, then V3. A plan: <em>Mai is <b>going to have</b> her birthday party filmed on Saturday</em>. An offer: <em>We <b>can have</b> your books sent to your home.</em> Advice: <em>You <b>should have</b> that knee looked at</em> (checked by a doctor). After <em>will, can</em> and <em>should</em>, use plain <em>have</em>. The last slot is still V3: not the base form, not -ing, and no <em>to</em>.",
    "After <em>need</em>, <em>want</em> or <em>would like</em>, add <em>to</em>: <em>Bow <b>needs to have</b> her name added to the team list</em>. Do not drop the <em>to</em>, and do not use <em>having</em> after <em>need</em>. The words <em>after, before</em> and <em>without</em> are different. They take <em>having</em>, then the thing, then V3. <em>Before <b>having</b> her room wallpapered, Mai chose the colours.</em>",
    "Some adjectives also take <em>to</em> and a verb. Examples are <em>eligible</em> (allowed because you fit the rules), <em>able, free</em> and <em>welcome</em>. After them, the <em>to</em> goes on <em>have</em>: <em>to have it done</em>. Never use <em>having</em> after these adjectives. <em>Students are welcome <b>to have</b> their projects bound in the library</em> (made into a book).",
    "Watch the order after these words. <em>We could have the leaflets reprinted</em> is a plan: someone else will print them again. <em>We could have reprinted the leaflets</em> is about the past: we did not do it, and now it is too late. <em>To have reprinted them</em> also means we did the job ourselves, earlier. So when someone else will do the job, the thing must come before the V3. And do not add <em>be</em>: after <em>going to be</em> and V3, there is no room for the thing.",
    "Who does the job? Look for clues. Is there a place where workers do it, like a repair shop, a print shop or a doctor’s? Is there <em>by</em> and a worker? Does the person pay for it? Then use <em>have</em>, the thing and V3. If she will do it herself, use the active: <em>I’m going to tidy my desk.</em>",
    "In a dialogue gap, read the <strong>next line</strong> (what the other person says after the gap). It tells you what was offered or what happened. In a ‘closest meaning’ question, find who arranged the job, who did it, and when. Keep all three. The person who arranged it stays the subject of <em>have</em>. The worker never becomes that subject, because the worker did not arrange anything."
   ],
   "examples": [
    {
     "s": "Mai is <b>going to have</b> her birthday party filmed on Saturday.",
     "g": "A plan: <em>going to have</em>, the thing, V3."
    },
    {
     "s": "We <b>can have</b> your books sent to your home.",
     "g": "A service offer: <em>can have</em>."
    },
    {
     "s": "You <b>should have</b> that knee looked at.",
     "g": "Advice: a doctor will check it."
    },
    {
     "s": "Bow <b>needs to have</b> her name added to the team list.",
     "g": "<em>Need</em> takes <em>to</em>, then <em>have</em>."
    },
    {
     "s": "We <b>could have reprinted</b> the leaflets last week, but we forgot.",
     "g": "A different meaning: a past chance that we missed."
    }
   ]
  },
  "B2": {
   "key": "After a modal, <em>going to</em> or <em>to</em>, use plain <em>have</em>, then keep the thing and the V3 in the same order: <em>will have it done</em>, <em>can have it done</em>, <em>need to have it done</em>.",
   "body": [
    "The causative fits after any word that needs a following verb. Plans take <em>going to have</em> (<em>Mai is <b>going to have</b> her birthday party filmed on Saturday</em>); promises and offers take <em>will have</em> or <em>can have</em> (<em>we <b>can have</b> your books sent to your home</em>); advice takes <em>should have</em> (<em>you <b>should have</b> that knee looked at</em>). After a modal the form is always plain <em>have</em>, and the final slot is still a V3, never a base form, an -ing form or a <em>to</em> infinitive.",
    "<em>Need, want</em> and <em>would like</em> take <em>to</em> before <em>have</em>: <em>Bow <b>needs to have</b> her name added to the team list</em>. Neither a bare <em>have</em> nor <em>having</em> is correct after <em>need</em> here. Prepositions such as <em>after, before</em> and <em>without</em> are different: they take <em>having</em>, the thing and V3 (<em>before <b>having</b> her room wallpapered, Mai chose the colours</em>).",
    "The same applies after adjectives that take a <em>to</em> infinitive, such as <em>eligible, able, free</em> or <em>welcome</em>: the frame is <em>to have it done</em>, never <em>having it done</em>. <em>Students are welcome <b>to have</b> their projects bound in the library.</em>",
    "Word order changes the meaning after these words. <em>We could have the leaflets reprinted</em> describes a service someone else would do. <em>We could have reprinted the leaflets</em> is a modal perfect: a past chance to do it ourselves that we missed. Likewise, <em>to have reprinted them</em> is a perfect infinitive, so the subject did the job herself, earlier. For a service, the thing must come before the V3. A passive such as <em>going to be</em> and V3 cannot take the thing after it either.",
    "Decide who does the job from the context: a place where workers do it, a <em>by</em> phrase naming a worker, or a price. In dialogue items, the line after the gap shows what was offered and whether it solved the problem. In closest-meaning items, keep who arranged it, who did it and when: the organiser is the subject of <em>have</em>, and the worker can never become the person who arranged it."
   ],
   "examples": [
    {
     "s": "Mai is <b>going to have</b> her birthday party filmed on Saturday.",
     "g": "A plan for a service."
    },
    {
     "s": "We <b>can have</b> your books sent to your home.",
     "g": "An offer from staff."
    },
    {
     "s": "You <b>should have</b> that knee looked at.",
     "g": "Advice: someone else will examine it."
    },
    {
     "s": "Bow <b>needs to have</b> her name added to the team list.",
     "g": "<em>Need to</em>, then the causative."
    },
    {
     "s": "We <b>could have reprinted</b> the leaflets last week, but we forgot.",
     "g": "Modal perfect: a missed past chance, not a service."
    }
   ]
  },
  "C1": {
   "key": "Modals, <em>going to</em> and <em>to</em> infinitives simply precede a bare <em>have</em>; the object then precedes the participle, and reversing that order produces a perfect with a quite different meaning.",
   "body": [
    "The causative embeds after any verb-taking element. Intention: <em>Mai is <b>going to have</b> her birthday party filmed on Saturday</em>. Offer or promise: <em>we <b>can have</b> your books sent to your home</em>, <em>we <b>will have</b> it ready by noon</em>. Advice: <em>you <b>should have</b> that knee looked at</em>. Modals are followed by bare <em>have</em>, and the final slot remains a past participle, never a base form, an -ing form or a <em>to</em> infinitive.",
    "Verbs such as <em>need, want</em> and <em>would like</em> license a <em>to</em> infinitive, and the <em>to</em> attaches to <em>have</em>: <em>Bow <b>needs to have</b> her name added to the team list</em>. A bare <em>have</em> or an -ing form after <em>need</em> is ungrammatical in this sense. Prepositions, by contrast, require the gerund: <em>after, before</em> or <em>without</em> take <em>having</em>, the object and the participle (<em>before <b>having</b> her room wallpapered, Mai chose the colours</em>).",
    "Adjectives that take a <em>to</em> infinitive, among them <em>eligible, able, free</em> and <em>welcome</em>, behave the same way: <em>to have it done</em>, never <em>having it done</em>. <em>Students are welcome <b>to have</b> their projects bound in the library.</em>",
    "Order is decisive. <em>We could have the leaflets reprinted</em> describes a commissioned service; <em>we could have reprinted the leaflets</em> is a modal perfect, an unrealised past possibility with the subject as agent. A perfect infinitive (<em>to have reprinted them</em>) likewise makes the subject the earlier agent. Only object-before-participle order keeps someone else as the doer, and a passive (<em>going to be</em> and V3) is no alternative, since with a person as subject it cannot take the object.",
    "The agent is inferred from context: a professional setting, a <em>by</em> phrase identifying a worker, or a payment. In gapped dialogues, the following turn shows what was offered and whether it met the speaker’s need. In paraphrase items, preserve organiser, agent and time: the organiser takes subject position, and promoting the worker to the subject of <em>have</em> would wrongly make the worker the organiser."
   ],
   "examples": [
    {
     "s": "Mai is <b>going to have</b> her birthday party filmed on Saturday.",
     "g": "Intention: <em>going to</em> and bare <em>have</em>."
    },
    {
     "s": "We <b>can have</b> your books sent to your home.",
     "g": "Service offer with a modal."
    },
    {
     "s": "You <b>should have</b> that knee looked at.",
     "g": "Advice; the doctor is the implied agent."
    },
    {
     "s": "Bow <b>needs to have</b> her name added to the team list.",
     "g": "<em>To</em> infinitive licensed by <em>need</em>."
    },
    {
     "s": "We <b>could have reprinted</b> the leaflets last week, but we forgot.",
     "g": "Modal perfect: unrealised past possibility, subject as agent."
    }
   ]
  }
 },
 "u6c2s3": {
  "B1": {
   "key": "In this pattern <em>have</em> is a normal verb. For questions and negatives, use <em>do, does</em> or <em>did</em>, just like with <em>play</em> or <em>go</em>.",
   "body": [
    "Think of <em>have</em> here like the verb <em>play</em>. We say <em>Did she play?</em>, not <s>Played she?</s> In the same way, we say <em>Did she have it fixed?</em> Do not move any form of <em>have</em> to the front of the question. Only <em>do, does</em> or <em>did</em> can go there.",
    "After <em>do, does</em> or <em>did</em>, always use the base form, <em>have</em>. The time is already on <em>did</em>, so never use a past form after it. Past question: <em><b>Did</b> Bow <b>have</b> the poster laminated?</em> A habit now: <em><b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?</em> (given a plastic cover).",
    "Negatives follow the same rule. For the past, use <em>didn’t have</em>. For a habit now, use <em>don’t have</em> or <em>doesn’t have</em>. <em>We <b>didn’t have</b> the projector fixed, so the film was blurry</em> (not clear). Do not just add <em>n’t</em> to <em>have, has</em> or <em>had</em>. That cannot make this pattern negative. And <em>be</em> has no place in this pattern at all.",
    "How do you know the sentence needs a negative? Read the result. Is the thing still broken or not ready? Then the job was not done. Next, choose the time. A story in the past takes <em>didn’t</em>. A habit now, with words like <em>usually</em> or <em>often</em>, takes <em>don’t</em> or <em>doesn’t</em>. <em>Hana <b>doesn’t have</b> her schoolbooks covered; she covers them herself at home.</em>",
    "Short answers use <em>do</em> too. <em>Did Bow have the poster laminated? Yes, she <b>did</b>.</em> <em>Does Mint have her schoolbooks covered? No, she <b>doesn’t</b>.</em> The rule is the same everywhere: questions, negatives and short answers all take <em>do, does</em> or <em>did</em>."
   ],
   "examples": [
    {
     "s": "<b>Did</b> Bow <b>have</b> the poster laminated?",
     "g": "Past question: <em>did</em>, then <em>have</em>."
    },
    {
     "s": "<b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?",
     "g": "A habit now: <em>does</em>, then <em>have</em>."
    },
    {
     "s": "We <b>didn’t have</b> the projector fixed, so the film was blurry.",
     "g": "Past negative; the result shows the job was not done."
    },
    {
     "s": "Hana <b>doesn’t have</b> her schoolbooks covered.",
     "g": "Present negative: <em>doesn’t have</em>."
    },
    {
     "s": "Yes, she <b>did</b>.",
     "g": "Short answer: <em>do</em> again."
    }
   ]
  },
  "B2": {
   "key": "In the causative, <em>have</em> is a main verb, not an auxiliary, so questions and negatives are made with <em>do, does</em> or <em>did</em>.",
   "body": [
    "Causative <em>have</em> behaves like any ordinary verb such as <em>play</em>: it does not move in front of the subject. So <em>Did she have it fixed?</em> is correct, while a question that starts with any form of <em>have</em> before the subject is not. Only <em>do, does</em> or <em>did</em> can take that front position.",
    "After <em>do, does</em> or <em>did</em>, the verb returns to its base form, <em>have</em>, because the tense is already carried by <em>did</em>. A past question: <em><b>Did</b> Bow <b>have</b> the poster laminated?</em> A present habit: <em><b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?</em>",
    "Negatives work in the same way: <em>didn’t have</em> for the past, <em>don’t have</em> or <em>doesn’t have</em> for present habits: <em>we <b>didn’t have</b> the projector fixed, so the film was blurry</em>. Adding <em>n’t</em> directly to <em>have, has</em> or <em>had</em> cannot negate this pattern, and no form of <em>be</em> belongs in it.",
    "The rest of the sentence usually shows that a negative is needed: if the result shows the job was not done (the thing is still broken or not ready), choose a negative. Then choose the tense: a finished story takes <em>didn’t</em>; a present habit with <em>usually</em> or <em>often</em> takes <em>don’t</em> or <em>doesn’t</em>.",
    "Short answers follow the same rule: <em>Did Bow have the poster laminated? Yes, she <b>did</b>.</em> Questions, negatives and short answers all work through <em>do</em>."
   ],
   "examples": [
    {
     "s": "<b>Did</b> Bow <b>have</b> the poster laminated?",
     "g": "Past question with <em>did</em>."
    },
    {
     "s": "<b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?",
     "g": "Present habit with <em>does</em>."
    },
    {
     "s": "We <b>didn’t have</b> the projector fixed, so the film was blurry.",
     "g": "Past negative; the result proves it."
    },
    {
     "s": "Hana <b>doesn’t have</b> her schoolbooks covered.",
     "g": "Present negative."
    },
    {
     "s": "Yes, she <b>did</b>.",
     "g": "Short answer with <em>do</em>."
    }
   ]
  },
  "C1": {
   "key": "Causative <em>have</em> is a lexical verb, so it takes <em>do</em> support in questions, negatives and short answers and cannot be inverted or negated directly.",
   "body": [
    "Unlike auxiliary <em>have</em> in the perfect, causative <em>have</em> is a lexical verb and needs <em>do</em> support: <em>Did she have it fixed?</em> Inverting any form of <em>have</em> with the subject is ungrammatical in this pattern; only <em>do, does</em> or <em>did</em> can occupy the front position.",
    "After the <em>do</em> auxiliary the lexical verb is bare: <em><b>Did</b> Bow <b>have</b> the poster laminated?</em>; <em><b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?</em> Marking the past twice, on <em>did</em> and again on <em>have</em>, is a common slip.",
    "Negation likewise uses <em>do</em>: <em>didn’t have</em> for a past event, <em>don’t have</em> or <em>doesn’t have</em> for present habits: <em>we <b>didn’t have</b> the projector fixed, so the film was blurry</em>. Direct negation, with <em>n’t</em> attached to <em>have, has</em> or <em>had</em>, is impossible, and so is any form of <em>be</em>.",
    "Polarity is usually signalled by the consequence: a result clause showing the job was not done requires a negative. Tense then follows the frame: a past narrative selects <em>didn’t</em>; habitual adverbs such as <em>usually</em> or <em>often</em> select the present simple.",
    "The same lexical status shows in short answers and tags: <em>Did Bow have the poster laminated? Yes, she <b>did</b>.</em>; <em>She had it laminated, <b>didn’t</b> she?</em>"
   ],
   "examples": [
    {
     "s": "<b>Did</b> Bow <b>have</b> the poster laminated?",
     "g": "<em>Do</em> support in a past question."
    },
    {
     "s": "<b>Does</b> Mint <b>have</b> her schoolbooks covered at the bookshop?",
     "g": "Present habitual question."
    },
    {
     "s": "We <b>didn’t have</b> the projector fixed, so the film was blurry.",
     "g": "Negative signalled by the result clause."
    },
    {
     "s": "She had it laminated, <b>didn’t</b> she?",
     "g": "Question tag: <em>do</em> support again."
    }
   ]
  }
 },
 "u6c3s1": {
  "B1": {
   "key": "Word order changes who did the work. <em>Had</em>, then the thing, then V3 means someone else did it. <em>Had</em>, V3, then the thing is the past perfect: she did it herself, earlier.",
   "body": [
    "Look at these two sentences. They have the same words in a different order. <em>Praew <b>had the invitations illustrated</b></em>: an art student illustrated them (added drawings), and Praew arranged it. <em>Praew <b>had illustrated the invitations</b></em>: Praew illustrated them herself, before another moment in the past. In the first, the thing comes before the V3. In the second, the V3 comes first. That is the past perfect.",
    "So the question is the same as always: <strong>who did the work?</strong> Find the clues in the sentence. Could she do the job? Did she have time? Did she go to an expert or a shop? Does <em>by</em> name another person as the doer? If someone else did it, use <em>had</em>, the thing, then V3.",
    "Other clues say she did it with her own hands. It is her hobby or skill, or she is proud of it. Or the sentence says <em>herself</em> or <em>on her own</em> (with no help). Is there also a later past moment, like <em>when the bell rang</em> or <em>before her teacher arrived</em>? Then use the past perfect: <em>had</em>, then V3, then the thing. <em>When the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own.</em>",
    "Other active forms also say she did the work. <em>She illustrated them herself</em> (past simple) and <em>she was illustrating them</em> (past continuous) both make her the worker. So they are wrong if someone else did the job. And remember: there is no <em>to</em> after the thing. Write <em>had the invitations illustrated</em>, not <s>had the invitations to illustrate</s>.",
    "Two more wrong forms. <em>Was</em> and V3 cannot have a thing after it: <s>Bow was written the report</s> is not English. And <em>has</em> and V3, like <em>has written</em>, is the present perfect. It does not fit a story that is finished, in the past."
   ],
   "examples": [
    {
     "s": "Praew <b>had the invitations illustrated</b> by an art student.",
     "g": "The student did it; Praew arranged it."
    },
    {
     "s": "Praew <b>had illustrated the invitations</b> herself before the meeting.",
     "g": "Past perfect: she did it, earlier."
    },
    {
     "s": "Nam <b>had a song written</b> for her parents’ anniversary by a local musician.",
     "g": "<em>By</em> names another doer: someone else wrote it."
    },
    {
     "s": "When the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own.",
     "g": "No help, and earlier than the bell: past perfect."
    }
   ]
  },
  "B2": {
   "key": "Word order decides who did the work: <em>had</em>, the thing and V3 means someone else did it, while <em>had</em>, V3 and the thing is the past perfect, so the subject did it herself, earlier.",
   "body": [
    "The same three words can mean opposite things. <em>Praew <b>had the invitations illustrated</b></em> is the causative: an art student did the drawings, Praew organised it. <em>Praew <b>had illustrated the invitations</b></em> is the past perfect: Praew did it herself, before another past event. The only difference is whether the thing comes before or after the V3.",
    "Settle it with the usual question, <strong>who did the work?</strong>, and look for evidence in the sentence. If she could not do the job, had no time for it, went to an expert, or if a <em>by</em> phrase names somebody else as the doer, choose <em>had</em>, the thing and V3.",
    "If the context shows she did it with her own hands (a hobby, a skill, pride in the result, or <em>herself</em> or <em>on her own</em>) and there is a later past reference point (<em>when the bell rang</em>, <em>before her teacher arrived</em>), the past perfect is right: <em>when the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own</em>.",
    "Any active form, whether past simple (<em>she illustrated them herself</em>) or past continuous (<em>she was illustrating them</em>), makes the subject the worker, so it fails when someone else did the job. In the causative, nothing comes between the thing and the V3: <em>had the invitations illustrated</em>, not <s>had the invitations to illustrate</s>.",
    "Two further forms never work here. <em>Was</em> and V3 cannot be followed by a thing (<s>Bow was written the report</s>). The present perfect (<em>has written</em>) clashes with a finished past story."
   ],
   "examples": [
    {
     "s": "Praew <b>had the invitations illustrated</b> by an art student.",
     "g": "Causative: the student is the doer."
    },
    {
     "s": "Praew <b>had illustrated the invitations</b> herself before the meeting.",
     "g": "Past perfect: Praew is the doer, earlier."
    },
    {
     "s": "Nam <b>had a song written</b> for her parents’ anniversary by a local musician.",
     "g": "The <em>by</em> phrase names the real doer."
    },
    {
     "s": "When the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own.",
     "g": "Unaided and earlier: past perfect."
    }
   ]
  },
  "C1": {
   "key": "The position of the object relative to the participle decides the agent: object then participle is causative, with someone else as doer; participle then object is the past perfect, with the subject as the earlier doer.",
   "body": [
    "The minimal pair <em>Praew <b>had the invitations illustrated</b></em> and <em>Praew <b>had illustrated the invitations</b></em> uses identical words with opposite agency. In the first, <em>had</em> is a lexical causative and someone else is the implied agent. In the second, <em>had</em> is the perfect auxiliary, so Praew herself illustrated them before some other past reference point.",
    "The context supplies the agent. Inability or lack of time, a visit to a professional, or a <em>by</em> phrase identifying another doer all point to the causative. These clues concern meaning, not form, so read the whole sentence before choosing.",
    "Conversely, evidence of personal agency (a hobby or skill, pride in one’s own work, an emphatic <em>herself</em> or <em>on her own</em>) combined with a later past anchor (<em>when the bell rang</em>, <em>before her teacher arrived</em>) requires the past perfect: <em>when the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own</em>.",
    "Other active forms, past simple or past progressive, likewise assert the subject’s agency and fail wherever someone else did the job. The causative frame admits nothing between the object and the participle: <em>had the invitations illustrated</em>, never <s>had the invitations to illustrate</s>.",
    "Two remaining distractor types are excluded on form and on time: a passive with a person as subject cannot carry an object (<s>Bow was written the report</s>), and the present perfect (<em>has written</em>) is incompatible with a closed past narrative."
   ],
   "examples": [
    {
     "s": "Praew <b>had the invitations illustrated</b> by an art student.",
     "g": "Causative: the agent is named."
    },
    {
     "s": "Praew <b>had illustrated the invitations</b> herself before the meeting.",
     "g": "Perfect auxiliary: Praew is the earlier agent."
    },
    {
     "s": "Nam <b>had a song written</b> for her parents’ anniversary by a local musician.",
     "g": "Agent identified in the <em>by</em> phrase."
    },
    {
     "s": "When the bell rang, Bow <b>had</b> already <b>written</b> the whole report on her own.",
     "g": "Personal agency and a past anchor: past perfect."
    }
   ]
  }
 },
 "u6c3s2": {
  "B1": {
   "key": "When a thing is the subject and something was done to it, use <em>be</em> and V3. <em>Had</em> and V3 alone is active, so it is wrong when the thing received the action.",
   "body": [
    "Reviews often start a sentence with a thing: the food, the seats, the floors. A thing can be a doer: <em>the sun <b>faded</b> the old posters</em> is active. But in most reviews the thing <strong>received</strong> the action. So it takes <em>be</em> and V3: <em>The fruit <b>was cut</b> fresh every morning.</em> <em>The floors <b>were mopped</b> twice a day.</em> One thing takes <em>was</em> or <em>is</em>. Two or more things take <em>were</em> or <em>are</em>.",
    "<em>Had</em> and V3 alone is active. It says the subject did something. So <s>The seats had cleaned</s> is wrong: it says the seats did the cleaning! For an earlier past, use <em>had been</em> and V3: <em>The seats <b>had been cleaned</b> by the time the doors opened.</em> The past simple is also fine: <em>were cleaned</em>.",
    "Other wrong forms also make the thing the doer. A V3 alone, like <s>the fruit cut fresh every morning</s>, says the fruit cut something. <em>Were</em> and -ing, like <em>were mopping</em>, says the floors were mopping. And <em>had them</em> and V3 needs a person who arranged it. A thing can never arrange a job.",
    "Now the other side. When a person did the job herself, use the active. The clues are about meaning. Is it her job or her skill? Does she do it with her own hands? Does the sentence say <em>herself</em> or <em>myself</em>? Then she did it. <em>Last term, Mai <b>made</b> the class calendar herself.</em>",
    "Then check the form. With verbs like <em>make, cut</em> or <em>paint</em>, <em>be</em> and V3 cannot have a thing after it. <s>Mai was made the calendar</s> is wrong. <em>Have</em>, the thing and V3 means someone else did the work. That cannot be true when she did it herself. Take the tense from the time words. A habit now takes the present simple. A past perfect needs a later past moment."
   ],
   "examples": [
    {
     "s": "The fruit <b>was cut</b> fresh every morning.",
     "g": "A thing received the action: <em>was</em> and V3."
    },
    {
     "s": "The floors <b>were mopped</b> twice a day.",
     "g": "Plural thing: <em>were</em>."
    },
    {
     "s": "The seats <b>had been cleaned</b> by the time the doors opened.",
     "g": "Earlier past for a thing: <em>had been</em> and V3."
    },
    {
     "s": "The sun <b>faded</b> the old posters.",
     "g": "A thing can be a doer: active."
    },
    {
     "s": "Last term, Mai <b>made</b> the class calendar herself.",
     "g": "She did it: past simple active."
    }
   ]
  },
  "B2": {
   "key": "A thing that received the action takes <em>be</em> and V3; <em>had</em> and V3 alone is active, so it wrongly makes the thing the doer.",
   "body": [
    "Reviews often make an object the subject (the food, the seats, the floors). Things can be doers (<em>the sun <b>faded</b> the old posters</em>), so ask what the thing did in this sentence. When it received the action, use the Unit 5 passive, with <em>be</em> agreeing in number: <em>the fruit <b>was cut</b> fresh every morning</em>; <em>the floors <b>were mopped</b> twice a day</em>.",
    "<em>Had</em> and V3 alone is an active past perfect: it says the subject did the action. So <s>The seats had cleaned</s> claims the seats did the cleaning. When the action came before another past moment, use the past perfect passive, <em>had been</em> and V3: <em>the seats <b>had been cleaned</b> by the time the doors opened</em>; the past simple passive (<em>were cleaned</em>) is also acceptable.",
    "The other near-misses fail for the same reason. A bare V3 (<s>the fruit cut fresh every morning</s>) and <em>were</em> with an -ing form (<em>were mopping</em>) are both active, and a causative (<em>had them</em> and V3) requires a person who arranged the work.",
    "The reverse case matters just as much: when a person did the job herself, the active is required. Look for evidence of who did it (her job, her skill, her own hands, or a reflexive such as <em>herself</em> or <em>myself</em>): <em>last term, Mai <b>made</b> the class calendar herself</em>.",
    "With verbs like <em>make, cut</em> or <em>paint</em>, a passive cannot be followed by an object (<s>Mai was made the calendar</s>), and the causative would say that someone else did the work. Tense comes from the time words: a present habit takes the present simple, and a past perfect needs a later past moment."
   ],
   "examples": [
    {
     "s": "The fruit <b>was cut</b> fresh every morning.",
     "g": "Singular thing: <em>was</em> and V3."
    },
    {
     "s": "The floors <b>were mopped</b> twice a day.",
     "g": "Plural thing: <em>were</em> and V3."
    },
    {
     "s": "The seats <b>had been cleaned</b> by the time the doors opened.",
     "g": "Past perfect passive, not the active past perfect."
    },
    {
     "s": "The sun <b>faded</b> the old posters.",
     "g": "An inanimate doer: active."
    },
    {
     "s": "Last term, Mai <b>made</b> the class calendar herself.",
     "g": "Finished past, the subject as doer: active."
    }
   ]
  },
  "C1": {
   "key": "An inanimate subject that undergoes the action takes <em>be</em> and V3; <em>had</em> and V3 alone is an active past perfect and makes the subject the agent.",
   "body": [
    "Review writing frequently promotes the object to subject position (the food, the seats, the floors). Inanimacy is not the test, since things can be agents (<em>the sun <b>faded</b> the old posters</em>); the test is the role in the clause. Where the subject undergoes the action, the Unit 5 passive is required, with <em>be</em> agreeing with the head noun: <em>the fruit <b>was cut</b> fresh every morning</em>; <em>the floors <b>were mopped</b> twice a day</em>.",
    "<em>Had</em> and V3 alone is an active past perfect, so with a patient subject (<s>The seats had cleaned</s>) it wrongly assigns agency to the seats. Anteriority in the passive requires <em>had been</em> and V3: <em>the seats <b>had been cleaned</b> by the time the doors opened</em>; the past simple passive is also acceptable.",
    "The remaining distractors share the same flaw: a bare participle with no finite verb (<s>the fruit cut fresh every morning</s>) and a past progressive (<em>were mopping</em>) are active, while a causative (<em>had them</em> and V3) presupposes a human organiser.",
    "The converse also needs checking: where the subject is a person and the context establishes her own agency (her profession, her skill, a reflexive <em>herself</em> or <em>myself</em>), the active is obligatory: <em>last term, Mai <b>made</b> the class calendar herself</em>.",
    "For single-object verbs such as <em>make, cut</em> or <em>paint</em>, a passive with a person as subject cannot take an object (<s>Mai was made the calendar</s>); a causative contradicts the reflexive; and the adverbials fix the tense, so a present habit excludes a past perfect, which in any case needs a later past anchor."
   ],
   "examples": [
    {
     "s": "The fruit <b>was cut</b> fresh every morning.",
     "g": "Inanimate patient: passive."
    },
    {
     "s": "The floors <b>were mopped</b> twice a day.",
     "g": "Plural agreement on <em>be</em>."
    },
    {
     "s": "The seats <b>had been cleaned</b> by the time the doors opened.",
     "g": "Past perfect passive for anteriority."
    },
    {
     "s": "The sun <b>faded</b> the old posters.",
     "g": "Inanimate agent: active."
    },
    {
     "s": "Last term, Mai <b>made</b> the class calendar herself.",
     "g": "Personal agency: past simple active."
    }
   ]
  }
 },
 "u6c3s3": {
  "B1": {
   "key": "Adverts use <em>have</em> or <em>get</em>, the thing and V3 to offer a service. Reviews use the same pattern for bad experiences. Read the whole text first.",
   "body": [
    "An <strong>advert</strong> (an ad) tells customers what a business can do for them. It often uses <em>can have</em> or <em>can get</em>, then the thing, then V3. <em>Students can <b>have their essays marked</b> by a tutor.</em> A habit uses the present simple: <em>Every month, Ms Lee <b>gets</b> her scissors sharpened</em> (made sharp again).",
    "After <em>have</em> or <em>get</em> and the thing, use the V3 alone. It is not the base form. It is not -ing. There is no <em>to</em>, and there is no <em>be</em>: <s>gets her scissors be sharpened</s> is wrong. ",
    "After <em>can</em>, keep the order: <em>can have</em>, the thing, V3. If the V3 comes before the thing, it is not a service any more. It is a perfect form, and it says the subject did the job. And <em>be</em> and V3 cannot have a thing after it, so <s>can be marked their essays</s> is not English.",
    "A <strong>review</strong> may use the same pattern for a bad experience. <em>On the first day, we <b>had our sandcastle flattened</b> by a big wave.</em> Some writers are <strong>sarcastic</strong> (they say the opposite of what they mean). <em>The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack.</em> The praise is not real. The grammar still shows that someone else did a bad thing to the writer’s things.",
    "To rewrite a bad-luck sentence, keep the person who suffered as the subject. <em>A goat ate Bow’s map at the farm</em> becomes <em>Bow <b>had her map eaten</b> by a goat at the farm</em>. Then check your new sentence. It must keep the same people, the same doer and the same time."
   ],
   "examples": [
    {
     "s": "Students can <b>have their essays marked</b> by a tutor.",
     "g": "A service in an advert."
    },
    {
     "s": "Every month, Ms Lee <b>gets</b> her scissors sharpened.",
     "g": "A habit: present simple. <em>Get</em> is informal."
    },
    {
     "s": "The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack.",
     "g": "Sarcastic praise; really a bad experience."
    },
    {
     "s": "Bow <b>had her map eaten</b> by a goat at the farm.",
     "g": "Bad luck; the person stays the subject."
    }
   ]
  },
  "B2": {
   "key": "Adverts use <em>have</em> or <em>get</em>, the thing and V3 to offer services; reviews use the same frame for bad experiences, so read the whole text before choosing.",
   "body": [
    "<strong>Adverts</strong> describe what a business can do for its customers, so they favour <em>can have</em> or <em>can get</em> with the thing and V3: <em>students can <b>have their essays marked</b> by a tutor</em>. A regular habit uses the present simple: <em>every month, Ms Lee <b>gets</b> her scissors sharpened</em>.",
    "Whatever comes before, the slot after the thing takes a bare V3: no base form, no -ing, no <em>to</em> and no <em>be</em> (<s>gets her scissors be sharpened</s>).",
    "After a modal, keep <em>have</em>, the thing and V3 in that order; putting the V3 straight after <em>have</em> creates a perfect form in which the subject did the job, not a service. A passive cannot be followed by the thing either: <s>can be marked their essays</s>.",
    "<strong>Reviews</strong> use the same frame to report bad experiences: <em>on the first day, we <b>had our sandcastle flattened</b> by a big wave</em>. Watch out for <strong>sarcasm</strong>, where praise means the opposite: <em>The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack.</em> The grammar still says that someone else did something unwanted to the writer’s things.",
    "To paraphrase a bad-luck sentence, keep the affected person as the subject: <em>A goat ate Bow’s map at the farm</em> becomes <em>Bow <b>had her map eaten</b> by a goat at the farm</em>. Then compare the two sentences: an equivalent keeps the same people, the same doer and the same time."
   ],
   "examples": [
    {
     "s": "Students can <b>have their essays marked</b> by a tutor.",
     "g": "Service offer in an advert."
    },
    {
     "s": "Every month, Ms Lee <b>gets</b> her scissors sharpened.",
     "g": "Present simple habit, informal <em>get</em>."
    },
    {
     "s": "The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack.",
     "g": "Sarcasm: the frame reports a bad experience."
    },
    {
     "s": "Bow <b>had her map eaten</b> by a goat at the farm.",
     "g": "Paraphrase keeps the affected person, the doer and the time."
    }
   ]
  },
  "C1": {
   "key": "Advertising exploits the service sense of <em>have</em> or <em>get</em>, an object and V3, and reviews exploit its experiential sense, so the reading depends on the genre and the full text.",
   "body": [
    "Promotional copy frames services as things the customer can commission: <em>students can <b>have their essays marked</b> by a tutor</em>. Habitual use takes the present simple: <em>every month, Ms Lee <b>gets</b> her scissors sharpened</em>. The register is often informal, so <em>get</em> is common.",
    "After the object, only a bare past participle is possible: no base form, no -ing form, no <em>to</em> infinitive and no <em>be</em> (<s>gets her scissors be sharpened</s>).",
    "Under a modal the frame keeps the object before the participle; placing the participle first produces a modal perfect, which makes the subject the agent. A passive with a person as subject cannot carry the object either (<s>can be marked their essays</s>).",
    "Reviews exploit the experiential sense: <em>on the first day, we <b>had our sandcastle flattened</b> by a big wave</em>. Sarcasm inverts the evaluation without changing the grammar: in <em>The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack</em>, the praise is ironic, and the causative still encodes an unwanted act by an outside agent.",
    "In paraphrase, keep the affected person in subject position: <em>A goat ate Bow’s map at the farm</em> becomes <em>Bow <b>had her map eaten</b> by a goat at the farm</em>. Equivalence then depends on preserving every participant role and the time reference of the original."
   ],
   "examples": [
    {
     "s": "Students can <b>have their essays marked</b> by a tutor.",
     "g": "Service sense in promotional copy."
    },
    {
     "s": "Every month, Ms Lee <b>gets</b> her scissors sharpened.",
     "g": "Habitual present, informal register."
    },
    {
     "s": "The repair shop was so helpful: I <b>had my headphones returned</b> with a brand-new crack.",
     "g": "Ironic praise, experiential sense."
    },
    {
     "s": "Bow <b>had her map eaten</b> by a goat at the farm.",
     "g": "Equivalent paraphrase: same roles, same time."
    }
   ]
  }
 },
 "u6v1s1": {
  "B1": {
   "key": "Three ad words: amenities are the useful things a place offers, complimentary usually means free, and eligible means the rules give you the right to something.",
   "body": [
    "Each question puts a word in a sentence and asks for the closest meaning. First, read the whole sentence. Then try each option in place of the word. The right option keeps the meaning the same. Some wrong options fit the story, but they do not mean the same thing.",
    "<strong>Amenities</strong> (plural noun) are the useful things a place offers. They make your stay easy and comfortable. A close word is <strong>facilities</strong>. A games room, a shared lounge and a reading corner are all amenities. Ask yourself: is it something useful that guests can use?",
    "<strong>Complimentary</strong> (adjective) has two meanings. With things a business gives you, it means <strong>free</strong>. You get it at no extra cost. A complimentary snack comes with your ticket. The opposite is something you pay <strong>extra</strong> for. The second meaning is <strong>praising</strong> (saying kind, admiring things). It goes with words and people only, like a complimentary remark.",
    "So look at the noun after complimentary. Is it a thing you receive, like a drink or a map? Then it means free. Is it a remark about someone? Then it means praising. In ads it almost always means free.",
    "<strong>Eligible</strong> (adjective) means <strong>permitted</strong> (allowed) by the rules, because you meet a condition. The condition can be your age, your grades, your ticket or your membership. Then you have the right to take part or receive something. Eligible is about the rules. Look for the condition in the sentence."
   ],
   "examples": [
    {
     "s": "The new condo has great <b>amenities</b>: a games room, a prayer room and a big car park.",
     "g": "Plural noun: useful things a place offers. Close word: facilities."
    },
    {
     "s": "Every cinema ticket on Tuesdays comes with a <b>complimentary</b> bag of popcorn.",
     "g": "Adjective: free, at no extra cost."
    },
    {
     "s": "The coach was very <b>complimentary</b> about Pim’s serve after the match.",
     "g": "The other meaning: praising. It goes with words and people."
    },
    {
     "s": "Readers who finish twenty books this term are <b>eligible</b> for a prize.",
     "g": "They meet the reading rule, so they have the right to get the prize."
    },
    {
     "s": "Students who finish the first-aid course are <b>eligible</b> to help at sports day.",
     "g": "Eligible to plus a verb: permitted by the rules to do it."
    }
   ]
  },
  "B2": {
   "key": "Amenities are the facilities a place provides, complimentary usually means free (and sometimes praising), and eligible means permitted by the rules because you meet a condition.",
   "body": [
    "In closest-meaning questions, test each option by putting it in place of the word. The right one keeps the sentence’s meaning exactly. Wrong options often belong to the same scene, but they say something different.",
    "<strong>Amenities</strong> (plural noun; singular <em>amenity</em>) are the features and services that make a place comfortable or convenient, so <strong>facilities</strong> is the closest meaning. Think of a shared lounge, a games room or a reading corner. The word names useful things a place provides for guests to use. Common collocations: basic amenities, modern amenities, local amenities.",
    "<strong>Complimentary</strong> (adjective) has two senses. With things a business gives you, such as drinks, snacks or parking, it means <strong>free</strong>: included at no extra cost. Its opposite is something you pay <em>extra</em> for, or something that is charged. With words and people it means <strong>praising</strong>: a complimentary remark, or be complimentary about someone’s work. The noun it describes tells you which sense fits.",
    "<strong>Eligible</strong> (adjective) means <strong>permitted</strong> to do or receive something because you meet the conditions: a minimum age, a grade, a type of ticket or a membership. In other words, you have the right to take part or receive it. Patterns: eligible for plus a noun, eligible to plus a verb.",
    "Eligible describes your position under the rules. Look for the condition in the sentence; it explains why she is eligible."
   ],
   "examples": [
    {
     "s": "The apartment block’s <b>amenities</b> include a co-working room, a parcel room and a playground.",
     "g": "Facilities and services for the people who live there."
    },
    {
     "s": "Passengers in business class get <b>complimentary</b> snacks and drinks throughout the flight.",
     "g": "Free: the ticket price already covers them."
    },
    {
     "s": "The judges were highly <b>complimentary</b> about the girls’ speech.",
     "g": "Praising: the sense used about words, work and people."
    },
    {
     "s": "People who bring their own cup are <b>eligible</b> for a 10-baht discount at the juice stall.",
     "g": "Eligible for plus a noun: they meet the condition."
    },
    {
     "s": "Only M5 students are <b>eligible</b> to enter the debate competition.",
     "g": "Eligible to plus a verb: the rule decides who may enter."
    }
   ]
  },
  "C1": {
   "key": "Amenities are a place’s facilities, complimentary means free when it describes something a business provides and praising when it describes words, and eligible means entitled under the rules because you satisfy a condition.",
   "body": [
    "Closest-meaning items test substitution: the correct option can replace the word without altering what the sentence claims. Distractors tend to come from the same setting, or to name an attitude rather than a meaning, so judge each one against the sentence, not against the topic.",
    "<strong>Amenities</strong> (plural noun, singular <em>amenity</em>) are the features and services that make a place comfortable or convenient to stay in, live in or visit, so <strong>facilities</strong> is the standard paraphrase. The word is concrete and functional: it covers what guests can use, from a prayer room to a reading corner. Collocations: basic, modern or local amenities; the amenities include.",
    "<strong>Complimentary</strong> (adjective) has two senses. Attached to something a business supplies, it means <strong>free</strong>, given as a courtesy and included in what you have already paid; its opposite is anything charged <em>extra</em>. Attached to speech or to a person, it means <strong>praising</strong> or admiring: a complimentary review, be complimentary about a design. The noun it modifies settles the sense, and in ads it is almost always the first.",
    "<strong>Eligible</strong> (adjective, formal) means entitled or <strong>permitted</strong> to do or receive something because you satisfy stated conditions, typically age, results, residence or membership: eligible for a grant, eligible to compete. To be eligible is to hold a right that the rules grant.",
    "Eligible reports a status conferred by rules. The condition is usually stated nearby, often in a <em>because</em> or <em>so</em> clause. The opposite is <em>ineligible</em>, and the noun is <em>eligibility</em>."
   ],
   "examples": [
    {
     "s": "Residents complain that the new estate lacks basic <b>amenities</b> such as street lights and a bus service.",
     "g": "Local amenities can be services a neighbourhood provides."
    },
    {
     "s": "Passengers on the overnight train receive a <b>complimentary</b> toiletry kit.",
     "g": "Free, as a courtesy; already covered by the fare."
    },
    {
     "s": "Critics were unusually <b>complimentary</b> about the young director’s first play.",
     "g": "Praising: the sense used with remarks, reviews and people."
    },
    {
     "s": "Applicants are <b>eligible</b> only if they have completed two years of volunteer work.",
     "g": "A status under a rule; the condition follows."
    },
    {
     "s": "Praew checked her <b>eligibility</b> for the scholarship before she wrote her essay.",
     "g": "Noun form; the opposite adjective is ineligible."
    }
   ]
  }
 },
 "u6v1s2": {
  "B1": {
   "key": "Know the word family: one amenity, many amenities; compliment is the noun and complimentary the adjective; eligible goes with for plus a noun.",
   "body": [
    "These questions have a gap. First, look at the words just before and after the gap. They tell you the <strong>part of speech</strong> (word type) you need: a noun, a verb, an adjective or an adverb. After <em>a</em> or <em>an</em>, you need a noun. Then check the meaning. Some options look and sound alike, so check the spelling too. A similar spelling does not mean a similar meaning.",
    "<strong>Amenity</strong> is the singular noun. <strong>Amenities</strong> is the plural. Ads usually use the plural. But after <em>every</em>, <em>each</em> or <em>one</em>, you need the singular: <em>every amenity</em>, <em>one amenity</em>. It is <strong>countable</strong> (you can count it), so <em>three amenities</em> is fine too. An amenity is always a good, useful thing.",
    "<strong>Compliment</strong> with <em>i</em> means kind words of praise. We say <em>pay someone a compliment</em>, or <em>thank someone for a compliment</em>. Spelling matters here. <strong>Complement</strong> with <em>e</em> has a different meaning: something that goes well with something else.",
    "<strong>Complimentary</strong> has two meanings. A complimentary drink is free. But if a person is <em>complimentary about</em> something, she praises it. She says only good things. So look for words of praise near the gap.",
    "<strong>Eligible</strong> goes with <strong>for</strong> plus a noun: <em>eligible for a prize</em>, <em>eligible for a discount</em>. It goes with <strong>to</strong> plus a verb: <em>eligible to enter</em>. No other small word works after eligible. The noun is <em>eligibility</em>. The opposite is <em>ineligible</em> (not eligible)."
   ],
   "examples": [
    {
     "s": "Each <b>amenity</b> in the new park has a sign in Thai and English.",
     "g": "After each, use the singular noun."
    },
    {
     "s": "The campsite lists its <b>amenities</b> on a big board at the gate.",
     "g": "Plural: ads and notices usually use amenities."
    },
    {
     "s": "Bow’s grandmother paid her a <b>compliment</b> on her neat handwriting.",
     "g": "Pay someone a compliment: a noun, spelt with i."
    },
    {
     "s": "Mint’s aunt was <b>complimentary</b> about her first painting.",
     "g": "Complimentary about: praising something."
    },
    {
     "s": "Pim is <b>eligible</b> for the poetry prize because her poem came first.",
     "g": "Eligible for plus a noun."
    }
   ]
  },
  "B2": {
   "key": "Choose the form the slot needs: amenity or amenities, the noun compliment or the adjective complimentary, and eligible for a noun or eligible to a verb.",
   "body": [
    "Family and collocation questions are solved in two steps. First, read the grammar around the gap: a word such as <em>a</em>, <em>every</em> or <em>one</em> needs a noun, <em>very</em> or <em>so</em> needs an adjective, and an adjective such as <em>eligible</em> needs its own preposition. Then check meaning and spelling, because the options often include look-alike words from different families.",
    "<strong>Amenities</strong> is usually plural in ads, but the singular <strong>amenity</strong> is correct after <em>every</em>, <em>each</em> and <em>one</em>, because those words need a singular countable noun. An amenity is a useful feature or service, so the word is always positive. Words that merely begin with the same letters belong to other families and have unrelated meanings.",
    "<strong>Compliment</strong> (with <em>i</em>) means kind words of praise, and it is countable: pay someone a compliment, a lovely compliment. Spelling matters: <strong>complement</strong> (with <em>e</em>) is a different word, meaning something that completes or suits something else.",
    "Besides free, <strong>complimentary</strong> has a second sense: <em>be complimentary about something</em> means to praise it. If the sentence reports only positive words, the speaker is complimentary. A mixture of good and bad feelings is not praise.",
    "<strong>Eligible</strong> takes <strong>for</strong> before a noun (eligible for a discount, eligible for membership) and <strong>to</strong> before a verb (eligible to apply). No other preposition is possible. Related forms: <em>eligibility</em> (noun) and <em>ineligible</em> (opposite), never <s>uneligible</s>."
   ],
   "examples": [
    {
     "s": "The guide describes every <b>amenity</b> on the campus, from the prayer room to the photocopy room.",
     "g": "Every plus a singular countable noun."
    },
    {
     "s": "The town has few local <b>amenities</b>: just a petrol station and a post office.",
     "g": "Plural, the usual form in ads and reviews."
    },
    {
     "s": "Praew took her coach’s remark as a <b>compliment</b>.",
     "g": "Noun, with i: kind words of praise."
    },
    {
     "s": "Fresh mint is a good <b>complement</b> to lime juice.",
     "g": "With e: something that goes well with something else. A different word."
    },
    {
     "s": "The judges were <b>complimentary</b> about the girls’ dance routine.",
     "g": "Be complimentary about: praise it."
    },
    {
     "s": "Teams that finish the race are <b>eligible</b> for a certificate.",
     "g": "Eligible for plus a noun."
    }
   ]
  },
  "C1": {
   "key": "Form questions turn on the slot: a singular amenity after every or one, the noun compliment after an article, complimentary about for praise, and eligible for with a noun but eligible to with a verb.",
   "body": [
    "Read the syntax round the gap before you weigh meaning. Determiners demand a noun, and the number they carry decides singular or plural; intensifiers such as <em>very</em> and <em>so</em> demand an adjective; adjectives like <em>eligible</em> select a fixed preposition. Then eliminate look-alikes, which these items use freely: similar spelling is no evidence of a shared family or meaning.",
    "<strong>Amenity</strong> is a countable noun that ads almost always pluralise, yet <em>every</em>, <em>each</em> and <em>one</em> require the singular: every amenity a family might need. Its meaning is positive by definition, a feature that adds comfort or convenience, so it cannot name a weakness.",
    "<strong>Compliment</strong> (with <em>i</em>) denotes an expression of praise and is countable: pay someone a compliment, fish for compliments. The homophone <strong>complement</strong> (with <em>e</em>) means something that completes or enhances something else; only spelling and sense tell them apart.",
    "Beside its commercial sense of free, <strong>complimentary</strong> means praising: <em>be complimentary about</em> a performance. It signals unmixed approval. A speaker torn between approval and disapproval is not complimentary.",
    "<strong>Eligible</strong> selects <strong>for</strong> with a noun phrase (eligible for a rebate, for membership) and <strong>to</strong> with an infinitive (eligible to compete). Other prepositions are simply ungrammatical here. The noun is <em>eligibility</em> (eligibility criteria), and the negative is <em>ineligible</em>."
   ],
   "examples": [
    {
     "s": "The estate agent listed every <b>amenity</b> within walking distance of the flat.",
     "g": "Singular after every; the plural is the usual ad form."
    },
    {
     "s": "Bow’s piano teacher rarely pays <b>compliments</b>, so her praise meant a great deal.",
     "g": "Countable noun of praise."
    },
    {
     "s": "The sharp lime pickle is a perfect <b>complement</b> to the mild rice soup.",
     "g": "With e: something that completes or balances; a different word."
    },
    {
     "s": "Reviewers were broadly <b>complimentary</b> about the museum’s new wing.",
     "g": "Be complimentary about: praise it."
    },
    {
     "s": "Only full-time students are <b>eligible</b> for the research grant.",
     "g": "Eligible for plus a noun; the noun is eligibility."
    }
   ]
  }
 },
 "u6v1s3": {
  "B1": {
   "key": "In ads and fine print, amenities are the useful facilities a place lists, complimentary describes the free thing, and eligible describes the people who meet the rule.",
   "body": [
    "Ads, notices and reviews often have a gap. Read the whole text first, not only the gap. The other parts of the text are clues. A list of examples, a price, or a rule about who can get something will tell you the word.",
    "<strong>Amenities</strong> often comes just before or after a list. An ad says a place has good amenities, then lists them: a games room, a prayer room, a reading corner. Something you can <em>use</em> during your stay is an amenity. In a review, a guest may complain about poor amenities, like a broken kettle or a dripping tap.",
    "Amenities are things. <strong>Hospitality</strong> is different: it is the friendly welcome from the people. If a review talks about kind, helpful staff, that is hospitality. If it talks about the things in the building, that is amenities.",
    "<strong>Complimentary</strong> in an ad means free. Look for clues like <em>included in the price</em>, <em>free of charge</em> or <em>at no extra cost</em>. In an ad about a service, it does not mean praising.",
    "<strong>Eligible</strong> describes <strong>people</strong>. <strong>Complimentary</strong> describes the free <strong>thing</strong>. Look at this fine print (the small, careful words at the bottom of an ad): <em>card holders are eligible for a complimentary cake on their birthday</em>. The people meet the rule. The cake costs nothing. Before you choose, ask: does the gap describe a person or a thing?",
    "Ads use polite, formal words. Fine print often adds a condition, like <em>subject to availability</em> (only if there is one left). Do not worry about these phrases. Find the person, the thing and the rule."
   ],
   "examples": [
    {
     "s": "Lakeview Camp, Kanchanaburi: tents from 600 baht. <b>Amenities</b> include a first-aid hut, clean toilets and a campfire area.",
     "g": "An ad lists its amenities: things guests can use."
    },
    {
     "s": "Phone charging is <b>complimentary</b> at the shopping centre’s information desk.",
     "g": "In an ad, the free thing is complimentary."
    },
    {
     "s": "Fine print: Diners who book online are <b>eligible</b> for a free dessert, subject to availability.",
     "g": "The people who meet the rule are eligible."
    },
    {
     "s": "Review, 4 stars: The staff were lovely, and the <b>amenities</b> were modern and clean.",
     "g": "Amenities are things; lovely staff show hospitality."
    }
   ]
  },
  "B2": {
   "key": "In ads, reviews and fine print, decide what the gap describes: amenities are the facilities offered, complimentary is the free item, and eligible is the person who meets the condition.",
   "body": [
    "Context items give you a short ad, notice or review. Read the whole text before you look at the options, and decide what the gap must describe: a set of things, a feeling, a person or a rule. The surrounding sentences usually contain the proof: a list of examples, a price, or a condition.",
    "<strong>Amenities</strong> is the ad word for what a place offers: <em>modern amenities</em>, <em>local amenities</em>, <em>the amenities include</em>. When a gap is followed or explained by a list of features or services, amenities is likely. Amenities are things guests use. In a review, complaints about equipment and rooms are complaints about the amenities.",
    "Keep amenities apart from <strong>hospitality</strong>, the friendly, generous treatment guests get from people. A reviewer who praises warm staff is praising hospitality; one who criticises a broken kettle is criticising the amenities.",
    "<strong>Complimentary</strong> in commercial texts means free: included in the price or given at no extra cost. Signals include <em>included</em>, <em>free of charge</em> and <em>on the house</em>. Remember the two senses; in an ad about a service it means free, not praising.",
    "Fine print (the small text with the conditions) often pairs <strong>eligible</strong> and <strong>complimentary</strong>, but they are not interchangeable. Eligible describes the <em>people</em> who meet the condition; complimentary describes the <em>thing</em> they get free. A person cannot be complimentary in this sense, and a service cannot be eligible.",
    "Ad English is formal and compressed: <em>subject to availability</em> (only if there is space), <em>terms and conditions apply</em>, <em>per person</em>. These phrases add conditions, not new meanings, so look past them to the person, the item and the rule."
   ],
   "examples": [
    {
     "s": "Ad: Green Lane Lofts, Nonthaburi. Modern <b>amenities</b> include a co-working room and a small cinema room.",
     "g": "The list proves the word: features residents can use."
    },
    {
     "s": "Bow’s review praised the <b>hospitality</b> of the owners but not the outdated <b>amenities</b>.",
     "g": "People give hospitality; buildings have amenities."
    },
    {
     "s": "Fine print: Customers who order three main dishes are <b>eligible</b> for a <b>complimentary</b> dessert.",
     "g": "Eligible describes the customers; complimentary describes the dessert."
    },
    {
     "s": "Gift wrapping is <b>complimentary</b> for all purchases over 500 baht.",
     "g": "Free, as part of the purchase."
    }
   ]
  },
  "C1": {
   "key": "In commercial texts the gap’s target decides the word: amenities names the facilities on offer, complimentary qualifies the item supplied free, and eligible qualifies the person who satisfies the condition.",
   "body": [
    "Context items embed the word in a realistic ad, notice or review, so the decisive evidence usually lies outside the gap: an enumerated list, a price, or a stated condition. Identify what the gap predicates, a set of facilities, an item, a person or an attitude, before you weigh the options.",
    "<strong>Amenities</strong> is the conventional label for what a property or neighbourhood provides; ads introduce it and then enumerate, while reviews judge it. It denotes concrete things that guests use.",
    "It is equally distinct from <strong>hospitality</strong>, which concerns people: the warmth and generosity of hosts and staff. A reviewer who faults equipment and facilities, however disappointed, is assessing amenities; one who singles out a thoughtful receptionist is assessing hospitality.",
    "<strong>Complimentary</strong>, in this register, means supplied without charge, usually because it is bundled into the price: complimentary parking, a complimentary tasting. Its antonym in pricing language is <em>charged extra</em> or <em>at an additional cost</em>. The praising sense exists, but not when the noun is a product or service.",
    "Fine print typically links <strong>eligible</strong> and <strong>complimentary</strong> in a single clause, and confusing them is the classic error. Eligibility belongs to the person who meets the condition, whereas the item itself is complimentary: a service can be free, but it cannot be eligible.",
    "Expect formal, compressed phrasing such as <em>subject to availability</em>, <em>per night</em> and <em>terms apply</em>; it hedges the offer without changing what each word means."
   ],
   "examples": [
    {
     "s": "Listing: The Clock Tower Inn, Nakhon Phanom. Rooms from 1,200 baht. <b>Amenities</b> include a reading terrace, a games room and a prayer room.",
     "g": "The enumeration confirms the word."
    },
    {
     "s": "Review: The <b>amenities</b> were tired, but the owners’ <b>hospitality</b> made up for it.",
     "g": "Facilities versus the warmth of the people who run the place."
    },
    {
     "s": "Fine print: Annual pass holders are <b>eligible</b> for one <b>complimentary</b> guest pass per month, subject to availability.",
     "g": "Eligible qualifies the people; complimentary qualifies the item."
    },
    {
     "s": "Each concert ticket includes a <b>complimentary</b> programme.",
     "g": "Bundled into the price; nothing extra to pay."
    }
   ]
  }
 },
 "u6v2s1": {
  "B1": {
   "key": "Three culture words: hospitality is a warm welcome for guests, etiquette is the polite rules for a place, and heritage is the traditions and old buildings we keep from the past.",
   "body": [
    "Each question gives a word in a sentence and asks for the closest meaning. The sentence often gives an <strong>example</strong>. An example shows the word, but it is not the meaning. So ask: what is this an example of? Then choose the option that means the same as the word.",
    "<strong>Hospitality</strong> (uncountable noun) means a <strong>friendly, warm welcome</strong> for guests or visitors. Close words are <strong>welcome</strong> and <strong>friendliness</strong>. Hosts show hospitality when they share food, give guests a bed, or help them find their way. These are only examples. The meaning is the kindness behind them. The word looks like <em>hospital</em>, but it has nothing to do with doctors.",
    "<strong>Etiquette</strong> (uncountable noun) means the <strong>polite rules</strong> for how to behave in a place or situation. A close word is <strong>manners</strong>. There is etiquette for weddings, for concerts and for giving gifts. It tells you what polite people do and do not do. It is always about how people behave.",
    "<strong>Heritage</strong> (uncountable noun) means the <strong>traditions</strong>, old buildings and culture that come from the past. People made them long ago, and they passed them down to us. A country keeps them and looks after them. A close word is <strong>traditions</strong>. <em>Cultural heritage</em> is made by people, over many years.",
    "To check your answer, put the close word in place of the word. <em>The family’s hospitality</em> becomes <em>the family’s friendliness</em>. <em>Wedding etiquette</em> becomes <em>wedding manners</em>. <em>Our heritage</em> becomes <em>our traditions</em>. If the sentence still means the same, you are right."
   ],
   "examples": [
    {
     "s": "When Pim’s class visited a school in Laos, the students sang a welcome song and showed them every classroom. It was real <b>hospitality</b>.",
     "g": "Uncountable noun: a warm, friendly welcome."
    },
    {
     "s": "At a Thai wedding, <b>etiquette</b> says guests give money in an envelope.",
     "g": "Uncountable noun: polite rules. Close word: manners."
    },
    {
     "s": "The old city wall and moat of Chiang Mai are part of the city’s <b>heritage</b>.",
     "g": "Uncountable noun: buildings and traditions from the past."
    },
    {
     "s": "The Ubon Candle Festival is part of the province’s <b>heritage</b>.",
     "g": "Heritage is passed down from older people to younger people."
    }
   ]
  },
  "B2": {
   "key": "Hospitality is a warm, generous welcome, etiquette is the accepted rules of polite behaviour, and heritage is the culture and traditions a society passes down.",
   "body": [
    "Closest-meaning items often give an example of the word in the same sentence, so the trap is to choose the example instead of the meaning. Ask what category the example belongs to, then pick the option that names that category and could replace the word.",
    "<strong>Hospitality</strong> (uncountable noun) is friendly, generous treatment of guests and visitors, so <strong>welcome</strong> and <strong>friendliness</strong> are close. Sharing food, offering a bed or showing visitors around are all examples of it; the word itself means the kindness, not the activity. Collocations: warm hospitality, show hospitality to someone. Despite the spelling, it is unrelated to <em>hospital</em>.",
    "<strong>Etiquette</strong> (uncountable noun) is the set of accepted rules for polite behaviour in a particular place or situation, so <strong>manners</strong> or <strong>polite rules</strong> are the closest meanings. Collocations: wedding etiquette, business etiquette, social etiquette. It always describes conduct: how people should act.",
    "<strong>Heritage</strong> (uncountable noun) means the traditions, buildings, crafts and customs that a community has had for a long time and wants to keep for later generations, so <strong>traditions</strong> is close. Cultural heritage is created by people, over centuries; it is old by definition and passed from one generation to the next. Collocations: cultural heritage, national heritage, a rich heritage.",
    "A quick check: replace the word with its close meaning and reread. If the sentence still says the same thing, the option is right."
   ],
   "examples": [
    {
     "s": "Hana’s host family in Seoul met her at the airport with a handmade sign. Their <b>hospitality</b> made the first night easy.",
     "g": "Warm, generous treatment of a guest."
    },
    {
     "s": "Concert <b>etiquette</b> means staying quiet and keeping your phone in your bag during the music.",
     "g": "The accepted polite behaviour for one situation."
    },
    {
     "s": "Bow made a poster about gift-giving <b>etiquette</b> for the new students in her class.",
     "g": "Polite rules; close word: manners."
    },
    {
     "s": "Muay Thai is part of Thailand’s cultural <b>heritage</b>.",
     "g": "Traditions passed down for generations."
    }
   ]
  },
  "C1": {
   "key": "Hospitality denotes generous, welcoming treatment of guests, etiquette the conventions of polite conduct in a given setting, and heritage the traditions and built culture a society inherits and preserves.",
   "body": [
    "When a sentence supplies an instance of the word, the instance is evidence, not a paraphrase: an option that names the instance is a distractor. Abstract upward to the category the instance illustrates, then test the candidate by substitution.",
    "<strong>Hospitality</strong> (uncountable) is the generous and friendly reception of guests, so <strong>welcome</strong> or <strong>friendliness</strong> paraphrases it; it also names the hotel and restaurant industry. Any particular act, a meal, a spare room or a guided walk, merely exemplifies it. It shares a Latin root with <em>host</em> and, historically, <em>hospital</em>, but in modern English the meanings have parted entirely.",
    "<strong>Etiquette</strong> (uncountable) denotes the conventional code of polite behaviour in a particular community or situation: business, wedding or online etiquette. <strong>Manners</strong> is the nearest everyday equivalent, though strictly manners belong to the individual, while etiquette is the shared code those manners follow. Either way, the word is about conduct.",
    "<strong>Heritage</strong> (uncountable) refers to the traditions, monuments, crafts and values a society has inherited and chooses to preserve: cultural, national or architectural heritage. <strong>Traditions</strong> is a fair paraphrase. Two features define it: it is handed down from the past, and it is valued as something to keep. <em>Cultural heritage</em> is the product of human activity over time.",
    "Do not confuse heritage with <em>inheritance</em>, money or property received from a relative who has died; the root is shared, the meaning is not."
   ],
   "examples": [
    {
     "s": "The owners’ <b>hospitality</b> went well beyond the booking: they phoned three clinics to find Pim a dentist on a public holiday.",
     "g": "The phone calls are an instance of it, not its meaning."
    },
    {
     "s": "Wedding <b>etiquette</b> in many Thai families says that guests should wear bright colours rather than black.",
     "g": "The shared code; guests show good manners by following it."
    },
    {
     "s": "Many Bangkok residents see Hua Lamphong station as part of the city’s architectural <b>heritage</b>.",
     "g": "Inherited from the past and valued as worth keeping."
    },
    {
     "s": "She received a small <b>inheritance</b> from her grandfather.",
     "g": "Not heritage: money or property passed down within a family."
    }
   ]
  }
 },
 "u6v2s2": {
  "B1": {
   "key": "Learn the family and partners: hospitable is the adjective, we show hospitality to guests, netiquette is etiquette online, a breach of etiquette is breaking it, and a protected place is a World Heritage Site.",
   "body": [
    "These questions have a gap. Look at the word before the gap. After <em>very</em> or <em>so</em>, you need an adjective. After <em>a</em>, you need a noun. Some answers are part of a <strong>fixed phrase</strong> (words that always go together). Learn those phrases as one piece.",
    "The <strong>hospitality</strong> family: <em>hospitality</em> is the noun. <strong>Hospitable</strong> is the adjective: <em>a hospitable family</em>, <em>they were very hospitable</em>. It means friendly and generous to guests. <em>Hospitably</em> is the adverb. It tells you how someone does something. The opposite adjective is <strong>inhospitable</strong> (unfriendly to guests, or hard to live in). A <em>hospital</em> is not in this family.",
    "Hospitality has a verb partner: <strong>show</strong>. Hosts <em>show hospitality to</em> their guests. The hosts give it. The guests <em>receive</em> it, and they <em>thank</em> the hosts <em>for their hospitality</em>.",
    "The <strong>etiquette</strong> family: <strong>netiquette</strong> is <em>net</em> plus <em>etiquette</em>. It means the polite rules on the internet, for chats, emails and posts. When someone breaks the rules of etiquette, we call it <strong>a breach of etiquette</strong>. This is a fixed phrase. <em>Breach</em> means breaking a rule or a promise. Etiquette is uncountable: never say <s>etiquettes</s>.",
    "The <strong>heritage</strong> family: UNESCO keeps a list of very important places in the world. Each one is a <strong>World Heritage Site</strong>. Learn the words together: <em>a UNESCO World Heritage Site</em>. Do not change any of them. Heritage is uncountable too: <em>a rich heritage</em> is fine, but <s>heritages</s> is wrong."
   ],
   "examples": [
    {
     "s": "Our <b>hospitable</b> neighbours brought soup every day when Mai’s mother was ill.",
     "g": "Adjective: friendly and generous to guests and visitors."
    },
    {
     "s": "Mai’s grandparents <b>showed</b> great <b>hospitality</b> to her new classmates at the weekend.",
     "g": "Show hospitality to someone: the hosts give it."
    },
    {
     "s": "Good <b>netiquette</b> means you do not send ten messages in a row to a busy friend.",
     "g": "Netiquette: etiquette online."
    },
    {
     "s": "Talking loudly during a school assembly is a <b>breach of etiquette</b>.",
     "g": "Fixed phrase: breaking the polite rules."
    },
    {
     "s": "UNESCO lists Angkor Wat in Cambodia as a <b>World Heritage Site</b>.",
     "g": "Fixed name for a place on UNESCO’s list."
    },
    {
     "s": "The mountain road is cold and <b>inhospitable</b> in winter.",
     "g": "Opposite adjective: unfriendly, hard for visitors."
    }
   ]
  },
  "B2": {
   "key": "Use hospitable after very or so, show hospitality to guests, netiquette for online etiquette, a breach of etiquette for breaking it, and the fixed name World Heritage Site.",
   "body": [
    "In family and collocation items, the grammar before the gap narrows the choice: an intensifier such as <em>very</em> or <em>so</em> needs an adjective; an article needs a noun. Fixed phrases cannot be rebuilt from synonyms, so learn them whole.",
    "<strong>Hospitality</strong> is the uncountable noun; <strong>hospitable</strong> is the adjective (a hospitable family, so hospitable to visitors); <em>hospitably</em> is the adverb; <strong>inhospitable</strong> is the opposite, used for unwelcoming people and for harsh places such as deserts. <em>Hospital</em> only looks related. Choose the adjective whenever the sentence describes what kind of hosts people are.",
    "The main verb partner of hospitality is <strong>show</strong>: hosts <em>show hospitality to</em> visitors, and the visitors <em>receive</em> or <em>enjoy</em> it. You can also <em>thank someone for their hospitality</em>. Keep the roles straight: the giver shows it, the guest receives it.",
    "<strong>Etiquette</strong> is uncountable and builds compounds: business, wedding or social etiquette, and <strong>netiquette</strong> (net plus etiquette), the code of polite behaviour online. Breaking the code is <strong>a breach of etiquette</strong>; <em>breach</em> is the formal noun for breaking a rule, a promise or a contract, and it is the fixed partner here.",
    "<strong>Heritage</strong> is also uncountable (a rich heritage, our national heritage). Its best-known compound is UNESCO’s official title, <strong>World Heritage Site</strong>. The words are fixed, so no synonym can replace <em>Heritage</em> or <em>Site</em>. Related words: <em>heritage building</em>, <em>heritage trail</em>, and the verb <em>inherit</em>."
   ],
   "examples": [
    {
     "s": "Bow’s grandmother is the most <b>hospitable</b> person in the village; nobody leaves her house hungry.",
     "g": "Adjective, describing the kind of host."
    },
    {
     "s": "Volunteers at the fun run <b>showed</b> real <b>hospitality</b> to every runner, handing out cold towels at the finish.",
     "g": "Show hospitality to: the host is the giver."
    },
    {
     "s": "Her cousin’s office has strict email <b>netiquette</b>: short subject lines and no reply-all.",
     "g": "Etiquette for online communication."
    },
    {
     "s": "Answering a phone call in the middle of a job interview is a clear <b>breach of etiquette</b>.",
     "g": "Fixed phrase: breaking the accepted rules."
    },
    {
     "s": "Hoi An in Vietnam has been on UNESCO’s list as a <b>World Heritage Site</b> since 1999.",
     "g": "UNESCO’s fixed title: all three words."
    }
   ]
  },
  "C1": {
   "key": "Collocation decides these: the adjective hospitable, hospitality shown to guests, netiquette as the online code, a breach of etiquette, and UNESCO’s fixed title World Heritage Site.",
   "body": [
    "These items combine word form and fixed partnership. Word-class slots are diagnosed from the syntax, and collocations must be recalled rather than reasoned, because near-synonyms that make logical sense can still be unidiomatic.",
    "From <strong>hospitality</strong> come the adjective <strong>hospitable</strong>, the adverb <em>hospitably</em> and the antonym <strong>inhospitable</strong>, which describes both grudging hosts and hostile terrain (an inhospitable climate). <em>Hospital</em> shares a distant root but no current sense. When a clause characterises hosts after <em>very</em>, <em>so</em> or a linking verb, an adjective is required.",
    "Hospitality takes <strong>show</strong> or the more formal <em>extend</em>: <em>extend hospitality to a delegation</em>. The direction matters: hosts show or extend it, while guests receive, enjoy or repay it, and the gracious response is to <em>thank someone for their hospitality</em>.",
    "<strong>Etiquette</strong> is uncountable and readily compounds: business, social and, by blending, <strong>netiquette</strong>, the norms of polite online behaviour. A violation is <strong>a breach of etiquette</strong>; <em>breach</em> is the established noun for breaking a rule, contract or trust, and it is the only idiomatic noun in this frame.",
    "<strong>Heritage</strong> is uncountable and appears in fixed institutional names, above all UNESCO’s <strong>World Heritage Site</strong>. The title is frozen, so plausible substitutes for either noun are wrong. Related forms include <em>heritage site</em>, <em>heritage conservation</em> and the verb <em>inherit</em>."
   ],
   "examples": [
    {
     "s": "Pim’s aunt in Korat is endlessly <b>hospitable</b>, introducing every visitor to half the street.",
     "g": "Adjective after a linking verb; it characterises the host."
    },
    {
     "s": "The old couple next door have <b>extended</b> their <b>hospitality</b> to every new family on the street.",
     "g": "Extend, a formal partner of show; the hosts are the givers."
    },
    {
     "s": "Copying the whole office into a personal complaint is a notorious <b>breach of</b> email <b>etiquette</b>.",
     "g": "Breach, the fixed noun for breaking a code."
    },
    {
     "s": "<b>Netiquette</b> frowns on sending voice messages to people who have asked for text.",
     "g": "A blend of net and etiquette."
    },
    {
     "s": "Luang Prabang, in Laos, was inscribed as a <b>World Heritage Site</b> in 1995.",
     "g": "UNESCO’s frozen title; neither noun can be swapped."
    },
    {
     "s": "The plateau is famously <b>inhospitable</b>: cold, dry and almost treeless.",
     "g": "Antonym used of places as well as people."
    }
   ]
  }
 },
 "u6v2s3": {
  "B1": {
   "key": "In notices and reviews, a set of polite habits is etiquette, a warm welcome or the hotel and restaurant business is hospitality, and old culture that people value and keep is heritage.",
   "body": [
    "These texts are real-life notices, ads, guides and reviews. Read the whole text before you choose. Then ask what the gap is about. Is it how people should behave? Is it how hosts treat guests? Is it something old that a place keeps from the past?",
    "<strong>Etiquette</strong> is the whole set of polite habits for one place or situation. Speaking quietly and waiting your turn are examples. It is always about <em>behaviour</em>. Etiquette is not the law. Nobody gets a fine, but people may think you are rude. There is etiquette for many places: a wedding, a concert, a classroom. At work, it is called <em>business etiquette</em>.",
    "<strong>Hospitality</strong> has two uses. In a review or an ad, it is the <strong>warm welcome</strong> from hosts. Great hospitality makes guests feel at home. Hospitality comes from people. Second, <strong>hospitality</strong> is also the name of a <strong>job area</strong>: hotels, restaurants and tourism. If you <em>work in hospitality</em>, you might be a hotel receptionist, a chef or an event planner.",
    "<strong>Heritage</strong> appears in guides about old places, crafts and customs. It is always something from the past. A community values it and wants to keep it, like an old market street or a traditional dance. People talk about <em>preserving</em> (keeping safe) their heritage.",
    "Keep the unit’s nouns apart. Etiquette is rules for behaviour. Hospitality is a welcome, or the hotel business. Heritage is old culture. <strong>Amenities</strong>, from the first group, are useful things in a building."
   ],
   "examples": [
    {
     "s": "At a concert, good <b>etiquette</b> means you keep your phone off and stay in your seat until the interval.",
     "g": "Etiquette: polite behaviour for one place."
    },
    {
     "s": "Review: The owners’ <b>hospitality</b> was the best part of our trip: they knew our names before we arrived.",
     "g": "Hospitality: the warm welcome from people."
    },
    {
     "s": "Bow’s uncle works in <b>hospitality</b>: he runs two restaurants in Hua Hin.",
     "g": "Hospitality: also the hotel and restaurant business."
    },
    {
     "s": "Guide: The old wooden market at Sam Chuk is part of Suphanburi’s <b>heritage</b>.",
     "g": "Heritage: old culture that people value and keep."
    }
   ]
  },
  "B2": {
   "key": "Context decides it: rules for polite behaviour are etiquette, a host’s warm welcome or the hotel and restaurant industry is hospitality, and valued culture from the past is heritage.",
   "body": [
    "In notices, guides, ads and reviews, read the whole text and decide what the gap refers to: a code of behaviour, the way people are treated, a business sector, or culture inherited from the past. The examples around the gap are the proof, so ask what they have in common.",
    "<strong>Etiquette</strong> is the word for a whole set of polite habits in one place or situation: <em>office etiquette</em>, <em>concert etiquette</em>. Every part of it concerns how to behave. Etiquette is social, not legal: breaking it makes you look rude, not guilty. The workplace version is <em>business etiquette</em>.",
    "<strong>Hospitality</strong> in ads and reviews is the warm, generous welcome that hosts give, the thing that makes guests feel at home. It comes from people, unlike a place’s facilities. The word also names an industry: <em>work in hospitality</em>, <em>the hospitality industry</em>, <em>a hospitality degree</em>, covering hotels, restaurants and tourism.",
    "<strong>Heritage</strong> in guides and notices refers to buildings, customs and crafts that a community has inherited and values: <em>part of the city’s heritage</em>, <em>preserve our heritage</em>, <em>a heritage trail</em>. It is defined by age and value, so it differs from modern facilities and from rules of behaviour.",
    "Across the unit, keep four nouns apart: <strong>amenities</strong> (useful things in a place), <strong>hospitality</strong> (a warm welcome, or the industry), <strong>etiquette</strong> (rules for polite behaviour) and <strong>heritage</strong> (valued culture from the past)."
   ],
   "examples": [
    {
     "s": "In Bow’s mother’s office, kitchen <b>etiquette</b> is simple: everyone washes their own cup and keeps the microwave clean.",
     "g": "The shared polite habits of one place."
    },
    {
     "s": "Review: Staff learnt our names on the first day; that kind of <b>hospitality</b> is rare in a big city hotel.",
     "g": "The welcome from people, not the facilities."
    },
    {
     "s": "Bow’s cousin is studying for a degree in <b>hospitality</b> management.",
     "g": "The industry sense: hotels, restaurants and tourism."
    },
    {
     "s": "Leaflet: The Phi Ta Khon festival in Loei, with its bright masks and music, is part of the province’s living <b>heritage</b>.",
     "g": "Inherited, valued culture."
    }
   ]
  },
  "C1": {
   "key": "In functional texts the gap’s referent decides: a code of conduct is etiquette, hosts’ generosity or the sector built on it is hospitality, and valued, inherited culture is heritage.",
   "body": [
    "Notices, guides and reviews give dense evidence around the gap; generalise from it. A series of instructions about conduct, an account of how hosts treated a guest, a career, or a reference to what the past has handed down each points to a different noun.",
    "<strong>Etiquette</strong> names a whole code: the many small conventions of conduct expected in one setting. It is a social code rather than a legal one, enforced by disapproval, not penalties. Domain compounds are productive: business, dining and social etiquette.",
    "<strong>Hospitality</strong> has two senses that context separates cleanly. In reviews and homestay ads it is the warmth and generosity of hosts, a human quality that no building can supply. In discussions of careers it is the sector itself: <em>the hospitality industry</em>, <em>a career in hospitality</em>, spanning hotels, restaurants, events and tourism.",
    "<strong>Heritage</strong> in tourism and conservation writing denotes what a community has inherited and judges worth keeping: <em>architectural heritage</em>, <em>intangible heritage</em> such as music and festivals, <em>heritage conservation</em>. Inheritance and value are both essential; age alone is not enough, and modern conveniences never qualify.",
    "Because these items reuse the unit’s other nouns as distractors, a firm definition of each is the quickest filter: <strong>amenities</strong> are functional facilities, <strong>hospitality</strong> is people’s generosity or the sector, <strong>etiquette</strong> is a behavioural code, and <strong>heritage</strong> is valued inheritance."
   ],
   "examples": [
    {
     "s": "Gallery <b>etiquette</b> asks visitors to keep a respectful distance from the paintings and to lower their voices.",
     "g": "A code of conduct, enforced by social pressure."
    },
    {
     "s": "Review: Few hotels at this price offer such genuine <b>hospitality</b>: the night porter stayed up to help us call our bank.",
     "g": "The human sense: warmth and generosity."
    },
    {
     "s": "Praew’s sister left banking for a career in <b>hospitality</b>, managing events at a convention centre.",
     "g": "The sector sense."
    },
    {
     "s": "The northern dialect, kham mueang, is part of Lanna’s intangible <b>heritage</b>.",
     "g": "Inherited culture valued enough to sustain."
    }
   ]
  }
 },
 "u6v3s1": {
  "B1": {
   "key": "Four review words: live up to means be as good as people expected, a drawback is a disadvantage, sarcastic means mocking by saying the opposite, and ambivalent means having two opposite feelings.",
   "body": [
    "Some questions ask for the closest meaning. Others ask for the <strong>opposite</strong>. Read the instruction first. For an opposite, find the meaning first, then choose the word that means the reverse. Be careful: a word with the <em>same</em> meaning is often in the options too.",
    "<strong>Live up to</strong> (phrasal verb) means to be <strong>as good as</strong> people expected or were promised. A close word is <strong>match</strong>. Something can live up to its name or its reputation (what people say about it). It can also live up to the hype (a lot of excited talk). The opposite is <strong>fall short of</strong>: not as good as people expected.",
    "<strong>Drawback</strong> (countable noun) means a <strong>disadvantage</strong>: one bad point in something that is mostly good. The opposite is an <strong>advantage</strong> or a <strong>benefit</strong>. We often say <em>the only drawback</em> or <em>the main drawback</em>. A drawback is a feature of a thing or a plan.",
    "<strong>Sarcastic</strong> (adjective) means <strong>mocking</strong> (making fun of someone or something in an unkind way). A sarcastic person says the opposite of what she means. She says ‘How lovely!’ about something terrible. It can sound funny, but the real point is to mock. The opposite of sarcastic is <strong>sincere</strong>: meaning exactly what you say. To spot sarcasm, compare the words with the facts.",
    "<strong>Ambivalent</strong> (adjective) means having <strong>two opposite feelings</strong> at the same time, like happy and sad. A close phrase is <strong>in two minds</strong>, or <em>mixed feelings</em>. It is close to undecided. The opposite is <strong>certain</strong> or sure. Ambivalent is not the same as not caring. An ambivalent person cares a lot, in two directions."
   ],
   "examples": [
    {
     "s": "The school sports day <b>lived up to</b> everyone’s hopes.",
     "g": "Phrasal verb: it was as good as people expected."
    },
    {
     "s": "The second book in the series <b>fell short of</b> the first.",
     "g": "The opposite of live up to: worse than expected."
    },
    {
     "s": "One <b>drawback</b> of living far from school is getting up before sunrise.",
     "g": "Countable noun: a disadvantage."
    },
    {
     "s": "When the printer broke for the fourth time, Pim said, ‘Wonderful, my favourite machine.’ She was being <b>sarcastic</b>.",
     "g": "Adjective: mocking; her words mean the opposite."
    },
    {
     "s": "Bow feels <b>ambivalent</b> about her new haircut: she likes the style but misses her long hair.",
     "g": "Adjective: two opposite feelings at once."
    }
   ]
  },
  "B2": {
   "key": "Live up to means match expectations (opposite: fall short of), a drawback is a disadvantage, sarcastic means mocking (opposite: sincere), and ambivalent means in two minds (opposite: certain).",
   "body": [
    "Read the instruction before the options: some items ask for the closest meaning and some for the opposite. For an opposite, settle the meaning first, then look for its reverse; the options often include a synonym to catch students who stop too early.",
    "<strong>Live up to</strong> (phrasal verb) means to reach the standard people expected, hoped for or were promised, so <strong>match</strong> and <strong>be as good as</strong> are close. Typical objects are expectations, a reputation, a name and the hype. The opposite is <strong>fall short of</strong>, and the negative <em>fail to live up to</em> is very common in reviews.",
    "<strong>Drawback</strong> (countable noun) is a disadvantage: a feature that makes something less attractive or useful, usually something that is otherwise good. Its opposites are <strong>advantage</strong> and <strong>benefit</strong>; reviews often weigh benefits and drawbacks. Collocations: the main drawback, the only drawback, a major drawback.",
    "<strong>Sarcastic</strong> (adjective) describes words that mean the opposite of what they say, used to mock or criticise, so <strong>mocking</strong> is the closest meaning. A sarcastic speaker praises something bad, and the facts show she does not mean it. Its opposite is <strong>sincere</strong>, meaning what you say. Sarcasm can be funny, but its core is mockery, not simple humour.",
    "<strong>Ambivalent</strong> (adjective) means having mixed feelings, two opposite reactions at once, so <strong>in two minds</strong> is the best paraphrase; undecided and unsure are near it. The opposite is <strong>certain</strong> or sure. It is different from <em>indifferent</em> (not interested): an ambivalent person feels strongly, but in two directions."
   ],
   "examples": [
    {
     "s": "The science fair <b>lived up to</b> all the excitement in the school newsletter.",
     "g": "It matched what people had expected."
    },
    {
     "s": "Online shopping is quick, but one <b>drawback</b> is that you cannot try clothes on.",
     "g": "A disadvantage of something that is otherwise convenient."
    },
    {
     "s": "‘Oh, brilliant, another group project,’ Praew said, in a <b>sarcastic</b> tone.",
     "g": "Positive words, unhappy meaning: mocking. The opposite is sincere."
    },
    {
     "s": "Nam is <b>ambivalent</b> about joining the debate team: it sounds exciting, but it takes every Saturday.",
     "g": "In two minds; the opposite is certain."
    },
    {
     "s": "The band’s second album <b>fell short of</b> its first.",
     "g": "The opposite of live up to."
    }
   ]
  },
  "C1": {
   "key": "Live up to means meet an expected standard (antonym: fall short of), a drawback is a disadvantage of something otherwise good, sarcastic means mocking through inverted praise (antonym: sincere), and ambivalent means torn between opposing feelings (antonym: certain).",
   "body": [
    "Synonym and antonym items share a trap: a distractor that would be correct for the other task. For an antonym item, first fix the paraphrase, then reverse it; an option that merely restates the meaning is the classic wrong choice.",
    "<strong>Live up to</strong> (three-part phrasal verb) means to meet the standard set by expectation, promise or reputation, so <strong>match</strong> is the tightest paraphrase. Its objects are standards: expectations, a reputation, a name, the hype. Its antonym is <strong>fall short of</strong>. Exceeding expectations is a different idea again, since live up to means equal, not surpass.",
    "<strong>Drawback</strong> (countable noun) is a feature that reduces the appeal or usefulness of something, typically something otherwise attractive: hence <em>the only drawback</em>. It is a synonym of <strong>disadvantage</strong> and an antonym of <strong>advantage</strong> or <strong>benefit</strong>. It names a property of a thing or plan, not an event and not a person’s feeling.",
    "<strong>Sarcastic</strong> (adjective) describes remarks whose literal meaning is the reverse of the intended one, used to mock or criticise; <strong>mocking</strong> is the standard paraphrase. The signal is a clash between approving words and a bad situation. Its antonym is <strong>sincere</strong>. Sarcasm may amuse, but humour is incidental; the defining element is hostility disguised as approval.",
    "<strong>Ambivalent</strong> (adjective) describes being torn between contradictory feelings, attracted and repelled at once: <strong>in two minds</strong>. Its antonym is <strong>certain</strong>; <em>unsure</em> and <em>undecided</em> lie on the same side as ambivalent. Distinguish it from <em>indifferent</em>, which means lacking interest: the ambivalent person feels too much, not too little."
   ],
   "examples": [
    {
     "s": "The renovated planetarium <b>lived up to</b> the glowing preview articles.",
     "g": "It met the standard they set; it did not necessarily surpass it."
    },
    {
     "s": "The scholarship is generous; its one <b>drawback</b> is the bond of two years’ work in a rural school.",
     "g": "A disadvantage within an attractive package."
    },
    {
     "s": "Mai’s <b>sarcastic</b> ‘Thrilling!’ when the projector failed made even the speaker laugh.",
     "g": "Approving word, disapproving intent; the antonym is sincere."
    },
    {
     "s": "Pim remains <b>ambivalent</b> about her violin lessons: she loves performing but dreads practising.",
     "g": "Torn between opposing feelings; not indifferent."
    },
    {
     "s": "Her first novel <b>fell short of</b> the publisher’s bold claims.",
     "g": "Antonym of live up to."
    }
   ]
  }
 },
 "u6v3s2": {
  "B1": {
   "key": "Learn the forms: live up to always has both up and to; drawback is countable; sarcasm and ambivalence are the nouns, sarcastic and ambivalent the adjectives, and sarcastically and ambivalently the adverbs.",
   "body": [
    "First, find the <strong>part of speech</strong> the gap needs. After <em>her</em>, <em>my</em> or <em>the</em>, you need a noun. After a small word like <em>of</em> or <em>with</em>, you need a noun too. After a verb like <em>said</em> or <em>answered</em>, you often need an adverb. An adverb says how, and it usually ends in <em>-ly</em>. Before a noun, or after <em>is</em> or <em>was</em>, you need an adjective. Then check the meaning.",
    "<strong>Live up to</strong> is a three-word verb. You need all three words: <em>live</em>, <em>up</em> and <em>to</em>. Only the first word changes: <em>lives up to</em>, <em>lived up to</em>, <em>living up to</em>. Do not drop <em>up</em> or <em>to</em>, and do not change them for other small words. <em>Fail to live up to</em> means it was not as good as expected.",
    "<strong>Drawback</strong> is a countable noun: one drawback, two drawbacks. It is one word, not two. A drawback is a bad feature that something has: a weak point of a place, a thing or a plan. It stays with the thing; it is not something that happens once.",
    "The <strong>sarcastic</strong> family: <em>sarcasm</em> is the noun. It is uncountable, so do not add <em>-s</em>. <em>Sarcastic</em> is the adjective: <em>a sarcastic comment</em>. <em>Sarcastically</em> is the adverb: <em>she answered sarcastically</em>. Check the slot first. Then check the meaning: is the speaker saying the opposite of what she means?",
    "The <strong>ambivalent</strong> family: <em>ambivalence</em> is the noun (mixed feelings). <em>Ambivalent</em> is the adjective. <em>Ambivalently</em> is the adverb. Be careful with <em>ambiguity</em> and <em>ambiguous</em>. They look similar, but they mean having more than one possible meaning, like an unclear sentence. They are not about feelings. And a person who is clearly annoyed is not ambivalent: she has one strong feeling, not two."
   ],
   "examples": [
    {
     "s": "Did the new phone <b>live up to</b> your expectations?",
     "g": "Three words: live, up, to."
    },
    {
     "s": "The plan has two <b>drawbacks</b>: it costs a lot and it takes a long time.",
     "g": "Countable noun, plural."
    },
    {
     "s": "Bow uses <b>sarcasm</b> too often, and it sometimes hurts her friends.",
     "g": "Noun, uncountable: no -s."
    },
    {
     "s": "Pim’s brother writes his birthday cards <b>sarcastically</b>, so nobody knows if he means them.",
     "g": "Adverb: it says how he writes."
    },
    {
     "s": "Fah’s <b>ambivalence</b> about the new school bag was clear: she liked the colour but not the size.",
     "g": "Noun: mixed feelings."
    }
   ]
  },
  "B2": {
   "key": "Read the slot: live up to needs both particles, drawback is a countable noun, sarcasm and ambivalence are the nouns, and a verb of speaking takes an adverb such as sarcastically.",
   "body": [
    "Form questions are about the slot. A possessive or an article needs a noun; a verb of speaking such as <em>said</em> or <em>replied</em> is usually followed by an adverb of manner; a linking verb such as <em>was</em> or <em>felt</em> takes an adjective. Then check meaning: several options may fit the grammar but not the situation.",
    "<strong>Live up to</strong> is a three-part phrasal verb, and both particles are fixed: <em>live up to the hype</em>, <em>fail to live up to expectations</em>. Only <em>live</em> changes form (lives, lived, living). Other combinations of <em>live</em> and a particle exist, but they mean different things, so they cannot replace it.",
    "<strong>Drawback</strong> is countable (one drawback, several drawbacks) and names a disadvantage, a feature of something. It is a lasting feature of a product, place or plan, not an event, and it is written as one word.",
    "<strong>Sarcasm</strong> (uncountable noun), <strong>sarcastic</strong> (adjective), <strong>sarcastically</strong> (adverb). Use the noun after prepositions and possessives (a note of sarcasm, heavy with sarcasm), the adjective before a noun or after <em>be</em>, and the adverb after a verb of speaking. Meaning check: the speaker uses positive words for a bad situation, and her tone or body language shows she means the opposite.",
    "<strong>Ambivalence</strong> (noun), <strong>ambivalent</strong> (adjective) and <strong>ambivalently</strong> (adverb) all concern mixed feelings. The look-alike <em>ambiguity</em> (adjective <em>ambiguous</em>) means more than one possible meaning, a property of words, not of feelings. Also check the meaning against the scene: someone clearly annoyed or clearly delighted is not ambivalent."
   ],
   "examples": [
    {
     "s": "Few school trips <b>live up to</b> the excitement of the night before.",
     "g": "Both particles stay; only live changes."
    },
    {
     "s": "Pim compared two laptops and found one big <b>drawback</b> in the cheaper one: its dim screen.",
     "g": "Countable: a drawback, two drawbacks."
    },
    {
     "s": "The columnist is famous for her sharp <b>sarcasm</b>.",
     "g": "Uncountable noun after a possessive and an adjective."
    },
    {
     "s": "Bow’s cousin reviews films <b>sarcastically</b>, praising the worst ones most.",
     "g": "Adverb: it says how she does it."
    },
    {
     "s": "Praew’s <b>ambivalence</b> about the scholarship surprised her parents.",
     "g": "Noun after a possessive: mixed feelings."
    }
   ]
  },
  "C1": {
   "key": "Slot and meaning together: live up to keeps both particles, drawback is a countable noun naming a feature, sarcasm and ambivalence are the nouns, and verbs of speaking take manner adverbs such as sarcastically.",
   "body": [
    "Identify the word class the slot demands, then confirm sense: possessives and prepositions require nouns, verbs of saying favour manner adverbs, and linking verbs take adjectives. Distractors here are morphological siblings and look-alike compounds, so form and meaning must both agree.",
    "<strong>Live up to</strong> is a phrasal-prepositional verb whose particles are frozen: <em>live up to</em> a reputation, the hype, one’s name. Only the lexical verb inflects. Other combinations of <em>live</em> and a particle carry unrelated meanings, so substituting either particle produces nonsense or a different verb.",
    "<strong>Drawback</strong> is countable and denotes a disadvantageous feature. It names a standing weakness of a place, product or plan, a property rather than an incident, and it is a single closed compound.",
    "The <strong>sarcasm</strong> family distributes cleanly: the uncountable noun after prepositions (a trace of sarcasm, dripping with sarcasm), the adjective attributively or after a linking verb, and the adverb modifying verbs of speaking. Semantically, the cue is incongruity: effusive words in a disappointing situation, often reinforced by tone or gesture.",
    "<strong>Ambivalence</strong>, <strong>ambivalent</strong> and <strong>ambivalently</strong> concern conflicted feeling. They are distinct from <em>ambiguity</em> and <em>ambiguous</em>, which describe language open to more than one interpretation. And the sense must fit: an unmistakably irritated or delighted speaker is not ambivalent, whatever the grammar allows."
   ],
   "examples": [
    {
     "s": "Few second albums <b>live up to</b> the first ones that made the band famous.",
     "g": "Frozen particles; only live inflects."
    },
    {
     "s": "The plan’s chief <b>drawback</b> is its cost, not its timing.",
     "g": "A standing weakness; countable."
    },
    {
     "s": "<b>Sarcasm</b> rarely survives in emails, where nobody can hear your tone.",
     "g": "Uncountable noun as a subject."
    },
    {
     "s": "The critic summed up the musical <b>sarcastically</b> as a triumph of volume over talent.",
     "g": "Manner adverb modifying the verb."
    },
    {
     "s": "Her <b>ambivalence</b> towards the city never quite faded.",
     "g": "Noun: conflicted feeling; not ambiguity, which concerns meaning."
    }
   ]
  }
 },
 "u6v3s3": {
  "B1": {
   "key": "In reviews: did not live up to means worse than promised, a drawback is the bad point, sarcastic praise is really a complaint, and an ambivalent reviewer feels two ways.",
   "body": [
    "Reviews give good points and bad points. Read the whole review and decide: is the writer happy, unhappy, or both? Then check the facts. Sometimes the words sound happy, but the facts are bad.",
    "<strong>Live up to</strong> compares a promise with the real thing. The promise can be photos, an ad, a description or what other people say. If the real thing was as good as the promise, it <em>lived up to</em> it. If it was worse, it <em>did not live up to</em> it. Then the writer is disappointed, because the promise was bigger than the real thing.",
    "A <strong>drawback</strong> is the bad point in a review. Many reviews praise first, then say <em>the only drawback is</em> or <em>the biggest drawback is</em>. A drawback is a feature: a part of the place or thing that stays the same. It is not a sudden event. It is always a complaint, never praise.",
    "<strong>Sarcastic</strong> words sound like praise, but they mean the opposite. Check the facts. If the soup was cold and salty and the writer says <em>What a wonderful dinner</em>, she is sarcastic. Real, sincere praise is <strong>complimentary</strong>. Sarcastic praise is really a complaint.",
    "<strong>Ambivalent</strong> describes a reviewer with two opposite feelings: she loves one part and dislikes another, so she cannot decide. It is about a person’s <em>feelings</em>. A drawback is about a <em>thing</em>. So a person feels ambivalent, but a place has a drawback."
   ],
   "examples": [
    {
     "s": "Review: The dolphin tour did not <b>live up to</b> the guide’s promises. We saw only one dolphin, far away.",
     "g": "Not as good as the promise."
    },
    {
     "s": "Review: The <b>drawback</b> of this condo is its tiny kitchen.",
     "g": "A bad feature of the place."
    },
    {
     "s": "Review title: ‘Thanks for the free mosquitoes.’ The writer is being <b>sarcastic</b>.",
     "g": "Polite words, unhappy meaning."
    },
    {
     "s": "Bow felt <b>ambivalent</b> after her day at the water park: amazing slides, endless crowds.",
     "g": "Two opposite feelings."
    }
   ]
  },
  "B2": {
   "key": "Reviews test direction: failing to live up to a promise means disappointment, a drawback is a weak feature, sarcastic praise is criticism, and an ambivalent reviewer is pulled both ways.",
   "body": [
    "In reviews, separate words from facts. Decide the writer’s overall attitude, positive, negative or mixed, from what actually happened, then choose the word that names it. Praise words describing a bad experience are a warning sign.",
    "<strong>Live up to</strong> compares reality with a promise or expectation: photos, an ad, a description, a reputation, other people’s reviews. The thing being judged is the subject; the promise is the object. <em>Did not live up to</em> means reality was worse; <em>lived up to</em> means it matched. In paraphrase questions, look for the sentence with the same direction, not just the same words.",
    "A <strong>drawback</strong> is the weak feature in an otherwise positive review: <em>the one big drawback</em>, <em>the main drawback</em>. It is a lasting feature of the place or product, not a sudden event, and it is a complaint, never praise.",
    "<strong>Sarcastic</strong> comments use positive words to mean something negative. The test is a clash: a disaster described as wonderful. Real praise is <strong>complimentary</strong> and sincere; sarcastic praise is mocking. Do not read sarcasm as positive just because the words are positive.",
    "<strong>Ambivalent</strong> describes a person with mixed feelings, typically shown by a pair: love one thing, dislike another. It belongs to people, not places: a person is ambivalent (or feels ambivalence), whereas a place or product has a drawback."
   ],
   "examples": [
    {
     "s": "Review: The ‘quiet location’ was next to a nightclub; the flat did not <b>live up to</b> its listing.",
     "g": "Reality was worse than the promise."
    },
    {
     "s": "Review: Lovely exhibits, but there is nowhere to sit, and for tired legs it is a serious <b>drawback</b>.",
     "g": "A lasting weak feature."
    },
    {
     "s": "Review: ‘So kind of the shop to send my T-shirt in the wrong size,’ Bow wrote, in a <b>sarcastic</b> tone.",
     "g": "Positive words, negative facts: mocking."
    },
    {
     "s": "Hana sounded <b>ambivalent</b> about the camp: she adored the hikes but dreaded the insects.",
     "g": "Mixed feelings belong to people."
    }
   ]
  },
  "C1": {
   "key": "Review vocabulary turns on evaluative direction: live up to measures reality against a promise, drawback marks the weak feature, sarcastic inverts praise into criticism, and ambivalent records feelings pulling both ways.",
   "body": [
    "Review items reward reading for stance. Establish what the reviewer actually experienced, infer the attitude from those facts, and only then match it to a word; surface positivity is not evidence where the facts contradict it.",
    "<strong>Live up to</strong> sets the judged item (subject) against a benchmark (object): its listing, its photographs, its reputation, earlier reviews. The affirmative means parity; the negative means disappointment. Paraphrase items therefore hinge on polarity and on a comparison of quality, so check that a candidate sentence says the same thing about how good the item was.",
    "A <strong>drawback</strong> is a standing feature that weighs against an otherwise favourable assessment; it is a property, not an incident, and it is necessarily negative. Reviews often concede strengths before naming it: <em>the one big drawback</em>, <em>the main drawback</em>.",
    "<strong>Sarcastic</strong> remarks invert polarity: approving words, disapproving intent. The cue is a clash between the language and the situation. Distinguish them from genuinely <strong>complimentary</strong> language, which is sincere praise.",
    "<strong>Ambivalent</strong> attributes conflicted feeling to a person: delight in one aspect, dismay at another, with no settled verdict. It is a mental state, so it cannot describe a feature of a place; a venue has drawbacks, whereas its visitors may feel ambivalent."
   ],
   "examples": [
    {
     "s": "Review: Billed as ‘a hidden gem’, the restaurant failed to <b>live up to</b> its listing; the only hidden thing was the flavour.",
     "g": "Negative polarity: disappointment against a benchmark."
    },
    {
     "s": "Review: Fast connection, good coffee, no quiet room; that last point is a serious <b>drawback</b> in a co-working space.",
     "g": "A standing feature counting against the place."
    },
    {
     "s": "Review: One visitor called the car park that blocks the sea view ‘a thrilling extra’, which is clearly <b>sarcastic</b>.",
     "g": "Approving words, disapproving intent."
    },
    {
     "s": "Critics remain <b>ambivalent</b> about the new waterfront: lively by night, lifeless by day.",
     "g": "Conflicted feeling attributed to people."
    }
   ]
  }
 }
};
