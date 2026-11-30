(() => {
  const viewport = document.querySelector(".map-viewport");
  const inspection = document.querySelector("#inspection");
  const picker = document.querySelector("#table-picker");
  const filter = document.querySelector("#table-filter");
  const results = document.querySelector("#table-results");
  const status = document.querySelector("#schema-count");
  const header = 42, row = 25, gap = 78, margin = 36;

  // Put related tables side by side; newly exported tables still appear automatically.
  const bands = [
    ["users", "user_roles", "roles", "role_permissions", "permissions"],
    ["auth_identities", "password_resets", "video_allowed_roles", "notes", "pgmigrations"],
    ["videos", "video_categories", "categories", "video_chairs", "people"],
    ["video_views", "watch_progress", "video_reactions", "video_comments", "comment_reactions"],
    ["video_indexing_jobs", "video_indexing_sources", "video_documents_pg", "live_streams"],
    ["playlists", "playlist_items", "playlist_views", "playlist_saves"],
    ["collections", "collection_playlists", "posts", "post_blocks", "post_reactions"],
    ["post_comments", "post_comment_reactions", "poll_options", "poll_votes"],
    ["questions", "question_options", "question_categories", "question_matching_items", "question_matching_options"],
    ["questioner_options", "questioner_answers", "quizzes", "quiz_questions", "quiz_sources"],
    ["quiz_requirements", "quiz_attempts", "quiz_attempt_questions", "quiz_attempt_answers"],
    ["certificates", "certificate_templates", "certificate_number_counters"]
  ];

  function svg(tag, attrs, parent, text) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text != null) el.textContent = text;
    parent.append(el);
    return el;
  }
  function html(tag, parent, text) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    parent.append(el);
    return el;
  }
  function hash(name, column) {
    return "#table-" + encodeURIComponent(name) + (column ? "/" + encodeURIComponent(column) : "");
  }
  function shortType(type) {
    return type.replace("timestamp with time zone", "timestamptz")
      .replace("timestamp without time zone", "timestamp").replace("character varying", "varchar");
  }

  function build({tables, relationships}) {
    const map = svg("svg", {"aria-label": "Database tables, columns and foreign keys"}, viewport);
    const defs = svg("defs", {}, map);
    for (const [id, color] of [["fk", "#526c86"], ["fk-active", "#76baff"]]) {
      const marker = svg("marker", {id, viewBox: "0 0 8 8", refX: 8, refY: 4, markerWidth: 5, markerHeight: 5, orient: "auto"}, defs);
      svg("path", {d: "M0 0L8 4L0 8Z", fill: color}, marker);
    }
    const wires = svg("g", {"aria-hidden": "true"}, map);
    const byName = new Map(tables.map(t => [t.name, t]));
    const placed = new Set(bands.flat());
    const extras = tables.filter(t => !placed.has(t.name)).map(t => t.name);
    const layout = bands.slice();
    while (extras.length) layout.push(extras.splice(0, 5));
    const positions = new Map(), targets = new Map(), edges = [];
    const tableWidth = Math.max(322, ...tables.flatMap(t => t.columns.map(c =>
      84 + 7.4 * c.name.length + 6.8 * shortType(c.type).length)));
    let height = margin, width = 0;
    for (const band of layout) {
      const members = band.map(name => byName.get(name)).filter(Boolean);
      if (!members.length) continue;
      for (const [i, t] of members.entries()) {
        const x = margin + i * (tableWidth + gap);
        positions.set(t.name, {x, y: height, table: t});
        width = Math.max(width, x + tableWidth + margin + gap / 2);
      }
      height += header + row * Math.max(...members.map(t => t.columns.length)) + gap;
    }
    map.setAttribute("viewBox", [0, 0, width, height].join(" "));

    const fieldY = (p, field) => p.y + header + (p.table.columns.findIndex(c => c.name === field) + .5) * row;
    for (const [i, fk] of relationships.entries()) {
      const a = positions.get(fk.source), b = positions.get(fk.target);
      const lane = 12 + (i % 7) * 3;
      fk.sourceColumns.forEach((from, j) => {
        const to = fk.targetColumns[j];
        const y1 = fieldY(a, from), y2 = fieldY(b, to);
        const right = a.x <= b.x;
        const start = right ? a.x + tableWidth : a.x;
        const end = right && a !== b ? b.x : b.x + tableWidth;
        const exit = start + (right ? lane : -lane);
        const entry = end + (right && a !== b ? -lane : lane);
        let d = 'M ' + start + ' ' + y1 + ' H ' + exit;
        if (a !== b && !(a.y === b.y && Math.abs(a.x-b.x) < tableWidth + gap + 1)) {
          d += ' V ' + (b.y - lane) + ' H ' + entry;
        }
        d += ' V ' + y2 + ' H ' + end;
        const path = svg("path", {d, class: "fk-wire", "marker-end": "url(#fk)"}, wires);
        edges.push({fk, from, to, path});
      });
    }

    function addTarget(group, t, column) {
      const href = hash(t.name, column?.name);
      const link = svg("a", {href, "aria-label": column ? t.name + "." + column.name : t.name}, group);
      targets.set(href, {link, group, table: t, column});
      return link;
    }
    for (const t of tables) {
      const {x, y} = positions.get(t.name);
      const group = svg("g", {class: "entity-node", transform: 'translate(' + x + ' ' + y + ')'}, map);
      const h = header + row * t.columns.length;
      svg("rect", {class: "node-surface", width: tableWidth, height: h, rx: 8}, group);
      const top = addTarget(group, t);
      svg("path", {class: "node-heading", d: 'M1 9 Q1 1 9 1 H' + (tableWidth-9) + ' Q' + (tableWidth-1) + ' 1 ' + (tableWidth-1) + ' 9 V41 H1Z'}, top);
      svg("use", {href: "#icon-database", x: 12, y: 12, width: 16, height: 16, stroke: "#7ca9d5", fill: "none", "stroke-width": 1.7}, top);
      svg("text", {class: "node-title", x: 36, y: 26}, top, t.name);
      const foreign = new Set(relationships.filter(k => k.source === t.name).flatMap(k => k.sourceColumns));
      for (const [i, c] of t.columns.entries()) {
        const y0 = header + i * row;
        const field = addTarget(group, t, c);
        svg("title", {}, field, c.name + " · " + c.type + (c.nullable ? " · nullable" : " · not null"));
        svg("rect", {class: "field-hit", x: 1, y: y0, width: tableWidth-2, height: row}, field);
        svg("line", {class: "separator", x1: 1, x2: tableWidth-1, y1: y0, y2: y0}, field);
        const attrs = {y: y0 + 17};
        if (c.primary) svg("text", {...attrs, class: "key pk", x: 9}, field, "PK");
        if (foreign.has(c.name)) svg("text", {...attrs, class: "key", x: c.primary ? 25 : 9}, field, "FK");
        svg("text", {...attrs, x: 45}, field, c.name);
        svg("text", {...attrs, class: "type", x: tableWidth-12, "text-anchor": "end"}, field, shortType(c.type));
      }
    }

    let zoom = 1;
    function setZoom(value, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
      const fit = Math.min(viewport.clientWidth / width, viewport.clientHeight / height);
      const next = Math.min(2, Math.max(Math.min(.1, fit), value));
      const cx = (viewport.scrollLeft + x) / zoom;
      const cy = (viewport.scrollTop + y) / zoom;
      zoom = next;
      map.style.width = width * zoom + "px";
      map.style.height = height * zoom + "px";
      document.querySelector("#zoom-reset").textContent = Math.round(zoom * 100) + "%";
      viewport.scrollTo(cx * zoom - x, cy * zoom - y);
    }
    function zoomAtPointer(value, event) {
      const rect = viewport.getBoundingClientRect();
      setZoom(value, event.clientX - rect.left - viewport.clientLeft, event.clientY - rect.top - viewport.clientTop);
    }

    // Chromium and Firefox expose trackpad pinches as Ctrl+wheel.
    let gestureStartZoom = null;
    viewport.addEventListener("wheel", event => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      if (gestureStartZoom !== null) return;
      let delta = event.deltaY;
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) delta *= viewport.clientHeight;
      zoomAtPointer(zoom * Math.exp(-delta / 100), event);
    }, {passive: false});

    // Safari reports a cumulative scale relative to the start of the gesture.
    viewport.addEventListener("gesturestart", event => {
      event.preventDefault();
      gestureStartZoom = zoom;
    }, {passive: false});
    viewport.addEventListener("gesturechange", event => {
      if (gestureStartZoom === null) return;
      event.preventDefault();
      zoomAtPointer(gestureStartZoom * event.scale, event);
    }, {passive: false});
    viewport.addEventListener("gestureend", event => {
      event.preventDefault();
      gestureStartZoom = null;
    }, {passive: false});
    document.querySelector("#zoom-out").onclick = () => setZoom(zoom / 1.25);
    document.querySelector("#zoom-in").onclick = () => setZoom(zoom * 1.25);
    document.querySelector("#zoom-reset").onclick = () => setZoom(1);
    document.querySelector("#zoom-fit").onclick = () => setZoom(Math.min(viewport.clientWidth / width, viewport.clientHeight / height));
    setZoom(Math.min(.95, viewport.clientWidth / (tableWidth + 2 * margin)), 0, 0);

    function reveal(target) {
      if (zoom < .7) setZoom(Math.min(.95, viewport.clientWidth / (tableWidth + 2 * margin)), 0, 0);
      const p = positions.get(target.table.name);
      const y = target.column ? fieldY(p, target.column.name) * zoom - viewport.clientHeight/2 : p.y * zoom - 20;
      viewport.scrollTo((p.x + tableWidth/2) * zoom - viewport.clientWidth/2, y);
    }
    function inspectorColumns(table, expanded) {
      const details = html("details", inspection);
      details.className = "inspection-columns";
      details.open = expanded;
      const summary = html("summary", details, "Columns");
      html("small", summary, table.columns.length);
      const list = html("div", details);
      list.className = "inspection-list";
      for (const column of table.columns) {
        const link = html("a", list);
        link.href = hash(table.name, column.name);
        html("code", link, column.name);
        if (column.primary) {
          const key = html("abbr", link, "PK");
          key.title = "Primary key";
        }
        const type = html("span", link, shortType(column.type));
        type.title = column.type;
      }
    }

    function inspectorRelationships(connected, name) {
      const section = html("section", inspection);
      section.className = "inspection-relations";
      const title = html("h3", section, "Relationships");
      html("small", title, new Set(connected.map(({edge}) => edge.fk)).size);
      if (!connected.length) {
        html("p", section, "No foreign key relationships.");
        return;
      }
      const groups = new Map();
      for (const {edge: {fk, from, to}, outgoing} of connected) {
        const local = name + "." + (outgoing ? from : to);
        const label = outgoing ? local + " references" : "References " + local;
        if (!groups.has(label)) groups.set(label, []);
        groups.get(label).push({table: outgoing ? fk.target : fk.source, column: outgoing ? to : from, fk});
      }
      const list = html("div", section);
      list.className = "inspection-list inspection-links";
      for (const [label, rows] of groups) {
        html("h4", list, label);
        for (const {table, column, fk} of rows) {
          const link = html("a", list);
          link.href = hash(table, column);
          link.title = "ON DELETE " + fk.onDelete;
          html("strong", link, table);
          html("code", link, column);
          const icon = svg("svg", {class: "ui-icon", "aria-hidden": "true"}, link);
          svg("use", {href: "#icon-chevron-right"}, icon);
        }
      }
    }

    function select(href, move) {
      const target = targets.get(href);
      map.querySelector(".entity-node.selected")?.classList.remove("selected");
      map.querySelector("[aria-current]")?.removeAttribute("aria-current");
      inspection.replaceChildren();
      inspection.hidden = !target;
      map.classList.toggle("has-selection", !!target);
      const name = target?.table.name, field = target?.column?.name;
      const connected = [];
      for (const edge of edges) {
        const outgoing = edge.fk.source === name && (!field || edge.from === field);
        const incoming = edge.fk.target === name && (!field || edge.to === field);
        const active = outgoing || incoming;
        edge.path.classList.toggle("active", active);
        edge.path.setAttribute("marker-end", active ? "url(#fk-active)" : "url(#fk)");
        if (active) {
          wires.append(edge.path);
          connected.push({edge, outgoing});
        }
      }
      if (!target) return;
      target.group.classList.add("selected");
      target.link.setAttribute("aria-current", "true");
      const head = html("div", inspection);
      head.className = "inspection-head";
      const emblem = svg("svg", {class: "inspection-icon ui-icon", "aria-hidden": "true"}, head);
      svg("use", {href: "#icon-database"}, emblem);
      const identity = html("div", head);
      html("h2", identity, field ? name + "." + field : name);
      const column = target.column;
      const metadata = column ? [column.type, column.nullable ? "Nullable" : "Not null"] : ["public schema"];
      if (column?.primary) metadata.push("Primary key");
      html("p", identity, metadata.join(" · "));
      const close = html("button", head);
      close.type = "button";
      close.setAttribute("aria-label", "Clear selection");
      const icon = svg("svg", {class: "ui-icon", "aria-hidden": "true"}, close);
      svg("use", {href: "#icon-close"}, icon);
      close.onclick = () => {
        history.pushState(null, "", location.pathname + location.search);
        select("", false);
        target.link.focus({preventScroll: true});
      };
      if (!column) inspectorColumns(target.table, inspection.clientWidth >= 660 || !connected.length);
      inspectorRelationships(connected, name);
      if (move) reveal(target);
    }

    function list() {
      const q = filter.value.trim().toLowerCase();
      results.replaceChildren();
      for (const table of tables) {
        if (table.name.includes(q)) html("a", results, table.name).href = hash(table.name);
        if (!q) continue;
        for (const c of table.columns) {
          const qualified = table.name + "." + c.name;
          if (c.name.includes(q) || qualified === q) html("a", results, qualified).href = hash(table.name, c.name);
        }
      }
      if (!results.childElementCount) html("p", results, "No matching tables or columns.");
    }
    filter.oninput = list;
    picker.ontoggle = () => { if (picker.open) { filter.value = ""; list(); filter.focus({preventScroll: true}); } };
    picker.onkeydown = e => {
      if (e.key === "Escape") { picker.open = false; picker.querySelector("summary").focus(); }
      if (e.target === filter && e.key === "Enter") results.querySelector("a")?.click();
    };
    document.addEventListener("pointerdown", e => { if (!picker.contains(e.target)) picker.open = false; });
    document.querySelector(".schema-browser").addEventListener("click", e => {
      const href = e.target.closest("a")?.getAttribute("href");
      if (e.defaultPrevented || !targets.has(href) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (href !== location.hash) history.pushState(null, "", href);
      const move = !map.contains(e.target) || zoom < .5;
      picker.open = false;
      select(href, move);
      targets.get(href).link.focus({preventScroll: true});
    });
    window.addEventListener("hashchange", () => select(location.hash, true));
    status.textContent = tables.length + " tables · " + relationships.length + " foreign keys";
    select(location.hash, true);
  }

  // Touch devices pan natively. On a mouse, distinguish a drag from a card click.
  let drag, suppressClick = false;
  viewport.addEventListener("dragstart", e => e.preventDefault());
  viewport.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    suppressClick = false;
    drag = {x: e.clientX, y: e.clientY, left: viewport.scrollLeft, top: viewport.scrollTop};
  });
  viewport.addEventListener("pointermove", e => {
    if (!drag || !(e.buttons & 1)) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!suppressClick && Math.hypot(dx, dy) < 5) return;
    suppressClick = true;
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add("dragging");
    viewport.scrollTo(drag.left - dx, drag.top - dy);
  });
  function endDrag() { drag = null; viewport.classList.remove("dragging"); }
  window.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("click", e => {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);
  fetch("/assets/erd-schema.json").then(response => {
    if (!response.ok) throw new Error("Schema unavailable");
    return response.json();
  }).then(build).catch(() => { status.textContent = "The schema could not be loaded. Reload to try again."; });
})();
