#!/usr/bin/env python3
"""Builds data/unit6-tests.js: the Unit 6 Test (v6) and Unit 6 ReTest (v3),
word for word from Chris's teacher copies (11 Dec 2026), keys from Answer Key R5.
Run: python3 tools/build-unit6-tests.py  (writes data/unit6-tests.js)"""
import json, os, sys

OK = "This part is correct. Look again at the other underlined parts."

def vocab(i, stem, opts, ans, why, fb, tag, level='B1'):
    return dict(n=i, type='choose', stem=stem, options=opts, answer=ans, why=why, fb=fb, tag=tag, level=level)

def cloze(i, opts, ans, why, fb, tag, level='B2'):
    return dict(n=i, type='cloze', blank='(%d)' % i, options=opts, answer=ans, why=why, fb=fb, tag=tag, level=level)

def spot(i, stem, words, ans, fix, why, tag, level='B2'):
    fb = [OK] * 4
    fb[ans] = "Correct: this part is wrong. It should be '%s'." % fix
    return dict(n=i, type='spot', stem=stem, words=words, answer=ans, fix=fix, why=why, fb=fb, tag=tag, level=level)

def equiv(i, given, opts, ans, why, fb, tag, level='B2'):
    return dict(n=i, type='equiv', given=given, stem='Which sentence is closest in meaning?', options=opts,
                answer=ans, why=why, fb=fb, tag=tag, level=level)

# ------------------------------------------------------------------ TEST v6
T_PASSAGE = ("Last month our class held a farewell party for Ms. Jane, our English teacher, who was going home to Scotland. "
  "The day before the party, our class captain, Nicha, had the school hall ___(6)___ with flowers and balloons, and it looked wonderful. "
  "Sadly, on the morning of the party we ___(7)___ by a sudden storm, so we had to make new ones in a hurry. "
  "Then, just before the party started, the hall's broken microphone ___(8)___ by the school technician, so everyone could hear our speeches. "
  "At the end, we wanted ___(9)___ with Ms. Jane, so the school photographer kindly took them for us. "
  "Nicha is also good with her hands: by the day of the party, she ___(10)___ for the guests by herself. "
  "Ms. Jane said it was the best goodbye she had ever had.")

