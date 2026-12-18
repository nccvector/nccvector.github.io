import { useRef, useState } from "react";
import Arm from "./Arm";

const github = "https://github.com/nccvector";
const linkedin = "https://www.linkedin.com/in/faizan-ali-vector1911/";
const replimap = "https://www.aai-innovations.com/replimap";
const projects = [
  {
    theme: "Metrology",
    title: "Calibrating the reference",
    intro:
      "What happens when the cube you use to calibrate your cameras isn’t quite square?",
    body: [
      "At Mujin, I worked on a cell that captured 3D models of products. Cameras looked in from several directions. Each one could see a different face of the same calibration cube.",
      "The original software assumed that the faces met at right angles and that every pattern sat perfectly straight. Small errors in either assumption could show up as errors in the camera poses.",
      "I redesigned the calibration to estimate the pattern poses and camera poses together. Rotating the cube gave us different views of the same geometry. I used a linear estimate to start the process, then refined it with nonlinear optimization in SciPy.",
      "We deployed the new calibration at several customer sites. The most useful question turned out to be the simplest one. Which part of the setup can I trust as a reference?",
    ],
  },
  {
    theme: "Computational geometry",
    link: [replimap, "Explore RepliMap"],
    title: "From lane graphs to smooth paths",
    intro: "Two good road segments can still make a bad path where they meet.",
    body: [
      "At AutoCanvas, I led the team that built the OpenDRIVE road editor now known as RepliMap. I designed its architecture and wrote the geometry engine in C#. Users could lay out a road, adjust its curves and generate lanes at offsets from the reference line.",
      "At t2.auto, I encountered the same curves from the truck’s point of view. A small jump in heading or curvature at a lane boundary made the joined path difficult for the trajectory planner to follow.",
      "I searched the road graph for candidate routes and fit a natural cubic spline through the centerline points of each entire route. That let me enforce continuity across the joins. I also used cubic splines to generate lane changes.",
      "My C++ geometry library found a second use in traffic prediction. Projecting vehicles onto a curve let other engineers measure distances along and across the road.",
    ],
  },
  {
    theme: "Physics & simulation",
    title: "Following light through glass",
    intro:
      "A camera starts measuring the world long before light reaches the sensor.",
    body: [
      "At AAI, I worked on a camera simulator for autonomous driving. I implemented ray generation and light transport in C++ and CUDA with NVIDIA OptiX. We sampled wavelengths using Monte Carlo methods.",
      "There’s a distinction I care about here. More samples reduce noise in a render. They can’t tell you whether your model matches the real lens. That takes a separate measurement. We had yet to run that validation when I left.",
      "In my own optics project, I trace rays through individual surfaces and model how refraction varies with wavelength. I like being able to inspect exactly where a ray changes direction.",
    ],
    link: [github + "/opsys", "Explore the optics code"],
  },
];
const roles = [
  [
    "2026 — Present",
    "FingerVision",
    "Robot Motion Engineer",
    "I build motion software for food-handling robots. Engineers used to wait for a physical robot to test changes. I built a MuJoCo simulator and connected it to GitHub Actions so the team could test the ROS 1 planners and executor on each pull request.",
    "For a dispensing demo, I programmed a robot to trace patterns on moving trays. I added the conveyor’s displacement to each waypoint so the pattern stayed fixed relative to the tray.",
  ],
  [
    "2025 — 2026",
    "t2.auto",
    "Software Engineer, Motion Planning",
    "I built a C++ spline library, generated paths for autonomous trucks and developed a closed-loop simulator that other planning engineers adopted.",
    "The simulator ran the actual planner, advanced the vehicle one step along its trajectory and fed the new state back to the planner. I used recorded truck data to reproduce and fix failures offline.",
  ],
  [
    "2022 — 2025",
    "Mujin",
    "Software Engineer, Computer Vision",
    "I worked on industrial robot calibration, from pose generation to operator workflows and customer support. I roughly halved calibration time by reducing the distance the robot traveled between observations.",
    "I also implemented numerical inverse kinematics for TruckBot, a robot with both sliding and rotating joints, and used it to calibrate the physical system for demonstrations.",
  ],
  [
    "2022",
    "AAI GmbH",
    "Software Engineer, Sensor Simulation",
    "I worked on a physically based camera simulator, combining camera geometry with spectral path tracing for autonomous driving research.",
  ],
  [
    "2019 — 2021",
    "InclineAI / AutoCanvas",
    "Robotics Engineer & Map Editor Technical Lead",
    "I wrote search and landing software for a delivery drone. In our physical demo, the drone located a marker and used image feedback to stay centered as it descended.",
    "When the team moved into autonomous driving, I worked on highway mapping and lane localization. I later led development of the OpenDRIVE editor now known as RepliMap and wrote its geometry engine.",
  ],
];

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M4 16 16 4M5 4h11v11" />
    </svg>
  );
}

