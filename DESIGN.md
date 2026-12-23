# Design: Still Water

Mizunoma Head Spa, a fictional Japanese head spa in Los Angeles. One guest, one basin, one ritual at a time.

## The idea

The page is dark because your eyes are closed. What is left is water. One thread of it falls into a stone basin on the first screen, falls on through the whole page from photograph to photograph, and lands in the same basin at the end, now empty, beside "Your turn to lie back."

It moves slowly, says little and leaves room. The name is explained once: *ma* is a room, and the pause between two sounds. The pauses on this page are part of the design.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Soot | `#121514` | The page, and all type on wood and on mist |
| Wet green-black | `#1c2422` | The booking window |
| Mist | `#c9d2cf` | Reading text on soot; the ground of The name and Visit, the two places where you open your eyes |
| Hinoki | `#d2b48c` (`--accent`, the owner's colour) | The Book lines, the minutes, the buttons |
| Ochre | `#a9793b` | Only the sun inside the character 間 |

The cypress boards are photographs. They are lightened until soot type on the wet part stays readable in the darkest grain (4.7:1 and more).

## Type

- **Shippori Mincho, 400**: headings, minutes, prices, the answers under "Come with dirty hair." Sentence case, no bold.
- **Zen Kaku Gothic New**: everything small, 14 px and up; sentences 15.5 px and up.
- The first headline runs down the page, as Japanese does. It is real text in one `h1`, turned with `writing-mode`. No other line on the site is turned.

## Composition

1. **First screen**: the basin from straight above. A hand and long wet hair on the left, the calm half of the water under the headline. Book is one long line, lower left.
2. **The hour**: five moments with the minute they start at. No two photographs have the same width or stand in the same place; the thread joins them.
3. **The name**: mist, and one very large 間 with the sun picked out.
4. **Menu**: cypress boards side by side. Each is wet as far as its minutes go. On a phone the boards lie down and the water comes from the left.
5. **Your scalp**: one parting down the middle of the screen, the two halves of the sentence on either side. Then a shelf with a single bottle, and the words "The whole range." standing on it.
6. **Before you come**: the room, then every answer in one running paragraph with real pauses in it.
7. **Book**: the basin with nobody in it, the next free time, one line.
8. **Visit**: the blue curtain, the address in large type, the week as four columns.
9. **Footer**: "Please close the door quietly.", said quietly.

## The signature, exactly

- `src/lib/water.ts` draws the photograph itself through a small WebGL shader. Rings leave the point where the thread lands, bend what is under them and catch the light. The pointer leaves smaller rings. The hand and hair stay still, because that part of the picture is masked.
- It starts after the photograph is on screen. It stops when the basin is out of view or the tab is hidden, gives up pixels on a slow machine, and then gives up altogether. Without WebGL, or on a computer that would have to draw it without a graphics chip, the photograph stays as it is, and it is complete.
- It plays only on the photographs that came with the site, because it needs to know where the water is. An owner's photo is shown as it is.
- `src/lib/thread.ts` draws the falling thread with the behaviour of the real thing: thinner as it speeds up, then a tremble that grows into beads. It falls once, when first seen, and lands on whatever starts below it.
- With reduced motion the thread is drawn finished and the basins are still photographs.

## Keep it this way

- No beige, no stones, orchids or bamboo, no brush lettering. The only Japanese character is 間, and the page says what it means.
- Only Japanese words you are sure of, each explained in plain English where it stands: mizu, ma, tsubaki, noren.
- No claim about hair growth, the scalp's health or stress. Say what happens and how it feels. A sore or broken scalp waits and sees a doctor.
- No rounded corners, shadows, icons, or small labels above headings.
- Two pale sections, no more. The dark is the idea.
- The shelf's edge must stay at three fifths of its photograph: the words stand on it.
- The thread is vertical and there is one of it at a time.

## Review rounds

1. **The whole page at 1440 and 390.** The words on the shelf ran into the bottle and sank through the wood. The colour of the sun leaked onto the gate of 間. The waterline on the boards looked like syrup, and the wood was orange. New rings were hard glass circles, and the falling thread read as a string of beads. On phones the parting was over-cropped and its words hard to read. All redrawn: a new wick for the waterline, calmer wood, softer rings, a finer thread.
2. **Rhythm.** Three sections opened with the same heading in the same corner. The menu's question became one line across the page, the shelf became a low strip with its label under the bottle, the footer line became small and central, and phone, email and directions now stand on the week's own columns. The falls between photographs were shortened.
3. **In use and at the edges.** On phones the rings were too coarse for the picture: they have their own scale now. A joint showed in the wet wood of the longest board. The room and the wet hair stopped short of the right edge on very wide screens. At 768 the email ran into "Get directions" and times broke before "PM". Grain on wet wood brought small type below 4.5:1: lightened. Long ritual names, hover, focus, the phone menu and reduced motion were checked. The phone menu got the thread.
4. **The booking window.** It already had the brand's light, but numbered its list 01 to 06 for no reason: numbers removed, names set larger.
5. **With the demo bar showing**, and on short phones (393 × 659): Book, the introduction and the headline are clear of the bar at every size.
