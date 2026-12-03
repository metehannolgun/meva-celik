// Illustration of a portal steel frame with dimension marks.
// PLACEHOLDER: replace with the company's real drawing when available.
export function FrameDrawing() {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Ölçü çizgili çelik portal çerçeve çizimi (örnek illüstrasyon)"
      className="size-full text-steel"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        {/* ground */}
        <path d="M40 240H360" />
        {/* columns */}
        <path d="M90 240V100M98 240V104M310 240V100M302 240V104" />
        {/* rafters */}
        <path d="M90 100L200 56L310 100M98 104L200 64L302 104" />
        {/* base plates */}
        <path d="M82 240H106M294 240H318" />
      </g>
      {/* knee braces in the accent colour */}
      <path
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
        <path d="M90 246V278M310 246V278" strokeDasharray="3 3" />
        <path d="M90 272H310M90 266V278M310 266V278" />
        <path d="M52 240V100M46 100H58M46 240H58" />
        <path d="M58 100H86M58 240H86" strokeDasharray="3 3" />
      </g>
      <g fill="currentColor" fontSize="13" fontWeight="600" textAnchor="middle">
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
