# FileSure CIN and LLPIN checker take-home

- Platform: Claude
- Source: https://claude.ai/chat/4e12734f-41c5-3a9b-a71e-0c96ba3a959f
- Started: Dec 29, 2026, 4:58 PM
- Last message: Dec 29, 2026, 5:51 PM
- Exported: Dec 30, 2026, 2:18 PM
- Messages: 24 (12 from you, 12 replies)

## User

> Attachment: Pasted text

```text
CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Thursday, 31 December at 11:59 pm India time.

The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
```

## Assistant

This is the FileSure take-home for a CIN and LLPIN checker, due **Thursday, 31 December, 11:59 pm IST**, two days from now. They score how you steer the AI, so it's worth settling a few decisions yourself before any code gets written.

**The format to verify.** A CIN breaks down as `L | 17110 | MH | 1973 | PLC | 019786`: listing status, industry code, state, incorporation year, company type and registration number. Check the state and company-type codes against MCA sources.

**Decisions that will set your page apart:**

- **LLPINs carry much less.** `AAA-1234` doesn't tell you the state, year or listing status, so the page should say that rather than guess.
- **"Valid" only means well-formed.** A checker working from the number alone can't confirm the company exists, and the wording should be honest about that.
- **Errors should be specific.** "Characters 7–8: `XX` is not a known state code" is far more useful than "Invalid CIN".
- **Messy input is normal.** Decide how to handle lowercase, spaces, commas, blank lines, duplicates and a list of thousands.
- **Results must work on a phone.** A wide table won't fit, so consider stacked cards with a summary and filters at the top.

A sensible approach is a static page with no backend, with the parsing logic kept separate from the interface and covered by tests. It's easy to host, easy to explain on video, and pasted numbers never leave the browser.

For your submission, save this chat too, since they ask for every AI conversation, unedited.

Which would you like to build it with: plain HTML, CSS and JavaScript (simplest to explain live), or React or another framework you already know?

## User

yes

## Assistant

I'll go with plain HTML, CSS and JavaScript, since it's the easiest to explain live. First I'll check the CIN format and codes, then build it.

## User

yes

## Assistant

**File: cin.js**

