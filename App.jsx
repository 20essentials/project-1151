import { useEffect, useRef } from "react";
import * as THREE from "./js/three.min.js";
import "./js/game.js";
import "./js/main_step1.js";
import "./js/main_step2.js";
import "materialize-css/dist/css/materialize.min.css";

export default function App() {
  const worldRef = useRef();
  const energyRef = useRef();
  const replayRef = useRef();
  const levelRef = useRef();
  const distanceRef = useRef();
  const levelCircleRef = useRef();

  useEffect(() => {
    let game = { level: 1, distance: 0, energy: 100, speed: 0, planeSpeed: 0, status: "playing" };
    let mousePos = { x: 0, y: 0 }, deltaTime = 0, oldTime = Date.now();
    let HEIGHT = window.innerHeight, WIDTH = window.innerWidth, scene, camera, renderer, airplane, sea, sky, coinsHolder, ennemiesHolder, particlesHolder, ambientLight;

    const initScene = () => {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, WIDTH / HEIGHT, 0.1, 10000);
      camera.position.set(0, 100, 200);
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(WIDTH, HEIGHT);
      renderer.shadowMap.enabled = true;
      worldRef.current.appendChild(renderer.domElement);
      ambientLight = new THREE.AmbientLight(0xdbdbdb, 0.5);
      scene.add(ambientLight);
    };

    const handleMouseMove = (e) => { mousePos = { x: e.clientX / WIDTH * 2 - 1, y: 1 - e.clientY / HEIGHT * 2 }; };
    document.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", () => { WIDTH = window.innerWidth; HEIGHT = window.innerHeight; camera.aspect = WIDTH / HEIGHT; camera.updateProjectionMatrix(); renderer.setSize(WIDTH, HEIGHT); });

    const animate = () => {
      const newTime = Date.now();
      deltaTime = newTime - oldTime;
      oldTime = newTime;
      game.distance += game.speed * deltaTime * 0.05;
      distanceRef.current.innerHTML = Math.floor(game.distance);
      energyRef.current.style.right = `${100 - game.energy}%`;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    initScene();
    animate();
  }, []);

  const styles = {
    gameHolder: { position: "absolute", width: "100%", height: "100%", background: "linear-gradient(#e4e0ba,#f7d9aa)" },
    header: { position: "absolute", top: "8vh", width: "100%", textAlign: "center", pointerEvents: "none" },
    scoreContent: { display: "inline-block", padding: "0 1em", verticalAlign: "top" },
    energyBar: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, margin: "2px", backgroundColor: "#f25346", borderRadius: "3px" }
  };

  return (
    <div style={styles.gameHolder}>
      <div style={styles.header}>
        <h1><span style={{ fontSize: "0.2em", fontStyle: "italic", display: "block", margin: "0 0 -1.5em -7em" }}>the</span>Aviator</h1>
        <h2>fly it to the end</h2>
        <div className="score">
          <div style={styles.scoreContent}>
            <div>level</div>
            <div ref={levelRef}>1</div>
            <svg viewBox="0 0 200 200"><circle r="80" cx="100" cy="100" fill="none" stroke="#d1b790" strokeWidth="24px" /><circle ref={levelCircleRef} r="80" cx="100" cy="100" fill="none" stroke="#68c3c0" strokeWidth="14px" strokeDasharray="502" /></svg>
          </div>
          <div style={styles.scoreContent}>
            <div>distance</div>
            <div ref={distanceRef}>0</div>
          </div>
          <div style={styles.scoreContent}>
            <div>energy</div>
            <div style={{ width: "60px", height: "8px", position: "relative", marginTop: "20px", borderRadius: "3px", backgroundColor: "#d1b790" }}>
              <div ref={energyRef} style={styles.energyBar}></div>
            </div>
          </div>
        </div>
      </div>
      <div ref={worldRef} style={{ width: "100%", height: "100%", position: "absolute", overflow: "hidden" }}></div>
      <div ref={replayRef} className="message message--replay">Click to Replay</div>
      <div className="message message--instructions">Grab the blue pills<span>avoid the red ones</span></div>
    </div>
  );
}

const rootEl = document.createElement("div");
document.body.appendChild(rootEl);
import { createRoot } from "react-dom/client";
createRoot(rootEl).render(<App />);