function Diagram({ index }) {
  if (index === 2)
    return (
      <img
        src="/images/glass.jpg"
        alt="Spectral rendering of a glass sphere refracting a checkerboard"
      />
    );
  const dots = Array.from({ length: 25 }, (_, i) => (
    <circle
      key={i}
      cx={10 + (i % 5) * 20}
      cy={10 + Math.floor(i / 5) * 20}
      r="4"
    />
  ));
  return (
    <svg viewBox="0 0 400 230" aria-hidden="true">
      {index === 0 ? (
        <g transform="translate(198 116)">
          <g stroke="#88a7d8" strokeDasharray="4 4">
            <path d="M-200 105 200-105M-200-105 200 105M0 -120V120" />
          </g>
          {[
            "matrix(.9 -.46 .9 .46 -90 -46)",
            "matrix(.9 .46 0 1 -90 -46)",
            "matrix(.9 -.46 0 1 0 0)",
          ].map((t, i) => (
            <g key={t} transform={t}>
              <rect
                width="100"
                height="100"
                stroke="#163867"
                strokeWidth="1.6"
                fill={["white", "#d0e1fa", "#2458c3"][i]}
              />
              <g fill={["#142f57", "#142f57", "white"][i]}>{dots}</g>
            </g>
          ))}
          <path
            d="M0 0V-110M0 0l117 60M0 0l-117 60"
            stroke="#2062ff"
            strokeWidth="2"
            fill="none"
          />
          <circle r="4" fill="#2062ff" />
        </g>
      ) : (
        <g transform="translate(-10 26) rotate(-8 200 115)">
          <path
            d="M-40 145C210 274 179 -52 468 45"
            fill="none"
            stroke="#253b5b"
            strokeWidth="113"
          />
          {[0, 1, -1].map((i) => (
            <path
              key={i}
              transform={`translate(0 ${i * 46})`}
              d="M-40 145C210 274 179 -52 468 45"
              fill="none"
              stroke="#e8f1ff"
              strokeWidth="2"
              strokeDasharray={i ? "" : "12 10"}
            />
          ))}
          <path
            d="M-40 158C210 287 179 -65 468 32"
            stroke="#71cbff"
            strokeWidth="4"
            fill="none"
          />
          <g fill="#1785ed" stroke="white" strokeWidth="2">
            {[0.24, 0.73]
              .map((t) => {
                const u = 1 - t;
                return [
                  -40 * u ** 3 +
                    630 * u * u * t +
                    537 * u * t * t +
                    468 * t ** 3,
                  158 * u ** 3 +
                    861 * u * u * t -
                    195 * u * t * t +
                    32 * t ** 3,
                ];
              })
              .map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="5" />
              ))}
          </g>
          <g
            transform="translate(199 101) rotate(-46)"
            stroke="#12315a"
            fill="#f7fbff"
          >
            <rect x="-46" y="-13" width="63" height="26" rx="2" />
            <rect x="19" y="-12" width="20" height="24" rx="4" />
            <path fill="#4675b1" d="M30-10h5v20h-5z" />
          </g>
        </g>
      )}
    </svg>
  );
}