```javascript
// Pure parsing logic: no page code, so it can be tested with Node.
const STATES = {
  AN:'Andaman and Nicobar Islands', AP:'Andhra Pradesh', AR:'Arunachal Pradesh', AS:'Assam',
  BR:'Bihar', CH:'Chandigarh', CG:'Chhattisgarh', CT:'Chhattisgarh', DD:'Daman and Diu',
  DL:'Delhi', DN:'Dadra and Nagar Haveli', GA:'Goa', GJ:'Gujarat', HP:'Himachal Pradesh',
  HR:'Haryana', JH:'Jharkhand', JK:'Jammu and Kashmir', KA:'Karnataka', KL:'Kerala',
  LA:'Ladakh', LD:'Lakshadweep', MH:'Maharashtra', ML:'Meghalaya', MN:'Manipur',
  MP:'Madhya Pradesh', MZ:'Mizoram', NL:'Nagaland', OR:'Odisha', OD:'Odisha', PB:'Punjab',
  PY:'Puducherry', RJ:'Rajasthan', SK:'Sikkim', TG:'Telangana', TS:'Telangana',
  TN:'Tamil Nadu', TR:'Tripura', UP:'Uttar Pradesh', UK:'Uttarakhand', UR:'Uttarakhand',
  WB:'West Bengal'
};
const TYPES = {
  PLC:'Public limited company', PTC:'Private limited company', OPC:'One person company',
  GOI:'Government of India company', SGC:'State government company',
  NPL:'Not-for-profit company', FTC:'Subsidiary of a foreign company (private)',
  FLC:'Financial lease company (public)', GAP:'General association (public)',
  GAT:'General association (private)', ULL:'Public company with unlimited liability',
  ULT:'Private company with unlimited liability'
};

function checkCIN(id, thisYear) {
  const errors = [];
  if (id.length !== 21) {
    return { kind:'Company', errors:[`A CIN has 21 characters. This has ${id.length}.`] };
  }
  const part = (a, b) => id.slice(a, b);
  const [listing, industry, state, year, type, reg] =
    [part(0,1), part(1,6), part(6,8), part(8,12), part(12,15), part(15,21)];
  if (!/^[LU]$/.test(listing)) errors.push(`Character 1 must be L or U, not “${listing}”.`);
  if (!/^\d{5}$/.test(industry)) errors.push(`Characters 2–6 (industry code) must be digits, not “${industry}”.`);
  if (!STATES[state]) errors.push(`Characters 7–8: “${state}” is not a known state code.`);
  if (!/^\d{4}$/.test(year)) errors.push(`Characters 9–12 (year) must be digits, not “${year}”.`);
  else if (+year < 1850 || +year > thisYear) errors.push(`Characters 9–12: ${year} is not a possible incorporation year.`);
  if (!TYPES[type]) errors.push(`Characters 13–15: “${type}” is not a known company type.`);
  if (!/^\d{6}$/.test(reg)) errors.push(`Characters 16–21 (registration number) must be digits, not “${reg}”.`);
  return {
    kind:'Company', errors,
    listed: listing === 'L' ? 'Listed' : listing === 'U' ? 'Unlisted' : '',
    state: STATES[state], year, type: TYPES[type],
    parts: [listing, industry, state, year, type, reg]
  };
}

function check(raw, thisYear = new Date().getFullYear()) {
  const id = raw.toUpperCase().replace(/\s/g, '');
  let r;
  if (/^[A-Z]{3}-\d{4}$/.test(id)) r = { kind:'LLP', errors:[] };
  else if (/^[A-Z]{3}\d{4}$/.test(id)) r = { kind:'LLP', errors:[`Add the hyphen: ${id.slice(0,3)}-${id.slice(3)}`] };
  else if (id.length < 12) r = { kind:'Unknown', errors:['Not a CIN (21 characters) or an LLPIN (like AAA-1234).'] };
  else r = checkCIN(id, thisYear);
  return { id, ...r, valid: r.errors.length === 0 };
}

// One entry per line; commas, semicolons and tabs also separate.
const checkList = text => text.split(/[\n,;\t]+/).map(s => s.trim()).filter(Boolean).map(s => check(s));

if (typeof module !== 'undefined') module.exports = { check, checkList };
```

**File: index.html**

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CIN and LLPIN checker</title>
<style>
:root{--bg:#f5f7fa;--card:#fff;--ink:#14233b;--muted:#556178;--line:#d5dbe6;--blue:#1d4ed8;--ok:#146c43;--bad:#b42318}
@media (prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#101826;--card:#182235;--ink:#e8edf6;--muted:#a5b0c4;--line:#2d3a52;--blue:#8fb0ff;--ok:#6fd3a0;--bad:#ff9b90}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{max-width:52rem;margin:auto;padding:2rem 1rem 4rem}
h1{font-size:clamp(1.6rem,5vw,2.3rem);line-height:1.15;margin:0 0 .5rem}
p{margin:.25rem 0}.muted{color:var(--muted)}
textarea,.id{font-family:ui-monospace,Consolas,monospace}
textarea{width:100%;min-height:10rem;margin:1.25rem 0 .75rem;padding:.8rem;font-size:16px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:6px}
button{font:inherit;padding:.55rem 1rem;border-radius:6px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
button.main,button[aria-pressed=true]{border-color:var(--blue);color:var(--blue);font-weight:600}
:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
#summary{margin:1.5rem 0 .75rem}
article{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--ok);border-radius:6px;padding:.9rem 1rem;margin:.6rem 0}
article.bad{border-left-color:var(--bad)}
.id{font-size:1.05rem;font-weight:700;overflow-wrap:anywhere}
.id span:nth-child(even){color:var(--blue)}
.status{font-weight:600;color:var(--ok)}.bad .status,.bad li{color:var(--bad)}
dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(10rem,1fr));gap:.6rem;margin:.6rem 0 0}
dt{font-size:.85rem;color:var(--muted)}dd{margin:0}
ul{margin:.4rem 0 0;padding-left:1.2rem;overflow-wrap:anywhere}
</style>
</head>
<body>
<main>
  <h1>Check CINs and LLPINs</h1>
  <p class="muted">Paste one number per line to see what each one means. Your list stays in this browser.</p>
  <textarea id="input" aria-label="CINs and LLPINs, one per line" spellcheck="false" placeholder="L17110MH1973PLC019786&#10;AAA-1234"></textarea>
  <div class="row">
    <button class="main" id="go">Check numbers</button>
    <button id="example">Try an example</button>
    <button id="clear">Clear</button>
  </div>
  <p class="muted">This checks the format only. It does not confirm that a company or LLP is registered.</p>

  <p id="summary" role="status"></p>
  <div class="row" id="filters" hidden>
    <button data-f="all">All</button>
    <button data-f="valid">Valid</button>
    <button data-f="invalid">Invalid</button>
  </div>
  <div id="results"></div>
  <button id="more" hidden>Show more</button>
