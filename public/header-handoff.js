(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const namespace = 'http://www.w3.org/2000/svg';
  const ink = '/assets/akh-lockup.svg#';
  const duration = 2000;

  const polygons = {
    head: [[[6,1],[13,1],[17,5],[17,11],[13,14],[6,14],[2,11],[2,5]],
           [[7,4],[5,6],[5,9.5],[7,11],[12,11],[14,9.5],[14,6],[12,4]]],
    dot: [[[41.7,8.9],[45.4,8.9],[46.5,10],[46.5,13.2],[45.4,14.3],[41.7,14.3],[40.6,13.2],[40.6,10]],
          [[42.55,10.55],[44.65,10.55],[44.65,12.65],[42.55,12.65]]],
    body: [[[8,15],[12,15],[14,18],[15,22],[14,23],[19,26],[20,28],[23,28],[23,31],[17,31],[16,27],[12,25],[9,31],[2,31],[2,28],[6,28],[9,22]]],
    kha: [[[37.3,19.1],[41.7,16.6],[47,16.6],[50.6,19.3],[52.4,24.7],[54.5,28],[51.8,31.1],[48.7,28.3],[43.1,30.7],[41.1,33.2],[41.6,35.6],[44.4,36.7],[49.1,35.9],[50.1,39.3],[44.2,40.5],[39.7,39.4],[37,36.3],[37,32.2],[39.7,28.7],[43.4,26.6],[48,24.7],[47,21.7],[45.2,20.3],[42.6,20.3],[38.9,22.1]]],
    arm: [[[14,18],[22,19],[29,17],[31,18],[29,21],[23,23],[15,22]]],
    alif: [[[57.8,13.2],[62.3,12],[62.3,21.8],[61.8,24],[61.8,30.5],[57.8,30.5],[57.8,23.5],[58.3,21.3]]],
    tile: [[[22,7],[30,7],[30,15],[22,15]]],
    hamza: [[[56.1,9.2],[58.2,8.8],[57.2,7.4],[57.2,5.5],[58.8,3.7],[61.2,3.2],[63.3,4],[62.6,5.6],[60.9,5.2],[59.6,5.8],[59.4,7],[60.4,8.1],[63.5,7.5],[63.5,9.3],[56.1,10.9]]],
  };

  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const range = (time, from, to) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  const ease = t => t * t * (3 - 2 * t);
  const startPoint = ([x,y]) => [116.5 + x * .78, 8 + y * .78];
  const endPoint = ([x,y]) => [82 + x, y - 2];

  function lift(kind, [x,y]) {
    const shoulderSeam = kind === 'body' && (x === 14 && y === 18 || x === 15 && y === 22);
    if (kind === 'arm' || kind === 'tile' || shoulderSeam) {
      const angle = -.46;
      const dx = x - 14;
      const dy = y - 18;
      return startPoint([
        14 + dx * Math.cos(angle) - dy * Math.sin(angle),
        18 + dx * Math.sin(angle) + dy * Math.cos(angle),
      ]);
    }
    return startPoint(kind === 'head' ? [x - .7, y + .7] : [x, y]);
  }

  function perimeter(points) {
    const ticks = [0];
    const closed = [...points, points[0]];
    for (let i = 1; i < closed.length; i++) {
      ticks.push(ticks[i - 1] + Math.hypot(closed[i][0] - closed[i - 1][0], closed[i][1] - closed[i - 1][1]));
    }
    const knots = ticks.map(tick => tick / ticks.at(-1));
    return {
      knots,
      at(t) {
        const i = knots.findIndex(knot => knot >= t && knot > 0);
        return mix(closed[i - 1], closed[i], range(t, knots[i - 1], knots[i]));
      },
    };
  }

  function correspondence(from, to, kind) {
    const source = perimeter(from);
    const signedArea = points => points.reduce((area, [x,y], i) => {
      const [nextX,nextY] = points[(i + 1) % points.length];
      return area + x * nextY - y * nextX;
    }, 0);
    if (Math.sign(signedArea(from)) !== Math.sign(signedArea(to))) to = [...to].reverse();

    const center = points => [0,1].map(axis => points.reduce((sum, point) => sum + point[axis], 0) / points.length);
    const [sx,sy] = center(from);
    const [tx,ty] = center(to);
    let best = Infinity;
    let target;
    to.forEach((_, offset) => {
      const candidate = perimeter([...to.slice(offset), ...to.slice(0, offset)]);
      let distance = 0;
      for (let i = 0; i < 24; i++) {
        const a = source.at(i / 24);
        const b = candidate.at(i / 24);
        distance += (a[0] - sx - b[0] + tx) ** 2 + (a[1] - sy - b[1] + ty) ** 2;
      }
      if (distance < best) {
        best = distance;
        target = candidate;
      }
    });
    return [...new Set([...source.knots, ...target.knots])].sort((a,b) => a - b).slice(0,-1).map(t => {
      const point = source.at(t);
      return [startPoint(point), lift(kind, point), endPoint(target.at(t))];
    });
  }

  const parts = [['head','dot'], ['body','kha'], ['arm','alif'], ['tile','hamza']].map(([from,to]) =>
    polygons[from].map((contour,i) => correspondence(contour, polygons[to][i], from))
  );

  function svgElement(tag, attributes = {}) {
    const node = document.createElementNS(namespace, tag);
    for (const [key,value] of Object.entries(attributes)) node.setAttribute(key,value);
    return node;
  }

  for (const header of document.querySelectorAll('body > header')) {
    const original = header.querySelector('use[href="/assets/akh-lockup.svg#lockup"]');
    if (!original) continue;
    const link = original.closest('a');
    const layer = svgElement('g', {fill:'currentColor'});
    const english = svgElement('use', {href: ink + 'english'});
    const opening = svgElement('use', {href: ink + 'handoff', transform:'translate(112.5 .5)'});
    const returning = svgElement('use', {href: ink + 'handoff'});
    const paths = parts.map(() => svgElement('path', {'fill-rule':'evenodd'}));
    layer.append(english, opening, ...paths, returning);

    let frame = 0;
    let active = false;
    let started = false;
    const finish = () => {
      active = false;
      cancelAnimationFrame(frame);
      layer.remove();
      original.removeAttribute('display');
    };
    const play = () => {
      if (active || preference.matches) return;
      active = true;
      started = true;
      original.after(layer);
      original.setAttribute('display','none');
      let start;
      const draw = now => {
        start ??= now;
        const time = now - start;
        if (preference.matches || time >= duration) {
          finish();
          return;
        }
        const hold = time < 260;
        opening.setAttribute('display', hold ? 'inline' : 'none');
        const reach = ease(range(time,260,700));
        const morph = ease(range(time,700,1590));
        paths.forEach((path,i) => {
          path.setAttribute('display', hold ? 'none' : 'inline');
          const d = parts[i].map(contour => contour.map(([initial,raised,landed],j) => {
            const [x,y] = mix(mix(initial,raised,reach),landed,morph);
            return (j === 0 ? 'M' : 'L') + x.toFixed(3) + ' ' + y.toFixed(3);
          }).join('') + 'Z').join('');
          path.setAttribute('d',d);
        });
        const scale = ease(range(time,1450,1860));
        returning.setAttribute('display', scale > 0 ? 'inline' : 'none');
        returning.setAttribute('transform', `translate(16 32) scale(${scale}) translate(-16 -32)`);
        frame = requestAnimationFrame(draw);
      };
      draw(performance.now());
    };

    preference.addEventListener('change', () => {
      if (preference.matches) finish();
      else if (!started) play();
    });
    link?.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') play();
    });
    link?.addEventListener('focus', play);
    play();
  }
})();