function Work() {
  const [selected, select] = useState(0);
  const dialog = useRef(null);
  const item = projects[selected];
  return (
    <section className="shell section" id="work">
      <div className="heading">
        <h2>Selected work</h2>
        <a href={github}>
          GitHub <Arrow />
        </a>
      </div>
      <div className="projects">
        {projects.map((p, i) => (
          <button
            className="project"
            key={p.title}
            onClick={() => {
              select(i);
              dialog.current.showModal();
            }}
          >
            <span className="art">
              <Diagram index={i} />
            </span>
            <span className="tag">{p.theme}</span>
            <strong>
              {p.title} <Arrow />
            </strong>
            <span>{p.intro}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="case-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article key={selected}>
          <div className="heading">
            <span className="tag">{item.theme}</span>
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              ×
            </button>
          </div>
          <h2 id="case-title">{item.title}</h2>
          {selected === 2 && (
            <img
              alt="Rays traced through a compound photographic lens"
              src="/images/lens.jpg"
            />
          )}
          {item.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {item.link && (
            <a href={item.link[0]}>
              {item.link[1]} <Arrow />
            </a>
          )}
        </article>
      </dialog>
    </section>
  );
}

const photos = [
  ["vacuum", "My robot vacuum, taken apart on the floor"],
  ["climbing", "Climbing with a belayer at the gym"],
  ["bouldering", "Working through a bouldering problem"],
  ["paddling", "Paddleboarding on a forest-lined river"],
  ["balance", "Practicing a two-arm balance on a mat"],
  ["workbench", "The vacuum on my workbench with a breadboard and multimeter"],
];

function Hobbies() {
  const viewer = useRef(null);
  const [index, select] = useState(0);
  const move = (delta) =>
    select((i) => (i + delta + photos.length) % photos.length);
  const [file, description] = photos[index];
  return (
    <section className="shell section hobbies" id="hobbies">
      <h2>Outside work</h2>
      <p>
        I climb, practice balance and get out on the water. At home, even the
        robot vacuum ends up on my workbench.
      </p>
      <div className="gallery">
        {photos.map(([name, caption], i) => (
          <button
            key={name}
            onClick={() => {
              select(i);
              viewer.current.showModal();
            }}
            aria-label={"Enlarge photo of " + caption}
          >
            <img
              src={"/images/" + name + ".jpg?v=2"}
              loading="lazy"
              alt={caption}
            />
          </button>
        ))}
      </div>
      <dialog
        className="viewer"
        aria-label="Hobby photographs"
        ref={viewer}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <figure>
          <img
            src={"/images/" + file + ".jpg?v=2"}
            alt={description}
            loading="lazy"
          />
          <div className="controls">
            <button aria-label="Previous photo" onClick={() => move(-1)}>
              ←
            </button>
            <span aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <button aria-label="Next photo" onClick={() => move(1)}>
              →
            </button>
            <button
              aria-label="Close photo"
              onClick={() => viewer.current.close()}
            >
              ×
            </button>
          </div>
        </figure>
      </dialog>
    </section>
  );
}

export default function App() {
  return (
    <>
      <header className="shell">
        <a className="brand" href="#top">
          <img src="/images/mark.svg" width="32" height="32" alt="" />
          Faizan Ali
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a className="contact" href={linkedin}>
            LinkedIn <Arrow />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero shell">
          <div>
            <div className="tag location">
              Robotics Systems Engineer <span>/</span> Tokyo, JP
            </div>
            <h1>
              I build software for
              <br />
              robots that need to
              <br />
              <em>see, plan and move.</em>
            </h1>
            <p>
              My work has ranged from road geometry for autonomous trucks to
              camera calibration and motion planning for industrial arms.
            </p>
            <p>
              I’m obsessed with precision. How close is the robot to where the
              math says it should be? That question ties together my work in
              metrology, computational geometry, programming and physics.
            </p>
            <div className="hero-actions">
              <a className="cta" href="#work">
                Explore my work <span>↓</span>
              </a>
              <a
                className="cta download"
                href="/assets/Faizan_Ali_CV.pdf"
                download="Faizan_Ali_CV.pdf"
              >
                Download CV
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
                </svg>
              </a>
            </div>
          </div>
          <Arm />
        </section>
        <Work />
        <section className="section shell" id="experience">
          <h2>Experience</h2>
          {roles.map(([dates, name, role, ...body]) => (
            <details key={name}>
              <summary>
                <span>{dates}</span>
                <b>{name}</b>
                <span>{role}</span>
                <i aria-hidden="true" />
              </summary>
              <div>
                {body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </section>
        <section className="section shell about" id="about">
          <h2>About me</h2>
          <div>
            <p>
              I’m Faizan, a robotics systems engineer based in Tokyo. I studied
              mechatronics at Air University in Islamabad. My teammates and I
              etched our own motor driver boards and built robots for
              competitions. I wrote the software.
            </p>
            <p>
              For my final project, I helped build a robotic hand that moved
              individual fingers in response to muscle signals. I wrote the
              software, from extracting features from muscle signals to
              controlling the hand with an Arduino.
            </p>
            <p>
              My interest in curves started at AutoCanvas. I led the team that
              built the road editor now known as{" "}
              <a className="product" href={replimap}>
                RepliMap <Arrow />
              </a>
              . I wrote its geometry engine in C#, working out how to join
              curves smoothly and keep lanes at the right distance from the
              road’s centerline.
            </p>
            <div className="links">
              <a href="https://doi.org/10.1109/SIET.2018.8693177">
                Read our EMG paper <Arrow />
              </a>
              <a href={github + "/motion-planning"}>
                Motion planning experiments <Arrow />
              </a>
            </div>
          </div>
        </section>
        <Hobbies />
      </main>
      <footer className="shell">
        <b>Faizan Ali</b>
        <a href={linkedin}>
          LinkedIn <Arrow />
        </a>
        <a href={github}>
          GitHub <Arrow />
        </a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