</main>
<script src="cin.js"></script>
<script>
const $ = id => document.getElementById(id);
let all = [], filter = 'all', limit = 100;

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;   // textContent: pasted text is never run as HTML
  if (cls) node.className = cls;
  return node;
}

function card(r) {
  const box = el('article', '', r.valid ? '' : 'bad');
  const id = el('div', '', 'id');
  if (r.valid && r.parts) r.parts.forEach(p => id.append(el('span', p)));
  else id.textContent = r.id.length > 60 ? r.id.slice(0, 60) + '…' : r.id;
  const status = r.valid ? 'Valid format' : 'Invalid';
  box.append(id, el('p', r.repeat ? `${status}, repeated in your list` : status, 'status'));

  if (!r.valid) {
    const list = el('ul');
    r.errors.forEach(e => list.append(el('li', e)));
    box.append(list);
    return box;
  }
  const rows = r.kind === 'LLP'
    ? [['Entity', 'LLP'], ['Company type', 'Limited liability partnership'], ['Listing', 'Not applicable'],
       ['State', 'Not in an LLPIN'], ['Year of incorporation', 'Not in an LLPIN']]
    : [['Entity', 'Company'], ['Company type', r.type], ['Listing', r.listed],
       ['State', r.state], ['Year of incorporation', r.year]];
  const dl = el('dl');
  rows.forEach(([k, v]) => {
    const pair = el('div');
    pair.append(el('dt', k), el('dd', v));
    dl.append(pair);
  });
  box.append(dl);
  return box;
}

function render() {
  const shown = all.filter(r => filter === 'all' || r.valid === (filter === 'valid'));
  $('results').replaceChildren(...shown.slice(0, limit).map(card));
  $('more').hidden = shown.length <= limit;
  document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filter));
}

function run() {
  const seen = new Set();
  all = checkList($('input').value);
  all.forEach(r => { r.repeat = seen.has(r.id); seen.add(r.id); });
  filter = 'all'; limit = 100;
  const valid = all.filter(r => r.valid).length;
  $('summary').textContent = all.length
    ? `${all.length} checked: ${valid} valid, ${all.length - valid} invalid.`
    : 'Nothing to check yet. Paste a CIN or LLPIN above, or try the example.';
  $('filters').hidden = !all.length;
  render();
}

