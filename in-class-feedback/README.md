# Signal Garden — Feedback

**Premise:** Feedback  
**Design decision:** Make the sequencer's hidden pattern state readable through a live active-step count, density meter, playhead, and plain-language pattern description.

## How to use
1. Tap any of the eight cells to activate or deactivate a beat.
2. Change the tempo.
3. Press Play to see the playhead move through the loop.
4. Observe how the count, density, and description update when the pattern changes.

## Input → rule → response
- **Input:** participant toggles a step.
- **Rule:** the sequence state is updated and the number of active steps is recalculated.
- **Response:** the interface updates the active count, percentage meter, pattern label, and status message.

## Before / after comparison
- **Before:** a participant could change individual steps but had limited visibility of the overall sequence state.
- **After:** the live count, density meter, playhead, and descriptive label make the current state directly inferable.

## Testing note
Test with one participant: ask them to create a sparse pattern and then a dense pattern. Observe whether they can correctly describe the pattern without counting cells manually. Record the participant's actual response before submission.

## AI use
AI assistance was used to draft and debug the HTML, CSS, JavaScript, and explanatory text. The final interaction and wording should be tested and adjusted by the student; document one specific correction made after testing.

## Important
This is an original Feedback-focused sequencer prototype, not a modified copy of the lab's Mini Sequencer source. If the instructor requires a direct remix of the supplied Mini Sequencer ZIP, compare this against that source and adapt the rule in the original project before claiming it is a direct remix.
