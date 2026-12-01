import Shera from "../components/Shera";
import { WarliWall } from "../components/WarliArt";

const FIRST_NAME = "yashraj".split("");
const LAST_NAME = "dave.".split("");

function Home({ onNext }) {
  return (
    <>
      <WarliWall variant="home" />
      <div className="home-inner studio-home">
      <div className="studio-home-grid">
        <div className="studio-home-copy">
          <span className="home-salutation">hello, i’m</span>
          <h1 className="home-title">
            <span className="sr-only">yashraj dave.</span>
            <span className="name-line name-first" aria-hidden="true">
              {FIRST_NAME.map((ch, i) => (
                <span key={i} className="name-char" style={{ "--i": i }}>{ch}</span>
              ))}
            </span>
            <span className="name-line name-second" aria-hidden="true">
              {LAST_NAME.map((ch, i) => (
                <span key={i} className="name-char" style={{ "--i": FIRST_NAME.length + i }}>{ch}</span>
              ))}
              <svg className="name-underline" viewBox="0 0 220 18" fill="none" preserveAspectRatio="none">
                <path
                  d="M4 11 Q 64 4, 128 10 T 216 7"
                  pathLength="1"
                  stroke="currentColor"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="home-text">i’m a final-year computer engineering student working across design, code, data and words. here’s what i’ve made along the way.</p>
          <button type="button" className="home-enter" onClick={onNext}>
            about me <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="studio-home-art">
          <Shera />
        </div>
      </div>
      </div>
    </>
  );
}

export default Home;