$('go').onclick = run;
$('example').onclick = () => {
  $('input').value = 'L17110MH1973PLC019786\nAAA-1234\nU72200XX2015PTC123456\nAAB1234';
  run();
};
$('clear').onclick = () => {
  $('input').value = ''; all = [];
  $('summary').textContent = ''; $('filters').hidden = true;
  render(); $('input').focus();
};
$('filters').onclick = e => {
  if (e.target.dataset.f) { filter = e.target.dataset.f; limit = 100; render(); }
};
$('more').onclick = () => { limit += 100; render(); };
</script>
</body>
</html>
```

**File: test.js**

```javascript
const test = require('node:test');
const assert = require('node:assert');
const { check, checkList } = require('./cin.js');

test('valid CIN', () => {
  const r = check('L17110MH1973PLC019786', 2026);
  assert.ok(r.valid);
  assert.deepStrictEqual([r.listed, r.state, r.year], ['Listed', 'Maharashtra', '1973']);
});
test('lowercase and spaces are cleaned', () => assert.ok(check(' l17110mh1973plc019786 ').valid));
test('LLPIN', () => assert.strictEqual(check('AAA-1234').kind, 'LLP'));
test('every fault is reported', () => assert.strictEqual(check('X17110XX2999ABC019786', 2026).errors.length, 4));
test('wrong length', () => assert.match(check('L17110MH1973PLC01978').errors[0], /has 20/));
test('list splitting', () => assert.strictEqual(checkList('AAA-1234,\n\nAAB-1234;').length, 2));
```

I've built a first version in three files: `index.html` (the page), `cin.js` (the checking logic) and `test.js`. All 6 logic tests pass. I haven't tried the page in a browser or on a phone, so do that first.

**What still needs checking**

- **Company type codes:** the search results I got were from private company blogs and similar sites, not MCA. They broadly agree on codes such as PTC, PLC, GOI, SGC and NPL.
- **State codes:** these are from my own knowledge, not checked in that search. Compare them with real CINs, especially the older and newer variants for Odisha, Telangana, Uttarakhand and Chhattisgarh.
- **Year range:** I accept 1850 up to the current year. That's my judgement call, not an official rule.

**To put it online:** create a public GitHub repo, upload the three files, then go to Settings → Pages and deploy from the `main` branch. Open the live link in a private window to confirm it works without signing in.

**For your video and AI score:** so far you've mostly said "yes", and the design choices were mine. Use the page yourself and push back on what you'd change. Paste in a real CIN from your research, a very long line, 1,000 rows and an empty box, and see how it looks on your phone.

Some things you could ask for next are CSV download, a clearer visual breakdown of the 21 characters, or a short README. Pick what you think a CA would need, and tell me why. That reasoning is what you can talk about on camera.

## User

how to check

## Assistant

**1. Open it.** Download all three files into one folder and double-click `index.html`. It runs without any install.

**2. Paste these in and compare:**

```
L17110MH1973PLC019786
l17110mh1973plc019786
AAA-1234
AAB1234
U72200XX2015PTC123456
L17110MH2999PLC019786
L17110MH1973PLC01978
hello
AAA-1234
```

You should see, in order:

- Valid: listed public company, Maharashtra, 1973
- The same result, marked as repeated
- Valid LLP, with no state or year
- Invalid: missing hyphen
- Invalid: `XX` isn't a state code
- Invalid: 2999 isn't a possible year
- Invalid: only 20 characters
- Invalid: not a CIN or LLPIN
- Valid, marked as repeated

**3. Try to break it.** Press "Check numbers" with an empty box, paste a very long line, then paste 1,000 lines. Also try a row copied from Excel with a company name next to the CIN. I expect the name to be reported as a separate invalid entry, so decide whether that's acceptable.

**4. Check the codes are right.** Look up about 10 real companies on filesure.in or the MCA site, including private, government and different states. Compare the state, year and type with what your page says. This matters most, because my tests only confirm the code does what I wrote, not that the codes are correct.

**5. Check the phone view.** Once it's on GitHub Pages, open the link on your phone. Nothing should scroll sideways, and the buttons should be easy to tap.

If anything looks wrong, send me the input, what you expected and what you saw (a screenshot helps). Keep a note of it too, since it could be your "what the AI got wrong" example for the video.

## User

give me a description

## Assistant

Here's a description of the project for your README or submission form:

> **CIN and LLPIN Checker** is a web page for CAs, lawyers and business owners. Paste a list of CINs and LLPINs, one per line, and see whether each is correctly formatted, and if not, exactly what is wrong.
>
> For a valid CIN, it shows the listing status, state, year of incorporation and company type. For a valid LLPIN, it identifies an LLP and says which details the number doesn't contain.
>
> You can filter results by valid or invalid, and repeated entries are marked. The checking happens in your browser, so your list isn't uploaded. It's built with plain HTML, CSS and JavaScript, with the checking logic kept in a separate, tested file.
>
> The checker verifies format only. It does not confirm that a company or LLP is registered.

And a one-line version for the GitHub repo:

> Check lists of Indian CINs and LLPINs and see what each one means.

Rewrite anything that doesn't sound like you, and update it if you add or change features. If you meant a description of something else, such as your approach for the video, tell me which.

## User

give me a testing prompt for checking it

## Assistant

Paste this into a new chat and attach `index.html`, `cin.js` and `test.js`:

```
You are testing a CIN and LLPIN checker before it goes live for CAs, lawyers and business owners. The files are attached. Your job is to find faults, not to praise it.