TEST = [
  vocab(1, "The guest house is small and simple, but the owners' warm ____ makes every visitor feel like part of the family.",
    ["scenery", "weather", "etiquette", "hospitality"], 3,
    "Warm hospitality = a friendly, generous welcome; it makes visitors feel like family.",
    ["Scenery is what a place looks like. The owners' warm ____ is something they give their guests.",
     "The owners cannot make the weather, so it cannot be theirs to give.",
     "Etiquette is the rules of polite behaviour. 'Warm' and 'feel like part of the family' describe a friendly welcome.",
     "Correct: warm hospitality is a friendly, generous welcome."], 'u6v-host-context'),
  vocab(2, "In Thailand, citizens become ____ to vote in national elections when they turn 18.",
    ["eligible", "wealthy", "sarcastic", "generous"], 0,
    "The rules allow citizens to vote at 18: eligible to vote.",
    ["Correct: the rules allow you to vote at 18, so you are eligible to vote.",
     "Wealthy means rich. Turning 18 does not make you rich, and 'wealthy to vote' is not English.",
     "Sarcastic describes words that mean the opposite of what they say. It has nothing to do with voting rules.",
     "Generous means happy to give. The sentence is about what the rules allow."], 'u6v-ad-context'),
  vocab(3, "Every room at the resort has a ____ bottle of water, so guests can drink it without paying anything extra.",
    ["talkative", "expensive", "ambivalent", "complimentary"], 3,
    "Free, with nothing extra to pay = complimentary.",
    ["Talkative describes a person who talks a lot, not a bottle of water.",
     "'Without paying anything extra' says the water is free, the opposite of expensive.",
     "Ambivalent means having mixed feelings. A bottle cannot have feelings.",
     "Correct: free, with nothing extra to pay = complimentary."], 'u6v-ad-context'),
  vocab(4, "The new dormitory has one big plus, its cheap rent, and one big ____: the noise from the busy road outside.",
    ["benefit", "mistake", "drawback", "advantage"], 2,
    "The noise is the bad point set against the plus (cheap rent): a drawback.",
    ["A benefit is a good point. The noise from the road is a bad point.",
     "A mistake is something done wrong. The noise is a disadvantage of the place, not an error.",
     "Correct: the bad point set against the plus is a drawback.",
     "An advantage is a good point, like the cheap rent. The noise is the opposite."], 'u6v-review-context'),
  vocab(5, "The old shophouses on Thalang Road are part of Phuket Town's ____, so their owners may not knock them down or change their colourful fronts.",
    ["heritage", "amenities", "population", "restaurants"], 0,
    "Old buildings a town must protect for the future = its heritage.",
    ["Correct: old buildings a town must protect for the future are part of its heritage.",
     "Amenities are useful things a place offers, like a pool or Wi-Fi. Old shophouses that must be protected are heritage.",
     "The population is the people who live in a place, not its buildings.",
     "The shophouses are protected because they are old and important, not because they are restaurants."], 'u6v-host-context'),

  cloze(6, ["decorate", "decorates", "decorated", "were decorating"], 2,
    "Others decorated the hall for Nicha: had the school hall decorated.",
    ["After have + object, use V3 when someone else does the job: had the hall decorated.",
     "A present-tense verb cannot follow 'had the school hall'. Use V3: decorated.",
     "Correct: have + object + V3. Someone decorated the hall for Nicha.",
     "'Had the school hall were decorating' has two finite verbs. Use V3: decorated."], 'cp-form', 'B1'),
  cloze(7, ["had ruined our banners", "had our banners ruined", "were ruining our banners", "were having our banners ruined"], 1,
    "The storm ruined them: we had our banners ruined. 'Had ruined our banners' = we ruined them.",
    ["'Had ruined our banners' says we ruined them ourselves. The storm did it.",
     "Correct: a bad experience caused by someone or something else: had our banners ruined.",
     "'We were ruining our banners' says we did it, and 'by a sudden storm' cannot follow.",
     "The storm was one sudden event, so the past continuous does not fit. Use the past simple: had our banners ruined."], 'cp-experience'),
  cloze(8, ["is fixed", "is fixing", "was fixed", "was fixing"], 2,
    "The microphone received the action (by the technician), past narrative: was fixed.",
    ["The story is in the past, so the present 'is fixed' does not fit.",
     "The microphone cannot fix anything, and the story is in the past. Use the passive: was fixed.",
     "Correct: the microphone received the action in the past: was fixed by the technician.",
     "'Was fixing' says the microphone was fixing something. It received the action: was fixed."], 'cp-thing'),
  cloze(9, ["having taken our photos", "having our photos taken", "to have taken our photos", "to have our photos taken"], 3,
    "The photographer took them; after 'wanted' use to: to have our photos taken.",
    ["After 'wanted' use to + verb, not -ing, and 'having taken our photos' says we took them.",
     "The word order is right, but 'wanted' is followed by to: to have our photos taken.",
     "'To have taken our photos' says we took the photos ourselves. The photographer took them: to have our photos taken.",
     "Correct: wanted + to have + object + V3. The photographer took the photos for us."], 'cp-modal'),
  cloze(10, ["had made all the name cards", "had all the name cards made", "was making all the name cards", "was having all the name cards made"], 0,
    "'By herself' = Nicha made them; 'by the day of the party' needs the past perfect. 'Had had … made' = someone else made them.",
    ["Correct: 'by herself' means Nicha made them, and 'by the day of the party' needs the past perfect.",
     "'Had all the name cards made' means someone else made them, but 'by herself' says Nicha did.",
     "'By the day of the party' points to a finished action before that day, so use the past perfect: had made.",
     "This means someone else was making them, but 'by herself' says Nicha did it."], 'cp-vs-perfect', 'C1'),

  spot(11, "Last month, Fah (1) took her school blazer to a tailor in town and (2) has it shortened there, as she (3) needed it (4) for the school photo.",
    ["took her school blazer", "has it shortened", "needed", "for the school photo"], 1, "had it shortened",
    "'Last month' is past: had it shortened.", 'cp-tense'),
  spot(12, "Bua had her portrait (1) drew by (2) a street artist at the night market, and (3) it was ready after only (4) twenty minutes.",
    ["drew", "a street artist", "it was ready", "twenty minutes"], 0, "drawn",
    "Have + object + V3: had her portrait drawn.", 'cp-form', 'B1'),
  spot(13, "At the water park, we (1) were sent back to (2) the entrance by (3) a guard, because we (4) hadn't our tickets checked when we arrived.",
    ["were sent back", "the entrance", "a guard", "hadn't"], 3, "didn't have",
    "Causative have makes negatives with did: we didn't have our tickets checked.", 'cp-dosupport'),
  spot(14, "(1) During the storm, the old café near the river got its sign and two windows (2) damaging, so (3) the owner closed it (4) for a week.",
    ["During the storm", "damaging", "the owner", "for a week"], 1, "damaged",
    "A bad experience: got its sign and two windows damaged (V3).", 'cp-experience'),
  spot(15, "Before the school concert, the old piano (1) in the hall, which nobody (2) had played for years, (3) had tuned by a technician from Bangkok, so it (4) sounded perfect.",
    ["in the hall", "had played", "had tuned", "sounded perfect"], 2, "had been tuned",
    "The piano received the action: had been tuned by a technician. 'Had tuned' says the piano did it.", 'cp-thing', 'C1'),

  equiv(16, "A dentist is cleaning Ploy's teeth at the moment.",
    ["Ploy has had her teeth cleaned by now.", "Ploy has cleaned the dentist's teeth by now.",
     "Ploy is having her teeth cleaned at the moment.", "Ploy is cleaning the dentist's teeth at the moment."], 2,
    "Someone is doing a job for Ploy now: is having her teeth cleaned.",
    ["'Has had … by now' says the cleaning is finished. It is happening at the moment.",
     "This says Ploy cleaned the dentist's teeth. The dentist is doing the job for Ploy.",
     "Correct: the dentist is doing the job for Ploy right now: is having her teeth cleaned.",
     "This turns it round: Ploy is not cleaning anyone's teeth."], 'cp-tense', 'B1'),
  equiv(17, "The airline delayed Nam's flight to Phuket by five hours last week.",
    ["Nam delayed her flight to Phuket last week.", "Nam had her flight to Phuket delayed last week.",
     "Nam's friend delayed Nam's flight to Phuket last week.", "Nam's friend had Nam's flight to Phuket delayed last week."], 1,
    "Something unwelcome happened to Nam's flight: she had it delayed (she did not arrange it).",
    ["Nam did not delay the flight. The airline did.",
     "Correct: something unwelcome happened to Nam: she had her flight delayed.",
     "The original sentence says nothing about a friend. The airline delayed the flight.",
     "The original sentence says nothing about a friend. It was Nam's bad experience."], 'cp-experience'),
  equiv(18, "Last term, no gardener was hired to plant the school's vegetable garden; the M5 students did all the work.",
    ["Last term, the students planted the garden.", "Last term, the gardeners planted the garden.",
     "Last term, the students had the garden planted.", "Last term, the gardeners had the garden planted."], 0,
    "The students did the work themselves, so the active keeps the meaning. 'Had the garden planted' = someone else did it.",
    ["Correct: the students did the work themselves, so the active keeps the meaning.",
     "No gardener was hired, so gardeners did not plant it.",
     "'Had the garden planted' means someone else planted it for them. The students did the work themselves.",
     "No gardener was hired, and the gardeners did not arrange anything."], 'cp-who'),
  equiv(19, "Mum has booked a mechanic to service the family car next week.",
    ["Mum will service the family car next week.", "Mum will have the family car serviced next week.",
     "Mum will service the mechanic's own car next week.", "Mum will have the mechanic's own car serviced next week."], 1,
    "A mechanic does the job for Mum next week: will have the family car serviced.",
    ["Mum is not doing the job herself. She has booked a mechanic.",
     "Correct: a mechanic will do the job for Mum: will have the family car serviced.",
     "The car is the family car, and the mechanic does the work, not Mum.",
     "It is the family car that will be serviced, not the mechanic's own car."], 'cp-tense'),
  equiv(20, "Kwan forgot to book the hairdresser, so her hair was still black at the graduation, not brown as she had planned.",
    ["Kwan dyed Mai's hair before the graduation.", "Kwan had her hair dyed before the graduation.",
     "Kwan didn't dye Mai's hair before the graduation.", "Kwan didn't have her hair dyed before the graduation."], 3,
    "No hairdresser was booked, so the service did not happen: didn't have her hair dyed.",
    ["The sentence is about Kwan's own hair, and nobody dyed anything.",
     "Her hair was still black, so it was not dyed.",
     "The sentence is about Kwan's own hair, not Mai's.",
     "Correct: no hairdresser was booked, so the service did not happen: didn't have her hair dyed."], 'cp-dosupport'),
]

