<!--
  Orion case study – page copy.
  Edit freely and save; the page at /portfolio/orion updates on its own while the dev server runs.

  How the file maps onto the page:
  - "# Opening" is the first slide.
      "## Headline"      the big title
      "## Stats"         one per line: "- value | label"  (shown in the violet square)
      "## My part"       one chip per line: "- text"
      "## Status"        a second row of chips under My part, e.g. "- Shipped"
      any other "## …"   a labelled block on the right; the heading is the label
  - "# 01 – Title" is a chapter slide. Paragraphs under it are the body (blank line between paragraphs).
      "## Screen: id"    the screen shown in the violet square.
                         ids: profile, exam, manager, booking, assign
                         Two screens in one chapter make two steps under the same title.
                         To tell a chapter step by step, write its text under each screen instead
                         of under the chapter heading.
                         Scrolling to the next screen adds its text after what is already there.
      "## Next"          looking back and ahead, shown along the bottom of the chapter
  - "# Note" is the small print, shown under the last chapter.
  Use en dashes ( – ). Lines inside these comment markers are ignored.
-->

# Opening

## Headline
One system for a school network that had outgrown its spreadsheets

## Stats
- 300+ | screens in the MVP
- 6 | months to design the MVP
- ~170% | more students the system now carries

## Context
Children learn at home and visit the school to be examined by contracted teachers. Statuses, cooperatives, exams and learning needs all feed the state subsidy – and all of it lived in spreadsheets kept by a few people.

## What made it challenging
I knew from the start that there was no structure to lean on: nothing written down, and answers that changed between interviews. So I treated finding out what the client actually needed as part of the design work, and kept re-checking flows instead of signing them off once.

## My part
- Discovery & workshops
- Requirements & product logic
- UX/UI design
- Design system
- QA & dev handoff

## Status
- Shipped


# 01 – Student administration that holds up to inspection

Students move between the network's schools and programmes often, and every move changes the subsidy reported to the state each month. A wrong status means a wrong report, and that can mean a fine. So each child's current assignment is clear at a glance, and their profile keeps its history across schools – where they were placed, and when.

Before that, preparing for an inspection used to take several people about a week of gathering and correcting data. Now that tension is gone.

## Screen: profile


# 02 – Paying for exams, not for guesses

## Screen: exam
The school now knows how many exams are coming before it contracts a single examiner. Homeschooled children take their exams at school, and each family decides when – so to know that demand up front, our team proposed asking the parents first.

At the start of the school year, parents declare which month each child will take each subject. A declaration books nothing yet – it is information.


## Screen: manager
Added up across all families, the declarations show the demand for each subject, month by month. The manager contracts exactly those examiner hours, so the school pays only for exams that actually happen. Parents later book their slots within what they declared.


# 03 – Reconciling parents' convenience with fixed constraints

The booking takes the school's fixed constraints on itself, so parents only ever choose between days that work. They can focus on the trip instead – fitting one child's exams, or all their children's, into as few journeys as possible.

Without that, every booking would be guesswork: children can't take exams remotely, examiners work set hours, and the building fits only so many children a day. With the constraints handled, every child's exams land in one family calendar parents can plan around – and for a school that families choose to stay with, that convenience is good business.

## Screen: booking


# 04 – Scaling placements without scaling mistakes

Every child waiting for a place now comes through one hub – new recruits, children moving between schools, and those signed out of one. Staff place them in batches, with each school's and division's free places in view, so a full division or a poor fit shows up before saving. That is what let the network grow from about 300 students to 800 without its mistakes growing with it.

A placement decides more than a seat: the school and the division – integrated, regular or special – shape the subsidy reported each month. In spreadsheets, there was no single view of who was waiting and where there was room.

## Screen: assign


## Next
I pushed for a more structured way of working from the beginning, but it took about a year to become how the team worked. What changed it was seeing it in practice: once we used ClickUp and met daily, the work sped up. Next time I'd start with that trial in the first weeks.

Parts of the MVP were simplified on purpose, an MVP of the MVP, to keep the deadlines.


# Note
All student names and records shown are fictional. The profile photo is AI-generated.