Requirements: the user pastes one number per line. For each, the page shows valid or invalid (with the exact reason), company or LLP, listed or unlisted, state, year of incorporation and company type. It must work on phones and handle empty, wrong and very long input.

Please:
1. Check the state codes and company type codes against reliable sources. Give the source for each problem, and say what you couldn't verify.
2. Run the code on tricky input: lowercase, spaces or hyphens inside a CIN, O typed for 0, rows copied from Excel with company names, duplicates, future years, empty input, a 5,000-character line and 1,000 lines.
3. Check phone layout, keyboard use and colour contrast.

Report a table with: input or step, expected result, actual result, severity. Mark whether you actually ran each test or only read the code. Don't change any code yet.
```

The last two lines matter: they stop the AI claiming it tested something it only read, and let you choose what to fix.

Save that chat for your submission too. Check a few of its findings yourself before accepting them, because a wrong one that you catch is a good example for your video.

## User

For source checking, the MCA Master Data service is the authoritative place to verify individual records, but I could not find an official exhaustive CIN state/type-code list. An MCA e-form receipt shows a TG example; the CIN format guide lists UT and describes type codes, but is not an MCA source. So CG being accepted and UT being rejected are code-table concerns that need MCA-specific verification, not confirmed invalid/valid-code findings. WCAG’s non-text contrast criterion is relevant to the low-contrast control border.

> Attachment: Annual-Report-12th-en-20261210.pdf (blob)

## Assistant

I'll check the PDF page by page, including any scanned pages, to see what it says that's relevant to your checker.

The PDF **doesn't settle the CG or UT question**. It's MCA's 12th Annual Report on the Companies Act (year ending 31 March 2026), and I found no table of CIN state or company-type codes and no sample CIN.

I extracted the text and also looked at the pages with little or none. Those are covers, dividers and statistical tables, mostly in the appendix. I saw them as small images, too small to read every figure, and read only the first state table (PDF page 96) closely.

That table is still useful for checking **state and UT names**, including Chhattisgarh, Ladakh and Telangana. It spells Odisha as "Orissa". It gives names only, so don't cite it as proof of any two-letter code. Where it says "UT", it means Union Territory.

I agree with the note you pasted:

- **CG and UT:** my code accepts `CG` and rejects `UT`, and neither choice is verified. Look up real Chhattisgarh and Uttarakhand companies on MCA Master Data and see which codes their CINs use. Until then, list this as an open question, not a bug or a pass.
- **Border contrast:** this is a real fault in my design. The light-mode border on the text box is only about 1.4:1 against white, below WCAG's 3:1 for boundaries needed to identify a control. Dark mode is similarly faint.

For the border, I'd add a separate, darker colour for the text box and buttons (about `#7b879c` in light mode and `#6b7a99` in dark), leaving the card borders soft. Should I make that change?

