// Tidies CourseLink's organisation homepage (top frame only).
//
// The column beside My Courses is mostly notices that never change, and each
// course tile repeats the term and the date it ends. Four settings, each of
// which puts the page back as CourseLink shipped it when it's turned off:
//   - Fold side widgets: every widget but My Courses shrinks to its title,
//     with a control that opens and closes it, and the ones you open stay
//     open on your next visit. A folded widget is CourseLink's own collapsed
//     widget (the same class and attribute its "Collapse this widget" action
//     sets), set here in the page only: nothing is sent to CourseLink.
//   - Side widgets: the ones switched off in the popup aren't shown at all.
//   - Hide course dates: main-world.js switches on the rule for it inside the
//     tiles' shadow roots when this sets "dates" on <html>.
//   - Hide top links: the bar under the header (ePortfolio, Locker, Self
//     Registration, CourseLink Help) goes. Only here: on a course page the
//     same bar holds Content, Dropbox and Grades.
// home.css holds the few rules these need.

(() => {
  if (window !== window.top) return;
  const root = document.documentElement;
  const MAIN_WIDGET = "My Courses"; // what people come for; never folded or hidden
  const OPENED_KEY = "altera.home"; // titles of the widgets left open, in CourseLink's localStorage
  const SETTINGS = ["foldWidgets", "hideCourseDates", "hideTopLinks", "hiddenWidgets"];

  // Course homepages share the address pattern; CourseLink marks the
  // organisation's own with an org unit that is the organisation itself.
  const isOrgHome = (() => {
    if (!/^\/d2l\/home(\/\d+)?\/?$/.test(location.pathname)) return false;
    try {
      const context = JSON.parse(root.getAttribute("data-global-context"));
      return Boolean(context.orgId) && context.orgUnitId === context.orgId;
    } catch {
      return false;
    }
  })();
  if (!isOrgHome) return;

  // All state is declared before the first apply(), as in theme.js.
  let settings = alteraReadMirror() || ALTERA_DEFAULTS;
  let fold = false;
  let hidden = new Set();
  let arranged = new WeakSet(); // widgets that already match the settings
  let observer;
  const opened = readOpened();
  const shipped = new WeakMap(); // widget -> the state CourseLink rendered it in

  // After an update this copy is orphaned and a new one takes over.
  const orphaned = () => !chrome.runtime?.id;

  apply();

  alteraGetSettings().then((fresh) => {
    settings = fresh;
    apply();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync" || !SETTINGS.some((key) => key in changes)) return;
    for (const key of SETTINGS) {
      if (key in changes) settings = { ...settings, [key]: changes[key].newValue ?? ALTERA_DEFAULTS[key] };
    }
    apply();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", listWidgets, { once: true });
  else listWidgets();

  // One listener for every header: the control is a real button, so Enter and
  // Space arrive here as clicks too.
  document.addEventListener("click", (event) => {
    if (!fold || orphaned()) return;
    const header = event.target.closest?.(".d2l-widget[data-altera-widget] > .d2l-widget-header");
    // A title that's a link (Announcements) still goes where it goes.
    if (!header || event.target.closest("a")) return;
    const widget = header.parentElement;
    const open = widget.getAttribute("data-altera-widget") !== "open";
    set(widget, open);
    stack();
    const title = titleOf(widget);
    if (open) opened.add(title);
    else opened.delete(title);
    try {
      localStorage.setItem(OPENED_KEY, JSON.stringify([...opened]));
    } catch {
      // Storage blocked; the choice just lasts for this page.
    }
  });

  function apply() {
    if (orphaned()) return;
    fold = Boolean(settings.foldWidgets);
    hidden = new Set(Array.isArray(settings.hiddenWidgets) ? settings.hiddenWidgets : []);
    const active = [fold && "fold", hidden.size && "hide", settings.hideCourseDates && "dates", settings.hideTopLinks && "links"].filter(Boolean).join(" ");
    if (active) root.setAttribute("data-altera-home", active);
    else root.removeAttribute("data-altera-home");

    arranged = new WeakSet();
    arrangeAll();
    // Widgets arrive as the page is parsed; folding them in the observer's
    // callback happens before the browser paints them open.
    observer?.disconnect();
    observer = null;
    if (!fold && !hidden.size) return;
    observer = new MutationObserver((_, self) => {
      if (orphaned()) self.disconnect();
      else arrangeAll();
    });
    observer.observe(root, { childList: true, subtree: true });
  }

  function arrangeAll() {
    let changed = false;
    for (const widget of document.querySelectorAll(".d2l-widget")) {
      if (arranged.has(widget)) continue;
      // The content follows the header, so once it's there the title is whole.
      const title = titleOf(widget);
      if (!title || !contentOf(widget)) continue;
      arranged.add(widget);
      if (title === MAIN_WIDGET) continue;
      widget.toggleAttribute("data-altera-hidden", hidden.has(title));
      if (fold && !widget.hasAttribute("data-altera-widget")) tidy(widget, title);
      else if (!fold && widget.hasAttribute("data-altera-widget")) restore(widget);
      changed = true;
    }
    if (changed) stack();
  }

  function tidy(widget, title) {
    const heading = headingOf(widget);
    const content = contentOf(widget);
    shipped.set(widget, { collapsed: widget.classList.contains("d2l-widget-collapsed"), expanded: content.hasAttribute("expanded") });
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-altera-toggle", "");
    if (content.id) button.setAttribute("aria-controls", content.id);
    const link = heading.closest("a");
    if (link) {
      // The title already goes somewhere, so the control is the chevron
      // beside it (home.css), named after the title.
      button.setAttribute("aria-labelledby", heading.id);
      link.after(button);
    } else {
      // A heading holding a button is the pattern for a section that opens.
      button.append(...heading.childNodes);
      heading.append(button);
    }
    set(widget, opened.has(title));
  }

  function set(widget, open) {
    widget.setAttribute("data-altera-widget", open ? "open" : "closed");
    widget.classList.toggle("d2l-widget-collapsed", !open);
    contentOf(widget)?.toggleAttribute("expanded", open);
    widget.querySelector("[data-altera-toggle]")?.setAttribute("aria-expanded", String(open));
  }

  // Put a widget back the way CourseLink rendered it.
  function restore(widget) {
    const button = widget.querySelector("[data-altera-toggle]");
    button?.replaceWith(...button.childNodes);
    // A widget tidied by a copy of this script from before an update has no
    // record here; it opens.
    const was = shipped.get(widget) ?? { collapsed: false, expanded: true };
    widget.classList.toggle("d2l-widget-collapsed", was.collapsed);
    contentOf(widget)?.toggleAttribute("expanded", was.expanded);
    widget.removeAttribute("data-altera-widget");
  }

  // Marks each folded widget that comes after another folded one, which
  // home.css draws closer together. CSS alone can't: a widget that isn't
  // shown still sits between its neighbours.
  function stack() {
    let previous;
    for (const widget of document.querySelectorAll(".d2l-widget:not([data-altera-hidden])")) {
      const closed = widget.getAttribute("data-altera-widget") === "closed";
      const follows = closed && previous?.parentElement === widget.parentElement && previous.getAttribute("data-altera-widget") === "closed";
      widget.toggleAttribute("data-altera-stacked", follows);
      previous = widget;
    }
  }

  // The popup can't see the page, so leave it the titles to choose from.
  function listWidgets() {
    if (orphaned()) return;
    const titles = [...new Set([...document.querySelectorAll(".d2l-widget")].map(titleOf))].filter((title) => title && title !== MAIN_WIDGET);
    if (!titles.length) return;
    chrome.storage.local.get("homeWidgets", ({ homeWidgets }) => {
      if (JSON.stringify(homeWidgets) !== JSON.stringify(titles)) chrome.storage.local.set({ homeWidgets: titles });
    });
  }

  function headingOf(widget) {
    return widget.querySelector(":scope > .d2l-widget-header h2");
  }

  function contentOf(widget) {
    return widget.querySelector(":scope > .d2l-widget-content");
  }

  function titleOf(widget) {
    return headingOf(widget)?.textContent.trim() ?? "";
  }

  function readOpened() {
    try {
      const titles = JSON.parse(localStorage.getItem(OPENED_KEY));
      return new Set(Array.isArray(titles) ? titles : []);
    } catch {
      return new Set();
    }
  }
})();
