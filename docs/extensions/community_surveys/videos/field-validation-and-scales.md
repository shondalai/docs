---
title: "36. Catch invalid answers and balance a live total"
sidebar_label: "36. Catch invalid answers and balance a live total"
description: "Correct a phone entry, balance a hundred minutes across two sliders and find the empty match that still blocks the next page."
hide_table_of_contents: true
---

Correct a phone entry, balance a hundred minutes across two sliders and find the empty match that still blocks the next page.

<VideoPlayer id="CS36" />

## Guides for this lesson

- [Survey Builder](../survey-builder.md)
- [Community Surveys User Guide](../community-surveys-end-user-documentation.md)
- [Setup regular expression validation on textbox questions](../setup-regular-expression-validation-on-textbox-questions.md)

## Transcript

<details>
<summary>Read the transcript</summary>

**0:00 · Opening question**

Can two sensible numbers still fail together?

**0:07 · Follow the field key**

We are planning a visit with a hundred minutes of activities. In this practice survey, the Advanced tab shows two names. The link supplies session, and the first question stores the answer under workshop.

**0:22 · Set up a pattern test**

This pattern allows letters without spaces. I have added a message asking for a single word. We will deliberately try a two-word answer and see whether that message appears.

**0:34 · Separate reporting from input**

Further down are separate switches for showing the question and its description in reports. The boxes below accept class names for styling. Leave them untouched for our validation test.

**0:47 · Give hours a boundary**

Select the Number question and check Config. Here the minimum is one hour and the maximum is eight. Nine will be our first deliberately invalid answer.

**1:01 · Set a total and spacing**

On the time budget page, both activities share a fixed total of one hundred. The step is one, while the scale prints a number every twenty units. Those settings serve different purposes.

**1:15 · Plan a separate check**

The required matching question has two activities and two destinations. Use each target only once is on. Publish the unlisted exercise and open its link with the session parameter set to Sailing.

**1:31 · See the supplied answer**

Before we type anything, Sailing is already present. The next prompt also mentions Sailing because its title refers to the workshop field. Clear the first box.

**1:42 · Notice the empty state**

The first box shows its placeholder. In this session the second question still says Sailing after clearing the first. Type Map reading, including the space.

**1:55 · Watch the question change**

Now the second prompt asks what we should bring to Map reading. The visitor could replace the suggested workshop. Put a compass and a waterproof map into the long answer.

**2:08 · Challenge both fields**

We have a space in the workshop name and nine in the hours field. Predict which answers will turn red when we press Continue.

**2:18 · Look for an actual warning**

The form flags nine and tells us to enter eight or less. The single-word message is absent. Change the hours to two and leave Map reading exactly as it is.

**2:30 · Retest with one change**

The warning has cleared. Press Continue again. If we reach the contact page with the space still in place, this pattern did not block navigation in our test.

**2:41 · Use fictional details**

The next page opens. We have confirmed what the visitor experienced. Notice that Name supplies separate first and last name boxes. Use invented details throughout this exercise.

**2:54 · Test a contact field**

I have used Demo Visitor, with a fictional venue at Pier Zero in Demo Harbour. Try the word office as the phone number and continue.

**3:04 · Distinguish a format error**

The phone field rejects the word office. Replace it with zeros separated by a hyphen. We are testing the shape of the entry, so use no real contact details.

**3:15 · Check what was proved**

The warning disappears. Continuing with these zeros can demonstrate format acceptance. It tells us nothing about whether anybody could be reached at that number.

**3:27 · Start at zero**

The time budget opens with a hundred remaining. The form uses points for allocation. Our question defines each point as one minute. Give Sailing sixty and Map reading thirty five.

**3:43 · Read the running total**

We have allocated ninety five, with five left over. Notice how thirty five sits between the printed labels. Scroll down without changing either slider.

**3:56 · Leave one match empty**

Match Sailing to the Jetty. Leave Map reading blank for a moment. We now have two unfinished tasks on the same page. Try Continue.

**4:07 · Diagnose both failures**

The first warning asks for exactly one hundred points. The second asks for a match in every row. Fix only the allocation by moving Map reading from thirty five to forty.

**4:22 · Isolate the second error**

The allocation now reads one hundred out of one hundred and nothing remains. The matching warning is still there. Choose Chart room for Map reading.

**4:35 · Verify both destinations**

Sailing has the Jetty and Map reading has the Chart room. The two warnings have gone. Continue to compare the scales on our final page.

**4:44 · Compare two kinds of slider**

The confidence slider prints even numbers. Try choosing seven between six and eight. For pace, the activity sliders use words. Choose Steady for sailing and Brisk for map reading.

**4:59 · Read the selected values**

The confidence value is seven even though seven has no printed tick. For the two activities, the selected words appear on the right. There is no shared time budget on these pace sliders.

**5:14 · Use an agreement scale**

Here we answer a different question about each statement. I agree that the rooms suit our activities, but I am unsure about the time. Now consider how you would rate each part.

**5:28 · Rate the parts separately**

I gave Timing three stars and Venue five. A rating tells the organisers where to look. A short explanation can tell them what went wrong.

**5:39 · Explain the rating**

Allow ten minutes to walk from the jetty to the chart room. That makes the concern actionable. This Rich text question presents a plain text area here, just like the Long answer earlier. We can stop before submitting.

**5:59 · Quick check**

Sixty plus forty is accepted. Why is Continue still blocked?

**6:08 · Check your reasoning**

One row still needs a match. The total is complete, but the required matching question needs a destination for each activity.

</details>