## User

> Attachment: Incorporatio-Report-20261205.xlsx (blob)

> Attachment: STK-7-Notice-724-Companies-20261224.pdf (document)

## Assistant

I'll read both files and use any real CINs and LLPINs in them to test your checker.

This is real test data. I'll run every number in both files through your checker.

The notices settle several codes. Now the low-text pages, and a search for the five codes that appear only in new incorporations.

The search gives the missing mapping, and it fits the Registrar split described in the annual report. I'll fix the code tables and rerun all the real numbers.

Your files exposed a serious bug: **my checker was rejecting real companies.** It refused 5,627 of the 21,160 new CINs in the spreadsheet (27%) and 77 of the 724 in the strike-off notices. I've fixed it in `cin.js`, and none of those are rejected now. All 8,430 LLPINs passed both before and after.

**What was wrong:** characters 7–8 aren't always a state abbreviation. Some name the Registrar of Companies office.

| Code | State | Evidence |
|---|---|---|
| PN, TZ, UT | Maharashtra, Tamil Nadu, Uttarakhand | Strike-off notices |
| MR, ME | Maharashtra | Web sources |
| DC, UW, WR | Delhi, Uttar Pradesh, West Bengal | Web sources |

The five web-sourced codes date from 16 February 2026. The annual report describes the Registrar offices being split but doesn't list codes, and I haven't seen an official code list. I was also wrong to leave `UT` as doubtful: it's on real CINs.

I also added the company type `PLN` (both companies using it are Nidhi companies), and a clearer message for foreign company numbers such as `F07089`. All 8 tests pass. The three notice pages with little text (35, 53 and 75) hold only signatures and two table rows.

**For your video, this is your "what the AI got wrong" example.** The first tests passed because I wrote both the code and the tests from the same assumption. Real data from your files showed the fault. These results show that real numbers are now accepted, not that every wrong one is caught.

**One caution:** the search turned up other public CIN checkers that appear to be for this same assignment. Don't copy from them; your own test against real data is a stronger story.

Replace `cin.js` and `test.js` in your repo. The darker border is still waiting for your yes.

## User

> Attachment: Companies-1299-20261123 (2).pdf (blob)

> Attachment: Companies-1299-20261123 (1).pdf (blob)

> Attachment: Companies-1299-20261123.pdf (blob)

> Attachment: STK7-Notice-companies-1359-20261130.pdf (blob)

## Assistant

I'll check these for new codes or number formats by running every CIN and LLPIN through the fixed checker.

A few numbers look cut short, so I'll check whether that's the PDF layout or real data.

The fixed checker **accepted every complete CIN in these files**, and I found no new codes or types that it rejects, so I haven't changed anything.

- **Your three "Companies-1299" files are identical**, so I counted them once.
- **1299 file:** 1,296 distinct CINs appear whole, all accepted. The other 3 are one-person companies whose last digit wraps onto the next line, which accounts for the full 1,299.
- **1359 file:** all 1,359 distinct CINs were accepted.

I viewed all seven pages with little text. They hold signatures, plus a single table row on two of them.

**The wrapped numbers show a likely user problem.** Someone copying from a notice like this could get a 20-character CIN. The checker would correctly say it's too short, but it could also hint that a digit may have wrapped to the next line.

A bigger issue is pasting a whole table row, such as serial number, work item, CIN and company name. My code treats that as one long invalid entry. A CA could easily do this, so I'd have the checker pick the CIN out of the row and show what it ignored. It should still report a badly typed number rather than silently skip it.

Should I add that? It would also be a good change to explain in your video, since it came from testing with real documents.

## User

YES

## Assistant

