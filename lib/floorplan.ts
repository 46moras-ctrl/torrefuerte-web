// Plano arquitectónico 2D (vista en planta) que se recorre y se dibuja por
// secciones al hacer scroll. SIN muros exteriores (contorno) para que no se
// perciba un "recuadro" alrededor de la página: solo aparecen las habitaciones
// y el mobiliario, habitación por habitación, de arriba hacia abajo.
// Coordenadas: x → derecha, y → abajo.

export type P2 = [number, number];
export interface PSeg {
  stage: number; // etapa de dibujado (0 = primero → arriba)
  pts: P2[];
}

/* Genera el plano repartido en etapas de arriba hacia abajo (habitación por habitación). */
export function apartmentPlan(): PSeg[] {
  const S: PSeg[] = [];
  const add = (stage: number, pts: P2[]) => S.push({ stage, pts });

  const rect = (st: number, x0: number, y0: number, x1: number, y1: number) =>
    add(st, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]);
  const ln = (st: number, x0: number, y0: number, x1: number, y1: number) =>
    add(st, [[x0, y0], [x1, y1]]);
  const arc = (st: number, cx: number, cy: number, r: number, a0: number, a1: number) => {
    const p: P2[] = [];
    const n = 16;
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    add(st, p);
  };
  // Puerta: hoja abierta + arco de barrido
  const door = (st: number, hx: number, hy: number, r: number, a0: number, a1: number) => {
    arc(st, hx, hy, r, a0, a1);
    ln(st, hx, hy, hx + r * Math.cos(a0), hy + r * Math.sin(a0));
  };
  // Cama: colchón + cabecero + almohadas + línea de cobija
  const bed = (st: number, x0: number, y0: number, x1: number, y1: number) => {
    rect(st, x0, y0, x1, y1);
    rect(st, x0, y0 - 6, x1, y0);
    const midp = (x0 + x1) / 2;
    rect(st, x0 + 5, y0 + 4, midp - 3, y0 + 22);
    rect(st, midp + 3, y0 + 4, x1 - 5, y0 + 22);
    ln(st, x0, y0 + 30, x1, y0 + 30);
  };
  // Clóset con línea de puertas corredizas
  const closet = (st: number, x0: number, y0: number, x1: number, y1: number, vertical = true) => {
    rect(st, x0, y0, x1, y1);
    if (vertical) ln(st, (x0 + x1) / 2, y0, (x0 + x1) / 2, y1);
    else ln(st, x0, (y0 + y1) / 2, x1, (y0 + y1) / 2);
  };

  /* ══ Etapa 0 — SALA (arriba-izquierda) ══ */
  ln(0, 170, 0, 170, 90);                                     // partición sala/comedor (parcial)
  rect(0, 24, 60, 52, 165); ln(0, 40, 75, 40, 150);          // sofá vertical (respaldo)
  rect(0, 52, 145, 150, 168); ln(0, 70, 158, 132, 158);      // sofá horizontal
  rect(0, 72, 82, 122, 120);                                  // mesa de centro
  rect(0, 118, 40, 150, 74);                                  // poltrona
  rect(0, 60, 12, 140, 22);                                   // mueble TV / consola

  /* ══ Etapa 1 — COMEDOR (arriba-derecha) ══ */
  rect(1, 215, 45, 300, 120);                                 // mesa comedor
  rect(1, 225, 32, 245, 42); rect(1, 262, 32, 282, 42);       // sillas arriba
  rect(1, 225, 123, 245, 133); rect(1, 262, 123, 282, 133);   // sillas abajo
  rect(1, 201, 60, 211, 80); rect(1, 201, 90, 211, 110);      // sillas izq
  rect(1, 304, 60, 314, 80); rect(1, 304, 90, 314, 110);      // sillas der

  /* ══ Etapa 2 — COCINA con isla (medio-derecha) ══ */
  ln(2, 0, 250, 150, 250); ln(2, 200, 250, 340, 250);         // muro divisor zona social
  ln(2, 175, 250, 175, 380);                                  // muro hall/cocina
  door(2, 175, 250, 38, -Math.PI / 2, 0);                     // paso a cocina
  rect(2, 315, 255, 335, 375);                                // mesón derecho
  rect(2, 180, 255, 335, 270);                                // mesón superior
  rect(2, 190, 257, 216, 268);                                // fregadero
  rect(2, 285, 256, 320, 269);                                // estufa
  ln(2, 294, 258, 294, 267); ln(2, 303, 258, 303, 267); ln(2, 285, 262, 320, 262);
  rect(2, 210, 300, 300, 340);                                // isla
  rect(2, 220, 345, 235, 357); rect(2, 250, 345, 265, 357); rect(2, 280, 345, 295, 357); // bancos

  /* ══ Etapa 3 — BAÑOS + ACCESO (medio-izquierda) ══ */
  ln(3, 90, 250, 90, 380);                                    // muro baños/hall
  ln(3, 0, 315, 90, 315);                                     // baño A / foyer
  ln(3, 0, 380, 140, 380); ln(3, 190, 380, 340, 380);        // muro divisor zona media
  door(3, 150, 250, 38, Math.PI, Math.PI * 1.5);             // paso al hall
  rect(3, 12, 255, 82, 280); ln(3, 16, 259, 78, 276);        // tina
  rect(3, 14, 288, 30, 308); arc(3, 22, 296, 6, 0, Math.PI * 2); // inodoro
  rect(3, 40, 290, 66, 305);                                  // lavamanos
  rect(3, 14, 322, 50, 372); ln(3, 14, 322, 50, 372);        // ducha (desagüe diagonal)
  rect(3, 58, 322, 74, 342); arc(3, 66, 330, 6, 0, Math.PI * 2); // inodoro
  door(3, 0, 350, 42, -Math.PI / 2, 0);                       // puerta principal (acceso)

  /* ══ Etapa 4 — DORMITORIO PRINCIPAL + HOME OFFICE ══ */
  ln(4, 150, 380, 150, 500);                                  // partición office/master
  bed(4, 205, 400, 300, 470);                                 // cama master
  rect(4, 302, 400, 320, 420); rect(4, 302, 450, 320, 470);   // mesas de noche
  closet(4, 160, 383, 300, 398, false);                      // clóset master
  door(4, 190, 380, 40, -Math.PI / 2, 0);                     // puerta master
  rect(4, 18, 402, 112, 424);                                 // escritorio office
  rect(4, 55, 430, 82, 456); arc(4, 68, 443, 12, Math.PI, Math.PI * 2); // silla
  closet(4, 14, 385, 145, 397, false);                       // estante office
  door(4, 140, 380, 40, Math.PI, Math.PI * 1.5);             // puerta office

  /* ══ Etapa 5 — DORMITORIOS INFERIORES ══ */
  ln(5, 0, 500, 70, 500); ln(5, 110, 500, 230, 500); ln(5, 270, 500, 340, 500); // muro divisor
  ln(5, 170, 500, 170, 680);                                  // partición dorm 2 / dorm 3
  bed(5, 22, 545, 112, 632); closet(5, 120, 522, 160, 632);   // dormitorio 2
  bed(5, 205, 545, 298, 632); closet(5, 306, 522, 326, 632);  // dormitorio 3
  door(5, 90, 500, 40, -Math.PI / 2, 0);                      // puerta dorm 2
  door(5, 250, 500, 40, Math.PI, Math.PI * 1.5);             // puerta dorm 3

  return S;
}
