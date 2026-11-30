// The same navigation and tools are shared by every static page.
document.body.insertAdjacentHTML("afterbegin", `  <svg class="icon-sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <symbol id="icon-overview" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></symbol>
    <symbol id="icon-system" viewBox="0 0 24 24"><path d="M3 12h4l2.2-5 4.1 10 2.2-5H21"/><path d="M4.5 5.5a10 10 0 0 1 15 0M4.5 18.5a10 10 0 0 0 15 0"/></symbol>
    <symbol id="icon-auth" viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z"/><circle cx="12" cy="11" r="2"/><path d="M12 13v3"/></symbol>
    <symbol id="icon-videos" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/></symbol>
    <symbol id="icon-video-moderation" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m9 9 5 3-5 3Z"/><path d="M17 8v3M15.5 9.5h3M17 14v2M16 15h2"/></symbol>
    <symbol id="icon-people" viewBox="0 0 24 24"><circle cx="9" cy="9" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="8" r="2.3"/><path d="M15.5 14.5a4.7 4.7 0 0 1 5 4.5"/></symbol>
    <symbol id="icon-comments" viewBox="0 0 24 24"><path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-6a3 3 0 0 1-1-2.2V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z"/><path d="M8 9h8M8 13h5"/></symbol>
    <symbol id="icon-playlists" viewBox="0 0 24 24"><path d="M4 6h11M4 11h8M4 16h7"/><path d="m16 13 5 3.5-5 3.5Z"/></symbol>
    <symbol id="icon-playlist-moderation" viewBox="0 0 24 24"><path d="M4 6h11M4 11h8M4 16h7"/><path d="M18 13v7M14.5 16.5h7"/></symbol>
    <symbol id="icon-channels" viewBox="0 0 24 24"><circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/></symbol>
    <symbol id="icon-quizzes" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10l1.5 1.5 3-3M8.5 16l1.5 1.5 3-3M15 10h1M15 16h1"/></symbol>
    <symbol id="icon-analytics" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><path d="m4 7 5-4 6 6 6-5"/></symbol>
    <symbol id="icon-reports" viewBox="0 0 24 24"><path d="M6 2h8l4 4v16H6Z"/><path d="M14 2v5h5M9 17v-3M12 17v-6M15 17v-2"/></symbol>
    <symbol id="icon-book" viewBox="0 0 24 24"><path d="M4 4.5A3.5 3.5 0 0 1 7.5 3H11v17H7.5A3.5 3.5 0 0 0 4 21.5ZM20 4.5A3.5 3.5 0 0 0 16.5 3H13v17h3.5a3.5 3.5 0 0 1 3.5 1.5Z"/></symbol>
    <symbol id="icon-architecture" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/></symbol>
    <symbol id="icon-security" viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.6 2.8 8.2 7 10 4.2-1.8 7-5.4 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-5"/></symbol>
    <symbol id="icon-media" viewBox="0 0 24 24"><path d="M7 18H5a3 3 0 0 1-.4-6A7 7 0 0 1 18 10.5a4 4 0 0 1 1 7.5h-2"/><path d="M12 20V10M8.5 13.5 12 10l3.5 3.5"/></symbol>
    <symbol id="icon-database" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></symbol>
    <symbol id="icon-api" viewBox="0 0 24 24"><path d="m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18"/></symbol>
    <symbol id="icon-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></symbol>
    <symbol id="icon-chevron-right" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
    <symbol id="icon-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="icon-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></symbol>
    <symbol id="icon-chevron-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="icon-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
    <symbol id="icon-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5m-7 7 7-7 7 7"/></symbol>
  </svg>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header>
    <div class="wrap">
      <button class="menu-toggle" type="button" aria-label="Open API navigation" aria-expanded="false">
        <span></span>
      </button>
      <a class="brand" href="/" data-target="overview">
        <img src="/assets/OptiFlowzLogo.webp" alt="OptiFlowz logo" />
        <span class="brand-copy">
          <strong>OptiFlowz</strong>
          <span>Video Platform API</span>
        </span>
      </a>
      <button type="button" class="header-search search-trigger" aria-label="Search documentation">
        <svg class="ui-icon search-icon" aria-hidden="true"><use href="#icon-search"></use></svg>
        <span>Search documentation</span><kbd>/</kbd>
      </button>
      <div class="top-links" aria-label="Top navigation">
        <a href="/docs/" data-top-tab="documentation">Documentation</a>
        <a href="/" class="active" data-top-tab="api">API Reference</a>
      </div>
    </div>
  </header>
  <button class="drawer-scrim" type="button" aria-label="Close API navigation"></button>


    <aside class="sidebar" aria-label="Page sections">
      <nav class="mobile-sidebar-switch" aria-label="Mobile page navigation">
        <a href="/" class="active" data-top-tab="api"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-api"></use></svg><span>API Reference</span></a>
        <a href="/docs/" data-top-tab="documentation"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-book"></use></svg><span>Documentation</span></a>
      </nav>
      <div class="sidebar-mode api-sidebar">
        <div class="side-group">
          <div class="side-label">Reference</div>
          <a href="/" data-target="overview"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-overview"></use></svg><span>Overview</span></a>
          <a href="/docs/request-basics/" data-target="rules"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-book"></use></svg><span>Request basics</span></a>
          <a href="/reference/system/" data-target="system"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-system"></use></svg><span>System</span></a>
        </div>
        <div class="side-group">
          <div class="side-label">Core API</div>
          <a href="/reference/auth/" data-target="auth"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-auth"></use></svg><span>Auth</span></a>
          <a href="/reference/users/" data-target="users"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-people"></use></svg><span>Users</span></a>
          <a href="/reference/roles/" data-target="roles"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-security"></use></svg><span>Roles</span></a>
          <a href="/reference/ai/" data-target="ai"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-search"></use></svg><span>AI Tools</span></a>
          <a href="/reference/videos/" data-target="videos"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-videos"></use></svg><span>Videos</span></a>
          <a href="/reference/video-moderation/" data-target="video-moderation"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-video-moderation"></use></svg><span>Video Moderation</span></a>
          <a href="/reference/people/" data-target="people"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-people"></use></svg><span>People</span></a>
          <a href="/reference/comments/" data-target="comments"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-comments"></use></svg><span>Comments</span></a>
        </div>
        <div class="side-group">
          <div class="side-label">Content</div>
          <a href="/reference/playlists/" data-target="playlists"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-playlists"></use></svg><span>Playlists</span></a>
          <a href="/reference/playlist-moderation/" data-target="playlist-moderation"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-playlist-moderation"></use></svg><span>Playlist Moderation</span></a>
          <a href="/reference/channels/" data-target="channels"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-channels"></use></svg><span>Channels</span></a>
          <a href="/reference/notes/" data-target="notes"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-book"></use></svg><span>Notes</span></a>
          <a href="/reference/posts/" data-target="posts"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-comments"></use></svg><span>Posts</span></a>
          <a href="/reference/post-comments/" data-target="post-comments"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-comments"></use></svg><span>Post Comments</span></a>
          <a href="/reference/live-streams/" data-target="live-streams"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-channels"></use></svg><span>Live Streams</span></a>
          <a href="/reference/collections/" data-target="collections"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-playlists"></use></svg><span>Collections</span></a>
          <a href="/reference/analytics/" data-target="analytics"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-analytics"></use></svg><span>Analytics</span></a>
          <a href="/reference/reports/" data-target="reports"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-reports"></use></svg><span>Reports</span></a>
        </div>
        <div class="side-group">
          <div class="side-label">Learning</div>
          <a href="/reference/quizzes/" data-target="quizzes"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Quizzes</span></a>
          <a href="/reference/questions/" data-target="questions"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Question Bank</span></a>
          <a href="/reference/question-categories/" data-target="question-categories"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Question Categories</span></a>
          <a href="/reference/quiz-questions/" data-target="quiz-questions"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Fixed Quiz Questions</span></a>
          <a href="/reference/quiz-sources/" data-target="quiz-sources"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Random Question Sources</span></a>
          <a href="/reference/quiz-requirements/" data-target="quiz-requirements"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Quiz Video Requirements</span></a>
          <a href="/reference/quiz-attempts/" data-target="quiz-attempts"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Quiz Attempts</span></a>
          <a href="/reference/quiz-results/" data-target="quiz-results"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-quizzes"></use></svg><span>Quiz Results Management</span></a>
          <a href="/reference/certificates/" data-target="certificates"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-reports"></use></svg><span>Issued Certificates</span></a>
          <a href="/reference/certificate-templates/" data-target="certificate-templates"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-reports"></use></svg><span>Certificate Templates</span></a>
        </div>
      </div>
      <div class="sidebar-mode documentation-sidebar view-hidden">
        <div class="side-group">
          <div class="side-label">Documentation</div>
          <a href="/docs/" data-doc-target="documentation-overview"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-book"></use></svg><span>Overview</span></a>
          <a href="/docs/architecture/" data-doc-target="architecture"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-architecture"></use></svg><span>Architecture</span></a>
          <a href="/docs/authentication-roles/" data-doc-target="authentication-roles"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-security"></use></svg><span>Authentication &amp; Roles</span></a>
          <a href="/docs/media-pipeline/" data-doc-target="media-pipeline"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-media"></use></svg><span>Media Pipeline</span></a>
          <a href="/docs/analytics-tracking/" data-doc-target="analytics-tracking"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-analytics"></use></svg><span>Analytics &amp; Tracking</span></a>
          <a href="/docs/erd-diagram/" data-doc-target="erd-diagram"><svg class="ui-icon nav-icon" aria-hidden="true"><use href="#icon-database"></use></svg><span>ERD Diagram</span></a>
        </div>
      </div>
    </aside>`);
