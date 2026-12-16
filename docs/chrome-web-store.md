# Chrome Web Store

Everything needed to publish Altera, ready to paste into the
[developer dashboard](https://chrome.google.com/webstore/devconsole). Altera
is live at
[Altera for CourseLink](https://chromewebstore.google.com/detail/altera-for-courselink/mhkmaaoiedfemcbpplbnlchmfejkoloe).

## Releasing a version

The same steps for every update:

1. Merge the changes into `main` and pull.
2. Raise `version` in `manifest.json` (for example `2.0.0` → `2.0.1`). The
   store rejects an upload whose version isn't higher than the last one.
3. Run the checks and the verification list in [AGENTS.md](../AGENTS.md).
4. Build the zips:

   ```sh
   python tools/package.py   # writes dist/altera-<version>-chrome.zip (and the Firefox one)
   ```

5. Unzip the Chrome zip into an empty folder, load that folder with **Load
   unpacked** and check it works. That's exactly what users will get.
6. Upload the zip in the dashboard and submit it for review. Review usually
   takes from a few hours to a few days; once it passes, Chrome updates
   everyone automatically. Check that the store page shows the new version:
   2.1.0 never went live, and people stayed on 2.0.0 without anyone noticing.
7. Submit the Firefox zip too ([firefox-add-ons.md](firefox-add-ons.md)),
   then tag the release (`git tag v2.0.1 && git push --tags`) and attach both
   zips to a GitHub release, for people who install by hand.

## Store listing

**Name:** Altera for CourseLink

**Summary** (from the manifest, 132 characters at most): CourseLink, refined.

**Category:** Education

**Language:** English

**Description:**

Paste it as plain text, one line per paragraph.

> A proper dark mode for the University of Guelph's CourseLink, in dark grey or true black. It covers everything from grades and quizzes to the calendar and the PDF viewer, and it's built to feel like part of CourseLink, with no banners or badges on the page.
>
> Altera also keeps you signed in while a CourseLink tab is open, so you're not logged out mid-assignment. On a shared computer, turn that off in the popup. It tidies the homepage too: fold the column beside your courses down to its titles, hide the widgets and links you never use, and drop the dates from your course tiles, each with its own switch. Pick any accent colour or follow your system theme, and switch anytime with Alt+Shift+D.
>
> Altera collects nothing and only talks to CourseLink. It's open source at https://github.com/P541M/altera and isn't affiliated with the University of Guelph or D2L.

## Images

**Icon:** `icons/icon-128.png`. The store suggests keeping the artwork within
the middle 96×96 pixels with transparent padding around it. Ours fills almost
the whole square, so it will look slightly larger than other icons; that's
fine, or `tools/make-icons.py` can produce a padded copy for the store.

**Screenshots:** 1280×800, one to five, in dark mode (Graphite) with the Blue accent.
CourseLink shows your name, courses and grades, so blur or crop anything
personal before uploading.

1. **Homepage**, with My Courses showing the current semester's tiles and the
   navigation bar. Blur your name and avatar in the top bar.
2. **The popup** open over a CourseLink page, showing the session status and
   the theme previews.
3. **A course content page** with the sidebar and a topic open, ideally a
   course outline or reading list rather than anything personal.
4. **Discussions or the calendar**, to show tables, lists and menus. Blur
   classmates' names.
5. **The sign-in page**, which needs no account and shows the logos and the
   Sign In button.

**Small promo tile** (440×280, optional): the icon and "CourseLink, refined."
on the dark surface colour, `#151920`.

## Privacy practices tab

**Single purpose:** Altera improves how the University of Guelph's CourseLink
looks and behaves: it adds a dark theme, tidies the homepage, and keeps the
CourseLink session from timing out while you use it.

**Permission justifications:**

| Permission | Justification |
| --- | --- |
| Host access to `courselink.uoguelph.ca` | Altera runs only on https://courselink.uoguelph.ca/*. It needs access there to apply the dark theme to CourseLink's pages and frames (including its PDF viewer), to fold or hide the side widgets, course dates and top links on the homepage, and to send CourseLink's own session-extend request, the same request CourseLink's "Continue session" button makes. It requests access to no other site. |
| `storage` | Saves the user's ten settings (theme, dark style, accent colour, custom accent colour, whether to darken instructor-uploaded pages, whether to fold the homepage's side widgets, hide course dates or hide the top links, which side widgets are hidden, and whether to stay signed in), the titles of the homepage's widgets so the popup can list them, the time and result of the last keep-alive request so the popup can show the session status, and whether the computer is in dark mode so the keyboard shortcut knows what "System" means. Altera doesn't send any of it anywhere; settings sync only through the user's own browser account. |
| `alarms` | Runs the keep-alive every 5 minutes. The alarm asks an open CourseLink tab to send CourseLink's own session-extend request, so the user isn't signed out after 3 idle hours. A Manifest V3 service worker can't run on a schedule without an alarm. |
| `scripting` | When Altera is installed or updated, it applies itself to CourseLink tabs that are already open, so the user doesn't have to reload them. It only injects its own packaged files, and only into courselink.uoguelph.ca tabs. |

**Remote code:** No. Everything Altera runs is in the package.

**Data usage:** Altera collects no user data, so none of the data categories
apply. It reads CourseLink's anti-forgery token from the page only to send it
back to CourseLink with the keep-alive request; the token is never stored or
sent anywhere else. Tick the three certifications (not sold, not used for
unrelated purposes, not used for creditworthiness).

**Privacy policy URL:** https://github.com/P541M/altera/blob/main/PRIVACY.md

## Distribution

- **Regions:** all regions is fine, but students are in Canada.
- **Support URL:** https://github.com/P541M/altera/issues
