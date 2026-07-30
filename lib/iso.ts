// Utilidades de proyección isométrica + geometría de bocetos 3D (wireframe).

export type P3 = [number, number, number];
export interface Seg {
  stage: number; // etapa de dibujado (0 = primero)
  pts: P3[]; // polilínea en 3D
}

const A = Math.PI / 6; // 30°
const C = Math.cos(A);
const S = Math.sin(A);

/* Proyección isométrica de un punto 3D a 2D (sin escala/offset). */
export function isoRaw([x, y, z]: P3): [number, number] {
  return [(x - z) * C, (x + z) * S - y];
}

/* Aristas de una caja (prisma rectangular) como polilíneas. */
export function box(
  x0: number, y0: number, z0: number,
  x1: number, y1: number, z1: number
): P3[][] {
  return [
    [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y0, z0]],
    [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [x0, y1, z0]],
    [[x0, y0, z0], [x0, y1, z0]],
    [[x1, y0, z0], [x1, y1, z0]],
    [[x1, y0, z1], [x1, y1, z1]],
    [[x0, y0, z1], [x0, y1, z1]],
  ];
}

/* ══════════════════════════════════════════════════════
   EDIFICIO arquitectónico detallado (para /proyectos)
   Estructura → pisos (losa con espesor, vigas, ventanas con marco)
   → cubierta + escalera + entrada. Se revela por etapas.
   ══════════════════════════════════════════════════════ */
export function buildingSegments(): Seg[] {
  const out: Seg[] = [];
  const W = 176, D = 116, F = 5, h = 46, t = 6;
  const colX = [0, 44, 88, 132, 176];
  const colZ = [0, 58, 116];

  const rectY = (y: number): P3[] => [[0, y, 0], [W, y, 0], [W, y, D], [0, y, D], [0, y, 0]];
  const faceZ = (x0: number, y0: number, x1: number, y1: number, z: number): P3[] =>
    [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]];
  const faceX = (x: number, y0: number, z0: number, y1: number, z1: number): P3[] =>
    [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1], [x, y0, z0]];

  // Etapa 0 — estructura: columnas (rejilla) + losa base
  colX.forEach((x) => colZ.forEach((z) => out.push({ stage: 0, pts: [[x, 0, z], [x, F * h, z]] })));
  out.push({ stage: 0, pts: rectY(0) });

  // Etapas 1..F — pisos
  for (let f = 0; f < F; f++) {
    const yb = (f + 1) * h, yl = f * h, st = f + 1;
    // losa con espesor
    out.push({ stage: st, pts: rectY(yb) });
    out.push({ stage: st, pts: rectY(yb - t) });
    ([[0, 0], [W, 0], [W, D], [0, D]] as [number, number][]).forEach(([x, z]) =>
      out.push({ stage: st, pts: [[x, yb - t, z], [x, yb, z]] })
    );
    // vigas bajo la losa (longitudinales)
    for (let k = 1; k < 9; k++) { const x = (k * W) / 9; out.push({ stage: st, pts: [[x, yb - t, 0], [x, yb - t, D]] }); }
    // vigas transversales
    for (let k = 1; k < 4; k++) { const z = (k * D) / 4; out.push({ stage: st, pts: [[0, yb - t, z], [W, yb - t, z]] }); }
    // ventanas con marco doble + cruceta — fachada frontal (z=0)
    for (let b = 0; b < 4; b++) {
      const x0 = colX[b] + 10, x1 = colX[b + 1] - 10, wy0 = yl + 12, wy1 = yb - 14;
      out.push({ stage: st, pts: faceZ(x0, wy0, x1, wy1, 0) });
      out.push({ stage: st, pts: faceZ(x0 + 3, wy0 + 3, x1 - 3, wy1 - 3, 0) });
      const mx = (x0 + x1) / 2, my = (wy0 + wy1) / 2;
      out.push({ stage: st, pts: [[mx, wy0, 0], [mx, wy1, 0]] });
      out.push({ stage: st, pts: [[x0, my, 0], [x1, my, 0]] });
    }
    // ventanas — cara derecha (x=W)
    for (let b = 0; b < 2; b++) {
      const z0 = colZ[b] + 10, z1 = colZ[b + 1] - 10, wy0 = yl + 12, wy1 = yb - 14;
      out.push({ stage: st, pts: faceX(W, wy0, z0, wy1, z1) });
      out.push({ stage: st, pts: faceX(W, wy0 + 3, z0 + 3, wy1 - 3, z1 - 3) });
      const mz = (z0 + z1) / 2;
      out.push({ stage: st, pts: [[W, wy0, mz], [W, wy1, mz]] });
    }
  }

  // Etapa F+1 — cubierta: vigas + parapeto
  const ry = F * h;
  for (let k = 0; k <= 11; k++) { const x = (k * W) / 11; out.push({ stage: F + 1, pts: [[x, ry + 2, 0], [x, ry + 2, D]] }); }
  out.push({ stage: F + 1, pts: rectY(ry + 9) });
  ([[0, 0], [W, 0], [W, D], [0, D]] as [number, number][]).forEach(([x, z]) =>
    out.push({ stage: F + 1, pts: [[x, ry, z], [x, ry + 9, z]] })
  );

  // Etapa F+1 — escalera con baranda (esquina)
  const steps = 8, run = 9, rise = h / steps, sx = 14, sz = 16;
  const stair: P3[] = [[sx, 0, sz]];
  for (let i = 0; i < steps; i++) {
    stair.push([sx + i * run, (i + 1) * rise, sz]);
    stair.push([sx + (i + 1) * run, (i + 1) * rise, sz]);
  }
  out.push({ stage: F + 1, pts: stair });
  out.push({ stage: F + 1, pts: stair.map(([x, y, z]): P3 => [x, y + 15, z]) });

  // Etapa F+1 — marquesina de entrada (frente, planta baja)
  box(colX[1], 12, -20, colX[2], 15, 0).forEach((p) => out.push({ stage: F + 1, pts: p }));

  return out;
}

