---
title: "37. Test a skipped page and the last workshop place"
sidebar_label: "37. Test a skipped page and the last workshop place"
description: "Revisit a skipped page, check weighted scores and see why a saved one-place cap still needs a second visitor test."
hide_table_of_contents: true
---

Revisit a skipped page, check weighted scores and see why a saved one-place cap still needs a second visitor test.

<VideoPlayer id="CS37" />

## Guides for this lesson

- [Conditional Logic & Rules Engine](../conditional-rules-explained.md)
- [Routing & Branching](../rules-routing.md)
- [Answer Manipulation](../rules-answer-manipulation.md)
- [Scoring & Calculated Fields](../rules-scoring.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Who can still see the last sailing place?

**0:07 · Trace the five rules**

We have one sailing place left. Can we trust the booking form to offer it just once? In this training survey, Flow shows six questions and five rules. Switch to Rules to read the conditions.

**0:24 · Compare two actions**

At most six does two jobs. It shows the improvement question and marks a matching submission for review. The tag reads review, a hyphen, then workshop. We will check that separately from the comment.

**0:40 · Trace the bypass**

Look for the question about reserving a place. An answer of No sends the visitor to page three. They should still be able to rate the workshops without filling out a booking.

**0:52 · Identify what the cap covers**

Sailing makes the question about previous lessons required. The next rule gives Sailing a cap of one. Map reading is a separate option. Write down what a second visitor should see after a sailing booking.

**1:08 · Agree on the weights**

Before publishing our unlisted exercise, check the matrix in Build. Low earns one point, Medium two and High four. We want the weighted average, with the highest score first.

**1:22 · Start in a fresh session**

Here is our first visitor. Review, Booking and Ratings are all on the route. There is no comment box yet. Choose six on the recommendation scale.

**1:34 · Touch the boundary**

Six reveals the question about improving the next workshop. Before typing anything, change that score to seven. Watch the space between the scale and the reservation question.

**1:45 · Reverse the result**

Seven hides the follow-up again. Now answer No to reserving a place. Watch the page names above the question as you change this answer.

**1:57 · Read the shorter route**

The steps now go straight from Review to Ratings. Booking is missing. Choose Continue and check which question comes next.

**2:07 · Check the destination**

We have reached the final matrix. Notice how Ratings appears as the second step on this shorter route. Use Back so we can change our mind about the booking.

**2:18 · Restore the booking page**

Back on Review, change the reservation answer to Yes. Booking is back between Review and Ratings. Return the recommendation to six as well, so we can test both actions in a completed response.

**2:30 · Give one suggestion**

I have entered a suggestion to start the safety briefing earlier. Keep Yes selected and continue. We will compare this response with someone who gives a low score but leaves the comment empty.

**2:44 · Inspect the choices**

The Booking page offers Sailing and Map reading. The question about previous sailing lessons is visible, but it has no required mark yet. Choose Sailing.

**2:56 · Try a missing number**

The number question now has a required mark at the far right. Leave it blank for this test and press Continue.

**3:04 · Read the rejection**

The form stays here and asks us to complete this field. Our fictional visitor is a beginner, so enter zero. That gives an explicit answer to the question.

**3:14 · Keep zero as an answer**

Zero is in the box and the warning has cleared. Continue to Ratings. We should reach the same matrix that we saw on the shorter route.

**3:24 · Record the first pair**

Give Sailing a Low rating and Map reading a Medium. These are opinions about both workshops, independent of the place we have requested. Submit this practice response.

**3:37 · Separate receipt from capacity**

The survey confirms that our response was received. We still need to check whether the place has gone. Open the same link in a completely fresh browser session.

**3:49 · Start a second visit**

For the second visitor, choose seven and say Yes to booking. The comment box stays hidden. Continue to the workshop list and look for Sailing.

**3:59 · Catch the unexpected result**

Sailing is still visible. Our separate check of the training database found no counter entry for this survey. This cap needs investigation before accepting real bookings. Choose Map reading for the next test.

**4:14 · Compare the requirement**

Map reading is selected. Leave the number of sailing lessons blank and continue. This visitor should be able to pass the question that blocked us earlier.

**4:24 · Record a different rating**

We have reached Ratings with no lesson count. Give Sailing a High and Map reading another Medium. Submit this second response and start one more fresh visit.

**4:37 · Leave the suggestion blank**

For our third visitor, use five and answer No to the booking. The improvement question is visible. Leave it empty and continue, so we can check whether the tag depends on the comment.

**4:52 · Complete the shorter route**

Ratings follows Review directly. Choose High for Sailing and Medium for Map reading again. Submit, then return to the builder and open Results.

**5:05 · Count completed visits**

Results shows three responses and a hundred percent completion. The shorter route could finish without a booking. Scroll down to compare the number of suggestions with the recommendation scores.

**5:18 · Reconcile the review tags**

Five, six and seven each appear once, with only one written suggestion. A separate check of the saved training records found two review tags, one for five and one for six. Expand Column weights below the scored standings.

**5:36 · Check the weighted average**

Sailing received one Low and two High ratings. One plus four plus four gives nine. Divide by three ratings and you get three. Map reading received three Medium ratings, so its average is two. The standings match.

**5:52 · Quick check**

What did a fresh session establish about Sailing?

**6:00 · Check your reasoning**

It was still offered. The second visitor still saw Sailing after the first completed response, so this exercise did not confirm the cap worked.

</details>
