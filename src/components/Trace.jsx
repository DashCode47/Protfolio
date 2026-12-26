import React, { useEffect, useRef } from 'react';

// Draws one line through every [data-node] in its parent and reveals it with scroll.
// y never decreases along the path, so a binary search finds the length for any y.
const Trace = ({ onReach }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg.parentElement;
    const [line, dot] = svg.children;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let nodes = [];
    let total = 0;

    const draw = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      // The tip sits mid-screen at the top of the page and reaches the bottom edge at the end.
      const y = scrollY + innerHeight * (0.55 + 0.45 * (max > 0 ? scrollY / max : 0));
      let lo = 0;
      let hi = total;
      for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) / 2;
        if (line.getPointAtLength(mid).y < y) lo = mid;
        else hi = mid;
      }
      const tip = line.getPointAtLength(lo);
      line.style.strokeDashoffset = still.matches ? 0 : total - lo;
      dot.setAttribute('cx', tip.x);
      dot.setAttribute('cy', tip.y);
      // nodes[0] is the tap button, so reaching nodes[1] means layer 0.
      onReach(nodes.filter((n) => n.y <= y).length - 2);
    };

    const build = () => {
      const box = host.getBoundingClientRect();
      nodes = [...host.querySelectorAll('[data-node]')].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      svg.setAttribute('width', box.width);
      svg.setAttribute('height', box.height);
      const d = nodes.map(({ x, y }, i) => {
        if (!i) return `M${x} ${y}`;
        const prev = nodes[i - 1];
        const top = Math.max(prev.y, y - 230);
        const mid = (top + y - 30) / 2;
        return `L${prev.x} ${top}C${prev.x} ${mid} ${x} ${mid} ${x} ${y - 30}L${x} ${y}`;
      });
      line.setAttribute('d', d.join(''));
      total = line.getTotalLength();
      line.style.strokeDasharray = total;
      draw();
    };

    const observer = new ResizeObserver(build);
    observer.observe(host);
    addEventListener('scroll', draw, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener('scroll', draw);
    };
  }, [onReach]);

  return (
    <svg ref={svgRef} className="trace" aria-hidden="true">
      <path />
      <circle r="11" />
    </svg>
  );
};

export default Trace;