/* ══════════════════════════════════════════════════════
   INTERIOR / apartamento detallado (para Home)
   Piso → paredes/particiones → vigas techo → muebles por zonas.
   ══════════════════════════════════════════════════════ */
export function interiorSegments(): Seg[] {
  const out: Seg[] = [];
  const W = 300, D = 200, wallH = 66;
  const addBox = (st: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) =>
    box(x0, y0, z0, x1, y1, z1).forEach((pts) => out.push({ stage: st, pts }));
  const wallZ = (st: number, x0: number, x1: number, z: number, hgt = wallH) =>
    out.push({ stage: st, pts: [[x0, 0, z], [x1, 0, z], [x1, hgt, z], [x0, hgt, z], [x0, 0, z]] });
  const wallX = (st: number, x: number, z0: number, z1: number, hgt = wallH) =>
    out.push({ stage: st, pts: [[x, 0, z0], [x, 0, z1], [x, hgt, z1], [x, hgt, z0], [x, 0, z0]] });

  // Etapa 0 — piso + retícula
  out.push({ stage: 0, pts: [[0, 0, 0], [W, 0, 0], [W, 0, D], [0, 0, D], [0, 0, 0]] });
  for (let i = 1; i < 6; i++) out.push({ stage: 0, pts: [[(i * W) / 6, 0, 0], [(i * W) / 6, 0, D]] });
  for (let i = 1; i < 4; i++) out.push({ stage: 0, pts: [[0, 0, (i * D) / 4], [W, 0, (i * D) / 4]] });

  // Etapa 1 — paredes perimetrales + particiones (3-4 ambientes)
  wallZ(1, 0, W, 0);       // fondo
  wallX(1, 0, 0, D);       // izquierda
  wallZ(1, 0, 150, 100);   // partición horizontal (separa dormitorios de social)
  wallX(1, 150, 0, 100);   // partición vertical
  wallX(1, 150, 100, D, 40); // muro bajo cocina/comedor
  // ventanas con cruceta en fondo (z=0)
  ([[35, 95], [175, 235]] as [number, number][]).forEach(([a, b]) => {
    out.push({ stage: 1, pts: [[a, 18, 0], [b, 18, 0], [b, 48, 0], [a, 48, 0], [a, 18, 0]] });
    out.push({ stage: 1, pts: [[(a + b) / 2, 18, 0], [(a + b) / 2, 48, 0]] });
  });
  // puerta (arco de apertura)
  out.push({ stage: 1, pts: [[150, 0, 60], [150, 0, 100], [110, 0, 100]] });

  // Etapa 2 — vigas de techo (dan volumen)
  for (let k = 1; k < 10; k++) out.push({ stage: 2, pts: [[(k * W) / 10, wallH, 0], [(k * W) / 10, wallH, D]] });

  // Etapa 3 — dormitorios
  addBox(3, 16, 0, 16, 92, 30, 108);   // cama principal
  out.push({ stage: 3, pts: [[16, 30, 16], [92, 30, 16]] }); // almohadas
  addBox(3, 96, 0, 16, 118, 26, 46);   // mesa de noche
  addBox(3, 16, 0, 120, 74, 26, 190);  // cama secundaria

  // Etapa 4 — sala + comedor
  addBox(4, 170, 0, 16, 250, 24, 54);  // sofá
  out.push({ stage: 4, pts: [[170, 24, 16], [250, 24, 16]] }); // respaldo
  addBox(4, 190, 0, 70, 230, 20, 110); // mesa de centro
  addBox(4, 250, 0, 120, 292, 22, 184); // comedor
  ([[240, 130], [240, 174], [296, 130], [296, 174], [268, 116]] as [number, number][]).forEach(([cx, cz]) =>
    out.push({ stage: 4, pts: chair(cx, cz) })
  );

  // Etapa 5 — cocina + baño + tapete
  // cocina en L
  out.push({ stage: 5, pts: [[160, 0, 110], [160, 34, 110], [160, 34, 175], [160, 0, 175]] });
  out.push({ stage: 5, pts: [[160, 34, 110], [230, 34, 110]] });
  addBox(5, 160, 0, 110, 175, 34, 175); // mesón
  // baño (inodoro + tina esquemáticos)
  addBox(5, 265, 0, 20, 292, 20, 60);   // tina
  out.push({ stage: 5, pts: [[268, 0, 70], [286, 0, 70], [286, 0, 92], [268, 0, 92], [268, 0, 70]] }); // inodoro
  // tapete sala
  out.push({ stage: 5, pts: [[176, 0.5, 66], [268, 0.5, 66], [268, 0.5, 150], [176, 0.5, 150], [176, 0.5, 66]] });

  return out;

  function chair(cx: number, cz: number): P3[] {
    const r = 9;
    return [
      [cx - r, 0, cz], [cx, 0, cz - r], [cx + r, 0, cz], [cx, 0, cz + r], [cx - r, 0, cz],
    ];
  }
}
