// 3D-achtergrond: golvend deeltjesveld + wapperende lichtlinten in de logokleuren.
// Bron voor js/scene3d.min.js — opnieuw bouwen met: npx esbuild src/scene3d.js --bundle --minify --format=esm --outfile=js/scene3d.min.js
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute,
  ShaderMaterial, Points, AdditiveBlending, Mesh, PlaneGeometry, Color, Fog,
} from 'three';

export function startScene(canvas, { reduced = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  scene.fog = new Fog(0x000000, 8, 30);
  const camera = new PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 2.4, 9);

  const blue = new Color('#00a5f1');
  const uniforms = { uTime: { value: 0 }, uColor: { value: blue }, uScroll: { value: 0 } };

  // Deeltjesveld
  const COLS = 180, ROWS = 90;
  const pos = new Float32Array(COLS * ROWS * 3);
  const seed = new Float32Array(COLS * ROWS);
  let i = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      pos[i * 3] = (c / (COLS - 1) - 0.5) * 34;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = (r / (ROWS - 1) - 0.5) * 22 - 4;
      seed[i] = Math.random();
      i++;
    }
  }
  const pg = new BufferGeometry();
  pg.setAttribute('position', new BufferAttribute(pos, 3));
  pg.setAttribute('aSeed', new BufferAttribute(seed, 1));
  const pm = new ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `
      uniform float uTime; uniform float uScroll; attribute float aSeed; varying float vA;
      void main(){
        vec3 p = position;
        float w = sin(p.x*0.35 + uTime*0.6) * 0.7 + cos(p.z*0.45 + uTime*0.45) * 0.55
                + sin((p.x+p.z)*0.18 - uTime*0.3) * 0.9;
        p.y = w - 2.2 - uScroll*1.5;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.55 + 0.45*sin(uTime*2.0 + aSeed*40.0);
        gl_PointSize = (2.2 + aSeed*2.6) * tw * (9.0 / -mv.z);
        vA = smoothstep(-26.0, -4.0, mv.z) * (0.35 + 0.65*smoothstep(-1.0, 1.4, w));
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(mix(uColor, vec3(1.0), a*0.35), a * vA);
      }`,
  });
  scene.add(new Points(pg, pm));

  // Lichtlinten ("manen")
  const ribbons = [];
  for (let k = 0; k < 5; k++) {
    const geo = new PlaneGeometry(26, 0.06 + k * 0.025, 300, 1);
    const mat = new ShaderMaterial({
      uniforms: { ...uniforms, uK: { value: k } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `
        uniform float uTime; uniform float uK; varying float vU;
        void main(){
          vec3 p = position; vU = uv.x;
          float t = uTime*0.35 + uK*1.3;
          p.y += sin(p.x*0.28 + t)*1.1 + sin(p.x*0.11 - t*0.7)*1.6 + uK*0.35 - 0.2;
          p.z += cos(p.x*0.21 + t*0.8)*1.8 - 2.0 - uK*0.6;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
        }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uK; varying float vU;
        void main(){
          float edge = smoothstep(0.0,0.18,vU) * smoothstep(1.0,0.82,vU);
          gl_FragColor = vec4(uColor, edge * (0.5 - uK*0.07));
        }`,
    });
    const m = new Mesh(geo, mat);
    m.rotation.z = -0.08;
    scene.add(m);
    ribbons.push(m);
  }

  // Interactie
  const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    target.x = (e.clientX / innerWidth - 0.5) * 2;
    target.y = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 70 : 55;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const start = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = reduced ? 8 : (now - start) / 1000;
    uniforms.uTime.value = t;
    uniforms.uScroll.value = Math.min(scrollY / innerHeight, 1.2);
    cur.x += (target.x - cur.x) * 0.04;
    cur.y += (target.y - cur.y) * 0.04;
    camera.position.x = cur.x * 1.6;
    camera.position.y = 2.4 - cur.y * 0.8 + uniforms.uScroll.value * 0.6;
    camera.lookAt(0, 0.2, -3);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}
