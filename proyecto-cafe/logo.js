/* El logo, redibujado, para poder pintarlo en la taza y en el paquete. A es el color principal, B lo calado, C un tono intermedio. */
window.dibujarLogo = (x, L, colores, cx, cy, ancho) => {
  const [vx, vy, vw, vh] = L.vb, k = ancho / vw; x.save(); x.translate(cx, cy); x.scale(k, k); x.translate(-vx - vw / 2, -vy - vh / 2);
  for (const [c, d, w] of L.capas) { const col = colores['ABC'.indexOf(c)], p = new Path2D(d); if (!col) continue; if (w) { x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(p); } else { x.fillStyle = col; x.fill(p); } } x.restore();
};
window.LOGO = {"marca":{"vb":[180,826,404,442],"capas":[["A","M237 838H312V872A148 148 0 1 1 312 1104V1256H237ZM380 912A76 76 0 1 0 380 1064A76 76 0 1 0 380 912Z"]]}};
