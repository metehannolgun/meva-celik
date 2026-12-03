// Illustration of a portal steel frame with dimension marks.
// PLACEHOLDER: replace with the company's real drawing when available.
//
// Scroll animation (see `.fd` in globals.css): the frame draws itself as the card scrolls into view,
// part by part in build order (ground, columns, rafters, plates, braces, then the dimensions).
// `fd-draw` parts use `pathLength="1"` so one dash length fits every path; `fd-fade` parts fade in.
// Without scroll-driven animation support, or with reduced motion, the finished drawing is shown.
export function FrameDrawing({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={label}
      className="fd size-full text-steel"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        {/* ground */}
        <path className="fd-draw fd-1" pathLength="1" d="M40 240H360" />
        {/* columns */}
        <path className="fd-draw fd-2" pathLength="1" d="M90 240V100M98 240V104M310 240V100M302 240V104" />
        {/* rafters */}
        <path className="fd-draw fd-3" pathLength="1" d="M90 100L200 56L310 100M98 104L200 64L302 104" />
        {/* base plates */}
        <path className="fd-draw fd-4" pathLength="1" d="M82 240H106M294 240H318" />
      </g>
      {/* knee braces in the accent colour */}
      <path
        className="fd-draw fd-5"
        pathLength="1"
        d="M98 160L140 88M302 160L260 88"
        fill="none"
        stroke="var(--color-primer)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      {/* dimension lines */}
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="square"
      >
        <path className="fd-fade fd-6" d="M90 246V278M310 246V278" strokeDasharray="3 3" />
        <path className="fd-draw fd-6" pathLength="1" d="M90 272H310M90 266V278M310 266V278" />
        <path className="fd-draw fd-6" pathLength="1" d="M52 240V100M46 100H58M46 240H58" />
        <path className="fd-fade fd-6" d="M58 100H86M58 240H86" strokeDasharray="3 3" />
      </g>
      <g className="fd-fade fd-7" fill="currentColor" fontSize="13" fontWeight="600" textAnchor="middle">
        <text x="200" y="264">
          L
        </text>
        <text x="38" y="174">
          H
        </text>
      </g>
    </svg>
  );
}
