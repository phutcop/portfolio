import { useEffect, useRef, useState } from "react";
import ChitNote from "./ChitNote";
import { GullakArt, GullakStageDecor } from "./Jar";
import { WarliWall } from "./WarliArt";
import { DESKTOP_SPOTS, GULLAK_SHARDS, MOBILE_SPOTS } from "./chitSpots";

const projects = [
  { name: "building nosta", line: "a social time capsule", kind: "product / in progress", description: "i’m building nosta, a social time capsule for sharing a memory now and choosing when it returns. the public landing page and waitlist are live; the social platform is still in prototype.", href: "https://adminsnosta.github.io/waitlist/", link: "visit nosta", image: null, results: null },
  { name: "finshyt", line: "expense analysis prototype", kind: "product / prototype", description: "i’m prototyping an expense analysis tool that imports an annual ledger, compares monthly and category spending, and answers questions from recorded transactions. it currently runs as a local demo; sign-in and data storage are not production-ready.", href: "https://phutcop.github.io/finshyt/", link: "view prototype", image: null, results: null },
  { name: "perficient one", line: "brand & website", kind: "client work / live", description: "a responsive website for a construction and project management firm, with project stories, an enquiry form, and a matching brand toolkit.", href: "https://perficientone.com/", link: "view website", image: null, results: null },
  { name: "i spy", line: "precision in the unnoticed", kind: "experiment / live", description: "a react-based project exploring invisible unicode fingerprinting to trace information leaks.", href: "https://phutcop.github.io/i-spy/", link: "view project", image: null, results: null },
  { name: "aibf 2024", line: "media volunteer", kind: "writing / event", description: "i volunteered at the ahmedabad international book festival (2024 edition) as a media volunteer, where i took notes and wrote press notes, articles, and related content throughout the 10-day event.", image: null, results: null },
  { name: "data analyst internship", line: "cnet technologies", kind: "data / experience", description: "i completed an internship at cnet technologies, ahmedabad, as a data analyst, where i analyzed leads across different features and created reports using bi tools.", image: null, results: null },
  { name: "best paper", line: "international conference", kind: "research / recognition", description: "i presented a paper titled “promoting indigenous products through digital marketing: a case for sustainable entrepreneurship” at fieis 2025 at kiss university, bhubaneshwar.", image: null, results: null },
  { name: "student editor", line: "college magazine", kind: "editorial / experience", description: "i worked as a student editor for my college magazine, contributing to content creation, editing, and overall management of the publication.", image: null, results: null },
];

const SHARD_DELAYS = {
  belly: ".40s",
  slot: ".44s",
  "leg-f": ".48s",
  "leg-b": ".51s",
  snout: ".55s",
  ear: ".59s",
  back: ".63s",
  head: ".68s",
  tail: ".72s",
};

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wasBroken = () => typeof window !== "undefined" && window.sessionStorage.getItem("gullak_broken") === "1";