document.querySelector("main").insertAdjacentHTML("beforeend", `      <footer class="site-footer">
        <img src="/assets/OptiFlowzLogo.webp" alt="" aria-hidden="true" />
        <span><a href="https://optiflowz.com" target="_blank" rel="noreferrer">OptiFlowz</a> – Copyright © <span id="currentYear"></span> – All rights reserved</span>
      </footer>`);
document.body.insertAdjacentHTML("beforeend", `  <button class="back-to-top" type="button" aria-label="Back to top">
    <svg class="ui-icon" aria-hidden="true"><use href="#icon-arrow-up"></use></svg>
  </button>
  <div class="toast" role="status" aria-live="polite"></div>

`);

const currentYear = document.getElementById("currentYear");

const menuToggle = document.querySelector(".menu-toggle");
const drawerScrim = document.querySelector(".drawer-scrim");
const backToTop = document.querySelector(".back-to-top");
const toast = document.querySelector(".toast");

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

function highlightCodeBlocks() {
  const tokens = /"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b/g;
  for (const block of document.querySelectorAll(".detail-block pre")) {
    const source = block.textContent;
    const fragment = document.createDocumentFragment();
    let end = 0;
    for (const match of source.matchAll(tokens)) {
      fragment.append(source.slice(end, match.index));
      const token = document.createElement("span");
      const value = match[0];
      end = match.index + value.length;
      let kind = "number";
      if (value.startsWith('"')) kind = /^\s*:/.test(source.slice(end)) ? "key" : "string";
      else if (value === "null") kind = "null";
      else if (value === "true" || value === "false") kind = "bool";
      token.className = "tok-" + kind;
      token.textContent = value;
      fragment.append(token);
    }
    fragment.append(source.slice(end));
    block.replaceChildren(fragment);
  }
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1600);
}

