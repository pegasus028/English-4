/* ===========================================================================
   books.js: the interactive textbook tab
   ---------------------------------------------------------------------------
   One entry per book. Each book is a folder of its own (unit7/index.html plus
   a/ pictures and v/ recorded sentences) that also works alone.
   Inside the app the book gets the signed-in student from window.BOOKHOST and
   hands its progress back. It is kept in the student's own record, under
   progress.books.<id>, so Code.gs needs no change:
     found  challenges done      q     stars won on each question
     own    things bought        wear  what the avatar wears
     st     funny endings found
     done   proposal finished    words length of the proposal
   The text of the proposal is NOT sent: the roster and detail calls in Code.gs
   are open, so student writing must not go into the progress record.
   To add Unit 8: put the book in unit8/ and add a line here.
   =========================================================================== */
window.BOOKS = [
  { id: 'u7', unit: 'Unit 7', title: 'Schools of tomorrow', src: 'unit7/index.html', v: '2026-12-28i', questions: 48, challenges: 35, endings: 62,
    chapters: ['phones', 'rules', 'honest', 'regrets', 'clues', 'openday', 'wall', 'sure'],
    chapterNames: ['The phone problem', 'One hat, seven rules', 'Honest work', 'The morning after', 'Who’s in the art room?', 'Open day', 'Paint the wall', 'How sure are you?'] }
];
