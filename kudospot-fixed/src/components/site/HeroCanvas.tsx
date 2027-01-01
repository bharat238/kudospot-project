import { useEffect, useRef } from "react";

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

// Soft violet ribbons on paper. A single accent hue, only lightness changes.
const FRAGMENT = `
precision mediump float;
uniform vec2 res; uniform float t; uniform vec2 ptr;
void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 q = uv; q.x *= res.x / res.y;
  q += (ptr - 0.5) * 0.08;
  vec3 paper = vec3(0.977, 0.973, 0.986);
  vec3 violet = vec3(0.486, 0.227, 0.929);
  float a = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float y = 0.18 + fi * 0.21
      + 0.11 * sin(q.x * (1.5 + fi * 0.45) + t * (0.22 + fi * 0.06) + fi * 1.7)
      + 0.05 * sin(q.x * 3.7 - t * 0.17 + fi);
    float d = abs(uv.y - y);
    a += exp(-d * d * 260.0) * (0.20 - fi * 0.025) + exp(-d * 90.0) * 0.07;
  }
  a *= smoothstep(0.05, 0.75, uv.x);
  gl_FragColor = vec4(mix(paper, violet, clamp(a, 0.0, 0.6)), 1.0);
}`;

/** Decorative WebGL backdrop. Falls back to the CSS gradient behind it. */
export const HeroCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.hidden = true; return; }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

    const res = gl.getUniformLocation(program, "res");
    const time = gl.getUniformLocation(program, "t");
    const ptr = gl.getUniformLocation(program, "ptr");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointer: [number, number] = [0.5, 0.5];
    let frame = 0;
    let visible = true;

    const draw = (ms: number) => {
      gl.uniform2f(res, canvas.width, canvas.height);
      gl.uniform1f(time, ms / 1000);
      gl.uniform2f(ptr, pointer[0], pointer[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = !still && visible ? requestAnimationFrame(draw) : 0;
    };
    const resize = () => {
      // Half resolution is indistinguishable for soft gradients and far cheaper.
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.6));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.6));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!frame) draw(performance.now());
    };
    const onPointer = (e: PointerEvent) => { pointer = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight]; };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) draw(performance.now());
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      // Do not force context loss: React StrictMode reuses this canvas.
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
};
