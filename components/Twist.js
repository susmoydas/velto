'use client';
// Paper "twist-flip": the image bends and turns over, showing the next image on its back.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PAD = 0.2; // canvas reaches 20% past the box on each side so the twist isn't clipped
const VS = `
uniform float uP, uW;
varying vec2 vUv; varying float vL;
void main(){
  vUv = uv;
  float lp = clamp(uP*1.7 - uv.x*.55 - (1.-uv.y)*.15, 0., 1.); lp = lp*lp*(3.-2.*lp); vL = lp;
  float a = lp*3.14159;
  vec3 p = position;
  float x = p.x;
  p.x = x*cos(a); p.z = x*sin(a) + sin(lp*3.14159)*.22*(1.-abs(x)/uW);
  p.xy *= 1. - .07*sin(uP*3.14159);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
}`;
const FS = `
uniform sampler2D uA, uB; uniform float uRa, uRb, uBox, uR;
varying vec2 vUv; varying float vL;
vec2 cover(vec2 uv, float r){ float k = r/uBox; if(k>1.) uv.x=(uv.x-.5)/k+.5; else uv.y=(uv.y-.5)*k+.5; return uv; }
void main(){
  vec2 q = abs(vUv-.5)*vec2(uBox,1.); vec2 h = vec2(uBox,1.)*.5 - uR;
  if (length(max(q-h,0.)) > uR) discard;
  vec3 c = gl_FrontFacing ? texture2D(uA, cover(vUv,uRa)).rgb : texture2D(uB, cover(vec2(1.-vUv.x,vUv.y),uRb)).rgb;
  c *= 1. - .28*sin(vL*3.14159);
  gl_FragColor = vec4(c,1.);
}`;
const cache = new Map();
const loader = typeof window !== 'undefined' ? new THREE.TextureLoader() : null;
const tex = (src) => {
  if (!cache.has(src))
    cache.set(
      src,
      new Promise((r, j) =>
        loader.load(
          src,
          (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.minFilter = THREE.LinearFilter;
            r(t);
          },
          undefined,
          j,
        ),
      ),
    );
  return cache.get(src);
};

// snapBack: going back to the first image happens instantly, so only one card flips at a time on hover.
export default function Twist({
  srcs,
  index = 0,
  radius = 18,
  dur = 1100,
  className = '',
  alt = '',
  snapBack = false,
}) {
  const box = useRef(null);
  const st = useRef(null);
  useEffect(() => {
    const el = box.current;
    const cv = document.createElement('canvas');
    cv.className = 'tw__cv';
    el.appendChild(cv);
    let ren;
    try {
      ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch (e) {
      cv.remove();
      return;
    }
    ren.setPixelRatio(Math.min(devicePixelRatio, 2));
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
    cam.position.z = (0.5 * (1 + 2 * PAD)) / Math.tan((15 * Math.PI) / 180);
    const u = {
      uP: { value: 0 },
      uW: { value: 0.5 },
      uA: { value: null },
      uB: { value: null },
      uRa: { value: 1 },
      uRb: { value: 1 },
      uBox: { value: 1 },
      uR: { value: 0.03 },
    };
    const scene = new THREE.Scene();
    let mesh = null;
    const setPh = (n) => {
      const im = el.querySelector('.tw__ph');
      if (im) im.src = srcs[n];
    };
    const s = { ren, scene, cam, u, cur: index, anim: null, dead: false };
    const draw = () => {
      if (u.uA.value) {
        ren.render(scene, cam);
        el.classList.add('tw--gl');
      }
    };
    const fit = () => {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      ren.setSize(w * (1 + 2 * PAD), h * (1 + 2 * PAD), false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      u.uBox.value = w / h;
      u.uW.value = w / h / 2;
      u.uR.value = radius / h;
      if (mesh) {
        scene.remove(mesh);
        mesh.geometry.dispose();
      }
      mesh = new THREE.Mesh(new THREE.PlaneGeometry(w / h, 1, 40, 40), mat);
      scene.add(mesh);
      draw();
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: VS,
      fragmentShader: FS,
      side: THREE.DoubleSide,
      transparent: true,
    });
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    tex(srcs[index])
      .catch(() => null)
      .then((t) => {
        if (!t) return;
        if (s.dead) return;
        u.uA.value = t;
        u.uB.value = t;
        u.uRa.value = u.uRb.value = t.image.width / t.image.height;
        draw();
      });
    s.to = async (n, d) => {
      const t = await tex(srcs[n]).catch(() => null);
      if (!t || s.dead || !u.uA.value) {
        setPh(n);
        return;
      }
      if (s.anim) {
        cancelAnimationFrame(s.anim);
        u.uA.value = u.uB.value;
        u.uRa.value = u.uRb.value;
      }
      u.uB.value = t;
      u.uRb.value = t.image.width / t.image.height;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / d);
        u.uP.value = p;
        draw();
        if (p < 1) s.anim = requestAnimationFrame(step);
        else {
          s.anim = null;
          u.uA.value = t;
          u.uRa.value = u.uRb.value;
          u.uP.value = 0;
          draw();
        }
      };
      s.anim = requestAnimationFrame(step);
    };
    s.snap = async (n) => {
      const t = await tex(srcs[n]).catch(() => null);
      if (!t) {
        setPh(n);
        return;
      }
      if (s.dead) return;
      cancelAnimationFrame(s.anim);
      s.anim = null;
      u.uA.value = u.uB.value = t;
      u.uRa.value = u.uRb.value = t.image.width / t.image.height;
      u.uP.value = 0;
      draw();
    };
    st.current = s;
    return () => {
      s.dead = true;
      cancelAnimationFrame(s.anim);
      ro.disconnect();
      mesh?.geometry.dispose();
      mat.dispose();
      ren.dispose();
      ren.forceContextLoss();
      cv.remove();
    };
  }, []); // eslint-disable-line
  useEffect(() => {
    const s = st.current;
    if (!s) {
      const im = box.current?.querySelector('.tw__ph');
      if (im) im.src = srcs[index];
      return;
    }
    if (s.cur !== index) {
      s.cur = index;
      if (snapBack && index === 0) s.snap(0);
      else s.to(index, dur);
    }
  }, [index, dur, snapBack]); // eslint-disable-line
  return (
    <div ref={box} className={'tw ' + className}>
      <img src={srcs[0]} alt={alt} className="tw__ph" />
    </div>
  );
}