function copyText(value) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(value);
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
  return Promise.resolve();
}

function updateBackToTop() {
  backToTop?.classList.toggle("is-visible", window.scrollY > 360);
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
}

menuToggle?.addEventListener("click", toggleMenu);
drawerScrim?.addEventListener("click", closeMenu);
backToTop?.addEventListener("click", () => window.scrollTo(0, 0));
window.addEventListener("scroll", updateBackToTop, { passive: true });

const currentPath = location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
const guide = document.body.dataset.guide;
const groupId = document.body.dataset.group;
const groupLink = groupId && document.querySelector(`.api-sidebar [data-target="${groupId}"]`);
const groupPath = groupLink?.pathname;
const sidebar = document.querySelector(".sidebar");
document.querySelector(".api-sidebar").classList.toggle("view-hidden", Boolean(guide));
document.querySelector(".documentation-sidebar").classList.toggle("view-hidden", !guide);
for (const link of document.querySelectorAll(".sidebar a, .top-links a")) {
  const selectedTab = link.dataset.topTab === (guide ? "documentation" : "api");
  const active = link.pathname === currentPath || selectedTab || link.pathname === groupPath;
  link.classList.toggle("active", active);
  if (link.pathname === currentPath) link.setAttribute("aria-current", "page");
}

// Old bookmarks land on the corresponding document, including the former guide tabs.
if (currentPath === "/" && location.hash.length > 1) {
  const key = location.hash.slice(1);
  const target = Array.from(sidebar.querySelectorAll("[data-target], [data-doc-target]"))
    .find(link => link.dataset.target === key || link.dataset.docTarget === key);
  if (target) location.replace(target.pathname);
}

