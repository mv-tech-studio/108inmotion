// Adapted from ai-snippets/buildings.html.
export function createArchitectScene(root) {
  const id = (name) => root.querySelector(`#arch-${name}`);
  for (const name of ["ground", "plan", "building"]) id(name).replaceChildren();
  const ns = "http://www.w3.org/2000/svg";
  const gold = "#c9a55a";
  const mix = (a, b, t) => a + (b - a) * t;

  function smooth(value) {
    const x = Math.max(0, Math.min(1, value));
    return x * x * (3 - 2 * x);
  }

  const phase = (t, a, b) => smooth((t - a) / (b - a));

  // Fixed isometric projection. Increasing z raises each vertex.
  const project = ([x, y, z = 0]) => [
    340 + 1.24 * (x - y),
    184 + 0.57 * (x + y) - z,
  ];

  function element(tag, parent, attrs) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs))
      node.setAttribute(key, value);
    parent.append(node);
    return node;
  }

  const polygon = (group, attrs) => element("polygon", group, attrs);
  const setPoints = (shape, vertices) =>
    shape.setAttribute(
      "points",
      vertices.map((v) => project(v).join(",")).join(" "),
    );

  const outline = [
    [0, 0],
    [230, 0],
    [230, 178],
    [179, 178],
    [179, 51],
    [51, 51],
    [51, 178],
    [0, 178],
    [0, 0],
  ];
  const court = [
    [51, 51],
    [179, 51],
    [179, 178],
    [51, 178],
    [51, 51],
  ];
  const pad = polygon(id("ground"), { fill: "#111827", stroke: "#31343b" });
  setPoints(pad, [
    [-15, -15],
    [245, -15],
    [245, 193],
    [-15, 193],
  ]);
  const beam = polygon(id("ground"), { fill: "url(#sunlight)", opacity: 0 });

  const paths = [outline, court].map((vertices, i) => {
    const points = vertices.map(project);
    const line = element("path", id("plan"), {
      d: points.map(([x, y], j) => `${j ? "L" : "M"}${x},${y}`).join(" "),
      fill: "none",
      stroke: i ? "#9c7a35" : gold,
      "stroke-width": i ? 1.2 : 2,
      "stroke-linejoin": "round",
      pathLength: 1,
      "stroke-dasharray": 1,
    });
    line.setAttribute("stroke-dashoffset", 1);
    return line;
  });

  function wing(x0, y0, x1, y1, height, start, end) {
    const group = element("g", id("building"), { opacity: 0 });
    const face = (fill) =>
      polygon(group, {
        fill,
        stroke: "#9c7a35",
        "stroke-width": 1.15,
        "stroke-linejoin": "round",
      });
    const side = face("#202938");
    const front = face("#161d2b");
    const roof = face("#343132");
    const glazing = element("g", group, { opacity: 0 });
    const windows = [];

    // Put windows on the longer visible face of each wing.
    const alongX = x1 - x0 >= y1 - y0;
    const low = alongX ? x0 : y0;
    const high = alongX ? x1 : y1;
    const count = Math.max(2, Math.floor((high - low) / 37));
    const spacing = (high - low - 14) / count;

    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < count; i++) {
        const a = low + 7 + i * spacing + spacing * 0.18;
        const b = a + spacing * 0.55;
        windows.push({
          a,
          b,
          row,
          shape: polygon(glazing, { fill: row ? "#7c6742" : "#544a38" }),
        });
      }
    }
    return {
      x0,
      y0,
      x1,
      y1,
      height,
      start,
      end,
      group,
      side,
      front,
      roof,
      glazing,
      windows,
      alongX,
    };
  }

  // Draw from back to front so the finished wings overlap correctly.
  const wings = [
    wing(0, 0, 230, 51, 90, 2.4, 4.2),
    wing(0, 51, 51, 178, 67, 2.9, 4.75),
    wing(179, 51, 230, 178, 76, 3.45, 5.55),
  ];

  function drawWing(w, t) {
    const { x0, y0, x1, y1 } = w;
    const z = w.height * phase(t, w.start, w.end);
    w.group.setAttribute("opacity", phase(t, w.start, w.start + 0.2));
    setPoints(w.side, [
      [x1, y0],
      [x1, y1],
      [x1, y1, z],
      [x1, y0, z],
    ]);
    setPoints(w.front, [
      [x0, y1],
      [x1, y1],
      [x1, y1, z],
      [x0, y1, z],
    ]);
    setPoints(w.roof, [
      [x0, y0, z],
      [x1, y0, z],
      [x1, y1, z],
      [x0, y1, z],
    ]);

    for (const { a, b, row, shape } of w.windows) {
      const bottom = z * (0.19 + row * 0.36);
      const top = bottom + z * 0.21;
      const vertex = (v, h) => (w.alongX ? [v, y1, h] : [x1, v, h]);
      setPoints(shape, [
        vertex(a, bottom),
        vertex(b, bottom),
        vertex(b, top),
        vertex(a, top),
      ]);
    }
    w.glazing.setAttribute("opacity", phase(t, w.end - 0.2, w.end + 0.38));
  }

  function render(t) {
    const arrival = phase(t, 0.12, 0.72);
    const [originX, originY] = project([0, 0]);
    const point = id("point");

    if (t < 0.72) {
      point.setAttribute("cx", mix(404.675, originX, arrival));
      point.setAttribute("cy", mix(302, originY, arrival));
    } else {
      const length = paths[0].getTotalLength();
      const next = paths[0].getPointAtLength(length * phase(t, 0.72, 2.3));
      point.setAttribute("cx", next.x);
      point.setAttribute("cy", next.y);
    }
    point.setAttribute("opacity", 1 - phase(t, 2.24, 2.58));
    pad.setAttribute("opacity", phase(t, 0.65, 1.4));
    paths[0].setAttribute("stroke-dashoffset", 1 - phase(t, 0.72, 2.3));
    paths[1].setAttribute("stroke-dashoffset", 1 - phase(t, 1.37, 2.4));
    wings.forEach((w) => drawWing(w, t));

    const sweep = phase(t, 5.7, 7.4);
    setPoints(beam, [
      [174, 166],
      [174, 143],
      [mix(172, 57, sweep), 70],
      [mix(172, 57, sweep), 97],
    ]);
    beam.setAttribute("opacity", phase(t, 5.7, 6.4));
  }

  const svg = root.querySelector("svg");
  // Camera focus adapted from ai-snippets/zoom-effect.html.
  const buildingLayer = document.createElementNS(ns, "g");
  for (const name of ["ground", "plan", "building", "point"])
    buildingLayer.append(id(name));
  svg.append(buildingLayer);
  return (time) => {
    render(Math.min(time, 8));
    const progress = phase(time, 8, 10);
    const windowCenter = { x: 470, y: 275 };
    const zoom = mix(1, 1.35, progress);
    const aimX = mix(windowCenter.x, 340, progress);
    const aimY = mix(windowCenter.y, 260, progress);
    buildingLayer.setAttribute(
      "transform",
      `translate(${aimX} ${aimY}) scale(${zoom}) translate(${-windowCenter.x} ${-windowCenter.y})`,
    );
  };
}