# --------------------------------------------------------------- RETEST v3
R_PASSAGE = ("Last Saturday my cousin Kanda got married in her family's garden in Lampang. "
  "The day before, her mother had the long garden path ___(6)___ so that the guests would not slip on the fallen leaves. "
  "On the morning of the wedding, Kanda ___(7)___ by her little nephew, who ran into her with a glass of orange juice. "
  "Luckily, by the time the ceremony started, the dress ___(8)___ by her aunt, who is great at removing stains, and it looked as good as new. "
  "After the ceremony, Kanda's grandmother decided ___(9)___ for the photos, so a hairdresser from the village styled it for her. "
  "Kanda's mother is a wonderful cook too: by the evening of the wedding, she ___(10)___ for all eighty guests by herself.")

RETEST = [
  vocab(1, "Pim has written two lists of reasons for and against moving to a boarding school, and both lists are the same length. She is truly ____ about the move.",
    ["eligible", "punctual", "ambivalent", "embarrassed"], 2,
    "Equal reasons for and against = mixed feelings: ambivalent.",
    ["Eligible means allowed by the rules. The sentence is about Pim's feelings.",
     "Punctual means on time. It has nothing to do with reasons for and against.",
     "Correct: equal reasons for and against = mixed feelings: ambivalent.",
     "Embarrassed means ashamed in front of others. Two equal lists show mixed feelings, not shame."], 'u6v-review-context', 'B2'),
  vocab(2, "The audio guides at the museum entrance are ____, so take one: you won't pay a single baht for it.",
    ["popular", "sarcastic", "expensive", "complimentary"], 3,
    "You don't pay for it: complimentary = free, given by the business.",
    ["Popular means many people like it. 'You won't pay a single baht' tells you it is free.",
     "Sarcastic describes words, not audio guides.",
     "'You won't pay a single baht' is the opposite of expensive.",
     "Correct: you don't pay for it, so it is complimentary."], 'u6v-ad-context'),
  vocab(3, "Thai table ____ says that you hold the spoon in your right hand and use the fork only to push food onto it.",
    ["etiquette", "homework", "hospitality", "vocabulary"], 0,
    "The accepted polite way to eat = table etiquette.",
    ["Correct: the accepted polite way to eat is table etiquette.",
     "Homework is school work done at home, not a rule about how to eat.",
     "Hospitality is a warm welcome for guests. Rules about how to hold a spoon are etiquette.",
     "Vocabulary is words. The sentence describes rules for polite eating."], 'u6v-host-context'),
  vocab(4, "Before booking, Mai checked each guest house's ____: she needed a shared kitchen, lockers and a washing machine.",
    ["heritage", "nightlife", "souvenirs", "amenities"], 3,
    "Useful things a place offers (kitchen, lockers, washing machine) = amenities.",
    ["Heritage is old buildings and traditions to protect. A kitchen and lockers are useful things a place offers.",
     "Nightlife is bars and entertainment at night, not lockers and a washing machine.",
     "Souvenirs are things you buy to remember a trip, not facilities in a guest house.",
     "Correct: useful things a place offers are its amenities."], 'u6v-ad-context'),
  vocab(5, "The new bubble-tea shop near our school didn't ____ its online reviews: the tea was far too sweet and the pearls were hard.",
    ["ask for", "go over", "live up to", "make up for"], 2,
    "The shop was not as good as its reviews said: it didn't live up to them.",
    ["'Didn't ask for its reviews' does not explain why the tea was bad.",
     "Go over means check carefully. The sentence says the shop was worse than the reviews.",
     "Correct: the shop was not as good as its reviews said, so it didn't live up to them.",
     "Make up for means do something good to balance something bad. The sentence says the shop was worse than its reviews."], 'u6v-review-context', 'B2'),

  cloze(6, ["swept", "sweep", "to sweep", "sweeping"], 0,
    "Someone swept the path for her mother: had the garden path swept.",
    ["Correct: have + object + V3. Someone swept the path for her mother.",
     "'Had the path sweep' would need a person after had (had the gardener sweep it). With the thing, use V3: swept.",
     "After have + object, do not use to. Use V3: swept.",
     "After have + object, use V3 when someone else does the job: swept."], 'cp-form', 'B1'),
  cloze(7, ["had her dress stained", "had stained her dress", "was staining her dress", "was having her dress stained"], 0,
    "Her nephew stained it: Kanda had her dress stained. 'Had stained her dress' = Kanda did it.",
    ["Correct: a bad experience caused by someone else: had her dress stained.",
     "'Had stained her dress' says Kanda stained it herself. Her nephew did it.",
     "'Kanda was staining her dress' says she did it, and 'by her little nephew' cannot follow.",
     "It happened once, suddenly, so the past continuous does not fit. Use the past simple: had her dress stained."], 'cp-experience'),
  cloze(8, ["has been cleaned", "had been cleaned", "has been cleaning", "had been cleaning"], 1,
    "The dress received the action before the ceremony started: had been cleaned.",
    ["'By the time the ceremony started' is in the past, so use the past perfect: had been cleaned.",
     "Correct: the dress received the action before a past moment: had been cleaned.",
     "The dress cannot clean anything, and the time is past. Use the passive: had been cleaned.",
     "'Had been cleaning' says the dress was doing the cleaning. It received the action: had been cleaned."], 'cp-thing'),
  cloze(9, ["having styled her hair", "having her hair styled", "to have her hair styled", "to have styled her hair"], 2,
    "A hairdresser styled it; after 'decided' use to: to have her hair styled.",
    ["After 'decided' use to + verb, not -ing, and 'having styled her hair' says she did it.",
     "The word order is right, but 'decided' is followed by to: to have her hair styled.",
     "Correct: decided + to have + object + V3. A hairdresser styled it for her.",
     "'To have styled her hair' says she styled it herself. The hairdresser did it: to have her hair styled."], 'cp-modal'),
  cloze(10, ["had a big dinner cooked", "had cooked a big dinner", "was cooking a big dinner", "was having a big dinner cooked"], 1,
    "'By herself' = she cooked it; 'by the evening' needs the past perfect. 'Had had … cooked' = someone else cooked it.",
    ["'Had a big dinner cooked' means someone else cooked it, but 'by herself' says she did.",
     "Correct: 'by herself' means she cooked it, and 'by the evening of the wedding' needs the past perfect.",
     "'By the evening' points to a finished action before that time, so use the past perfect: had cooked.",
     "This means someone else was cooking it, but 'by herself' says she did it."], 'cp-vs-perfect', 'C1'),

  spot(11, "Bow had her name (1) wrote in (2) gold letters on (3) the cover of (4) her new diary.",
    ["wrote", "gold letters", "the cover", "her new diary"], 0, "written",
    "Have + object + V3: had her name written.", 'cp-form', 'B1'),
  spot(12, "(1) Sadly, the tour minibus (2) broke down on the hill, and the driver (3) was upset because she (4) hadn't the engine serviced last month.",
    ["Sadly", "broke down on the hill", "was upset", "hadn't"], 3, "didn't have",
    "Causative have makes negatives with did: she didn't have the engine serviced.", 'cp-dosupport'),
  spot(13, "Last night, my aunt (1) parked her new car in the supermarket car park and (2) got it scratching by (3) a careless driver, so she (4) is taking it to a garage this afternoon.",
    ["parked", "got it scratching", "a careless driver", "is taking"], 1, "got it scratched",
    "A bad experience: got it scratched by a careless driver.", 'cp-experience'),
  spot(14, "The old wooden pier (1) had rebuilt by soldiers (2) from a nearby camp just (3) before the festival, so families (4) could float krathongs there.",
    ["had rebuilt", "from a nearby camp", "before the festival", "could float"], 0, "had been rebuilt",
    "The pier received the action: had been rebuilt by soldiers.", 'cp-thing'),
  spot(15, "Kaew was so excited (1) to see what was on her grandmother's old film that she (2) took the camera (3) to a shop in Chinatown (4) to have developed it.",
    ["to see", "took", "to a shop", "to have developed it"], 3, "to have it developed",
    "The shop developed it: to have it developed (object before V3). 'To have developed it' means Kaew did it.", 'cp-vs-perfect', 'C1'),

  equiv(16, "A tailor is shortening Bow's school skirt right now.",
    ["Bow is shortening a tailor's skirt right now.", "Bow has had her skirt shortened by a tailor.",
     "Bow is going to shorten her school skirt herself.", "Bow is having her school skirt shortened right now."], 3,
    "Someone is doing a job for Bow now: is having her school skirt shortened.",
    ["This turns it round: Bow is not shortening anyone's skirt.",
     "'Has had' says the job is finished. It is happening right now.",
     "The tailor is doing it, not Bow, and it is happening now, not later.",
     "Correct: the tailor is doing the job for Bow right now: is having her school skirt shortened."], 'cp-tense', 'B1'),
  equiv(17, "The hotel cancelled Pim's booking by mistake last week.",
    ["Pim's hotel booking will be cancelled next week.", "Pim had cancelled her own hotel booking by mistake.",
     "Pim had her hotel booking cancelled by mistake last week.", "Pim cancelled someone's hotel booking by mistake last week."], 2,
    "Something bad happened to Pim: she had her hotel booking cancelled.",
    ["It already happened last week, not next week.",
     "'Had cancelled her own booking' says Pim did it. The hotel did.",
     "Correct: something bad happened to Pim: she had her hotel booking cancelled.",
     "Pim did not cancel anything. The hotel cancelled her booking."], 'cp-experience'),
  equiv(18, "Last month, nobody was paid to paint the mural at Praew's family café; Praew did it all herself.",
    ["Last month, Praew had the café mural painted.", "Last month, Praew painted the café mural herself.",
     "Next month, Praew will paint the café mural herself.", "Last month, the café mural was painted for Praew by an artist."], 1,
    "Praew did the work herself, so the active keeps the meaning.",
    ["'Had the mural painted' means someone else painted it. Praew did it herself.",
     "Correct: Praew did the work herself, so the active keeps the meaning.",
     "It happened last month, not next month.",
     "Nobody was paid, so no artist painted it. Praew did."], 'cp-who'),
  equiv(19, "The guest house has hired a gardener to trim all its trees next month.",
    ["The guest house will trim all its trees itself next month.", "The guest house has had all its trees trimmed this month.",
     "The guest house will have all its trees trimmed next month.", "A gardener will have the guest house's trees trimmed next month."], 2,
    "A gardener does the job next month: will have all its trees trimmed.",
    ["The guest house has hired a gardener, so it will not do the work itself.",
     "The job is planned for next month. It has not happened yet.",
     "Correct: a gardener will do the job for the guest house: will have all its trees trimmed.",
     "The gardener does the trimming. It is the guest house that has it done."], 'cp-tense'),
  equiv(20, "Fern was too busy to take her band uniform to the laundry, so it was still creased at the concert.",
    ["Fern hadn't torn her band uniform before the concert.", "Fern didn't have her band uniform ironed before the concert.",
     "Fern didn't iron anybody else's band uniform before the concert.", "Fern had her band uniform ironed by the laundry before the concert."], 1,
    "Nobody ironed it, so Fern did not get the service: didn't have her band uniform ironed.",
    ["The sentence is about creases, not a tear.",
     "Correct: the laundry never got the uniform, so Fern didn't have it ironed.",
     "The sentence is about Fern's own uniform, not anybody else's.",
     "The uniform was still creased, so the laundry did not iron it."], 'cp-dosupport'),
]