function createLink(page, className) {
  const link = document.createElement("a");
  link.href = page.url;
  link.className = className;
  if (page.method) {
    const method = document.createElement("span");
    method.className = "verb " + page.method.toLowerCase();
    method.textContent = page.method;
    link.append(method);
  }
  const label = document.createElement("span");
  label.textContent = page.title;
  link.append(label);
  return link;
}

if (groupPath) {
  const subnav = document.createElement("nav");
  subnav.className = "operation-nav";
  subnav.setAttribute("aria-label", groupLink.textContent.trim());
  for (const page of pages.filter(page => page.url !== groupPath && page.url.startsWith(groupPath))) {
    const link = createLink(page, "operation-nav-link");
    if (!page.method) link.insertAdjacentHTML("afterbegin", iconMarkup("book"));
    if (page.url === currentPath) link.setAttribute("aria-current", "page");
    subnav.append(link);
  }
  groupLink.after(subnav);
  const selected = subnav.querySelector('[aria-current="page"]') || groupLink;
  if (selected.offsetTop > sidebar.clientHeight * 0.75) sidebar.scrollTop = selected.offsetTop - sidebar.clientHeight / 2;
}

const listFilter = document.querySelector("#method");
listFilter?.addEventListener("change", () => {
  for (const row of document.querySelectorAll(".operation-row")) {
    row.hidden = Boolean(listFilter.value && row.dataset.method !== listFilter.value);
  }
});

function iconMarkup(name) {
  return `<svg class="ui-icon" aria-hidden="true" focusable="false"><use href="#icon-${name}"></use></svg>`;
}

function copyButton(button, getValue) {
  button.insertAdjacentHTML("afterbegin", iconMarkup("copy"));
  const glyph = button.querySelector("use");
  let reset;
  button.addEventListener("click", async () => {
    try {
      await copyText(getValue());
      glyph.setAttribute("href", "#icon-check");
      button.classList.add("copied");
      clearTimeout(reset);
      reset = setTimeout(() => {
        button.classList.remove("copied");
        glyph.setAttribute("href", "#icon-copy");
      }, 1200);
      showToast("Copied to clipboard");
    } catch {
      showToast("Copy failed");
    }
  });
}

