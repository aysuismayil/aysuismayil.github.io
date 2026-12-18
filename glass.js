import * as T from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";
const host = document.querySelector("#glass");
const canvas = document.createElement("canvas");
const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
if (context) draw();
function draw() {
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 4;
  const material = new T.ShaderMaterial({
    uniforms: { phase: { value: 0 } },
    vertexShader: `varying vec3 n; varying vec3 p;
      void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 n; varying vec3 p; uniform float phase;
    void main(){
      vec3 N=normalize(n);
      float rim=pow(1.-abs(N.z),1.7);
      float a=atan(p.y,p.x)+phase;
      float band=sin(3.*a+4.*N.y+N.x*2.);
      vec3 ink=mix(vec3(.21,.11,.58),vec3(.38,.94,1.),.5+.5*band);
      ink=mix(ink,vec3(1.,.63,.9),pow(max(0.,cos(a*2.+N.x*2.)),4.));
      float shine=pow(abs(sin(N.y*3.+N.x*1.5+a)),30.);
      gl_FragColor=vec4(ink*(.46+.49*N.z)+rim*.85+shine*.55,.95);
    }`,
  });
  class Ribbon extends T.Curve {
    getPoint(t) {
      const a = t * 2 * Math.PI,
        r = 0.68 + 0.075 * Math.sin(3 * a);
      return new T.Vector3(
        r * Math.cos(a),
        r * Math.sin(a),
        0.23 * Math.cos(3 * a),
      );
    }
  }
  const ring = new T.Mesh(
    new T.TubeGeometry(new Ribbon(), 180, 0.135, 32, true),
    material,
  );
  scene.add(ring);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  function resize() {
    renderer.setSize(host.clientWidth, host.clientWidth, false);
  }
  resize();
  new ResizeObserver(resize).observe(host);
  let x = 0,
    y = 0,
    visible = false;
  addEventListener("pointermove", (e) => {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  });
  function frame(ms) {
    ring.rotation.x += (-0.23 + y * 0.5 - ring.rotation.x) * 0.055;
    ring.rotation.y += (x * 0.55 - ring.rotation.y) * 0.055;
    ring.rotation.z = ms * 0.00012 + scrollY * 0.001;
    material.uniforms.phase.value = ms * 0.00018 + scrollY * 0.003;
    renderer.render(scene, camera);
  }
  const media = matchMedia("(min-width:851px) and (pointer:fine)");
  function update() {
    renderer.setAnimationLoop(
      visible && !document.hidden && media.matches ? frame : null,
    );
    canvas.hidden = !media.matches;
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  }).observe(host);
  document.addEventListener("visibilitychange", update);
  media.addEventListener("change", update);
  frame(0);
  host.append(canvas);
}
