import { useId } from "react";

/** Every pose the pants can be drawn in, roughly in the order a fold reaches them. */
export type Shape =
  | "flat"
  | "halved"
  | "tucked"
  | "half"
  | "quarter"
  | "thirds"
  | "standing"
  | "hanger"
  | "pocket"
  | "rolling"
  | "rolled"
  | "pocketRoll"
  | "stack";

/** The motion drawn on top of a pose to show what your hands do next. */
export type Arrow =
  | "smooth"
  | "foldOver"
  | "tuck"
  | "foldUp"
  | "foldUpAgain"
  | "foldThirds"
  | "stand"
  | "flipBand"
  | "rollUp"
  | "lock"
  | "drape"
  | "crease";

const ARROWS: Record<Exclude<Arrow, "smooth" | "crease">, string> = {
  foldOver: "M84 200 Q120 132 156 200",
  tuck: "M190 92 Q200 122 160 118",
  foldUp: "M168 252 Q206 200 164 150",
  foldUpAgain: "M166 148 Q196 122 164 98",
  foldThirds: "M166 148 Q198 116 164 86",
  stand: "M176 54 Q212 92 180 130",
  flipBand: "M78 36 Q58 54 78 74",
  rollUp: "M74 252 Q46 222 76 196",
  lock: "M58 96 Q30 140 62 176",
  drape: "M34 168 Q34 112 68 104",
};

/** Tight framing for each pose, used on cards where the full canvas would leave it tiny. */
const CROPS: Record<Shape, string> = {
  flat: "44 22 152 252",
  halved: "70 22 124 256",
  tucked: "70 22 124 256",
  pocket: "70 22 124 256",
  half: "66 20 104 146",
  quarter: "66 20 104 98",
  thirds: "66 20 104 90",
  standing: "24 76 192 168",
  hanger: "40 12 160 244",
  rolling: "70 22 104 196",
  rolled: "40 94 176 124",
  pocketRoll: "40 94 176 124",
  stack: "16 124 208 122",
};

interface Props {
  shape: Shape;
  arrow?: Arrow;
  /** Short description for screen readers. */
  label?: string;
  className?: string;
  /** Frame the pose tightly (for thumbnails). Hides the faint "where it was" outlines. */
  cropped?: boolean;
}

export default function PantsIllustration({ shape, arrow, label, className, cropped }: Props) {
  const markerId = useId().replace(/:/g, "");
  return (
    <svg
      className={`pants-illustration${cropped ? " is-cropped" : ""} ${className ?? ""}`}
      viewBox={cropped ? CROPS[shape] : "0 0 240 280"}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="4.5"
          markerHeight="4.5"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="pi-arrowhead" />
        </marker>
      </defs>
      <Body shape={shape} />
      {arrow === "smooth" && (
        <g className="pi-arrow-group">
          <path className="pi-arrow" pathLength={1} d="M114 78 H72" markerEnd={`url(#${markerId})`} />
          <path className="pi-arrow" pathLength={1} d="M126 78 H168" markerEnd={`url(#${markerId})`} />
          <path className="pi-arrow" pathLength={1} d="M84 150 V220" markerEnd={`url(#${markerId})`} />
          <path className="pi-arrow" pathLength={1} d="M156 150 V220" markerEnd={`url(#${markerId})`} />
        </g>
      )}
      {arrow === "crease" && (
        <g className="pi-arrow-group">
          <path className="pi-crease" pathLength={1} d="M117 52 L118 254" />
        </g>
      )}
      {arrow && arrow !== "smooth" && arrow !== "crease" && (
        <g className="pi-arrow-group">
          <path className="pi-arrow" pathLength={1} d={ARROWS[arrow]} markerEnd={`url(#${markerId})`} />
        </g>
      )}
    </svg>
  );
}

function Loops({ xs, y = 32 }: { xs: number[]; y?: number }) {
  return (
    <>
      {xs.map((x) => (
        <rect key={x} className="pi-loop" x={x} y={y} width="5" height="18" rx="1.5" />
      ))}
    </>
  );
}