// Keep the authored HTML readable on its own. Enhance operation pages with a
// common reading column and one switchable panel for the documented payloads.
function layoutOperation(signature) {
  const main = signature.closest("main");
  const body = main.querySelector(".operation-body");
  const details = body.querySelector(".request-details");
  const responses = body.querySelector(".response-details");
  const heading = document.createElement("div");
  heading.className = "operation-heading";
  heading.append(main.querySelector("h1"), main.querySelector(".page-intro"), signature);
  details.prepend(heading);

  // Move complete sections, including prose between alternative examples.
  const requestExample = Array.from(details.querySelectorAll(".detail-block")).find(block =>
    block.querySelector("h2").textContent === "Request body" && block.querySelector("pre")
  );
  if (requestExample) responses.prepend(requestExample);
  const sections = Array.from(responses.children).sort((a, b) =>
    Number(a.querySelector("h2").textContent === "Errors") - Number(b.querySelector("h2").textContent === "Errors")
  );
  const tablist = document.createElement("div");
  tablist.className = "payload-head";
  tablist.setAttribute("role", "tablist");
  tablist.setAttribute("aria-label", "Operation details");
  const tabs = sections.map((section, index) => {
    const title = section.querySelector("h2").textContent;
    const tab = document.createElement("button");
    tab.className = "payload-tab";
    tab.type = "button";
    tab.id = "payload-tab-" + index;
    tab.textContent = title === "Example request" ? "Request example" : title;
    tab.setAttribute("role", "tab");
    section.id = "payload-" + index;
    tab.setAttribute("aria-controls", section.id);
    section.setAttribute("role", "tabpanel");
    section.setAttribute("aria-labelledby", tab.id);
    section.tabIndex = 0;
    tablist.append(tab);
    tab.addEventListener("click", () => select(index));
    return tab;
  });

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      sections[i].hidden = i !== index;
    });
  }
  tablist.addEventListener("keydown", event => {
    const current = tabs.indexOf(event.target);
    const next = { ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined || current < 0) return;
    event.preventDefault();
    select(next);
    tabs[next].focus();
  });
  const responseIndex = tabs.findIndex(tab => tab.textContent === "Response");
  if (responseIndex >= 0) {
    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "response-shortcut";
    jump.textContent = "View response";
    jump.setAttribute("aria-controls", sections[responseIndex].id);
    jump.addEventListener("click", () => {
      select(responseIndex);
      tabs[responseIndex].focus({ preventScroll: true });
      responses.scrollIntoView({ block: "start" });
    });
    signature.append(jump);
  }
  responses.prepend(tablist);
  select(0);
  body.classList.add("operation-layout");
}

