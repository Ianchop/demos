/* El logo, redibujado, para poder pintarlo en la taza y en el paquete. A es el color principal, B lo calado, C un tono intermedio. */
window.dibujarLogo = (x, L, colores, cx, cy, ancho) => {
  const [vx, vy, vw, vh] = L.vb, k = ancho / vw; x.save(); x.translate(cx, cy); x.scale(k, k); x.translate(-vx - vw / 2, -vy - vh / 2);
  for (const [c, d, w] of L.capas) { const col = colores['ABC'.indexOf(c)], p = new Path2D(d); if (!col) continue; if (w) { x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(p); } else { x.fillStyle = col; x.fill(p); } } x.restore();
};
window.LOGO = {"marca":{"vb":[700,236,306,330],"capas":[["A","M738 313L890 250L966 336L973 560H735Z"],["C","M890 250L966 336L931 346Z"],["B","M785 415H813V560H785Z"],["B","M787 388a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM837 452a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM755 505a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM883 420a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM933 470a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM891 512a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM837 300a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM907 392a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM945 520a5 5 0 1 0 10 0a5 5 0 1 0 -10 0ZM775 352a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z"]]}};