def paper(pid, prefix, name, blurb, passage, items, instr3):
    secs = [
      dict(code='A', part='PART A · VOCABULARY', title='Vocabulary', points=0.25,
           instructions='Choose the best answer to fill in the blank. (Items 1-5)', rng=(1, 5)),
      dict(code='B1', part='PART B · GRAMMAR', title='Fill in the blank', points=0.25,
           instructions='Choose the best option to fill in the blank. (Items 6-10)', rng=(6, 10)),
      dict(code='B2', part='PART B · GRAMMAR', title='Error identification', points=0.25,
           instructions='Identify the grammatical error. (Items 11-15)', rng=(11, 15)),
      dict(code='B3', part='PART B · GRAMMAR', title='Closest meaning', points=0.25,
           instructions=instr3 + ' (Items 16-20)', rng=(16, 20)),
    ]
    out = []
    for s in secs:
        a, b = s.pop('rng')
        s['items'] = []
        for it in items:
            if a <= it['n'] <= b:
                d = dict(id='%s-%02d' % (prefix, it['n']), tag=it['tag'], level=it['level'], why=it['why'],
                         fb=it['fb'], type=it['type'])
                if it['type'] == 'cloze':
                    d['passage'] = passage; d['blank'] = it['blank']
                    d['stem'] = 'Choose the best option for blank %s.' % it['blank']
                if it['type'] == 'equiv': d['given'] = it['given']
                if it.get('stem') and it['type'] != 'cloze': d['stem'] = it['stem']
                if it['type'] == 'spot':
                    d['words'] = it['words']; d['answer'] = it['answer']; d['fix'] = it['fix']
                else:
                    d['options'] = it['options']; d['answer'] = it['answer']
                s['items'].append(d)
        out.append(s)
    return dict(id=pid, name=name, tab='u6tests', blurb=blurb, minutes=20, total=20, sections=out)

