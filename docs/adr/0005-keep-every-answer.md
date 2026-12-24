# Keep every answer, beside the latest outcome

`answer_event` holds one row for each question that a player answered in a
sitting, with the text of the question and of both answers. `answered_questions`
already holds one row for each question that a player met. We keep both.

## Considered options

**Add columns to `answered_questions`.** Its key is the player, the quiz and the
question, so a second answer replaces the first. It cannot say that a mistake was
corrected and then made again, and it cannot give a date to either event.

**Replace `answered_questions` with the history.** The quiz reads that table on each
start to leave out the questions that a player met. That read is on the path of
every sitting, and it needs the latest outcome only. The two tables answer two
questions, so a change of one does not risk the other.

**Store a mistake, a review date and a weak topic as rows.** Then three records can
disagree with the answers they came from, and a new interval needs a migration.

**Keep the history, and calculate the rest.** Costs one table and one read of a
player's history for each page. This is what we do.

## Consequences

A mistake, its status, a review date, a weak topic, accuracy and retention are pure
functions over the history, in `domain/src`. A change to a rule applies to every
player at once, and to their past answers.

The history stores text, because a question key is a hash of the wording. A reworded
question gets a new key, and the page still shows what the player saw.

A review follows the claim and not the question, so a reworded question keeps its
review date. A question that cites no claim starts again when it is reworded.

The rows that existed before this table were copied with the source `earlier`. They
have no chosen answer. Only wrong answers were copied, so accuracy and weak topics
leave them out.

This store does not fall back to memory when the database fails, and the other
stores do. A copy of half a history gives a wrong answer that looks right. A quiz
logs the failure and goes on. A practice answer tells the player to try again.

A question that was shown and not answered is not in this table. It is a row of
`question_display` with no answer beside it (QUIZ-1244). In this table, each reader
would have to leave it out, and one that forgot would count it as a wrong answer.

Each page reads the whole history of one player. A player answers a few thousand
questions at most. If that read becomes slow, read by claim.
