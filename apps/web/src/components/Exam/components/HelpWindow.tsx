import { type ReactNode, useState } from "react";

import { useExamLook } from "@site/src/components/Practice/settings";
import { useSmallScreen } from "../screen";

interface Topic {
  /** As the CPA exam's look has it, with capitals. */
  title: string;
  /** As the book's look has it. */
  bookTitle: string;
  body: ReactNode;
  /** What a phone shows in its place. */
  phoneBody?: ReactNode;
}

/** Help for this practice interface. Written for it; not the exam's own help
 *  text. The book's look (`book`) has its controls elsewhere. */
const topicsFor = (book: boolean): Topic[] => [
  {
    title: "Navigating the Exam",
    bookTitle: "Finding your way",
    body: (
      <>
        <p>
          {book
            ? "A practice test is multiple-choice questions, task-based simulations, or both, which you work one at a time."
            : "A practice test is one testlet of multiple-choice questions, task-based simulations, or both, which you work one at a time."}{" "}
          There is nothing to submit: a question shows its result as soon as you answer it, and a
          simulation has its answer among its exhibits.
        </p>
        <p>Move between questions in any order:</p>
        <ul>
          <li>Select a question number above the question. On a phone, swipe the row of numbers.</li>
          <li>
            {book
              ? "Use Previous and Next, at the foot of the question."
              : "Use the arrows above or below the question to go back or forward one."}
          </li>
          <li>Open the Overview and select any question from the list.</li>
        </ul>
        <p>
          On the exam, a section has several testlets, each all questions or all simulations, and
          you submit each one before you go on to the next. You cannot return to a testlet you have
          submitted.
        </p>
        <p>
          {book ? "The x at the top left" : "Close Practice Test, at the top right,"} takes you back
          to the practice page. Your answers are not kept.
        </p>
      </>
    ),
  },
  {
    title: "Timer",
    bookTitle: "Timer",
    body: (
      <>
        <p>
          {book
            ? "This layout has no timer until you turn one on in the settings, behind the gear. It then shows at the top right of the question."
            : "The clock in the upper left is like the exam's: it counts down the time left for the whole test, in hours and minutes. You can change it in the settings, behind the gear."}{" "}
          Choose:
        </p>
        <ul>
          <li>A timer for the whole test, one for each question, or none.</li>
          <li>Whether it shows the time left or the time you have spent.</li>
          <li>
            How long to allow. We recommend a minute and a half for a question and 18 minutes for a
            simulation, about what the exam leaves for each. The time for the whole test adds them
            up, to four hours at most.
          </li>
        </ul>
        <p>
          Nothing stops when the time is up, and you can go on practicing. The clock for the whole
          test stays at 0:00. The one for a question {book ? "turns red" : "turns orange"} and shows how far over you are. On the
          exam, there is no limit for a question, and the test ends when its time is up.
        </p>
        <p>The timer keeps running while tools and dialogs are open.</p>
        <p>
          It stops while a question&apos;s result is showing, once you have opened a
          simulation&apos;s answer, and while you are in the study view. Answering a question again
          starts its own time over. The exam&apos;s own clock does not stop for any of these.
        </p>
      </>
    ),
  },
  {
    title: "Multiple Choice Questions",
    bookTitle: "Multiple-choice questions",
    body: (
      <>
        <p>
          Each question has four answer choices and one best answer. Select the circle beside a
          choice, or the text of the choice, to answer. With the keyboard, the arrow keys move
          between the choices and Space selects one.
        </p>
        <p>
          The result shows at once, as it does in the textbook: the correct choice is marked in
          green and, if you chose a different one, yours in red. What each choice gets right or
          wrong is under it, with questions you can ask Ask AI under yours, and an explanation of
          the whole question follows. To answer again, select{" "}
          {book ? "Try again, or Reset question" : "Try Again, or Reset Question"} after a correct
          answer.
        </p>
        <p>
          The exam shows no results, and there you can change an answer until you submit the
          testlet. It has no penalty for a wrong answer, so do not leave a question blank.
        </p>
        <p>A question number shown in {book ? "gray" : "lighter type"} has been answered.</p>
      </>
    ),
  },
  {
    title: "Task-Based Simulations",
    bookTitle: "Task-based simulations",
    body: (
      <>
        <p>
          A simulation is a longer task: documents to read, and responses to give in tables, a draft
          document, or a journal entry. Its question number works like any other, and your responses
          stay as you left them while you work on something else.
        </p>
        <ul>
          <li>Select a cell with a list icon to choose from a list, and Accept to enter the choice.</li>
          <li>Select a cell with a number icon to enter a number.</li>
          <li>Reset clears a cell, and Cancel leaves it as it was.</li>
        </ul>
        <p>
          When you are done, select Show Correct Answer, the last of the exhibits. It says how many of
          your responses are right, marks each one, and explains the answers.{" "}
          {book ? "Start over, at the foot of the task," : "Start Over, under the task,"} then clears
          your responses. The exam has neither.
        </p>
        <p>
          Each response counts on its own, so give one for every cell, even if you are not sure.
        </p>
      </>
    ),
  },
  {
    title: "Exhibits",
    bookTitle: "Exhibits",
    phoneBody: (
      <p>
        The documents a simulation is based on are listed above the task; swipe the list for more. Each
        opens over the task. Close it to go back to your responses.
      </p>
    ),
    body: (
      <>
        <p>
          The documents a simulation is based on are listed above the task. Select one to open it in a
          window of its own. You can have several open at once:
        </p>
        <ul>
          <li>Drag a window by its title bar to move it, and by an edge or a corner to resize it.</li>
          <li>
            With two or more open, the buttons at the right of the exhibits bar lay them out: cascade
            overlaps them so every title shows, and tile places them side by side.
          </li>
          <li>
            Close a window with the button in its corner, or all of them with{" "}
            {book ? "Close all" : "close all exhibits"}.
          </li>
        </ul>
        <p>
          To highlight part of an exhibit, select the text and choose Highlight from the menu that
          appears. To remove highlighting, select any part of it and choose Remove Highlight.
        </p>
        <p>
          Exhibits belong to their task. They are put away when you go to another question and are as
          you left them, highlighting included, when you come back.
        </p>
      </>
    ),
  },
  {
    title: "Entering Numbers",
    bookTitle: "Entering numbers",
    body: (
      <>
        <p>
          Type digits, and a decimal point if the task asks for one. Anything else you type is
          ignored, so 1,250 and $1250 are both read as 1250. Under the box, the formatted response
          shows the number as it will be recorded, rounded as the task requires.
        </p>
        <p>
          For a negative number, type a minus sign first or put the number in parentheses. An
          accepted negative number is shown in parentheses.
        </p>
        <p>
          A zero is a response; an empty cell is not. If the answer is zero, enter 0 rather than
          leaving the cell blank.
        </p>
      </>
    ),
  },
  {
    title: "Document Review",
    bookTitle: "Document review",
    body: (
      <>
        <p>
          Some simulations give you a draft to correct. Each passage you may change is underlined
          with dashes and followed by a small tag. Select the passage to see its choices:
        </p>
        <ul>
          <li>[Original text] keeps the passage as it is.</li>
          <li>[Delete Text] removes it from the document.</li>
          <li>Any other choice replaces it.</li>
        </ul>
        <p>
          The document shows your choice at once: the passage turns bold with a check on its tag,
          and a deleted passage is struck through. It is not a response until you select Accept.
          Cancel puts the passage back as it was.
        </p>
        <p>
          Keeping the original is a response like any other. A passage you never open is left
          unanswered.
        </p>
      </>
    ),
  },
  {
    title: "Journal Entries",
    bookTitle: "Journal entries",
    body: (
      <>
        <p>
          Each line of the table takes an account, chosen from a list, and an amount in the Debit
          or the Credit column. Use one line for each account and leave the lines you do not need
          empty. The order of the lines does not matter.
        </p>
        <p>
          If the situation calls for no entry, check No Entry Required above the table. Checking it
          clears and locks the table, and you are asked to confirm first if the table already holds
          responses. Uncheck it to prepare an entry after all.
        </p>
      </>
    ),
  },
  {
    title: "Reminders",
    bookTitle: "Reminders",
    body: (
      <>
        <p>
          Select the {book ? "bookmark beside" : "flag beside the large"} question number to set a
          reminder on a question you want to come back to. Select it again to remove the reminder.
        </p>
        <p>
          {book
            ? "Its number is then highlighted, with a small bookmark on its corner, in the row above the question and in the Overview."
            : "A flagged question shows a small flag beside its number in the row above the question and in the Overview."}{" "}
          A reminder is only a note to yourself.
        </p>
      </>
    ),
  },
  {
    title: "Overview",
    bookTitle: "Overview",
    body: (
      <>
        <p>
          The Overview lists every question in the test with the start of its text, and a
          simulation with the start of its task. Use it to see at a glance which questions you have
          answered and which have a reminder, then select a row to go to that question.
        </p>
      </>
    ),
  },
  {
    title: "Calculator",
    bookTitle: "Calculator",
    body: (
      <>
        <p>
          Select {book ? "Calculator" : "Calc."} to open the calculator. Drag it by its title bar to move it. It closes when
          you move to another question, but keeps its numbers: open it again and the display,
          memory and tape are as you left them. The exam clears it at the end of each testlet.
        </p>
        <p>
          On a phone, the calculator stays at the edge of the screen, and the question scrolls beside
          or above it. Tape and Memory, in its title bar, show the tape, the memory keys and the
          number in memory.
        </p>
        <ul>
          <li>
            It works through a calculation in the order you key it, without applying multiplication
            before addition: 2 + 3 × 4 = gives 20.
          </li>
          <li>
            % turns the number on the display into that percentage of the number before the
            operator: 200 + 10 % shows 20, and = then gives 220.
          </li>
          <li>
            Pressing a second operator before entering a number does not replace the first. Press C
            and start again instead.
          </li>
          <li>
            Pressing = again repeats the last operation on the display. A number entered after =
            takes the place of the result: 2 + 3 = 4 = gives 7.
          </li>
          <li>
            CE clears the number on the display, and C the whole calculation. The backspace key
            removes the last digit, of a result too.
          </li>
          <li>
            MS stores the display in memory, M+ and M- add it to or subtract it from memory, MR
            recalls memory, and MC clears it.
          </li>
          <li>
            The tape records each step. Tape shows or hides it, and Clear Tape empties it without
            changing the calculation.
          </li>
          <li>
            After an error, such as dividing by zero, the keys that need a number are greyed out.
            Enter a number, or press C, CE or backspace, to go on.
          </li>
        </ul>
        <p>
          While the calculator is open and selected you can also type: digits, the point, + - * /
          and %, Enter or = for =, and Backspace. Delete clears the display but keeps the operation
          you chose. Close the calculator with the button in its corner or the{" "}
          {book ? "Calculator" : "Calc."} button: Escape does not close it.
        </p>
        <p>
          Before you use the keypad, check that Num Lock is on. While it is off, the digits do
          nothing and the decimal key works as Delete, as in the exam.
        </p>
        <p>
          To paste a number, click the display first, then press Ctrl+V. Commas are ignored, and
          anything that is not a number shows Paste Error. With the display not selected, Ctrl+V
          does nothing.
        </p>
        <p>
          To copy the number on the display, select it first: click the display and press Ctrl+A,
          or double-click the number (a double-click leaves out a minus sign). Then press Ctrl+C.
          Ctrl+C copies only text you have selected; with nothing selected, it leaves what you
          copied before.
        </p>
      </>
    ),
  },
  {
    title: "Spreadsheet",
    bookTitle: "Spreadsheet",
    phoneBody: (
      <p>
        The exam has a spreadsheet for your own calculations. It needs more room than a phone has, so
        it is not shown here. To practice with it, open this test on a computer or a tablet.
      </p>
    ),
    body: (
      <>
        <p>
          Select Spreadsheet to open a blank workbook for your own calculations. Nothing in it is
          graded. Drag it by its title bar to move it, and by any edge or corner to resize it. It
          stays open as you move between questions, and one workbook serves every question in the
          test. {book ? "Save & close" : "Save & Close"} puts it away with its contents, which stay until you leave the
          practice test. On the exam, each testlet starts with a blank workbook.
        </p>
        <p>
          On a touch screen, tap a cell to select it and tap it again to type in it, and swipe to
          scroll. Hold a finger on a cell, then drag to select more cells, or let go for the menu a
          right-click opens.
        </p>
        <p>
          As in the exam, some hotkeys have been disabled, F2 and F4 among them. Use the ways
          described here instead.
        </p>
        <ul>
          <li>
            Type into a cell and press Enter. Begin with = for a formula, such as =SUM(B2:B6) or
            =B2*C2. While you type a formula, select cells with the mouse or the arrow keys to add
            them to it.
          </li>
          <li>
            Double-click a cell to edit it. Esc abandons the change. For an absolute reference,
            type the $ signs yourself, as in $B$2.
          </li>
          <li>
            Drag the small square at the corner of the selection to fill neighboring cells, or
            double-click it to fill down beside your data. One cell is copied; two or more cells go
            on as a series, so 1 and 2 are followed by 3 and 4. The button that appears afterwards
            changes that, and Fill on the Home tab fills too.
          </li>
          <li>
            Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste; Ctrl+Z and Ctrl+Y
            undo and redo. In the AICPA sample test, adding or deleting a sheet cannot be undone
            as it can here, so look through a sheet before you delete it.
          </li>
          <li>
            When you paste from an exhibit or a question, check that everything you selected has come across. If
            anything is missing, select less at a time, and copy a table apart from the text around
            it.
          </li>
          <li>
            The sheet runs from A1 to T200. Ctrl+End and Ctrl+arrow go to the edge of the sheet, not
            to the end of your data, so select a column of numbers with the mouse or Shift+arrow.
          </li>
          <li>
            Home and End go to columns A and T, and Page Up and Page Down move a screen at a time.
            Press one of them, or an arrow, while typing and your entry goes in first. In an
            unfinished formula they pick cells instead.
          </li>
          <li>
            Ctrl+Page Up and Ctrl+Page Down change sheets. Your browser may use them to change its
            own tabs unless it is in full screen (F11). In the AICPA sample test, click a cell
            after changing sheets this way: otherwise the first thing you type is lost.
          </li>
          <li>
            Insert Function, beside the formula bar or on the Formulas tab, lists the functions.
            Choose one, and the Function Arguments dialog asks for each of its arguments.
          </li>
          <li>
            Select cells holding numbers to see their Average, Count and Sum in the status bar at
            the bottom of the window.
          </li>
          <li>
            Drag the border of the selection to move its cells, or hold Ctrl as well to copy them.
            Formulas follow the cells you move. Check where they land: they replace what is there.
          </li>
          <li>
            To total a table, select its numbers together with the empty row below them, the empty
            column beside them, or both, and press Sum: the totals go into the empty cells.
          </li>
          <li>
            Keep a total out of its own range. =SUM(B2:B6) typed in B6 adds itself up again and
            again, 1,000 times, as in the exam. If a total is far too large, check its range first.
          </li>
          <li>
            Merge &amp; Center shows only what the top-left cell holds. The other cells keep their
            values out of sight, and formulas such as SUM still count them. Press it again to see
            them, or clear them before you merge.
          </li>
          <li>
            The tabs along the top hold the commands: Home for formatting, conditional formats,
            table styles and filters; Insert for tables; Formulas for functions and defined names;
            Data for sorting, validation, Text to Columns, grouping and subtotals; View for zoom and
            frozen panes. Right-click a cell, a row or column heading, or a sheet tab for more.
          </li>
          <li>
            In a cell that already shows a percentage, type 5.5 for 5.5%: the % is added as you
            type, and a second one turns the entry into text. It is not added when you start with a
            decimal point, double-click the cell first or type in the formula bar, so there you type
            the % yourself.
          </li>
          <li>
            Type a negative amount with a minus sign, as in -500. In a cell that already has a
            number format, such as Accounting, (500) stays text: SUM still counts it, but AutoSum
            may leave it out of the range it suggests, and AVERAGE, COUNT, MIN, MAX and SUBTOTAL
            skip it.
          </li>
          <li>
            Leave the heading out of the range you give COUNTIF, SUMIF and the like. A condition
            such as &quot;&gt;0&quot; picks words as well as numbers, so a heading adds one to the
            count.
          </li>
          <li>
            Before you sort, select every column of the data but not its heading row. Sorting moves
            only the cells you select: a heading is sorted in with them, and one cell on its own is
            not sorted unless it is in a table.
          </li>
          <li>
            To name a range, select it, type the name in the box at the left of the formula bar
            and press Enter, or right-click and choose Define Name. Use the name in a formula, as
            in =SUM(Sales). Typing a name you have defined, or a cell such as D7, in that box goes
            there. Name Manager, on the Formulas tab, lists your names.
          </li>
          <li>
            A cell showing ####### is too narrow for its number. Widen the column by dragging the
            edge of its heading, or double-click that edge to fit it.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Ask AI",
    bookTitle: "Ask AI",
    body: (
      <>
        <p>
          Ask AI, at the {book ? "top right of the question" : "right of the toolbar"}, is a study
          assistant. It opens beside the test and reads the question on your screen, your answer to
          it and, for a simulation, its exhibits and your responses so far. Pick a suggested question
          or type your own. Drag the left edge of its panel to make it wider or narrower.
        </p>
        <p>
          It does not give away an answer unless you ask for it. A timer keeps running while it is open. The exam has nothing like it.
        </p>
      </>
    ),
    phoneBody: (
      <>
        <p>
          Ask AI, at the {book ? "top right of the question" : "right of the toolbar"}, is a study
          assistant. It opens over the lower half of the screen, with the question above it, and
          reads that question, your answer to it and, for a simulation, its exhibits and your
          responses so far. Pick a suggested question or type your own. Drag the panel up for more
          room, and down to close it.
        </p>
        <p>
          It does not give away an answer unless you ask for it. A timer keeps running while it is open. The exam has nothing like it.
        </p>
      </>
    ),
  },
  {
    title: "Study View",
    bookTitle: "Study view",
    body: (
      <>
        {book ? (
          <p>
            Study, at the top right, shows the same questions one after another on a page that you
            scroll, without the timer, the calculator or the spreadsheet. The test waits while you
            are away: Exam, at the top of that page, brings you back to it as you left it.
          </p>
        ) : (
          <p>
            Study View, at the top right, shows the same questions one after another on a page that
            you scroll, without the clock, the calculator or the spreadsheet. The test waits while
            you are away: Exam, at the top of that page, brings you back to it with your answers and
            the time you had left.
          </p>
        )}
        <p>
          Practice opens in the view you used last. You can also choose it on the practice page
          of each exam section.
        </p>
      </>
    ),
  },
  {
    title: "Settings",
    bookTitle: "Settings",
    body: (
      <>
        <p>
          The gear at the top right opens the settings, where you choose the layout of this screen.
        </p>
        <ul>
          <li>
            <b>CPA exam</b> is laid out like the exam&apos;s own screen, clock and all, so you can
            get used to it before exam day.
          </li>
          <li>
            <b>CPA Bear</b> is simpler: one bar at the top, Ask AI on the question, and no timer
            unless you turn one on.
          </li>
        </ul>
        <p>
          The questions and the tools are the same in both. You can change the layout in the middle
          of a question, and your answers stay as they are.
        </p>
        <p>
          The settings also have the timer. They change the size of the text in questions and exhibits, and hide or show
          Ask AI. Both choices carry over to the rest of the site.
        </p>
        <p>
          In the CPA Bear layout, you can hide any of the tools in the bar, this help included. Turn
          a tool on again in the settings to bring it back.
        </p>
      </>
    ),
  },
  {
    title: "About This Practice Test",
    bookTitle: "About this practice test",
    body: (
      <p>
        This is an independent study tool, part of the CPA Bear textbook.{" "}
        {book ? "Its tools follow the exam's so that they are" : "Its layout follows the exam so that the screen is"}{" "}
        familiar on exam day, but it is not affiliated with or endorsed by the AICPA, NASBA or
        Prometric, and its questions are written for practice.
      </p>
    ),
  },
];

const TOPICS = {
  book: topicsFor(true),
  exam: topicsFor(false),
};

export function HelpWindow() {
  // Opens on a bare title page, with no topic chosen yet.
  const [selected, setSelected] = useState<string | null>(null);
  const look = useExamLook();
  const topics = TOPICS[look];
  const name = (t: Topic) => (look === "book" ? t.bookTitle : t.title);
  const topic = topics.find(({ title }) => title === selected) ?? null;
  const small = useSmallScreen();
  return (
    // A phone has room for the topics or for one of them (exam.css).
    <div className={`exam-help${topic ? " exam-help--open" : ""}`}>
      <nav className="exam-help__topics" aria-label="Help topics">
        <ul>
          {topics.map((t) => (
            <li key={t.title}>
              <button
                type="button"
                aria-current={t === topic ? "page" : undefined}
                onClick={() => setSelected(t.title)}
              >
                {name(t)}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      {/* Keyed, so that each topic opens at its top. */}
      <article key={selected} className="exam-help__topic">
        <button type="button" className="exam-help__back" onClick={() => setSelected(null)}>
          All topics
        </button>
        <h2>{topic ? name(topic) : look === "book" ? "Help" : "Practice Test Help"}</h2>
        {topic ? ((small && topic.phoneBody) || topic.body) : <p>Select a topic from the list.</p>}
      </article>
    </div>
  );
}