// Adapted from ai-snippets/abstract-physics.html.
export function createEducatorScene(root) {
  const byId = (id) => root.querySelector(`#edu-${id}`);
  const shell = byId("shell");
  const contour = byId("contour");
  const filament = byId("filament");
  const puck = byId("puck");
  const force = byId("force");
  const samples = [0, 1, 2].map((i) => byId(`sample${i}`));

  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (x) => {
    const t = Math.max(0, Math.min(1, x));
    return t * t * (3 - 2 * t);
  };
  const phase = (t, start, end) => ease((t - start) / (end - start));

  // Both paths have the same six anchors. Their interpolation makes
  // the filament visibly become the track.
  const wire = [
    [306, 332],
    [286, 237],
    [311, 258],
    [340, 218],
    [365, 256],
    [374, 332],
  ];
  const track = [
    [104, 315],
    [195, 315],
    [285, 315],
    [375, 315],
    [465, 315],
    [556, 315],
  ];

  const pushStart = 3.5;
  const pushEnd = 4.2;
  const coastEnd = 6.3;
  const startX = 156;
  const acceleration = 145;
  const pushDuration = pushEnd - pushStart;
  const speed = acceleration * pushDuration;
  const pushEndX = startX + 0.5 * acceleration * pushDuration ** 2;
  const puckY = 302;

  function motionX(t) {
    const dt = Math.max(0, Math.min(t, coastEnd) - pushStart);
    return dt <= pushDuration
      ? startX + 0.5 * acceleration * dt ** 2
      : pushEndX + speed * (dt - pushDuration);
  }

  function render(t) {
    const morph = phase(t, 1.5, 3.5);
    const unwind = phase(t, 6.55, 7.82);
    const pointX = motionX(coastEnd);
    const shellFade = 1 - phase(t, 1.7, 3.25);

    shell.setAttribute("opacity", phase(t, 0.18, 0.56) * shellFade);
    shell.setAttribute(
      "transform",
      `translate(${31 * morph} ${-12 * morph}) rotate(${8 * morph} 340 245)`,
    );
    contour.setAttribute("stroke-dashoffset", 1 - phase(t, 0.23, 1.35));

    const points = wire.map(([x, y], i) => [
      mix(mix(x, track[i][0], morph), pointX, unwind),
      mix(mix(y, track[i][1], morph), puckY, unwind),
    ]);
    filament.setAttribute(
      "d",
      points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" "),
    );
    filament.setAttribute(
      "opacity",
      phase(t, 0.85, 1.5) * (1 - phase(t, 7.55, 7.82)),
    );

    const x = t < pushStart ? mix(340, startX, morph) : motionX(t);
    const y = mix(226, puckY, morph);
    puck.setAttribute("cx", x);
    puck.setAttribute("cy", y);
    puck.setAttribute("r", mix(mix(4, 12, morph), 4, unwind));
    puck.setAttribute("opacity", phase(t, 0, 0.35));

    // Remove the force arrow at the exact instant the push ends.
    force.setAttribute(
      "opacity",
      t < pushEnd ? phase(t, pushStart, pushStart + 0.13) : 0,
    );
    force.setAttribute("transform", `translate(${x},${y})`);

    // Equal time intervals during the coast yield equal spacing.
    samples.forEach((sample, i) => {
      const sampleTime = pushEnd + 0.45 * (i + 1);
      const fadeStart = 6.3 + i * 0.09;
      sample.setAttribute(
        "transform",
        `translate(${motionX(sampleTime)},${puckY})`,
      );
      sample.setAttribute(
        "opacity",
        0.45 *
          phase(t, sampleTime, sampleTime + 0.19) *
          (1 - phase(t, fadeStart, fadeStart + 0.25)),
      );
    });
  }

  return render;
}
