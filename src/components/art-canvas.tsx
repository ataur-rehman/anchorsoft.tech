"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Original moving artwork: fine flowing ridges, like a macro photograph of
 * something soft, drawn live by a small shader in four colours. It leans
 * toward the pointer, pauses off screen and falls back to a gradient
 * where WebGL is missing.
 */

import type { Palette } from "@/lib/palettes";

const vert = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const frag = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float seed;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);
  vec2 d=p-m;p+=d*.18*exp(-dot(d,d)*3.);
  float T=t*.06;
  vec2 q=vec2(fbm(p*1.1+vec2(0.,T)),fbm(p*1.1+vec2(5.2,1.3)-T));
  vec2 w=vec2(fbm(p*1.4+2.*q+vec2(1.7,9.2)+T*.7),fbm(p*1.4+2.*q+vec2(8.3,2.8)-T*.5));
  float f=fbm(p*1.2+2.4*w);
  float lines=sin((p.x*1.4+p.y*.5+w.x*2.6+f*1.6)*24.);
  float ridge=smoothstep(.05,1.,lines*.5+.5);
  float fold=smoothstep(.25,.85,f+.25*w.y);
  vec3 col=mix(c0,c1,smoothstep(.05,.6,fold));
  col=mix(col,c2,smoothstep(.45,.95,fold)*(.55+.45*ridge));
  col=mix(col,c3,pow(smoothstep(.62,1.,fold*ridge+.1*w.x),2.)*.85);
  col*=.84+.16*ridge;
  col*=1.-.35*smoothstep(.45,1.2,length(uv-.5)*1.3);
  gl_FragColor=vec4(col,1.);
}`;

function rgb(hex: string) {
  const v = parseInt(hex.slice(1), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

export function ArtCanvas({ palette, seed = 1, className }: { palette: Palette; seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (k: string) => gl.getUniformLocation(prog, k);
    const uR = u("r"), uT = u("t"), uM = u("m");
    gl.uniform1f(u("seed"), seed);
    palette.forEach((c, i) => gl.uniform3fv(u(`c${i}`), rgb(c)));

    // Draw at reduced resolution: the art is soft, and this keeps it light.
    let scale = Math.min(window.devicePixelRatio || 1, 2) * 0.75;
    // On slow machines, draw fewer pixels; if still slow, hold a still frame.
    let last = 0, slow = 0, frames = 0, still = false;
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uR, w, h);
      if (still) gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const mouse = { x: 0.6, y: 0.2, tx: 0.6, ty: 0.2 };
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      const s = Math.min(b.width, b.height);
      mouse.tx = (e.clientX - b.left - b.width / 2) / s;
      mouse.ty = -(e.clientY - b.top - b.height / 2) / s;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now() - seed * 9000;
    const draw = (now: number) => {
      if (still) return;
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      if (last && now - last > 45) slow++;
      last = now;
      if (++frames === 40) {
        if (slow > 20 && scale > 0.4) {
          scale = Math.max(0.4, scale * 0.6);
          resize();
        } else if (slow > 20) still = true;
        frames = 0;
        slow = 0;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [palette, seed]);

  return (
    <div
      className={cn("absolute inset-0", className)}
      style={{ background: `radial-gradient(120% 90% at 70% 30%, ${palette[2]}, ${palette[1]} 45%, ${palette[0]})` }}
      aria-hidden="true"
    >
      <canvas ref={ref} className="block size-full" />
    </div>
  );
}
