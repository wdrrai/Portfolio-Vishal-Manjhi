/* Draws a dotted map of India into every <svg data-india>. Places come from locations.js. */
{
  const INDIA = [[68.2,23.7],[68.8,24.3],[70,24.2],[70.6,24.4],[71.1,24.4],[70.9,25.1],[70.3,25.7],[70.1,26.5],[69.5,26.9],[69.6,27.2],[70.4,28],[70.8,27.7],[71.9,27.95],[72.3,28.7],[72.95,29.05],[73.4,29.9],[73.9,30],[74,30.4],[74.6,31.1],[74.6,31.8],[75.3,32.3],[74.7,32.5],[74.4,32.8],[73.7,33.1],[73.5,34.2],[73.4,34.6],[73.9,35],[72.6,35.8],[72.6,36.4],[73.3,36.85],[74.6,37.05],[75.4,36.95],[76.1,36.5],[76.9,36.2],[78,35.6],[79.5,35.9],[80.3,35.5],[80,34.7],[79.5,34.4],[78.9,34],[78.7,33.7],[78.9,33.3],[79.2,32.8],[79.4,32.55],[78.9,32.3],[78.5,32.6],[78.4,32.5],[78.7,31.9],[78.8,31.3],[79.1,31.4],[79.6,30.95],[80.2,30.6],[81,30.2],[80.5,29.9],[80.2,29.2],[80.05,28.85],[80.6,28.65],[81.2,28.35],[82,27.9],[82.7,27.65],[83.3,27.35],[84.1,27.5],[84.6,27.2],[85.2,26.8],[86,26.6],[87,26.5],[88.05,26.4],[88.15,27],[88.1,27.9],[88.6,28.1],[88.85,27.6],[88.8,27.2],[89,26.85],[89.8,26.72],[91,26.8],[92,26.9],[92.05,27.5],[91.65,27.8],[92.4,27.9],[93.2,28.4],[94.2,29.1],[95.4,29.1],[96.1,29.4],[96.6,28.5],[97.35,28.2],[97,27.7],[97.1,27.1],[96.2,27.25],[95.2,26.6],[95.1,26],[94.6,25.3],[94.7,24.9],[94.1,23.9],[93.4,24.1],[93.4,23],[93,22],[92.6,21.98],[92.3,23],[91.95,23.7],[91.6,22.95],[91.2,23.6],[91.3,24.1],[91.9,24.3],[92.3,24.9],[92,25.15],[90.4,25.15],[89.8,25.3],[89.75,26],[89.1,26.35],[88.5,26.45],[88.1,25.9],[88.8,25.3],[88.1,24.8],[88.7,24.2],[88.6,23.6],[88.95,23],[88.95,22.2],[89.05,21.65],[88.2,21.6],[87.4,21.6],[86.9,21.2],[87,20.7],[86.4,20],[85.5,19.7],[84.8,19.1],[83.9,18.2],[82.3,16.9],[82.3,16.6],[81.3,16.3],[80.6,15.8],[80.1,15.3],[80.1,14.2],[80.3,13.4],[80.2,12.5],[79.8,11.9],[79.85,10.3],[79.3,10.25],[78.9,9.5],[78.2,8.9],[78.05,8.35],[77.55,8.08],[76.9,8.5],[76.3,9.7],[75.7,11.3],[74.8,12.9],[74.4,14.3],[73.8,15.6],[73.3,17],[72.85,18.9],[72.7,20],[72.9,20.8],[72.6,21.6],[72.5,22.25],[72.1,21.2],[71,20.75],[70.2,21],[69,22.25],[70.2,22.6],[70.3,22.95],[69.2,22.8],[68.5,23.3]];
  const ISLANDS = [[92.9,13.3],[92.8,12.8],[92.8,12.3],[92.7,11.8],[92.5,10.7],[92.8,9.2],[93.5,8],[93.8,7.1],[72.7,11.1],[72.3,10.6],[73,8.3]];
  const S = 20, X = lon => (lon - 67.2) * .93 * S, Y = lat => (37.9 - lat) * 1.04 * S;
  const inside = (x, y, p) => {
    let hit = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [a, b] = p[i], [c, d] = p[j];
      if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) hit = !hit;
    }
    return hit;
  };
  const dots = (list, r) => list.map(([a, b]) =>
    `M${(X(a) - r).toFixed(1)} ${Y(b).toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('');

  const plain = [...ISLANDS], lit = {};
  let row = 0;
  for (let lat = 37; lat > 8; lat -= .38, row++) {
    for (let lon = 68 + (row % 2) * .235; lon < 97.5; lon += .47) {
      if (!inside(lon, lat, INDIA)) continue;
      const place = LOCATIONS.find(p => p.area && inside(lon, lat, p.area));
      if (place) (lit[place.id] ??= []).push([lon, lat]);
      else plain.push([lon, lat]);
    }
  }

  for (const svg of document.querySelectorAll('svg[data-india]')) {
    svg.setAttribute('viewBox', '-50 0 620 650');
    svg.innerHTML = `<path class="dots" d="${dots(plain, 2.9)}"/>` + LOCATIONS.map(p => {
      const [lx, ly] = [X(p.label[0]), Y(p.label[1])], px = X(p.lon), py = Y(p.lat);
      const gap = p.side === 'end' ? 8 : -8;
      return `<a class="place" data-id="${p.id}" href="${svg.dataset.india}#${p.id}"${svg.dataset.india ? ' target="_blank" rel="noopener"' : ''} aria-label="${p.name}, ${p.note}">
        ${lit[p.id] ? `<path class="area" d="${dots(lit[p.id], 3.7)}"/>` : ''}
        <path class="lead" d="M${px} ${py}L${lx + gap} ${ly}"/>
        <circle class="pin" cx="${px}" cy="${py}" r="6.5"/>
        <text x="${lx}" y="${ly + 1}" text-anchor="${p.side}">${p.name}<tspan class="sub" x="${lx}" dy="1.15em">${p.note}</tspan></text></a>`;
    }).join('');
  }

  /* On the locations page, pointing at a place lights it up on both the map and the list. */
  const same = id => document.querySelectorAll(`.place[data-id="${id}"],.spot[id="${id}"]`);
  for (const el of document.querySelectorAll('.place,.spot')) {
    const id = el.dataset.id || el.id;
    const set = on => () => same(id).forEach(e => e.classList.toggle('on', on));
    el.addEventListener('pointerenter', set(true));
    el.addEventListener('pointerleave', set(false));
    el.addEventListener('focusin', set(true));
    el.addEventListener('focusout', set(false));
  }
}
