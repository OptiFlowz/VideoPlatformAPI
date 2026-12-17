(() => {
  const browser = document.querySelector(".schema-browser");
  const fullscreen = document.querySelector("#fullscreen-toggle");
  const viewport = document.querySelector(".map-viewport");
  const inspection = document.querySelector("#inspection");
  const picker = document.querySelector("#table-picker");
  const filter = document.querySelector("#table-filter");
  const results = document.querySelector("#table-results");
  const status = document.querySelector("#schema-count");
  const header = 42, row = 25, gap = 92, margin = 28;

  function updateFullscreen(expanded) {
    browser.classList.toggle("is-expanded", expanded);
    fullscreen.title = expanded ? "Exit fullscreen" : "Enter fullscreen";
    fullscreen.setAttribute("aria-label", fullscreen.title);
    fullscreen.focus({preventScroll: true});
  }

  function openViewportDialog() {
    const pageY = window.scrollY;
    const dialog = document.createElement("dialog");
    dialog.className = "diagram-dialog";
    dialog.setAttribute("aria-label", "Database diagram");
    browser.before(dialog);
    dialog.append(browser);
    dialog.addEventListener("close", () => {
      dialog.replaceWith(browser);
      updateFullscreen(false);
      window.scrollTo({top: pageY, behavior: "instant"});
    }, {once: true});
    dialog.showModal();
    updateFullscreen(true);
  }

  browser.addEventListener("fullscreenchange", () => {
    updateFullscreen(document.fullscreenElement === browser);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !event.defaultPrevented && document.fullscreenElement === browser) {
      document.exitFullscreen();
    }
  });
  fullscreen.addEventListener("click", async () => {
    const dialog = browser.closest(".diagram-dialog");
    if (dialog) return dialog.close();
    if (document.fullscreenElement === browser) return document.exitFullscreen();
    if (document.fullscreenEnabled && browser.requestFullscreen) {
      try {
        await browser.requestFullscreen();
        return;
      } catch {
        // Embedding policies may reject an otherwise supported fullscreen request.
      }
    }
    openViewportDialog();
  });
  // Each column stacks independently. @ entries are shortcuts to keys owned by another area.
  const areas = [
    {name: "Accounts & access", color: "#80baff", columns: [
      ["users", "permissions"],
      ["user_roles", "auth_identities", "password_resets", "role_permissions"],
      ["roles", "pgmigrations"]
    ]},
    {name: "Playlists & collections", color: "#c3a2ff", columns: [
      ["collections", "playlist_views", "playlist_saves"],
      ["collection_playlists", "@users", "playlists"],
      ["playlist_items", "@videos"]
    ]},
    {name: "Video indexing", color: "#5dd4c5", columns: [
      ["video_indexing_jobs"], ["video_indexing_sources", "@videos"], ["video_documents_pg"]
    ]},
    {name: "Videos & live streams", color: "#61ccf3", columns: [
      ["categories", "people", "live_streams"],
      ["video_categories", "video_chairs", "videos"],
      ["@roles", "video_allowed_roles", "@users"]
    ]},
    {name: "Playback & comments", color: "#f3b977", columns: [
      ["video_views", "watch_progress", "notes"],
      ["@videos", "@users", "comment_reactions"],
      ["video_comments", "video_reactions"]
    ]},
    {name: "Posts & polls", color: "#fa99b0", columns: [
      ["post_comment_reactions", "post_reactions", "poll_votes", "questioner_answers"],
      ["post_comments", "@users", "poll_options", "questioner_options"],
      ["posts", "post_blocks"]
    ]},
    {name: "Questions & categories", color: "#81d2a0", columns: [
      ["question_categories", "question_options"],
      ["@users", "questions", "question_matching_options"],
      ["question_matching_items"]
    ]},
    {name: "Quizzes & attempts", color: "#ac9bff", columns: [
      ["@question_categories", "quiz_sources", "quiz_questions", "quiz_requirements", "@videos"],
      ["@questions", "quizzes", "@certificate_templates"],
      ["@users", "quiz_attempts", "quiz_attempt_questions", "quiz_attempt_answers"]
    ]},
    {name: "Certificates", color: "#f5c977", columns: [
      ["certificate_templates", "certificate_number_counters"],
      ["certificates", "@users"],
      ["@quizzes", "@quiz_attempts"]
    ]}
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
    const byName = new Map(tables.map(t => [t.name, t]));
    const positions = new Map(), targets = new Map(), edges = [];
    const placed = new Set(areas.flatMap(area => area.columns.flat()));
    const extras = tables.filter(t => !placed.has(t.name));
    if (extras.length) {
      const columns = [[], [], []];
      extras.forEach((t, i) => columns[i % columns.length].push(t.name));
      areas.push({name: "Other tables", color: "#98aec8", columns});
    }

    const tableHeight = t => header + row * t.columns.length;
    function measure(t) {
      return Math.ceil(Math.max(292, 55 + t.name.length * 9.2, ...t.columns.map(c =>
        68 + 7.4 * c.name.length + 6.8 * shortType(c.type).length)));
    }

    // Keep a single full table per entity. Only the referenced fields are repeated locally.
    const shortcuts = [];
    const panels = svg("g", {class: "map-areas"}, map);
    const wires = svg("g", {"aria-hidden": "true"}, map);
    let width = 0, height = 0;
    const sectionRows = [];
    for (const [i, area] of areas.entries()) {
      const members = area.columns.flat().filter(name => byName.has(name));
      const keys = relationships.filter(k => members.includes(k.source));
      const external = new Set(keys.map(k => k.target).filter(name => !members.includes(name)));
      for (const name of external) {
        if (!area.columns.flat().includes("@" + name)) area.columns[1].push("@" + name);
      }
      area.nodes = new Map();
      area.width = margin;
      area.height = 0;
      for (const [col, names] of area.columns.entries()) {
        const entries = names.filter(name => name.startsWith("@") ? external.has(name.slice(1)) : byName.has(name));
        if (!entries.length) continue;
        const colWidth = Math.max(...entries.map(name => measure(byName.get(name.replace(/^@/, "")))));
        let y = 84;
        for (const entry of entries) {
          const shortcut = entry.startsWith("@");
          const name = shortcut ? entry.slice(1) : entry;
          const table = byName.get(name);
          const node = {table, x: area.width, y, col, width: colWidth, area};
          if (shortcut) {
            const fields = new Set(keys.filter(k => k.target === name).flatMap(k => k.targetColumns));
            node.table = {...table, columns: table.columns.filter(c => fields.has(c.name))};
            shortcuts.push(node);
          } else {
            positions.set(name, node);
          }
          area.nodes.set(name, node);
          y += tableHeight(node.table) + 40;
        }
        area.height = Math.max(area.height, y);
        area.width += colWidth + gap;
      }
      area.width += margin - gap;
      const band = Math.floor(i / 3);
      (sectionRows[band] ??= []).push(area);
    }
    const columnWidths = [0, 1, 2].map(i => Math.max(0, ...sectionRows.map(group => group[i]?.width || 0)));
    for (const group of sectionRows) {
      let x = margin;
      const bandHeight = Math.max(...group.map(area => area.height));
      for (const [i, area] of group.entries()) {
        area.top = height + margin;
        area.left = x;
        for (const node of area.nodes.values()) {
          node.x += x;
          node.y += area.top;
        }
        const panel = svg("g", {transform: 'translate(' + x + ' ' + area.top + ')'}, panels);
        svg("rect", {width: columnWidths[i], height: bandHeight, rx: 16, class: "area-frame"}, panel);
        svg("rect", {x: margin, y: 23, width: 4, height: 21, rx: 2, fill: area.color}, panel);
        svg("text", {x: margin + 15, y: 40, class: "area-label"}, panel, area.name);
        x += columnWidths[i] + margin;
      }
      width = Math.max(width, x);
      height += bandHeight + margin;
    }
    height += margin;
    map.setAttribute("viewBox", [0, 0, width, height].join(" "));

    const fieldY = (p, field) => p.y + header + (p.table.columns.findIndex(c => c.name === field) + .5) * row;
    // Neighbours connect across their shared gutter. Longer paths use the clear strip below the area name.
    function connector(a, b, y1, y2, lane) {
      const sameColumn = a.col === b.col;
      const dir = sameColumn ? (a.col === 0 ? 1 : -1) : Math.sign(b.col - a.col);
      const start = dir > 0 ? a.x + a.width : a.x;
      const end = sameColumn ? start : dir > 0 ? b.x : b.x + b.width;
      const offset = dir * (18 + lane * 7);
      if (sameColumn) {
        const side = start + offset;
        const turn = Math.sign(y2 - y1) * Math.min(9, Math.abs(y2 - y1) / 2);
        return `M${start} ${y1} H${side - dir * 9} Q${side} ${y1} ${side} ${y1 + turn} V${y2 - turn} Q${side} ${y2} ${side - dir * 9} ${y2} H${end}`;
      }
      if (Math.abs(a.col - b.col) === 1) {
        const middle = (start + end) / 2 + (lane - 2) * 8;
        const bend = Math.min(12, Math.abs(y2 - y1) / 2) * Math.sign(y2 - y1);
        return `M${start} ${y1} H${middle - dir * 12} Q${middle} ${y1} ${middle} ${y1 + bend} V${y2 - bend} Q${middle} ${y2} ${middle + dir * 12} ${y2} H${end}`;
      }
      return `M${start} ${y1} H${start + offset} V${a.area.top + 54 + lane * 5} H${end - offset} V${y2} H${end}`;
    }
    for (const fk of relationships) {
      const a = positions.get(fk.source), b = a.area.nodes.get(fk.target);
      fk.sourceColumns.forEach((from, j) => {
        const to = fk.targetColumns[j];
        // Separate outgoing and incoming ports even when the rows align.
        const y1 = fieldY(a, from) + 3, y2 = fieldY(b, to) - 3;
        const gutter = Math.min(a.x, b.x);
        const lanes = edges.filter(e => e.gutter === gutter && e.low < Math.max(y1,y2) && e.high > Math.min(y1,y2));
        const lane = [2, 1, 3, 0, 4].find(n => !lanes.some(e => e.lane === n)) ?? 2;
        const d = connector(a, b, y1, y2, lane);
        const path = svg("path", {d, class: "fk-wire", "marker-end": "url(#fk)"}, wires);
        edges.push({fk, from, to, path, gutter, lane, low: Math.min(y1, y2), high: Math.max(y1, y2)});
      });
    }

    function addTarget(group, t, column) {
      const href = hash(t.name, column?.name);
      const link = svg("a", {href, "aria-label": column ? t.name + "." + column.name : t.name}, group);
      if (!group.classList.contains("shortcut")) targets.set(href, {link, group, table: t, column});
      return link;
    }
    for (const node of [...positions.values(), ...shortcuts]) {
      const {table: t, x, y, width: tableWidth} = node;
      const shortcut = positions.get(t.name) !== node;
      const group = svg("g", {class: "entity-node", transform: 'translate(' + x + ' ' + y + ')'}, map);
      node.group = group;
      group.classList.toggle("shortcut", shortcut);
      const color = positions.get(t.name).area.color;
      group.style.setProperty("--area-color", color);
      const h = tableHeight(t);
      svg("rect", {class: "node-surface", width: tableWidth, height: h, rx: 8}, group);
      const top = addTarget(group, t);
      svg("path", {class: "node-heading", d: 'M1 9 Q1 1 9 1 H' + (tableWidth-9) + ' Q' + (tableWidth-1) + ' 1 ' + (tableWidth-1) + ' 9 V41 H1Z'}, top);
      svg("use", {href: "#icon-database", x: 12, y: 12, width: 16, height: 16, stroke: color, fill: "none", "stroke-width": 1.7}, top);
      svg("text", {class: "node-title", x: 36, y: 26}, top, t.name);
      if (shortcut) {
        svg("title", {}, top, "Go to " + t.name + " in " + positions.get(t.name).area.name);
        svg("path", {d: "M0 12 12 0 M3 0H12V9", transform: "translate(" + (tableWidth - 27) + " 15)", stroke: color, fill: "none", "stroke-width": 1.8, "stroke-linecap": "round"}, top);
      }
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

    // A local key shortcut only previews the edges that actually end here.
    for (const edge of edges) {
      const source = positions.get(edge.fk.source);
      const destination = source.area.nodes.get(edge.fk.target);
      edge.start = targets.get(hash(edge.fk.source, edge.from)).link;
      edge.end = destination.group.querySelector('[href="' + hash(edge.fk.target, edge.to) + '"]');
    }
    function trace(link) {
      let tracing = false;
      for (const edge of edges) {
        const match = edge.start === link || edge.end === link;
        edge.path.classList.toggle("traced", match);
        if (match) {
          tracing = true;
          wires.append(edge.path);
        }
      }
      map.classList.toggle("tracing", tracing);
    }
    map.addEventListener("pointerover", event => {
      if (event.pointerType === "mouse" && !event.buttons) trace(event.target.closest("a"));
    });
    map.addEventListener("pointerleave", () => trace(null));
    map.addEventListener("pointerdown", () => trace(null));

    // At overview scale the area names are the navigation targets.
    const overview = svg("g", {class: "area-overview"}, map);
    for (const area of areas) {
      if (!area.nodes.size) continue;
      const button = svg("g", {role: "button", tabindex: 0, "aria-label": area.name}, overview);
      svg("rect", {x: area.left, y: area.top, width: area.width, height: area.height, rx: 24}, button);
      const words = area.name.split(" & ");
      const label = svg("text", {fill: area.color}, button);
      words.forEach((word, index) => {
        svg("tspan", {x: area.left + 50, y: area.top + 130 + index * 116}, label, (index ? "& " : "") + word);
      });
      const open = () => {
        showArea(area);
        viewport.focus({preventScroll: true});
      };
      button.addEventListener("click", open);
      button.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    }
    let zoom = 1;
    let fitToScreen = false;
    function setZoom(value, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
      fitToScreen = false;
      const fit = Math.min(viewport.clientWidth / width, viewport.clientHeight / height);
      const next = Math.min(2, Math.max(Math.min(.1, fit), value));
      const cx = (viewport.scrollLeft + x - Math.max(0, (viewport.clientWidth - width * zoom) / 2)) / zoom;
      const cy = (viewport.scrollTop + y - Math.max(0, (viewport.clientHeight - height * zoom) / 2)) / zoom;
      zoom = next;
      map.classList.toggle("overview", zoom < .32);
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
    function fitDiagram() {
      setZoom(Math.min(viewport.clientWidth / width, viewport.clientHeight / height));
      fitToScreen = true;
    }
    document.querySelector("#zoom-fit").onclick = fitDiagram;
    new ResizeObserver(() => {
      if (fitToScreen && viewport.clientWidth && viewport.clientHeight) fitDiagram();
    }).observe(viewport);
    function showArea(area) {
      const scale = viewport.clientWidth / (area.width + 2 * margin);
      const first = area.nodes.values().next().value;
      setZoom(scale >= .69 ? Math.min(1, scale) : Math.min(.95, viewport.clientWidth / (first.width + 2 * margin)), 0, 0);
      viewport.scrollTo((area.left - margin) * zoom, (area.top - margin) * zoom);
    }
    showArea(areas.find(area => area.nodes.size));

    function reveal(target) {
      const p = positions.get(target.table.name);
      if (zoom < .7) setZoom(Math.min(.95, viewport.clientWidth / (p.width + 2 * margin)), 0, 0);
      const y = target.column ? fieldY(p, target.column.name) * zoom - viewport.clientHeight/2 : p.y * zoom - 20;
      viewport.scrollTo((p.x + p.width/2) * zoom - viewport.clientWidth/2, y);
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
      for (const node of map.querySelectorAll(".selected, .related, .linked")) {
        node.classList.remove("selected", "related", "linked");
      }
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
          for (const link of [edge.start, edge.end]) {
            link.parentNode.classList.add("related");
            link.classList.add("linked");
          }
          targets.get(hash(edge.fk.target, edge.to)).link.classList.add("linked");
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
      // Opening the inspector can shrink the map around the clicked row.
      if (!move && browser.classList.contains("is-expanded")) {
        const bounds = viewport.getBoundingClientRect();
        const selected = target.link.getBoundingClientRect();
        move = selected.right > bounds.right || selected.bottom > bounds.bottom;
      }
      if (move) reveal(target);
    }

    function list() {
      const q = filter.value.trim().toLowerCase();
      results.replaceChildren();
      for (const area of areas) {
        if (!area.nodes.size || !area.name.toLowerCase().includes(q)) continue;
        const button = html("button", results, area.name);
        button.style.setProperty("--area-color", area.color);
        button.onclick = () => {
          picker.open = false;
          showArea(area);
          viewport.focus({preventScroll: true});
        };
      }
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
    picker.ontoggle = () => {
      if (!picker.open) {
        filter.value = "";
        return;
      }
      list();
      filter.focus({preventScroll: true});
    };
    picker.onkeydown = e => {
      if (e.key === "Escape") { picker.open = false; picker.querySelector("summary").focus(); }
      if (e.target === filter && e.key === "Enter") (results.querySelector("a") || results.querySelector("button"))?.click();
    };
    document.addEventListener("pointerdown", e => { if (!picker.contains(e.target)) picker.open = false; });
    browser.addEventListener("click", e => {
      const href = e.target.closest("a")?.getAttribute("href");
      if (e.defaultPrevented || !targets.has(href) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (href !== location.hash) history.pushState(null, "", href);
      const move = !map.contains(e.target) || !!e.target.closest(".shortcut") || zoom < .5;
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
