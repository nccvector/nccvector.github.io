import { useRef, useState, useEffect, useId } from "react";

const rad = Math.PI / 180;
const blue = "#1859ef";
const ink = "#162c4c";
const round = Math.round;
const shoulder = [455, 346];
const upper = 263,
  lower = 240;
const trajectory = "M48 377 C109 377 78 313 151 313 S208 392 301 392";

function angle(a, b) {
  return Math.atan2(b[1] - a[1], b[0] - a[0]) / rad;
}
// Circle intersection: choose the elbow above the work surface.
function solve([x, y]) {
  const dx = x - shoulder[0],
    dy = y - shoulder[1];
  const d = Math.hypot(dx, dy);
  const a = (upper ** 2 - lower ** 2 + d * d) / (2 * d);
  const h = Math.sqrt(upper ** 2 - a * a);
  return [
    shoulder[0] + (a * dx - h * dy) / d,
    shoulder[1] + (a * dy + h * dx) / d,
  ];
}

function Joint({ at, r, accent = false }) {
  return (
    <g transform={`translate(${at}) scale(${r / 50})`}>
      <circle r="50" fill="#eff5ff" />
      <circle r="45" fill={accent ? blue : "#c4d4eb"} />
      <circle r="35" fill="url(#joint)" />
      <circle r="31" fill="none" strokeWidth=".85" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 36})`}>
          <circle
            cx="40"
            r="2.25"
            fill={accent ? "white" : ink}
            stroke="none"
          />
          <path d="M23 0h6" strokeWidth=".85" />
        </g>
      ))}
      <circle r="16" fill="#dae4f6" />
      <circle r="11" fill="white" />
      <circle r="4.5" fill={blue} stroke="none" />
      <path d="M-7 0H7M0 -7V7" strokeWidth=".8" />
    </g>
  );
}

function Link({ from, to, len, width }) {
  const shape = `M0 ${-width}L${len} ${-width + 8}V${width - 8}L0 ${width}Z`;
  return (
    <g transform={`translate(${from}) rotate(${angle(from, to)})`}>
      <path d={shape} fill="url(#metal)" />
      <path
        d={`M30 ${-width + 4}l${len - 62} 6`}
        stroke="white"
        strokeWidth="4"
      />
      <path d={`M35 ${width - 5}l${len - 52} -7`} stroke="#8ea5c3" />
      <path
        d={`M53 ${-width + 2}l12 12h${len - 118}l8 -7M53 ${width - 2}l12 -12h${len - 118}l8 7`}
        fill="none"
        strokeWidth="1"
      />
      <rect
        x="70"
        y="-8"
        width={len - 134}
        height="16"
        rx="7"
        fill="#b1c5dd"
        strokeWidth="1.2"
      />
      <rect
        x="73"
        y="-5"
        width={len - 140}
        height="10"
        rx="5"
        fill="#edf3fd"
        strokeWidth=".8"
      />
      <path
        d={`M-25 0H${len + 25}`}
        stroke="#486995"
        strokeWidth=".85"
        strokeDasharray="12 4 2 4"
      />
      {[49, len - 42].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 -20V20" strokeWidth=".8" />
          <circle cy="-11" r="2.5" fill={ink} />
          <circle cy="11" r="2.5" fill={ink} />
        </g>
      ))}
    </g>
  );
}

function Mechanism({ point }) {
  const [x, y] = point,
    wrist = [x, y - 98],
    elbow = solve(wrist);
  const cable = `M492 352 C575 275 ${elbow[0] + 98} ${elbow[1] - 73} ${elbow[0] + 7} ${elbow[1] - 53} S${x - 66} ${y - 167} ${x - 17} ${y - 94}`;
  return (
    <g stroke={ink} strokeWidth="1.65" strokeLinejoin="round">
      <defs>
        <linearGradient id="metal" x2="0" y2="1">
          <stop stopColor="#d6e1f2" />
          <stop offset=".26" stopColor="#fff" />
          <stop offset=".65" stopColor="#f1f6fc" />
          <stop offset="1" stopColor="#a6bad6" />
        </linearGradient>
        <linearGradient id="joint" x2="1" y2=".5">
          <stop stopColor="#bfcfe4" />
          <stop offset=".35" stopColor="white" />
          <stop offset=".8" stopColor="#dae5f6" />
          <stop offset="1" stopColor="#a2b8d6" />
        </linearGradient>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5L5 0" stroke="#839bbd" strokeWidth="1" />
        </pattern>
      </defs>
      <path d="M344 439H568" />
      <path d="M344 439H568V449H344Z" stroke="none" fill="url(#hatch)" />
      <g fill="url(#joint)">
        <path d="M368 439v-9l15-4 8-23h128l8 23 15 4v9Z" />
        <rect x="389" y="392" width="132" height="14" rx="3" fill={blue} />
        <path d="M396 392v-14l9-37h100l9 37v14Z" />
        <path
          d="M410 405v21m90-21v21m-117 0h144m-158 6h172m-145-54h118"
          strokeWidth="1"
        />
        {[379, 519].map((nx) => (
          <path key={nx} d={`M${nx} 427v-10h12v10Z`} />
        ))}
      </g>
      <path fill="none" d={cable} strokeWidth="6" />
      <path fill="none" d={cable} stroke="#8796ab" strokeWidth="1.5" />
      <Link from={shoulder} to={elbow} len={upper} width={37} />
      <Joint at={shoulder} r={55} accent />
      <Link from={elbow} to={wrist} len={lower} width={31} />
      <Joint at={elbow} r={46} accent />
      <g transform={`translate(${wrist})`} fill="url(#joint)">
        <rect x="-21" y="8" width="42" height="41" rx="4" />
        <rect x="-25" y="35" width="50" height="9" rx="2" fill={blue} />
        <path d="M-15 49h30v12L7 81h-14l-8-20Z" />
        <path d="M-15 60h30M-12 65h24M-10 70h20M-8 75h16" strokeWidth="1" />
        <path d="M-4 81h8L0 98Z" fill={blue} />
        <path
          d="M0 -44V116"
          stroke={blue}
          strokeDasharray="9 4 2 4"
          strokeWidth="1"
        />
      </g>
      <Joint at={wrist} r={32} />
    </g>
  );
}

export default function Arm() {
  const path = useRef(null),
    id = useId();
  const [progress, set] = useState(36);
  const [point, update] = useState([124, 317]);
  const [running, play] = useState(false);
  const step = useRef(1);
  useEffect(() => {
    const track = path.current;
    const p = track.getPointAtLength((progress * track.getTotalLength()) / 100);
    update([p.x, p.y]);
  }, [progress]);
  useEffect(() => {
    if (!running) return;
    let t = performance.now(),
      frame;
    function tick(now) {
      const delta = Math.min(40, now - t) / 65;
      t = now;
      set((old) => Math.min(100, Math.max(0, old + step.current * delta)));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  useEffect(() => {
    if (progress >= 100) step.current = -1;
    if (progress <= 0) step.current = 1;
  }, [progress]);
  return (
    <figure className="arm">
      <svg
        viewBox="0 0 600 478"
        role="img"
        aria-label="Articulated robot following a curved tool path. Use the slider to move the tip."
      >
        <defs>
          <pattern
            id="grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 25V0H25" fill="none" stroke="#cbd8ef" strokeWidth="1" />
          </pattern>
        </defs>
        <rect className="grid" width="600" height="478" fill="url(#grid)" />
        <g fill="none" stroke="#91abd6" strokeWidth="1">
          <path d="M455 48V462M27 346H565M25 439H358" strokeDasharray="7 6" />
          <path
            d="M192 346A263 263 0 0 1 562 106"
            stroke={blue}
            strokeDasharray="4 5"
          />
          <path d="M455 346L190 346M192 340v12" />
          {[
            [50, 75],
            [550, 75],
            [50, 425],
            [550, 425],
          ].map(([x, y]) => (
            <path key={x + y * 10} d={`M${x - 5} ${y}h10m-5 -5v10`} />
          ))}
        </g>
        <g fontFamily="IBM Plex Mono" fontSize="13" fill={blue}>
          <path
            d="M68 136V89m-4 7 4-7 4 7m-4 40h47l-7-4m7 4-7 4"
            fill="none"
            stroke={blue}
            strokeWidth="1.4"
          />
          <text x="62" y="81">
            z
          </text>
          <text x="121" y="140">
            x
          </text>
        </g>
        <Mechanism point={point} />
        <g stroke={blue} fill="white" strokeWidth="2">
          <path ref={path} d={trajectory} fill="none" strokeDasharray="4 4" />
          <path
            d={trajectory}
            fill="none"
            pathLength="100"
            strokeDasharray={`${progress} 100`}
            strokeWidth="3"
          />
          <circle cx="48" cy="377" r="4" />
          <circle cx="301" cy="392" r="4" />
          <circle
            cx={point[0]}
            cy={point[1]}
            r="11"
            stroke="none"
            fill={blue}
            opacity=".17"
          />
          <circle
            cx={point[0]}
            cy={point[1]}
            r="5"
            fill={blue}
            stroke="white"
          />
        </g>
        <g fontFamily="IBM Plex Mono" fontSize="12" fill={blue}>
          <text x="42" y="400">
            P₀
          </text>
          <text x="293" y="415">
            P₁
          </text>
        </g>
      </svg>
      <figcaption>
        <button
          aria-label={running ? "Pause motion" : "Play motion"}
          onClick={() => play(!running)}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
            <path
              d={running ? "M3 2h4v12H3zM10 2h4v12h-4z" : "M3 1L15 8L3 15Z"}
            />
          </svg>
        </button>
        <label htmlFor={id}>Tool path</label>
        <input
          id={id}
          type="range"
          value={progress}
          step=".1"
          min="0"
          max="100"
          style={{ "--p": progress + "%" }}
          onChange={(e) => {
            play(false);
            set(+e.target.value);
          }}
        />
        <output htmlFor={id}>{round(progress)}%</output>
      </figcaption>
    </figure>
  );
}
