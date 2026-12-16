<p align="center">
  <img src="icons/icon-128.png" width="72" height="72" alt="" />
</p>

<h1 align="center">Altera</h1>

<p align="center"><strong>CourseLink, refined.</strong></p>

<p align="center">
  A Chrome and Firefox extension for the University of Guelph's CourseLink.<br />
  It's built to feel like part of CourseLink: no banners or badges on the page.
</p>

---

- [Built for Guelph](#built-for-guelph)
- [Install](#install)
- [Using Altera](#using-altera)
- [What it changes](#what-it-changes)
- [Design](#design): principles, palette, accents, components, popup, icon
- [How it works](#how-it-works): the theming engine, the homepage tidy-up, keep-alive, settings
- [Development](#development): layout, reloading, testing, tools
- [Limitations](#limitations)
- [Privacy](#privacy)
- [Contributing](#contributing) and [License](#license)

Contributors and coding agents should also read [AGENTS.md](AGENTS.md), which
holds the rules this document explains, and
[CONTRIBUTING.md](CONTRIBUTING.md) for how to get a change in.

Altera is an independent, unofficial project. It isn't affiliated with or
endorsed by the University of Guelph or D2L. CourseLink and Brightspace
belong to their owners, and Altera ships none of their logos or assets: it
recolours what CourseLink shows, in your browser.

## Built for Guelph

Altera was built for, and tested against, the University of Guelph's
CourseLink. Many schools run the same platform, D2L Brightspace, but Altera
hasn't been tried on any other school's site, and as shipped it only runs on
`courselink.uoguelph.ca`.

Most of the theme is built on Brightspace's own design tokens, so a lot of it
would likely carry over to another school. The parts tuned for Guelph would
not:

- the sign-in page (`/shared/login/`)
- University logos and lockups (`/shared/logos/`)
- University-authored pages shown in courses (`/shared/`)
- the homepage widgets and the custom links in the navigation
- the 3-hour session timeout, which is set per school

To try it elsewhere, replace `courselink.uoguelph.ca` with the other school's
Brightspace address in `manifest.json` (`host_permissions` and every
`content_scripts` entry), `src/background.js` (`COURSELINK`), and
`popup/popup.html` and `popup/popup.js` (the Open CourseLink link). Expect to
find pages that need their own fixes; [Development](#development) explains how
to track those down.

## Install

Install [Altera for CourseLink](https://chromewebstore.google.com/detail/altera-for-courselink/mhkmaaoiedfemcbpplbnlchmfejkoloe)
from the Chrome Web Store, then pin it from the puzzle-piece menu so its icon
sits in the toolbar. Chrome keeps it up to date.

### From source (Chrome)

1. Get the code from [GitHub](https://github.com/P541M/altera): **Code →
   Download ZIP** and unzip it, or clone it with
   `git clone https://github.com/P541M/altera.git`.
2. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose this folder (the one containing `manifest.json`).
5. Pin Altera from the puzzle-piece menu so its icon sits in the toolbar.

CourseLink tabs that are already open pick Altera up immediately; there's no
need to reload them. To update a copy loaded from source, pull (or download the ZIP again into the same
folder), then click the reload icon on Altera's card in `chrome://extensions`.

### Firefox

Install [Altera for CourseLink](https://addons.mozilla.org/firefox/addon/altera-for-courselink/)
from Firefox Add-ons. It needs Firefox 128 or later, and Firefox keeps it up
to date.

To run it from source, for one session:

1. Get the code (step 1 above) and build it with `python tools/package.py`.
2. Open `about:debugging#/runtime/this-firefox` and click **Load Temporary
   Add-on…**.
3. Choose `dist/firefox/manifest.json`.
4. Pin Altera from the puzzle-piece menu so its icon sits in the toolbar.

Firefox removes a temporary add-on when it closes. Either way, it lets you turn
off an add-on's access to a site in `about:addons`. If CourseLink access is
off, Altera does nothing, and the popup says "Altera needs access to
CourseLink" with an **Allow** button.

## Using Altera

Every setting lives in the toolbar popup. The only control Altera adds to
CourseLink is the one that opens and closes a folded homepage widget.

| Control | What it does |
| --- | --- |
| **Session** | Whether you're signed in, and when the session was last refreshed. The refresh button refreshes now. |
| **Keep me signed in** | On by default. Turn it off to let CourseLink time out as usual. |
| **Appearance** | Light, Dark or System (follows your OS). |
| **Dark style** | Which dark theme you get: Graphite, a blue-leaning dark grey, or Black, the same on near-black. |
| **Accent** | Link and button colour in the dark theme: Blue, Gryphon red, Gryphon gold, Violet, Mint, or Custom. Custom shows a hue slider and a hex field; a colour too dark to read on dark is lightened, and the popup says so. |
| **Darken course files** | Also darkens the HTML pages instructors upload. Turn it off if one looks wrong. |
| **Fold side widgets** | On by default. Folds everything beside My Courses on the homepage down to its title. Click a title to open it (Announcements, whose title is a link, opens from its arrow); the ones you open stay open. |
| **Hide course dates** | On by default. Leaves the term and end date off the homepage's course tiles. |
| **Hide top links** | Off by default. Leaves out the bar under the homepage's header (ePortfolio, Locker, Self Registration, CourseLink Help). Course pages keep theirs, and on a phone the links stay in the menu. |
| **Side widgets** | Which of the homepage's side widgets show at all. The list fills in the first time you open the homepage. |

**Alt+Shift+D** switches between light and dark from any tab. You can rebind it
at `chrome://extensions/shortcuts`, or in Firefox from the gear menu in
`about:addons` (**Manage Extension Shortcuts**).

## What it changes

- **A complete dark theme, in two styles.** It covers the homepage, course
  tiles, Content, Dropbox and rubrics, Grades, Quizzes, Discussions, Groups,
  Calendar, Classlist, Announcements, Progress, FAQ, ePortfolio, Locker,
  Media Library, Self Registration, account settings, menus, tooltips,
  profile cards, dialogs, the HTML editor and its pickers, pop-up windows,
  the PDF viewer and the sign-in page, at desktop and phone widths. Graphite
  follows CourseLink's own cool greys; Black puts the same theme on
  near-black. Any colour can be the accent.
- **A tidier homepage, as tidy as you like.** The column beside My Courses is
  mostly notices that never change (Student Wellness, Accessibility, the
  academic misconduct policy, and so on). Altera folds the column down to its
  titles, the way CourseLink itself collapses a widget, and remembers the
  ones you open. It also takes the term and end date off each course tile,
  and lets you switch off the widgets you never want to see and the bar of
  links under the header. Each is its own setting.
- **No surprise sign-outs.** CourseLink ends a session after 3 idle hours.
  While a CourseLink tab is open, Altera makes the same request as CourseLink's
  own "Continue session" button every 5 minutes. It also stops the browser
  (Chrome's Memory Saver, Firefox's tab unloading) from discarding
  CourseLink tabs.
- **Logos in true colour.** The CourseLink and University of Guelph wordmarks,
  and University logos placed on course pages, get light lettering while the
  crest keeps its colours.

---

## Design

### Principles

The goal is that someone using CourseLink forgets an extension is involved.
Every decision follows from that:

1. **Native first.** The dark theme is CourseLink's own design system
   (Brightspace) with its colour values swapped. Shapes, spacing, type,
   shadows and motion are untouched. If CourseLink draws something, Altera
   recolours it; it doesn't redraw it.
2. **No gradients unless CourseLink has one you can see.** Several
   Brightspace surfaces fade from white to almost-white. That's invisible in
   light mode but shows as a band on dark, so those fades are flattened. The
   test for any gradient is to turn the theme off and look: if you can't see
   it in light mode, it doesn't exist in dark mode either.
3. **Tone, not lines.** Surfaces separate by elevation steps (each one a
   little lighter), the way CourseLink's greys do in light mode. Borders stay
   where CourseLink already draws them.
4. **No branding on the page.** Altera puts nothing of its own on
   CourseLink: no badges, toasts, banners or "powered by". Its name and icon
   appear only in the toolbar popup.
5. **Accessible by construction.** Every text colour meets WCAG AA (4.5:1) on
   every surface it can land on, and control edges and focus rings meet 3:1.
   `tools/check-contrast.js` enforces this.
6. **Nothing flashes.** The theme is applied before the first paint, and
   stylesheets CourseLink adds later are recoloured before the browser draws
   them.
7. **Layout changes are CourseLink's own, and optional.** The theme only
   recolours. The one place Altera rearranges anything is the homepage
   tidy-up, which folds widgets with CourseLink's own collapsed state or
   leaves things out. Every part has a setting that puts the page back
   exactly as CourseLink shipped it.
8. **CourseLink's tools keep telling the truth.** What you write is read by
   people without Altera, on white. The HTML editor's colour picker and
   accessibility checker measure contrast from the colours they find, so
   Altera never repaints the writing area or the picker's swatches; it
   inverts the view and leaves the real colours alone.

### Palette

Two dark styles share one set of `--alt-*` custom properties, defined at
the top of [`src/styles/theme.css`](src/styles/theme.css). Every rule uses
the tokens, so it works in both.

**Graphite**, the default, leans slightly blue, following Brightspace's own
cool greys (its light theme is built on blue-greys like `#f1f5fb` and
`#e3e9f1`, so a neutral grey would look foreign). **Black** is the same
theme on near-black surfaces without the blue cast, a few shades apart, for
people who want the page to be black. It changes surfaces and lines only:
text, icons, accents and status colours are identical, and since its
surfaces are darker, every contrast figure below gets better, never worse.

#### Surfaces (lowest to highest)

| Token | Graphite | Black | Used for | `--alt-text` on it |
| --- | --- | --- | --- | --- |
| `--alt-bg` | `#0d1015` | `#000000` | Page background | 16.1:1 / 17.7:1 |
| `--alt-input` | `#10141a` | `#000000` | Text fields, sunk below the surface they sit on | 15.6:1 / 17.7:1 |
| `--alt-surface` | `#151920` | `#0b0b0d` | Nav bar, widgets, panels, tables | 14.9:1 / 16.6:1 |
| `--alt-surface-2` | `#1b2028` | `#111114` | Cards, table headers, subtle fills | 13.8:1 / 15.9:1 |
| `--alt-surface-float` | `#1e232b` | `#151518` | Menus, dropdowns, dialogs (anything floating, and what's inside it) | 13.3:1 / 15.4:1 |
| `--alt-surface-3` | `#232932` | `#1a1a1e` | Hover | 12.3:1 / 14.6:1 |
| `--alt-surface-4` | `#2c333d` | `#222226` | Secondary buttons, pressed states, chips | 10.7:1 / 13.4:1 |
| `--alt-surface-5` | `#353d48` | `#2b2b30` | A hovered secondary button | 9.3:1 / 11.9:1 |
| `--alt-tooltip` | `#39404b` | `#2e2e33` | Tooltips. Brightspace fills them with the text colour, which the palette makes near-white under their white text. | white: 10.5:1 / 13.5:1 |
| `--alt-backdrop` | `#05070a` | `#000000` | Behind a dialog, at 72%: dims the page instead of washing it out | |

Inputs sit *below* the page (darker) rather than above it, which reads as
"type here" without needing a heavy border. A black page has nothing below
it, so Black's inputs share its colour and rely on their edge.

#### Lines

| Token | Graphite | Black | Used for |
| --- | --- | --- | --- |
| `--alt-border` | `#262c35` | `#1c1c20` | Dividers CourseLink already draws (table rows, panel edges) |
| `--alt-border-strong` | `#343b46` | `#2a2a2f` | Card and popover edges |
| `--alt-border-heavy` | `#4a525e` | `#3d3d44` | Brightspace's strongest rules, scrollbar thumbs, faint icons |
| `--alt-control-border` | `#6b7584` | `#70707a` | Form controls: 3.1:1 or better on every surface (3.5:1 on Black), as WCAG 1.4.11 requires |
| `--alt-control-border-hover` | `#8a94a1` | `#8e8e98` | A hovered or emphasised control edge |

#### Text

The same in both styles. The figures are Graphite's, the lower of the two.

| Token | Hex | Role | Lowest contrast on any surface |
| --- | --- | --- | --- |
| `--alt-text` | `#e8ecf1` | Primary text, headings | 12.3:1 |
| `--alt-text-2` | `#c3cad4` | Secondary text | 8.9:1 |
| `--alt-text-3` | `#9ba5b2` | Captions, placeholders, metadata | 5.9:1 |
| `--alt-icon` | `#b4bcc7` | Icons | 7.6:1 |
| `--alt-faint` | `#7d8693` | Decorative only (never text) | 4.0:1 |

Primary text is an off-white rather than pure white, which softens glare on
large text blocks without losing contrast.

#### Status

| Token | Hex | Lowest contrast |
| --- | --- | --- |
| `--alt-error` | `#ff8080` | 6.0:1 |
| `--alt-success` | `#5ed38c` | 7.8:1 |
| `--alt-warning` | `#f6ad62` | 7.7:1 |

Brightspace's alert and badge fills (light tints like `cinnabar-plus-2`)
become deep tints of the same hue, and the mid shades used as text on those
fills are lifted so they keep their contrast. The meaning of each colour
survives the switch.

#### Fixed colours

A few colours are deliberately not tokens, because they're CourseLink's own:

| Colour | Where | Why |
| --- | --- | --- |
| `#e87511` | Unread dots on the nav icons | CourseLink's orange. 5.9:1 on the nav bar. |
| `#b54a06` | Notification count badges | A deeper orange so white text passes (5.3:1). |
| `#b4bcc7`, `#ff8080` | Checkbox ticks, radio dots, the select chevron, the required asterisk, the invalid-field warning | Brightspace draws these as data-URI images, which can't read a variable; they carry the icon and error tokens' values. |
| `#e8ecf1` / `#151920` | The icon | The text and surface tokens, so the mark matches the theme. |

#### Shadows

Brightspace's shadow geometry is kept exactly (`0 2px 12px` for floating
surfaces, `0 2px 4px` for attached ones). Only the colour deepens, to
`rgba(0,0,0,.5)` and `rgba(0,0,0,.35)`, because a light-mode shadow is
invisible on a dark page.

### Accents

The accent replaces Brightspace's "celestine" blue: links, primary buttons,
focus rings, selected tabs and highlights. Each one has a hover shade and an
"on-accent" colour for text on filled buttons.

| Accent | Accent | Hover | On-accent | Lowest link contrast | Button text |
| --- | --- | --- | --- | --- | --- |
| Blue (default) | `#66b2ff` | `#8fc6ff` | `#071423` | 6.2:1 | 8.3:1 |
| Gryphon red | `#ff7d8b` | `#ff9ea8` | `#2a050c` | 5.8:1 | 7.6:1 |
| Gryphon gold | `#f2c14e` | `#f7d47f` | `#231a02` | 7.8:1 | 10.3:1 |
| Violet | `#b7a3ff` | `#cbbcff` | `#160d36` | 6.3:1 | 8.5:1 |
| Mint | `#4fd6ac` | `#7ce2c2` | `#032419` | 7.3:1 | 9.1:1 |

"Lowest link contrast" covers every surface and the accent's own highlight
tint (`--alt-accent-tint`, the accent mixed 14% into the surface), in
Graphite; Black's figures are higher. Gryphon red and gold come from the
University's colours, lightened until they pass on dark.

#### Custom accent

Any colour can be the accent, but not every colour can be read on a dark
page: a navy link disappears. So a custom accent is *derived* from the pick
rather than used as it is (`alteraCustomAccent()` in
[`src/shared/settings.js`](src/shared/settings.js)):

1. Keep the pick's hue and saturation.
2. Raise its lightness, only as far as needed, until it has 4.5:1 as text on
   the lightest surface accent text lands on and on its own highlight tint. A
   colour that already passes isn't changed.
3. Hover is the result mixed 27% toward white, and on-accent is a near-black
   of the same hue, as in the presets.

| Picked | Becomes |
| --- | --- |
| `#003366` (navy) | `#2693ff` |
| `#c41230` (Guelph red) | `#f06078` |
| `#0000ff` | `#8585ff` |
| `#000000` | `#939393` |
| `#ffc72c` (Guelph gold) | `#ffc72c`, unchanged |

The three colours go on `<html>` as inline custom properties, since a colour
picked at runtime has no rule in the stylesheet to switch on. When a pick was
lightened, the popup says so. `tools/check-contrast.js` runs 437 picks from
all round the hue wheel, black, white and greys among them, through the same
checks as the presets, in both dark styles.

### How Brightspace's tokens map

Brightspace styles almost everything through two families of CSS variables.
The dark theme redefines them rather than overriding individual elements.

**The neutral scale** (`--d2l-color-*`) is mapped by *role*, not by
inverting lightness:

| Brightspace | Light value | Light-mode role | Dark value |
| --- | --- | --- | --- |
| regolith | `#f9fbff` | Faint fills | `--alt-surface-2` |
| sylvite | `#f1f5fb` | Hover fills | `--alt-surface-3` |
| gypsum | `#e3e9f1` | Pressed, secondary buttons | `--alt-surface-4` |
| mica | `#cdd5dc` | Borders | `--alt-border-strong` |
| corundum | `#b1b9be` | Strong borders | `--alt-border-heavy` |
| chromite | `#90989d` | Faint text, disabled | `--alt-faint` |
| galena | `#6e7477` | Muted text | `--alt-text-3` |
| tungsten | `#494c4e` | Secondary text | `--alt-text-2` |
| ferrite | `#202122` | Primary text | `--alt-text` |

**Semantic tokens** (`--d2l-theme-*`, used by newer components) map directly:
`background-color-base` becomes `--alt-surface`, `background-color-floating`
becomes `--alt-surface-float`, `text-color-static-standard` becomes
`--alt-text`, and so on. The full list is in `theme.css`.

### Component notes

Places where the token swap alone wasn't enough, and what was done:

| Component | Problem | Treatment |
| --- | --- | --- |
| Wordmark logos, and University lockups on course homepages | Black lettering disappears on dark; inverting would ruin the crest | Only the lettering pixels are recoloured (see [Logos](#logos)) |
| Loading spinner | Its arc is drawn by rotating wedges with hard-coded white fills | The wedge fills are matched to the disc and track by attribute |
| Unread dots | Fell back to a lightened orange that read as yellow | Pinned to CourseLink's `#e87511`, with a ring cut from the nav colour |
| Tooltips | Filled with the text colour, so white on near-white | A raised graphite fill |
| Course tile "..." button | The icon colour followed the on-accent token and vanished | White icon on a dark scrim, as in light mode |
| "Closed" badges on past courses | A white fill and a 2px white ring (the card's colour in light mode), with blue text at 2:1 | Fill and ring in the card's dark colour; the bold variant gets dark text |
| Past and future course images | CourseLink fades them and puts them behind the card's inner layers (`z-index: -1`), so any fill on those layers hides the photo | Only the card itself is filled, as in light mode |
| Semester tab arrows | `d2l-tabs` copies the colour behind it into an inline style when it loads, so after a theme switch the arrows kept the old theme's backing until a reload | Redone on every theme switch, using the component's own colour lookup |
| Legacy dialogs (group members, confirmations) | White frame, and a backdrop in the lightest grey that washed the page out | Floating surface and a near-black backdrop |
| Pop-up windows (Email) | Light title gradient, pale button bar, white recipient fields and chips with a white text-shadow | Flat surfaces, input-coloured fields, dark chips, no emboss |
| Tables | Header shading leaked onto data rows that are first in their own `tbody` | Shaded only for real column headers (`thead`, `scope="col"`), verified header by header against light mode |
| Content sidebar | The selected module's pointer is a white SVG triangle | Redrawn as a mask in the panel colour |
| Content topic side panel | The panel that slides out over a topic is hard-coded white with a `#ced0cf` edge; its scrollbar thumb is translucent black; topic titles are flat links that the dark link colour turned blue; the viewed checks are dark `<img>` SVGs | Surface panel with border-token edges, a corundum thumb, titles in the text colour (accent on hover, as in light mode), checks inverted like the other legacy icons |
| Burger menu (phone widths) | Panel hard-coded white, and the scrim used the text colour | Surface panel, black scrim |
| Grade scheme chips | Inline pastel backgrounds that carry meaning | A deep tint of the same hue (see [Inline styles](#layer-4-inline-styles)) |
| Sign-in page | The yellow Sign In button's label turned light; Visitor Login lost its grey fill; the phone-width menu button is an unstyled browser button | Sign In keeps its dark label (`#111418`); Visitor Login and the menu button become secondary buttons with a 3:1 edge |
| PDF viewer | pdf.js only goes dark with the OS | Its own variables mapped to the palette; the pages themselves stay as authored |
| Instructor HTML files, and University pages shown in courses (`/shared/`) | Arbitrary colours and their own stylesheets (Bootstrap callouts, panels) | Inverted with a filter, with images and video flipped back |
| Side lists (Class Progress) | White rows, a light-blue selected row | Surface rows, the accent tint for the selected row |
| Rubrics (Dropbox feedback) | The table body inside the rubric component is hard-coded white | Surface, via the shadow sheet |
| Unread rows (Discussions) | A 4px dark-teal stripe drawn as a hard-stop gradient, 2.5:1 on dark | The same stripe as an inset edge in the accent |
| Profile cards (author names) | White card; its pointer is a white PNG sprite | Floating surface; the pointer redrawn as the same triangle in the card's colour |
| Legacy tables (Self Registration) | Cells coloured with the old `bgcolor` attribute | Tagged like inline styles (see [Inline styles](#layer-4-inline-styles)) |
| PDF viewer toolbar | CourseLink's View as Text and Download are unstyled bevelled buttons; its fullscreen button has no icon (a solid square in both themes) | Flat secondary buttons; pdf.js's own presentation-mode icon |
| Calendar grids (Day, Week, Month) | Its stylesheet hard-codes the gridlines, the weekend and today shading and the bar under the all-day row; the header above the view switcher ends in a `#ccc` rule | Border tokens for the lines, one and two steps up from the surface for weekends and today |
| Calendar events | Each calendar's colour comes from a class D2L generates per page: pastels, with `#333` text that turned into link blue | A deep tint of the calendar's hue with light text; the colour dots take the same hue at 62% lightness (see [Generated stylesheets](#layer-3-generated-stylesheets)) |
| View switchers (Calendar) | The selected button is filled and edged with tungsten (a text colour on dark), with a white inset ring on hover and focus | Accent tint fill, border-coloured edge, ring in the bar's colour; CourseLink's focus edge still shows |
| Checkbox ticks, radio dots, select chevrons, the required asterisk | Data-URI images with the dark text colour baked in: a ticked box looked empty | Brightspace keeps each in a variable; the variables are remapped to the same shapes in the icon colour |
| Selected rows in selectable lists (the Roles filter in All courses) | A literal light blue inside the list item's shadow root, under a label in the light text colour | The accent tint, via the shadow sheet |
| Menus in dropdowns (a course tile's "...", sort menus) | Menu items are filled with the base colour, a shade darker than the dropdown they open in; both are white in light mode | The menu's background variable points at the floating surface |
| Dialogs that load a page in a frame (Add a File, the editor's Insert Stuff, Quicklink, Image and colour pickers, the Calendar's Print) | Two families of dialog shell, one still white; the framed page showed the page background, darker than the dialog; list rows carried a panel fill and a top rule meant for another list; the close and resize glyphs and the rows' arrows are dark grey SVGs | Both shells on the floating surface; the framed page takes it too, on `<html>` as well as `<body>` (the body can be zero-height); plain list rows are left transparent as CourseLink has them; the glyphs are inverted like the other legacy icons |
| The HTML editor's writing area | CourseLink passes its background colour to the text-colour picker, which previews and measures contrast against it, and the accessibility checker reads its colours too. Recoloured dark, both judged what you write against a page nobody else sees; tagging its inline colours would also have been saved into the post | Inverted like instructor files (the real colours stay white and dark), a little deeper to sit with the field around it; never tagged |
| The editor's colour picker | The inline-colour tagging repainted the swatches (pastels and white came out dark) and the contrast preview | Left exactly as CourseLink draws it: the swatches are the colours on offer, and the preview is the colour on the page it will be read on |
| The editor's own panels (Accessibility Checker, the toolbar over a table or image) | TinyMCE's stylesheet: white, black text, a fixed blue button, pale issue panels | Floating surface, the theme's buttons and fields; each result keeps its colour on a deep tint of the same hue |
| The editor's Source Code view | A code editor in its own light colours, under class names generated per build | Inverted as one piece |
| Notices that rise from the bottom of the page (the unsupported-browser notice) | A white panel with a literal grey edge and light grey heading bands | Floating surface, border-token edge, a raised band |
| Quiz attempts | The chosen answer is a literal light blue under light text, so it couldn't be read; the attempt's frames sat a shade off the page around them; "Quiz Information", a link in light mode, got a button's fill | The accent tint for the chosen answer; the frames take the page background; the link is a link again |
| Legacy tables with gridlines (Self Registration) | A mid-grey table colour showing between the cells as bright lines | Tagged like other inline colours, as a border colour |

### The popup

The popup is the one place Altera is visible, so it's where the brand lives.
It follows the chosen theme: CourseLink's light values in light mode, and the
same palette as the page in dark mode.

- **One column, 320px**, in four sections: Session, Appearance, Homepage and
  a footer. Section titles are small and muted, and controls are labelled in
  sentence case.
- **Theme previews** are miniature CourseLink pages (nav bar, a tile, two
  lines of text and a link) drawn with flat blocks. The dark preview takes
  the selected dark style and accent, so changing either shows in the
  preview. System is a hard split, light on the left and dark on the right.
- **Dark style** is a two-way switch, Graphite or Black, each with a dot in
  its page colour. The popup itself follows it.
- **Accent swatches** are 16px dots with a ring on the selected one. They're
  disabled (and say why on hover) in light mode, where accents don't apply.
  The sixth, Custom, is a ring in your colour until it's the one in use.
  Selecting it shows a hue slider, whose track is twelve flat steps round
  the hue wheel, and a hex field for an exact colour. Neither opens a system
  colour dialog, which can close an extension's popup in Firefox. If the
  colour had to be lightened, a line under them says so.
- **Side widgets** opens to a switch for each widget on the homepage, with a
  count on the closed row ("All shown", "3 hidden").
- **Session status** is a 7px dot (green when active, amber when waiting,
  red on errors) next to a plain-language line ("Signed in · refreshed 2 min
  ago"). That line updates itself while the popup is open. If the browser has
  CourseLink access turned off, it says "Altera needs access to CourseLink"
  instead, with an **Allow** link that asks the browser for it.
- **The version number** in the footer is the popup's one link out: it opens
  this repository, taken from the manifest's `homepage_url`. It's muted like
  the rest of the footer and underlines on hover.
- Motion is limited to feedback: switches slide (140ms) and the refresh icon
  spins once. Both are off under `prefers-reduced-motion`.

### The icon

A single-storey **a**, a ring and a stem, in `--alt-text` on a squircle in
`--alt-surface`. One colour, with no gradient, shadow or second accent. The
stroke weight is shared by the ring and stem so the mark stays crisp at 16px,
and it's nudged slightly left of centre to balance the stem's weight. It works
on both Chrome's light and dark toolbars.

The PNGs are generated, never hand-edited:

```sh
python tools/make-icons.py            # writes icons/icon-{16,32,48,128,256}.png
python tools/make-icons.py preview.png  # also writes a light/dark toolbar preview
```

---

## How it works

### Files

```
manifest.json
src/
  background.js         Background (Chrome: service worker, Firefox: event page):
                        keep-alive alarm, shortcut, injection into open tabs
  shared/settings.js    Defaults and storage helpers (popup, worker and content scripts)
  content/
    main-world.js       Page world: dark sheet for every shadow root, the rule that hides
                        course dates, logo recolouring, hands keep-alive results to
                        D2L's session manager
    theme.js            Isolated world: sets the theme attributes, recolours generated
                        stylesheets and inline styles
    home.js             Top frame, homepage only: folds and hides the side widgets
    session.js          Top frame: calls CourseLink's session-extend endpoint
  styles/theme.css      The palettes and every page-level colour rule
  styles/home.css       The homepage tidy-up's few layout rules
popup/                  Toolbar popup (HTML, CSS, JS)
icons/                  Generated by tools/make-icons.py
tools/
  check-contrast.js     WCAG check of every colour pairing
  check-tokens.js       Every var(--alt-*) the code uses is defined
  check-attribution.py  No AI tool attribution in commits or pull requests
  make-icons.py         Icon generator
  package.py            Builds the Chrome and Firefox zips for the stores or a release
```

There's no build step, no dependencies and no framework. The folder you load
is the source. The one exception is Firefox's manifest. Firefox doesn't run
extension service workers, and Chrome flags a background page as an error,
so `manifest.json` is Chrome's (plus Firefox's add-on ID) and
`tools/package.py` writes the Firefox copy, which runs `settings.js` and then
`background.js` as an event page.

### Load order

| Script | World | When | Frames |
| --- | --- | --- | --- |
| `main-world.js` | Page (`MAIN`) | `document_start` | All, including `about:blank` |
| `theme.css` + `home.css` + `settings.js` + `theme.js` + `home.js` | Isolated | `document_start` | All, including `about:blank` (`home.js` stops at once anywhere but the top frame of the homepage) |
| `session.js` | Isolated | `document_idle` | Top frame only |

Running at `document_start` in every frame matters: CourseLink nests pages in
iframes (homepage widgets, dialogs, the content viewer, the PDF viewer), and
each one has to be dark before it paints.

### The theme attribute

Everything hangs off one attribute on `<html>`, set by `theme.js`:

| `data-altera-theme` | Set on | Effect |
| --- | --- | --- |
| `dark` | CourseLink pages | The full palette swap |
| `pdf` | The pdf.js viewer frame | pdf.js variables mapped to the palette |
| `content` | Instructor files under `/content/` and University pages under `/shared/` (except the sign-in page), if **Darken course files** is on; the HTML editor's writing area, always | Filter inversion |
| *(absent)* | Light mode, and while printing | Nothing applies; CourseLink is untouched |

Every rule in `theme.css` and the shadow sheet is scoped under this
attribute, so switching themes is one attribute change. It takes effect in a
single frame with no reload, and light mode is guaranteed to be CourseLink's
own. Three more attributes sit alongside it:

| Attribute | Value | Effect |
| --- | --- | --- |
| `data-altera-style` | `graphite` or `black` | Black overrides the palette's surfaces and lines |
| `data-altera-accent` | A preset's name, or `custom` | Swaps the accent variables; for `custom` they're set inline on `<html>` |
| `data-altera-frame` | `editor`, `dialog` for a page framed inside a dialog's page, or `page` for a quiz attempt's frames | Which surface a frame takes, where its own markup can't say |

`data-altera-home` is separate: it scopes the [homepage tidy-up](#homepage-tidy-up),
which is layout and applies in light mode too.

The attribute is also removed for the length of a print (`beforeprint` /
`afterprint`), so printouts use CourseLink's own light print styles. Browsers
drop page backgrounds when printing, so the dark theme would otherwise print
light text on white paper.

### The four layers

```mermaid
flowchart LR
  A["theme.css<br/>CSS variables + page rules"] --> P[Page DOM]
  B["main-world.js<br/>shared sheet in every shadow root"] --> S[Web components]
  C["theme.js remapSheets()<br/>D2L's generated classes"] --> P
  D["theme.js tagInline()<br/>inline style= and bgcolor colours"] --> P
  D --> S
```

#### Layer 1: CSS variables and page rules

`theme.css` redefines Brightspace's variables under `html[data-altera-theme="dark"]`.
Most of CourseLink follows those variables, so this layer alone handles most
of the UI. The rest of the file covers legacy markup that hard-codes
colours in Brightspace's CDN stylesheets, which are cross-origin and can't be
read or rewritten at runtime. Rules there use `!important` because CourseLink's
own rules are often inline or highly specific; selectors are kept as narrow as
the problem allows.

#### Layer 2: Shadow DOM

Brightspace's newer UI is built from Lit web components. Page CSS can't reach
inside a shadow root, though CSS variables can. Anything a component
hard-codes needs a stylesheet *inside* its shadow root.

`main-world.js` runs in the page's own JavaScript world and:

1. Builds one constructed `CSSStyleSheet` (`SHADOW_CSS`).
2. Patches `Element.prototype.attachShadow` so every new shadow root adopts it.
3. Patches the `ShadowRoot.prototype.adoptedStyleSheets` setter so the sheet
   stays *last* even when Lit replaces a root's sheet list after attaching
   it. Last means it wins ties.
4. Enables the sheet only while `data-altera-theme="dark"` (a
   `MutationObserver` on `<html>`).

It's one shared sheet object, not a copy per root, so it costs almost nothing
on pages with thousands of components.

#### Layer 3: Generated stylesheets

D2L emits per-page classes with literal colours (for example
`.d2l_1_23_456 { color: rgb(32, 33, 34) }`) in same-origin `<style>`
elements, and some components inject sheets at runtime (for example
`.d2l-table > tbody { background: #fff }`). `theme.js` reads every readable
sheet and writes dark equivalents into `<style id="altera-remap">`, scoped
under the theme attribute:

| Found | Rule | Becomes |
| --- | --- | --- |
| Text colour | A saturated blue (hue 195–240°, a link colour like `#006fbf` or `#295376`) | `--alt-accent` |
| | Luminance < 0.2 | `--alt-text` |
| | < 0.4 | `--d2l-color-tungsten` (text-2) |
| | < 0.5 | `--alt-text-3` |
| Background | Luminance > 0.85 | `--alt-surface` |
| | Any colour on a single generated class (`.d2l_3_4_430`) | Also `--altera-tint`: `hsl(<same hue> 42% 21%)`, or `--alt-surface-3` for a grey. Only the Calendar's event chips and colour dots use it. |
| Border (each side) | Luminance > 0.7 | `--alt-border` |
| Gradient | Any stop with luminance > 0.85 | `background-image: none` |

Colours that already use `var(...)` are left alone, since layer 1 handles them.
`@media`, `@supports`, `@container` and `@layer` conditions are kept around
the rewritten rules (and a `<link media="print">` sheet stays print-only), so
a print rule like `* { color: #000 !important }` never becomes a screen rule.
Groups whose condition can't be carried over (`@scope`, `@starting-style`)
are left alone.

A `MutationObserver` remaps as soon as a `<style>` is added. Its callback
runs before the browser renders, so no frame is ever painted with the light
colours. Each sheet is rewritten once and cached (new content means a new
sheet object), so pages that keep adding styles as they load don't pay for
the ones already done. Same-origin `<link>` sheets are remapped once they
load.

#### Layer 4: Inline styles

Server-rendered markup often carries `style="background-color: …"`, and older
pages colour table cells with the legacy `bgcolor` attribute. `theme.js` tags
those elements and the stylesheets style the tags. Any CSS colour is
understood, named ones (`black`, `whitesmoke`) included; values that depend on
context (`currentcolor`, `var()`, `inherit`) are left alone.

The same tagging covers the shadow root of `d2l-html-block`, the component
that renders instructor-written HTML (announcements, discussion posts), where
pasted text often carries `color: black` or a highlight. `main-world.js`
watches those roots and dispatches a composed `altera:authored-html` event
when one renders; `theme.js` catches it on the document and tags the root
(it's open, so the isolated world can reach it). The tag rules live in both
`theme.css` and `SHADOW_CSS`. The tagger stays in one world because Chrome
injects a file only once per frame, even when two content-script entries in
different worlds list it.

| Inline colour | Tag | Becomes |
| --- | --- | --- |
| White (every channel ≥ 245) | `data-altera-bg="white"` | `--alt-surface` |
| Light (luminance > 0.7) and neutral (saturation < 3%) | `data-altera-bg="neutral"` | `--alt-surface-2` |
| Mid grey (luminance 0.45 to 0.7, neutral): a legacy table's colour showing between its cells | `data-altera-bg="mid"` | `--alt-border-strong` |
| Light and tinted (grade scheme colours, highlights) | `data-altera-bg="tint"` | `hsl(<same hue> 42% 21%)` with light text |
| Dark text (luminance < 0.3) | `data-altera-fg="dark"` | `--alt-text` |

The tint rule is why a green "A" grade chip stays green: the hue carries
meaning, so it's kept and only the lightness changes. Attribute selectors in
`theme.css` also catch the common white spellings
(`background-color: #fff`, `white`, ...) before the tagger has run.

Two places are never tagged. The editor's colour picker is all inline
colours, and they're the point: its swatches and its contrast preview stay
as CourseLink draws them. And the HTML editor's writing area isn't tagged
because a tag there would be saved into what you're writing; it's
[filtered](#authored-content) instead.

### Authored content

Some frames aren't Brightspace's interface but somebody's document, in
whatever colours they chose: the HTML files instructors upload, University
pages shown inside courses, and the writing area of the HTML editor. A
palette swap has nothing to hold on to there, so the whole frame is inverted
with a filter (`invert(0.9) hue-rotate(180deg)`), which keeps hues, and
images and video are flipped back.

For the editor this matters beyond looks. CourseLink hands the writing
area's background colour to its text-colour picker, which previews your
colour on it and reports the contrast ratio, and the accessibility checker
reads the colours of what you wrote. A filter changes what's on screen and
leaves the computed colours alone, so both keep measuring against white,
which is what everyone without Altera reads your post on. The editor's
Source Code view gets the same treatment.

A frame's own scrollbar is drawn outside its filter, so it's given its final
colours directly.

### Homepage tidy-up

`home.js` runs in the top frame and stops at once unless the page is the
organisation homepage. Course homepages share the `/d2l/home` address
pattern, so it checks CourseLink's own page context (`data-global-context` on
`<html>`): on the organisation homepage the org unit is the organisation
itself.

`data-altera-home` on `<html>` lists the settings that are on (`fold`, `hide`,
`dates`, `links`) and is absent when none are. My Courses is never folded or hidden.

With **Fold side widgets** on, every other widget is folded:

1. The widget gets `d2l-widget-collapsed`, and its content loses `expanded`:
   the class and attribute CourseLink sets when you choose "Collapse this
   widget". The folded shape, and the animation when it opens, are
   CourseLink's own.
2. The title's text moves into a `<button>` inside the heading, with
   `aria-expanded` and `aria-controls`, so it works from the keyboard and
   reads correctly to a screen reader. Clicking anywhere on the header row
   toggles it. Announcements' title is a link to the Announcements tool, so
   it stays one; there the button is the chevron beside it, named after the
   title.
3. `home.css` (scoped to `html[data-altera-home]`) hides the widget's
   "Actions" menu, whose Collapse and Expand the title replaces, draws
   CourseLink's chevron in its place, and closes the gap between folded
   widgets in a row from 30px to 10px so they read as a list. (The rest of
   Announcements' menu, RSS and Notifications, is on the page its title opens.)

**Side widgets** hides the ones switched off in the popup. The popup can't
see the page, so `home.js` leaves it the widgets' titles in
`chrome.storage.local`; a widget the University adds later joins the list by
itself, shown.

**Hide course dates** takes the term and end date off the course tiles. They
sit in each tile's shadow root, so the rule is a sheet of its own in
`main-world.js`, adopted like the dark one and switched on by `dates` in the
attribute.

**Hide top links** leaves out the bar under the header
(`d2l-labs-navigation-main-footer`). The same bar carries Content, Dropbox and
Grades on course pages, so this holds on the organisation homepage only.

Nothing is sent to CourseLink. Its own Collapse action saves to the server;
Altera sets the same state in the page only, keeps the titles of the widgets
you opened in CourseLink's `localStorage` (`altera.home`), and remembers how
CourseLink rendered each widget so that turning a setting off puts every
one back, with no reload.

Widgets are folded in a `MutationObserver` callback as the page is parsed,
which runs before the browser paints, so none is drawn open and then closed.

### Logos

The CourseLink and University of Guelph wordmarks, and the University's
official lockups (`/shared/logos/`) that instructors place on course
homepages, are PNGs with black lettering beside a coloured graphic. Inverting them would turn the crest into
its negative, so `main-world.js` redraws them instead:

1. Fetch the image and draw it to an `OffscreenCanvas`.
2. Skip logos with an opaque background (they already read on dark).
3. Find the graphic: columns containing saturated pixels (saturation > 0.35),
   with gaps of 4px or less bridged so the crest counts as one block.
4. Outside the graphic, recolour dark neutral pixels (the lettering) to
   `--alt-text`, keeping each pixel's alpha so anti-aliased edges stay smooth.
   Dark brand colours anywhere in the image (Guelph-Humber's navy lettering)
   keep their hue and are lifted to 75% lightness, so navy becomes a steel
   blue that reads on dark. Bright crest colours are never touched. The cache
   key is versioned (`altera.logos.v2`) so logos recoloured by an older
   version are redone.
5. Swap the result in with a rule in the logo sheet:
   `img[src="…"] { content: url(data:…) }`. It switches off with the theme,
   survives component re-renders, and is cached in CourseLink's
   `localStorage` so later pages show it on first paint. Only the top frame
   loads the cache. That storage is CourseLink's own (D2L keeps its session
   state there too), so the cache keeps the newest logos within 300,000
   characters, and a logo too large for that is recoloured on each page
   instead.

### No flash, no flicker

- **Before first paint.** `chrome.storage` is asynchronous, so waiting for it
  would show a white page first. Settings are mirrored into CourseLink's own
  `localStorage` (`altera.settings`), which `theme.js` reads synchronously at
  `document_start`.
- **Runtime stylesheets.** These are remapped inside the `MutationObserver`
  callback, which runs before the next paint, and the known ones (like the table
  component's white `tbody`) are also covered statically in `theme.css`. An
  earlier version debounced this by 120ms, and the Grades table flashed grey
  while CourseLink faded the page in.
- **Theme switches** are a single attribute change: one style recalculation,
  one frame. So are dark style and accent switches.
- The fade-in on each page load is CourseLink's own animation, and it happens
  in light mode too.

### Already-open tabs

Content scripts normally load only with a page. On install and update (not on
browser updates), `background.js` injects the same stylesheets and scripts into every
open CourseLink tab (the `scripting` permission), so they switch over without
a reload. It first asks each tab whether it already runs the current version.
Only current scripts can answer, so a tab that loaded after the update isn't
injected twice, which would double its keep-alive pings. The same happens when
CourseLink access is granted later (Firefox lets people turn it off and on in
`about:addons`, and Chrome can limit it to "on click").

### Keep-alive

```mermaid
sequenceDiagram
  participant W as background.js
  participant T as session.js (CourseLink tab)
  participant C as CourseLink
  participant M as main-world.js
  W->>W: alarm, every 5 min
  W->>T: altera:keepalive
  T->>C: POST /d2l/lp/auth/session/extend (X-Csrf-Token)
  C-->>T: while(1);{"Data":{"session":{...}}}
  T->>M: altera:session event
  M->>M: D2L.PT.Auth.SessionTimeout.RpcReceivePayloadProvider(session)
  T-->>W: { status: "active" }
  W->>W: chrome.storage.local.session (shown in the popup)
```

- The request is the one CourseLink's own "Continue session" button makes,
  with the anti-forgery token CourseLink keeps in `localStorage`
  (`XSRF.Token`). It has to run in the page so it carries the page's cookies.
- The response goes to D2L's own session manager, which resets the "your
  session is about to expire" timer in every open CourseLink tab.
- An expired session is reported to the popup but not to D2L, so Altera never
  pops CourseLink's "session expired" dialog over a false alarm. That
  includes the case where the University sign-in itself has lapsed and
  CourseLink answers with a redirect to it (the request uses
  `redirect: "manual"` to tell the two apart from a network error).
- While keep-alive is on, CourseLink tabs are marked
  `autoDiscardable: false`, so Memory Saver doesn't put them to sleep and stop
  the pings.
- If a tab doesn't answer (it was opened before an update), the popup says
  "Reload your CourseLink tab to reconnect".

### Settings

| Key | Default | Stored in |
| --- | --- | --- |
| `theme` | `"dark"` | `chrome.storage.sync`, mirrored to CourseLink's `localStorage` |
| `darkStyle` | `"graphite"` | Same |
| `accent` | `"blue"` | Same |
| `customAccent` | `"#ff9d66"` | Same. The colour as picked; the accent is derived from it each time. |
| `darkContent` | `true` | Same |
| `foldWidgets` | `true` | Same |
| `hideCourseDates` | `true` | Same |
| `hideTopLinks` | `false` | Same |
| `hiddenWidgets` | `[]` | Same. The titles of the side widgets not shown. |
| `keepAlive` | `true` | `chrome.storage.sync` |
| opened homepage widgets | none | CourseLink's `localStorage` (`altera.home`): their titles |
| `homeWidgets` | none | `chrome.storage.local`: the titles of the homepage's side widgets, recorded by `home.js` for the popup's list |
| last ping result | n/a | `chrome.storage.local` |
| `systemDark` | n/a | `chrome.storage.local`: the OS theme, recorded by CourseLink tabs and the popup, because the worker (which handles the shortcut) has no `matchMedia` |

Defaults live in `src/shared/settings.js`, which the popup, the worker and the
content scripts all load.

---

## Development

### Making a change

1. Edit the files. There's nothing to build.
2. In `chrome://extensions`, click the reload icon on Altera's card. In
   Firefox, run `python tools/package.py` and click **Reload** on Altera in
   `about:debugging`.
3. Reload a CourseLink tab, or just navigate. (Already-open tabs get the new CSS
   and `theme.js` on reload of the extension, but `main-world.js` only
   refreshes on the next page load.)

### Fixing something that's still light

Find the element with DevTools, then pick the layer:

| The colour comes from... | Fix it in |
| --- | --- |
| A Brightspace variable (`--d2l-color-*`, `--d2l-theme-*`) | The palette block at the top of `theme.css` |
| A rule in Brightspace's CDN CSS, on a normal element | A page rule in the matching section of `theme.css` |
| Inside a shadow root (the element is under `#shadow-root`) | `SHADOW_CSS` in `main-world.js` |
| A same-origin `<style>` with literal colours | Usually handled already by layer 3; if not, check the thresholds |
| An inline `style=` or legacy `bgcolor` attribute | Layer 4 tags it; add a rule for the tag if needed |
| A fill a shade off the surface it sits on (a menu item in a dropdown, a page framed in a dialog) | Point it at the outer surface's token; in light mode both are white |
| Somebody's document, or a tool that reads its colours | Filter it; see [Authored content](#authored-content) |

Then check that it doesn't add a gradient or border CourseLink doesn't have
(toggle the theme off and compare), that light mode is unchanged, that it
holds in both dark styles, and run the contrast check.

### Tools

```sh
node tools/check-contrast.js            # every pairing in both dark styles, custom accents included
node tools/check-contrast.js --verbose  # print each ratio
node tools/check-tokens.js              # every var(--alt-*) used is defined
git log origin/main..HEAD --format=%B | python tools/check-attribution.py   # no AI attribution
python tools/make-icons.py              # regenerate the icons (needs Pillow)
python tools/package.py                 # build the Chrome and Firefox zips, and dist/firefox/
```

### Releasing

Publishing steps, the store listing text, permission justifications and the
screenshot list are in [docs/chrome-web-store.md](docs/chrome-web-store.md)
and, for Firefox, [docs/firefox-add-ons.md](docs/firefox-add-ons.md).
Every release raises `version` in `manifest.json` and is built with
`python tools/package.py`.

### How it was tested

Altera is checked in a real Chromium with the unpacked extension loaded
(Playwright, signed in to a student account). The crawl scripts aren't part
of the repository, since they need a signed-in account; the verification
checklist in [AGENTS.md](AGENTS.md) is the same check done by hand, and the
pull request template walks through it:

- **Every page.** The crawl visited every tool linked from the navigation across
  five courses: home, course homes, Content and its topics, Dropbox folders,
  feedback and history, Grades, Quizzes and submission history, Discussions
  (lists, topics, threads), Groups, Calendar and events, Classlist,
  Announcements, FAQ, Progress, ePortfolio, Locker, Media Library, Self
  Registration, course search, profile, notifications and account settings.
- **Every control.** On each page it opened every menu, dropdown, tab and
  expander, hovered every distinct kind of control, and caught pop-up windows.
- **Measured contrast** for every visible text element on every page and
  same-origin frame, against its real background (walking up through
  transparent ancestors), at 4.5:1, or 3:1 for large text.
- **Automated audit** of each state, through every shadow root: any background
  lighter than mid-grey, any text darker than mid-grey, and any gradient. Each
  gradient was compared with the same page with the theme off.
- **Light lines**, which the area audit can't see: every border, rule, thin
  bar and box-shadow lighter than mid-grey, on every page and in every
  Calendar view (Agenda, Day, Week, Month, List).
- **Surfaces against each other**, which neither audit can see, since both
  shades are dark: any fill darker than what it sits on (through slots, so a
  menu item is compared with its dropdown), and any frame whose page colour
  differs from what's behind it. This is what catches a band in a dialog.
- **Dialogs that open from plain buttons**, which a crawl of menus and tabs
  skips: Add a File and each of its sources, every button on the HTML
  editor's toolbar and the dialogs behind them, the accessibility checker
  with content that has problems, the Source Code view, the Calendar's
  Settings and Print, the Locker's Upload and New Folder.
- **Both dark styles**, on every page.
- **The homepage tidy-up**: folded on load, opened by click and by keyboard,
  remembered after a reload, each setting on its own and together, restored
  to CourseLink's state when turned off, absent on course homepages, at
  desktop and phone widths, in both themes.
- **Phone widths** (390px), including the burger menu and the nav trays.
- **Flicker**: page loads and theme switches were recorded frame by frame
  (Chrome DevTools screencast) and checked for any light frame.
- **Firefox** (159, with the packaged zip): the sign-in page, homepage,
  Content, a PDF topic, Grades, Discussions, Calendar, Dropbox and Quizzes were
  compared with Chrome element by element (backgrounds, text, borders,
  gradients and shadows, through shadow roots and frames), plus the popup,
  the shortcut, keep-alive and turning CourseLink access off and on.
- Nothing is ever submitted, posted, sent or started during testing. That
  rules out opening a live quiz attempt, so attempts are checked on saved
  copies of the page with CourseLink's current stylesheets.

---

## Limitations

- **Guelph only.** Altera is tuned for the University of Guelph's CourseLink
  and untested on other schools' Brightspace sites (see
  [Built for Guelph](#built-for-guelph)).
- **Firefox 128 or later.** Older versions can't run the page-world script
  (`world: "MAIN"`) that styles CourseLink's shadow DOM.
- **The browser's own dialogs** ("Leave site? Changes you made may not be saved")
  are drawn by the browser, not the page. They follow your OS theme, and no
  extension can restyle them.
- **External tools and embeds** (publisher tools, H5P activities, video
  players and other sites shown inside a frame) are other websites and keep
  their own look.
- **Respondus LockDown Browser** is a separate browser that doesn't run
  extensions, so quizzes that require it keep CourseLink's own look.
- **Instructor files** are darkened by inversion, which is right for text but
  can shift colours in diagrams drawn with CSS. Images and video are flipped
  back. Turn off **Darken course files** for a page that looks wrong.
- **What you write is shown inverted too**, so a colour you pick in the
  editor appears as its light counterpart while you type (navy looks light
  blue). The colour that's saved is the one you picked.
- **A custom accent may not be the exact colour you chose.** One too dark to
  read on a dark page is lightened, keeping its hue.
- **The homepage settings** cover the main CourseLink homepage, not course
  homepages, and what you open is remembered per browser.
- **Single sign-on** has its own limit. Keep-alive keeps the CourseLink session
  going, but if the University's sign-in itself expires you'll be asked to
  sign in again.
- **Keep-alive needs an open tab.** It works while at least one signed-in
  CourseLink tab is open.

## Privacy

Altera runs only on `courselink.uoguelph.ca` and talks to nothing except
CourseLink itself: the keep-alive request, and loading CourseLink's logo
images again (usually from the browser cache) to recolour them. There's no
analytics and no remote code. The full policy is in [PRIVACY.md](PRIVACY.md).
It stores:

- your ten settings (`chrome.storage.sync`)
- the last keep-alive result, whether your system is in dark mode, and the
  titles of the homepage's side widgets (`chrome.storage.local`)
- in CourseLink's own `localStorage`: a copy of your settings and a few
  recoloured logos (300,000 characters at most), so pages render correctly on
  first paint, and the titles of the homepage widgets you've opened

Permissions: `storage` (settings), `alarms` (the 5-minute timer), `scripting`
(switching already-open tabs over on install), and host access to CourseLink.

## Contributing

Fixes, bug reports and documentation are welcome. There's no build step: fork
the repository, load the folder as an unpacked extension, and reload it after
each edit. [CONTRIBUTING.md](CONTRIBUTING.md) covers setting up, testing on
CourseLink without changing anything, and opening a pull request. Everyone
taking part follows the [code of conduct](CODE_OF_CONDUCT.md), and security
issues are reported privately as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). You're free to use, change and share Altera, as long as the
copyright notice stays with it.