def check(items, quick):
    assert len(items) == 20 and [i['n'] for i in items] == list(range(1, 21))
    got = [i['answer'] + 1 for i in items]
    assert got == quick, (got, quick)
    for i in items:
        n = len(i.get('options') or i.get('words'))
        assert n == 4 and len(i['fb']) == 4, i['n']
        assert i['fb'][i['answer']].startswith('Correct'), i['n']
        for k, f in enumerate(i['fb']):
            if k != i['answer']: assert not f.startswith('Correct'), (i['n'], k)
        if i['type'] == 'spot':
            for w in i['words']: assert w in i['stem'], (i['n'], w)

# Quick keys from Answer Key R5 (they match the red answers in the teacher copies).
check(TEST, [4,1,4,3,1,3,2,3,4,1,2,1,4,2,3,3,2,1,2,4])
check(RETEST, [3,4,1,4,3,1,1,2,3,2,1,4,2,1,4,4,3,2,3,2])

papers = [
  paper('u6-test', 'U6T', 'Unit 6 Test',
        'The Unit 6 Test paper (version 6), as your teacher wrote it: 5 vocabulary, 5 fill in the blank, 5 error identification, 5 closest meaning. 20 minutes, 5 points.',
        T_PASSAGE, TEST, 'Choose the closest meaning to the original sentence.'),
  paper('u6-retest', 'U6R', 'Unit 6 ReTest',
        'The Unit 6 ReTest paper (version 3): new sentences on the same points. Sit it after the Test, or on its own. 20 minutes, 5 points.',
        R_PASSAGE, RETEST, 'Choose the option that is closest in meaning to the original sentence.'),
]

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
dst = os.path.join(root, 'data', 'unit6-tests.js')
with open(dst, 'w', encoding='utf-8') as f:
    f.write('/* GENERATED by tools/build-unit6-tests.py — do not edit by hand.\n'
            '   Unit 6 Test v6 and Unit 6 ReTest v3 (Chris, 11 Dec 2026; keys from Answer Key R5), word for word.\n'
            '   Papers with tab: "u6tests" show only in the Unit 6 Tests tab, never on Your route. */\n')
    for p in papers:
        f.write('MOCKS.push(' + json.dumps(p, ensure_ascii=False, indent=1) + ');\n')
print('wrote', dst)
