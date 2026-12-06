import type { CSSProperties } from "react";

const LEAVES = [
  [49, 52, -34, .9], [91, 105, 28, 1.05], [42, 158, -48, .82],
  [106, 213, 38, 1.1], [57, 268, -28, .92], [119, 326, 44, .8],
  [65, 381, -42, 1.08], [126, 438, 32, .9], [73, 496, -34, 1],
  [113, 551, 48, .84], [60, 608, -40, 1.04], [103, 667, 28, .9],
  [46, 724, -36, .78],
] as const;

/** Inline bezier ivy used on both sides of the portal; no image request. */
export default function IvyVine({ side }: { side: "left" | "right" }) {
  return (
    <svg className={`ivy-vine ivy-vine--${side}`} viewBox="0 0 180 800" role="presentation" aria-hidden="true">
      <g className="ivy-stems">
        <path pathLength="1" d="M18 -20 C34 76 119 68 91 157 C68 229 19 238 57 325 C93 407 145 404 112 493 C83 570 34 603 66 820" />
        <path pathLength="1" d="M91 151 C135 166 151 201 125 247 C108 278 84 285 65 322" />
        <path pathLength="1" d="M58 325 C24 357 15 402 45 438 C65 461 92 469 111 493" />
        <path pathLength="1" d="M109 493 C145 525 151 568 119 604 C94 632 66 653 65 698" />
      </g>
      <g className="ivy-leaves">
        {LEAVES.map(([x, y, rotation, scale], index) => (
          <g key={index} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
            <g transform="scale(.64)">
              <path
                className="ivy-leaf"
                style={{ "--leaf-delay": `${index * -.41}s` } as CSSProperties}
                d="M0 0 C-20 -8 -28 -27 -12 -42 C-7 -31 -2 -29 0 -47 C5 -31 11 -30 17 -41 C31 -23 21 -7 0 0 Z"
              />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