const signature = document.querySelector(".signature");
if (signature) {
  layoutOperation(signature);
  const button = signature.querySelector("button");
  button.setAttribute("aria-label", "Copy method and path");
  copyButton(button, () => document.body.dataset.method + " " + signature.querySelector(".path").textContent);
}
for (const pre of document.querySelectorAll(".detail-block pre")) {
  const frame = document.createElement("div");
  frame.className = "code-frame";
  const bar = document.createElement("div");
  bar.className = "code-bar";
  const label = document.createElement("span");
  const value = pre.textContent.trim();
  label.textContent = value.startsWith("curl ") ? "cURL" : /^[{\[]/.test(value) ? "JSON" : "Example";
  const button = document.createElement("button");
  button.className = "copy-action";
  button.textContent = "Copy";
  button.type = "button";
  button.setAttribute("aria-label", "Copy " + label.textContent + " example");
  copyButton(button, () => pre.textContent);
  bar.append(label, button);
  pre.before(frame);
  frame.append(bar, pre);
}
highlightCodeBlocks();
updateBackToTop();

document.body.insertAdjacentHTML("beforeend", `
  <dialog class="search-dialog" aria-labelledby="search-heading">
    <div class="search-title"><h2 id="search-heading">Search documentation</h2><button type="button" data-close aria-label="Close search">${iconMarkup("close")}</button></div>
    <div class="search-controls">
      <input type="search" aria-label="Search by name, path or keyword" placeholder="Name, path or keyword…" autofocus>
      <select aria-label="Filter search by method"><option value="">All methods</option><option>GET</option><option>POST</option><option>PATCH</option><option>PUT</option><option>DELETE</option></select>
    </div>
    <p class="search-status" role="status"></p>
    <div class="search-results"></div>
  </dialog>`);
const dialog = document.querySelector(".search-dialog");
const search = dialog.querySelector("input");
const searchMethod = dialog.querySelector("select");
const results = dialog.querySelector(".search-results");
let searchIndex = {};
let loadingIndex;

function searchDocs() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = [];
  for (const page of pages) {
    if (searchMethod.value && page.method !== searchMethod.value) continue;
    if (!words.length && !searchMethod.value && page.method) continue;
    const title = page.title.toLowerCase();
    const label = [title, page.group, page.method, page.path, page.description].join(" ").toLowerCase();
    const content = label + " " + (searchIndex[page.url] || "");
    if (!words.every(word => content.includes(word))) continue;
    const score = words.reduce((n, word) => n + (title.includes(word) ? 4 : label.includes(word) ? 2 : 0), 0);
    matches.push({ page, score });
  }
  matches.sort((a, b) => b.score - a.score);
  const links = matches.map(({ page }) => {
    const link = createLink(page, "search-result");
    const details = document.createElement("small");
    details.textContent = page.path || page.group || (page.url.startsWith("/docs/") ? "Documentation" : "Resource overview");
    link.lastElementChild.append(details);
    return link;
  });
  results.replaceChildren(...links);
  results.scrollTop = 0;
  dialog.querySelector(".search-status").textContent = links.length
    ? (words.length || searchMethod.value ? links.length + " results" : "Browse resources and guides")
    : "No matches. Try a different keyword or method.";
}
function openSearch() {
  closeMenu();
  dialog.showModal();
  search.select();
  searchDocs();
  if (!loadingIndex) {
    loadingIndex = fetch("/assets/search.json").then(response => {
      if (!response.ok) throw new Error("Index unavailable");
      return response.json();
    }).then(index => {
      searchIndex = index;
      if (dialog.open) searchDocs();
    }).catch(() => { loadingIndex = null; });
  }
}
document.querySelector(".search-trigger").addEventListener("click", openSearch);
dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
search.addEventListener("input", searchDocs);
searchMethod.addEventListener("change", searchDocs);
dialog.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    dialog.close();
    return;
  }
  const current = document.activeElement;
  if (event.key === "Enter" && current === search) {
    results.firstElementChild?.click();
  } else if (["ArrowDown", "ArrowUp"].includes(event.key) && (current === search || results.contains(current))) {
    event.preventDefault();
    if (current === search) results.firstElementChild?.focus();
    else if (event.key === "ArrowUp") (current.previousElementSibling || search).focus();
    else current.nextElementSibling?.focus();
  }
});
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && !dialog.open) {
    closeMenu();
  }
  if (event.key === "/" && !dialog.open && !event.metaKey && !event.ctrlKey &&
      !event.target.closest("input, textarea, select, [contenteditable]")) {
    event.preventDefault();
    openSearch();
  }
});

