const COLORS = ["#E6BB62", "#FF6B6E", "#9FD0FF", "#EAF2FF", "#6BD6A5"];
const BULBS = 28;

export default function Garland() {
  const bulbs = Array.from({ length: BULBS }, (_, index) => {
    const x = ((index + 0.5) / BULBS) * 100;
    const sag = Math.sin(((index + 0.5) / BULBS) * Math.PI * (BULBS / 4)) ** 2;
    return { x, y: 5 + sag * 7, color: COLORS[index % COLORS.length], delay: (index % 7) * 0.37 };
  });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full z-10 h-5 overflow-hidden">
      <svg className="h-full w-full" viewBox="0 0 100 18" preserveAspectRatio="none">
        <path
          d={`M0 4 ${bulbs.map((bulb) => `L${bulb.x.toFixed(2)} ${(bulb.y - 2).toFixed(2)}`).join(" ")} L100 4`}
          fill="none"
          stroke="#3F5280"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {bulbs.map((bulb, index) => (
        <span
          key={index}
          className="ny-bulb absolute h-2 w-1.5 rounded-b-full"
          style={{
            left: `${bulb.x}%`,
            top: `${bulb.y * 0.6}px`,
            background: bulb.color,
            boxShadow: `0 0 8px 1px ${bulb.color}`,
            animationDelay: `${bulb.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