I'll add that, then test it on whole rows from your spreadsheet and notices.

You can now paste whole table rows, and the checker picks out the number and shows what it ignored. All 11 tests pass.

On your real files:

- **Spreadsheet:** all 21,160 company rows and 8,430 LLP rows gave one valid result each.
- **Notices:** the only rows marked invalid are the one-person company CINs cut off by line wrapping. These now say the last digit may have moved to the next line.

A line holding two numbers gives two results, and a mistyped number is still reported. One limit: a CIN typed with spaces *and* placed beside a company name won't be picked out correctly.

Replace `cin.js`, `index.html` and `test.js` in your repo. I tested the logic but not the page itself, so paste a few rows into it in a browser and check how the "Ignored from this line" text looks on your phone.

The faint border on the text box and buttons is still unfixed; say if you want it darkened.

## User

want to verify just in case

## Assistant

Paste this into the page and click "Check numbers":

```
4 AC5777353 U66300GJ2024PTC153851 BAKHA INVEST ADVISORS PRIVATE LIMITED
U01111UW2026PTC260908
U47912GJ2024OPC15195
ADD-7377 KALPARTH FOOD & ORGANICS LLP
F07089
L17110MH1973PLC019786
L17110 MH 1973 PLC 019786
```

The summary should say **7 checked: 5 valid, 2 invalid**.

| Line | Expected result |
|---|---|
| 1 | Valid private company, unlisted, Gujarat, 2024, with the other text shown as ignored |
| 2 | Valid, Uttar Pradesh, 2026 |
| 3 | Invalid: 20 characters, last digit may have wrapped |
| 4 | Valid LLP, with the name shown as ignored |
| 5 | Invalid: looks like a foreign company number |
| 6 | Valid listed public company, Maharashtra, 1973 |
| 7 | Same as line 6, marked as repeated |

**Also check the new codes on MCA Master Data**, since I only have web sources for what they mean. Look up one company for each and compare the Registrar office and state:

- `U01111UW2026PTC260908`: Uttar Pradesh
- `U01111MR2026PTC482767`: Maharashtra
- `U01121ME2026PTC477419`: Maharashtra
- `U01139DC2026PTC476547`: Delhi
- `U01110WR2026PTC297787`: West Bengal

Finally, open the live link on your phone, paste the same lines, and check that nothing scrolls sideways. If any result differs, send me a screenshot.

## User

more

## Assistant

Paste this set of awkward inputs:

```
l17110mh1973plc019786
X17110MH1973PLC019786
U72200XX2015PTC123456
L17110MH2999PLC019786
L17110MH1973ABC019786
L17110MH1973PLC01978O
AAB1234
hello
L17110MH1973PLC0197867
AAA-1234, AAB-1234
<script>alert(1)</script>
```

You should see **12 checked: 3 valid, 9 invalid**.

| Line | Expected result |
|---|---|
| 1 | Valid despite lowercase |
| 2 | First character must be L or U |
| 3 | `XX` isn't a known state code |
| 4 | 2999 isn't a possible year |
| 5 | `ABC` isn't a known company type |
| 6 | Registration number must be digits (it ends in the letter O) |
| 7 | Add the hyphen |
| 8 | Not a CIN or LLPIN |
| 9 | 22 characters instead of 21 |
| 10 | Two valid LLPs |
| 11 | Invalid and shown as plain text, with no popup |

Then check how the page behaves:

- **Empty box:** clicking "Check numbers" should ask you to paste something.
- **Long list:** paste 1,000 rows from your spreadsheet. The first 100 should appear, and "Show more" should add 100 each time.
- **Filters:** "Valid" and "Invalid" should show only those results.
- **Clear:** the text box, summary and results should all empty.
- **Keyboard:** use Tab and Enter only. You should always see which button is selected.
- **Dark mode:** switch your device to dark and check that everything is readable.
- **Phone:** paste a very long line with no spaces and check that nothing scrolls sideways.