// Keep the native select as the value source for both existing filters.
function enhanceMethodFilter(select, id) {
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.id = id;
  trigger.className = "method-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-label", select.getAttribute("aria-label") || "Filter endpoints by method");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", id + "-options");
  trigger.innerHTML = '<span></span>' + iconMarkup("chevron-down");
  const label = select.labels[0];
  if (label) label.htmlFor = id;
  select.before(trigger);
  select.hidden = true;

  const menu = document.createElement("div");
  menu.id = id + "-options";
  menu.className = "method-options";
  menu.setAttribute("role", "listbox");
  menu.setAttribute("aria-label", trigger.getAttribute("aria-label"));
  menu.setAttribute("popover", "manual");
  menu.hidden = true;
  // Keep keyboard focus on the combobox while a pointer selects an option.
  menu.addEventListener("mousedown", event => event.preventDefault());
  (select.closest("dialog") || document.body).append(menu);
  const items = Array.from(select.options, (option, i) => {
    const item = document.createElement("div");
    item.id = id + "-option-" + i;
    item.setAttribute("role", "option");
    item.textContent = option.text;
    item.insertAdjacentHTML("beforeend", iconMarkup("check"));
    item.addEventListener("click", () => choose(i));
    menu.append(item);
    return item;
  });
  let active = select.selectedIndex;
  let opened = false;

  function syncSelection() {
    trigger.firstElementChild.textContent = select.selectedOptions[0].text;
    items.forEach((item, i) => item.setAttribute("aria-selected", String(i === select.selectedIndex)));
  }
  function highlight(index) {
    active = Math.max(0, Math.min(index, items.length - 1));
    items.forEach((item, i) => item.classList.toggle("highlighted", i === active));
    trigger.setAttribute("aria-activedescendant", items[active].id);
    const item = items[active];
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = item.offsetTop + item.offsetHeight - menu.clientHeight;
    }
  }
  function position() {
    if (!opened) return;
    const anchor = trigger.getBoundingClientRect();
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop || 0;
    const left = viewport?.offsetLeft || 0;
    const bottom = top + (viewport?.height || window.innerHeight);
    const right = left + (viewport?.width || document.documentElement.clientWidth);
    if (anchor.bottom <= top || anchor.top >= bottom) return close();
    const gap = 6;
    const above = Math.max(0, anchor.top - top - gap - 8);
    const below = Math.max(0, bottom - anchor.bottom - gap - 8);
    const up = below < menu.scrollHeight + 2 && above > below;
    menu.dataset.side = up ? "up" : "down";
    menu.style.maxHeight = (up ? above : below) + "px";
    const width = Math.min(Math.max(anchor.width, 148), right - left - 16);
    menu.style.width = width + "px";
    menu.style.left = Math.max(left + 8, Math.min(anchor.right - width, right - width - 8)) + "px";
    menu.style.top = (up ? anchor.top - menu.offsetHeight - gap : anchor.bottom + gap) + "px";
  }
  const observer = new ResizeObserver(position);
  function open() {
    if (opened) return;
    opened = true;
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    menu.showPopover?.();
    position();
    highlight(select.selectedIndex);
    observer.observe(trigger.closest("dialog") || trigger);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    window.visualViewport?.addEventListener("resize", position);
    window.visualViewport?.addEventListener("scroll", position);
  }
  function close() {
    if (!opened) return;
    opened = false;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    if (menu.hidePopover) menu.hidePopover();
    else menu.hidden = true;
    observer.disconnect();
    window.removeEventListener("resize", position);
    window.removeEventListener("scroll", position, true);
    window.visualViewport?.removeEventListener("resize", position);
    window.visualViewport?.removeEventListener("scroll", position);
  }
  function choose(index) {
    select.selectedIndex = index;
    close();
    trigger.focus({ preventScroll: true });
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  trigger.addEventListener("click", () => opened ? close() : open());
  trigger.addEventListener("keydown", event => {
    if (event.key === "Escape" && opened) {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === "Tab") {
      close();
    } else if (["Enter", " "].includes(event.key)) {
      event.preventDefault();
      if (opened) choose(active);
      else open();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (!opened) open();
      if (event.key === "Home") highlight(0);
      else if (event.key === "End") highlight(items.length - 1);
      else highlight(active + (event.key === "ArrowUp" ? -1 : 1));
    } else if (/^[a-z]$/i.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const index = Array.from(select.options).findIndex(option => option.text.toLowerCase().startsWith(event.key.toLowerCase()));
      if (index >= 0) {
        event.preventDefault();
        if (opened) highlight(index);
        else choose(index);
      }
    }
  });
  document.addEventListener("pointerdown", event => {
    if (!trigger.contains(event.target) && !menu.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (event.target !== trigger && !menu.contains(event.target)) close();
  });
  select.closest("dialog")?.addEventListener("close", close);
  select.addEventListener("change", syncSelection);
  syncSelection();
}
if (listFilter) enhanceMethodFilter(listFilter, "resource-method");
enhanceMethodFilter(searchMethod, "search-method");