function Spiral({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const s = r / 5;
  return (
    <path
      className="pi-spiral"
      d={`M${cx - s / 2} ${cy} a${s / 2} ${s / 2} 0 1 1 ${s} 0 a${s} ${s} 0 1 1 ${-2 * s} 0 a${1.5 * s} ${1.5 * s} 0 1 1 ${3 * s} 0 a${2 * s} ${2 * s} 0 1 1 ${-4 * s} 0`}
    />
  );
}

function Body({ shape }: { shape: Shape }) {
  switch (shape) {
    case "flat":
      return (
        <g>
          <path className="pi-pants" d="M70 34 H170 L182 262 H130 L120 116 L110 262 H58 Z" />
          <rect className="pi-band" x="70" y="34" width="100" height="14" />
          <Loops xs={[80, 117, 155]} />
          <circle className="pi-rivet" cx="128" cy="41" r="2.6" />
          <path className="pi-stitch" d="M126 50 V88 Q126 98 118 101" />
          <path className="pi-stitch" d="M77 50 Q84 70 101 73" />
          <path className="pi-stitch" d="M163 50 Q156 70 139 73" />
          <path className="pi-stitch" d="M60 254 H109" />
          <path className="pi-stitch" d="M131 254 H180" />
        </g>
      );
    case "halved":
      return (
        <g>
          <path className="pi-back" d="M94 37 H150 L178 121 L154 265 H90 Z" />
          <path className="pi-pants" d="M90 34 H146 L174 118 L150 262 H86 Z" />
          <path className="pi-flap" d="M146 48 L174 118 L149 128 Z" />
          <rect className="pi-band" x="90" y="34" width="56" height="14" />
          <Loops xs={[99, 134]} />
          <path className="pi-stitch" d="M96 50 Q103 68 120 71" />
          <path className="pi-stitch" d="M88 255 H150" />
        </g>
      );
    case "tucked":
      return (
        <g>
          <path className="pi-ghost" d="M146 48 L172 118 L149 126" />
          <path className="pi-back" d="M94 37 H150 L152 121 L154 265 H90 Z" />
          <path className="pi-pants" d="M90 34 H146 L148 118 L150 262 H86 Z" />
          <path className="pi-fold" d="M146 48 L149 140" />
          <rect className="pi-band" x="90" y="34" width="56" height="14" />
          <Loops xs={[99, 134]} />
          <path className="pi-stitch" d="M96 50 Q103 68 120 71" />
          <path className="pi-stitch" d="M88 255 H150" />
        </g>
      );
    case "half":
      return (
        <g>
          <rect className="pi-band" x="90" y="34" width="56" height="14" />
          <Loops xs={[99, 134]} />
          <path className="pi-pants" d="M88 42 H148 L149 146 Q149 154 141 154 H95 Q87 154 87 146 Z" />
          <path className="pi-stitch" d="M90 50 H146" />
          <path className="pi-ghost" d="M87 154 L86 262 H150 L149 154" />
        </g>
      );
    case "quarter":
      return (
        <g>
          <path className="pi-back" d="M90 40 H150 L151 102 Q151 108 145 108 H95 Q89 108 89 102 Z" />
          <path className="pi-pants" d="M88 34 H148 L149 96 Q149 104 141 104 H95 Q87 104 87 96 Z" />
          <path className="pi-stitch" d="M90 42 H146" />
          <path className="pi-ghost" d="M87 104 L87 154 H149 L149 104" />
        </g>
      );
    case "thirds":
      return (
        <g>
          <path className="pi-back" d="M91 44 H151 L152 92 Q152 98 146 98 H96 Q90 98 90 92 Z" />
          <path className="pi-pants" d="M88 34 H148 L149 84 Q149 92 141 92 H95 Q87 92 87 84 Z" />
          <path className="pi-fold" d="M90 62 H146" />
          <path className="pi-stitch" d="M90 42 H146" />
        </g>
      );
    case "standing":
      return (
        <g>
          <path className="pi-wood-deep" d="M30 120 L52 92 H188 L210 120 Z" />
          <path className="pi-pants pi-khaki" d="M58 196 V110 Q58 100 68 100 H86 Q96 100 96 110 V196 Z" />
          <path className="pi-pants pi-fresh" d="M104 196 V96 Q104 86 114 86 H128 Q138 86 138 96 V196 Z" />
          <path className="pi-pants pi-charcoal" d="M146 196 V110 Q146 100 156 100 H172 Q182 100 182 110 V196 Z" />
          <path className="pi-fold" d="M108 100 H134" />
          <rect className="pi-wood" x="30" y="168" width="180" height="70" rx="6" />
          <rect className="pi-handle" x="100" y="196" width="40" height="10" rx="5" />
        </g>
      );
    case "hanger":
      return (
        <g>
          <path className="pi-back" d="M82 98 H158 L163 246 H77 Z" />
          <path className="pi-stitch" d="M79 238 H161" />
          <path className="pi-pants" d="M82 98 H158 L160 222 H80 Z" />
          <rect className="pi-band" x="80" y="208" width="80" height="14" />
          <path className="pi-hanger" d="M120 64 V54 Q120 46 128 42 Q136 38 133 29 Q129 20 120 23" />
          <path className="pi-hanger" d="M120 64 L52 98 H188 Z" />
        </g>
      );
    case "pocket":
      return (
        <g>
          <path className="pi-back" d="M94 37 H150 L152 121 L154 265 H90 Z" />
          <path className="pi-pants" d="M90 34 H146 L148 118 L150 262 H86 Z" />
          <path className="pi-lining" d="M88 34 H148 L149 72 H87 Z" />
          <path className="pi-lining-stripe" d="M96 40 V68 M106 40 V68 M116 40 V68 M126 40 V68 M136 40 V68" />
          <path className="pi-stitch" d="M88 70 H149" />
          <path className="pi-stitch" d="M88 255 H150" />
        </g>
      );
    case "rolling":
      return (
        <g>
          <path className="pi-back" d="M94 37 H150 L152 121 L153 172 H91 Z" />
          <path className="pi-pants" d="M90 34 H146 L148 118 L149 172 H87 Z" />
          <rect className="pi-band" x="90" y="34" width="56" height="14" />
          <Loops xs={[99, 134]} />
          <rect className="pi-pants" x="80" y="164" width="76" height="44" rx="10" />
          <path className="pi-stitch" d="M84 176 H150" />
          <ellipse className="pi-roll-end" cx="154" cy="186" rx="10" ry="22" />
          <Spiral cx={154} cy={186} r={18} />
        </g>
      );
    case "rolled":
      return (
        <g>
          <ellipse className="pi-shadow" cx="122" cy="200" rx="78" ry="10" />
          <rect className="pi-pants" x="64" y="112" width="104" height="80" rx="12" />
          <rect className="pi-band" x="64" y="112" width="104" height="16" rx="6" />
          <Loops xs={[86, 140]} y={110} />
          <path className="pi-stitch" d="M70 176 H160" />
          <circle className="pi-roll-end" cx="168" cy="152" r="40" />
          <Spiral cx={168} cy={152} r={34} />
        </g>
      );
    case "pocketRoll":
      return (
        <g>
          <ellipse className="pi-shadow" cx="122" cy="200" rx="78" ry="10" />
          <rect className="pi-pants" x="64" y="112" width="104" height="80" rx="12" />
          <path className="pi-stitch" d="M70 176 H160" />
          <circle className="pi-roll-end" cx="168" cy="152" r="40" />
          <Spiral cx={168} cy={152} r={34} />
          <rect className="pi-lining" x="56" y="104" width="62" height="96" rx="12" />
          <path className="pi-lining-stripe" d="M70 110 V194 M82 110 V194 M94 110 V194 M106 110 V194" />
          <path className="pi-stitch" d="M116 108 V196" />
        </g>
      );
    case "stack":
      return (
        <g>
          <rect className="pi-wood" x="22" y="226" width="196" height="14" rx="3" />
          <rect className="pi-pants pi-charcoal" x="58" y="196" width="128" height="30" rx="10" />
          <rect className="pi-pants pi-khaki" x="54" y="166" width="128" height="30" rx="10" />
          <rect className="pi-pants pi-fresh" x="60" y="136" width="128" height="30" rx="10" />
          <path className="pi-stitch" d="M72 144 H176" />
        </g>
      );
  }
}
