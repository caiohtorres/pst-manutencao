/**
 * Contorno de engrenagem em SVG (viewBox 0 0 100 100), no mesmo formato
 * de dentes da engrenagem 3D do hero.
 */
export function gearPath(teeth = 12, outer = 48, inner = 38, hole = 13) {
  const points: string[] = [];
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    // base do dente, topo (mais estreito) e volta para a base
    const angles = [a, a + step * 0.18, a + step * 0.32, a + step * 0.5];
    const radii = [inner, outer, outer, inner];
    angles.forEach((angle, index) => {
      const x = 50 + Math.cos(angle) * radii[index];
      const y = 50 + Math.sin(angle) * radii[index];
      points.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
    });
  }

  const ring = `M${points[0]} L${points.slice(1).join(" L")} Z`;
  const center = `M${50 + hole} 50 A${hole} ${hole} 0 1 0 ${50 - hole} 50 A${hole} ${hole} 0 1 0 ${50 + hole} 50 Z`;
  return `${ring} ${center}`;
}

/**
 * Perfil de dente igual ao da engrenagem 3D do hero: [raiz, raiz, ponta, ponta] por dente.
 * Com o mesmo "módulo" (raio primitivo / dentes), duas engrenagens encaixam de verdade.
 */
export function gearProfile(
  teeth: number,
  rootRadius: number,
  tipRadius: number,
  holeRadius: number,
  cx = 0,
  cy = 0,
) {
  const count = teeth * 4;
  const radii = [rootRadius, rootRadius, tipRadius, tipRadius];
  const points: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const r = radii[i % 4];
    points.push(`${(cx + Math.cos(angle) * r).toFixed(2)} ${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  const h = holeRadius;
  return (
    `M${points[0]} L${points.slice(1).join(" L")} Z ` +
    `M${cx + h} ${cy} A${h} ${h} 0 1 0 ${cx - h} ${cy} A${h} ${h} 0 1 0 ${cx + h} ${cy} Z`
  );
}

/**
 * Fase inicial (em graus) para que a engrenagem A tenha um VÃO e a B um DENTE
 * no ponto de contato, olhando de A para B no ângulo `towardsDeg`.
 */
export function meshPhases(teethA: number, teethB: number, towardsDeg: number) {
  const stepA = 360 / teethA;
  const stepB = 360 / teethB;
  return {
    a: towardsDeg - 0.125 * stepA, // centro do vão
    b: towardsDeg + 180 - 0.625 * stepB, // centro do dente
    ratio: teethA / teethB,
  };
}