function Work() {
  const [phase, setPhase] = useState(() => (wasBroken() || reducedMotion() ? "broken" : "whole"));
  const [glueStep, setGlueStep] = useState(null);
  const [liveMsg, setLiveMsg] = useState(() => (wasBroken() ? "8 chits scattered" : ""));
  const [open, setOpen] = useState(null);
  const [instant, setInstant] = useState(false);
  const [isMobile, setIsMobile] = useState(() => (typeof window !== "undefined" ? window.innerWidth <= 768 : false));
  const chitRefs = useRef([]);
  const dropBtnRef = useRef(null);
  const timers = useRef([]);
  const isGluingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach(window.clearTimeout);
      if (isGluingRef.current) {
        window.sessionStorage.removeItem("gullak_broken");
      }
    };
  }, []);

  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const dropGullak = () => {
    if (phase !== "whole") return;
    if (reducedMotion()) {
      window.sessionStorage.setItem("gullak_broken", "1");
      setPhase("broken");
      setLiveMsg("8 chits scattered");
      window.requestAnimationFrame(() => chitRefs.current[0]?.focus());
      return;
    }
    clearTimers();
    setLiveMsg("");
    setPhase("falling");
    timers.current.push(
      window.setTimeout(() => setPhase("impact"), 700),
      window.setTimeout(() => setPhase("break"), 1200),
      window.setTimeout(() => setPhase("scatter"), 1650),
      window.setTimeout(() => {
        window.sessionStorage.setItem("gullak_broken", "1");
        setPhase("broken");
        setLiveMsg("8 chits scattered");
        window.requestAnimationFrame(() => chitRefs.current[0]?.focus());
      }, 2400)
    );
  };

  const skipBreak = () => {
    clearTimers();
    window.sessionStorage.setItem("gullak_broken", "1");
    setPhase("broken");
    setLiveMsg("8 chits scattered");
    window.requestAnimationFrame(() => chitRefs.current[0]?.focus());
  };

  const glueBack = () => {
    if (phase !== "broken") return;
    clearTimers();
    setOpen(null);
    if (reducedMotion()) {
      window.sessionStorage.removeItem("gullak_broken");
      isGluingRef.current = false;
      setGlueStep(null);
      setPhase("whole");
      setLiveMsg("gullak glued back together");
      window.requestAnimationFrame(() => dropBtnRef.current?.focus());
      return;
    }
    isGluingRef.current = true;
    setPhase("gluing");
    setGlueStep("gather");
    setLiveMsg("");
    timers.current.push(
      window.setTimeout(() => setGlueStep("seam"), 1400),
      window.setTimeout(() => setGlueStep("hop"), 1800),
      window.setTimeout(() => {
        isGluingRef.current = false;
        window.sessionStorage.removeItem("gullak_broken");
        setGlueStep(null);
        setPhase("whole");
        setLiveMsg("gullak glued back together");
        window.requestAnimationFrame(() => dropBtnRef.current?.focus());
      }, 2600)
    );
  };

  const pick = (index) => {
    if (phase !== "broken") return;
    const rect = chitRefs.current[index]?.getBoundingClientRect();
    setOpen({ index, rect: rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null });
  };

  const close = () => {
    const i = open?.index;
    setOpen(null);
    if (i != null) window.requestAnimationFrame(() => chitRefs.current[i]?.focus());
  };

  const spots = isMobile ? MOBILE_SPOTS : DESKTOP_SPOTS;
  const showChits = phase === "scatter" || phase === "broken" || (phase === "gluing" && glueStep === "gather");
  const showShards = phase === "break" || phase === "scatter" || phase === "broken" || (phase === "gluing" && glueStep === "gather");

  return (
    <>
      <WarliWall variant="works" />
      <div className="work-inner in-work">
        <div className="in-work-heading">
          <span className="desk-eyebrow">few of many upcoming</span>
          <h2 className="work-title">pick a chit. <em>unfold a story.</em></h2>
        </div>

        <div className={`gullak-stage phase-${phase} ${glueStep ? `glue-${glueStep}` : ""}`} role="group" aria-label="A clay gullak on a shelf above 8 project chits">
          <GullakStageDecor state={phase === "whole" ? "whole" : "other"} mobile={isMobile} />

          {(phase === "whole" || phase === "falling" || phase === "impact") && (
            <button
              type="button"
              className={`gullak-actor phase-${phase}`}
              aria-label="Drop the gullak to reveal the chits"
              onClick={dropGullak}
              disabled={phase !== "whole"}
            >
              <GullakArt cracked={phase === "impact"} />
            </button>
          )}

          {phase === "gluing" && (glueStep === "seam" || glueStep === "hop") && (
            <div className={`gullak-repair-actor glue-${glueStep}`} aria-hidden="true">
              <GullakArt seaming={glueStep === "seam"} />
            </div>
          )}

          {phase === "gluing" && glueStep === "hop" && (
            <div className="gullak-shelf-dust" aria-hidden="true">
              <span className="dust-puff s1" />
              <span className="dust-puff s2" />
              <span className="dust-puff s3" />
            </div>
          )}

          {phase === "impact" && (
            <div className="gullak-dust" aria-hidden="true">
              <span className="dust-puff d1" />
              <span className="dust-puff d2" />
              <span className="dust-puff d3" />
              <span className="dust-puff d4" />
            </div>
          )}

          {showShards && (
            <div className="gullak-shards" aria-hidden="true">
              {GULLAK_SHARDS.map((shard) => (
                <div
                  key={shard.id}
                  className="gullak-shard"
                  style={{
                    clipPath: shard.clip,
                    "--dx": shard.dx,
                    "--dy": shard.dy,
                    "--rot": shard.rot,
                    "--s-delay": SHARD_DELAYS[shard.id] || ".45s",
                  }}
                >
                  <GullakArt cracked />
                </div>
              ))}
            </div>
          )}

          {showChits && (
            <div className={`gullak-chits ${phase === "broken" ? "is-ready" : ""}`}>
              {projects.map((project, index) => {
                const [x, y, r, arc] = spots[index];
                const cx = `${((50 - x) / (isMobile ? 15 : 11.5)) * 100}%`;
                const cy = `${(((isMobile ? 74 : 68) - y) / (isMobile ? 10.9 : 13.9)) * 100}%`;
                return (
                  <button
                    key={project.name}
                    ref={(el) => (chitRefs.current[index] = el)}
                    type="button"
                    className={`gullak-chit ${open?.index === index ? "taken" : ""}`}
                    style={{
                      "--tx": `${x}%`,
                      "--ty": `${y}%`,
                      "--cx": cx,
                      "--cy": cy,
                      "--r": `${r}deg`,
                      "--arc": `${arc}px`,
                      "--chit-order": index,
                    }}
                    aria-label={`Open chit ${index + 1}: ${project.name}`}
                    onClick={() => pick(index)}
                    tabIndex={phase === "broken" ? 0 : -1}
                  >
                    <span className="chit-num">{index + 1}</span>
                    <span className="chit-tooltip" aria-hidden="true">{project.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="sr-only" aria-live="polite">
          {liveMsg}
        </div>

        <div className="gullak-controls">
          {phase === "whole" && (
            <>
              <button ref={dropBtnRef} type="button" className="gullak-drop-btn" aria-label="Drop the gullak to reveal the chits" onClick={dropGullak}>
                tap to drop it <span aria-hidden="true">↓</span>
              </button>
              <button type="button" className="jar-skip" onClick={skipBreak}>
                skip
              </button>
            </>
          )}
          {(phase === "broken" || phase === "gluing") && (
            <>
              <p className="jar-caption">{phase === "gluing" ? "putting the gullak back together" : "pick a scattered chit"}</p>
              <div className="gullak-broken-actions">
                <button type="button" className="gullak-glue-btn" disabled={phase === "gluing"} onClick={glueBack}>
                  {phase === "gluing" ? "gluing..." : "glue it back"}
                </button>
                {phase === "broken" && (
                  <button
                    type="button"
                    className={`jar-skip ${instant ? "is-on" : ""}`}
                    aria-pressed={instant}
                    onClick={() => setInstant((v) => !v)}
                  >
                    {instant ? "keep animation" : "skip animation"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {open && (
          <ChitNote
            project={projects[open.index]}
            index={open.index}
            total={projects.length}
            fromRect={open.rect}
            instant={instant}
            onClose={close}
          />
        )}
      </div>
    </>
  );
}

export default Work;
