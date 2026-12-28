/* Tong halqasi: ichidan olov yuradigan shisha halqa (WebGL, kutubxonasiz).
   holat() har kadrda: { cx, cy, R: piksel; a: yorug' burchak; kuch; keng; nur: burchak nurlari } */
window.halqaYasa = (kanvas, holat, tinch) => {
  const gl = kanvas.getContext("webgl", { antialias: false, premultipliedAlpha: true });
  if (!gl) { kanvas.classList.add("oddiy"); return; }
  const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const F = `precision highp float;
    uniform vec2 o,c;uniform float R,t,a,kuch,keng,px,nur;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
    float fb(vec2 p){return n(p)*.6+n(p*2.1+3.)*.28+n(p*4.3+7.)*.12;}
    vec3 olov(float x){vec3 k=mix(vec3(.035,.036,.044),vec3(.5,.07,.015),smoothstep(.02,.34,x));k=mix(k,vec3(.95,.25,.045),smoothstep(.28,.6,x));k=mix(k,vec3(1.,.6,.24),smoothstep(.55,.88,x));return mix(k,vec3(1.,.87,.66),smoothstep(.86,1.18,x));}
    void main(){
      vec2 f=vec2(gl_FragCoord.x,o.y-gl_FragCoord.y),p=(f-c)/R;p.y=-p.y;
      float r=length(p),th=atan(p.y,p.x),d=th-a;d=atan(sin(d),cos(d));
      float ri=.745,e=1.4*px/R,oq=fb(p/max(r,.01)*2.4+vec2(r*2.6-t*.13,t*.09));
      float dk=d/keng,L=exp(-dk*dk)*kuch;
      float u=clamp((r-ri)/(1.-ri),0.,1.);
      float isi=L*(.66+.62*oq)*(.52+.62*u);
      vec3 b=olov(isi)+vec3(.09,.092,.105)*pow(u,3.)*(.5+.8*n(p/max(r,.01)*2.8+t*.1))*min(kuch,1.);
      b*=.8+.3*smoothstep(0.,.2,u)*smoothstep(1.02,.7,u);
      float band=smoothstep(ri-e,ri+e,r)*smoothstep(1.+e,1.-e,r);
      vec3 k=b*band;
      float to=abs(r-1.)*R/px,ti=abs(r-ri)*R/px,am=min(kuch,1.);
      k+=vec3(1.,.93,.86)*exp(-to*to*.55)*(.22*am+L*1.05);
      k+=vec3(1.,.8,.66)*exp(-ti*ti*.6)*(.12*am+L*.55);
      float tash=max(r-1.,0.),ich=max(ri-r,0.);
      if(r>1.){k+=vec3(1.,.66,.42)*L*exp(-tash*26.)*.62+vec3(1.,.27,.06)*L*(exp(-tash*7.)*.36+exp(-tash*2.6)*.11);}
      if(r<ri){k+=vec3(1.,.42,.14)*L*exp(-ich*24.)*.32;float m=length((p-vec2(0.,.28))*vec2(1.,1.5));k+=vec3(.92,.21,.03)*exp(-m*m*6.5)*.62*kuch*(.8+.35*oq)*smoothstep(0.,.14,ich);}
      // chap yuqoridan tushgan xira nur
      vec2 g=f/o.y;float s=g.x*.86-g.y*.52*(o.y/o.x)*1.6;
      float s1=(s-.02)/.05,s2=(s-.17)/.035;k+=vec3(.52,.55,.62)*nur*(.16*exp(-s1*s1)+.1*exp(-s2*s2))*exp(-g.y*2.1)*(.7+.4*n(vec2(s*40.,t*.12)));
      k+=(h(gl_FragCoord.xy+fract(t))-.5)/210.;k=max(k,0.);
      gl_FragColor=vec4(k,clamp(max(k.r,max(k.g,k.b))*1.4,0.,1.)*(1.-band)+band*min(1.,am*1.2));
    }`;
  let U = {}, px = 1, korinadi = true, kut = 0, kadrlar = 0;
  const sozla = () => {
  const pr = gl.createProgram();
  for (const [tur, kod] of [[gl.VERTEX_SHADER, V], [gl.FRAGMENT_SHADER, F]]) {
    const s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); if (!gl.isContextLost()) kanvas.classList.add("oddiy"); return false; }
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const joy = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(joy); gl.vertexAttribPointer(joy, 2, gl.FLOAT, false, 0, 0);
  ["o", "c", "R", "t", "a", "kuch", "keng", "px", "nur"].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));
  return true;
  };
  if (!sozla()) return;
  const olcham = () => {
    px = Math.min(devicePixelRatio || 1, 1.5);
    kanvas.width = Math.round(kanvas.clientWidth * px); kanvas.height = Math.round(kanvas.clientHeight * px);
    gl.viewport(0, 0, kanvas.width, kanvas.height);
    if (tinch) chiz(4000);
  };
  const chiz = (v) => {
    if (gl.isContextLost()) return;
    const q = holat(v / 1000, kanvas.clientWidth, kanvas.clientHeight);
    gl.uniform2f(U.o, kanvas.width, kanvas.height); gl.uniform2f(U.c, q.cx * px, q.cy * px);
    gl.uniform1f(U.R, q.R * px); gl.uniform1f(U.t, tinch ? 4 : (v / 1000) % 3000); gl.uniform1f(U.a, q.a);
    gl.uniform1f(U.kuch, q.kuch); gl.uniform1f(U.keng, q.keng); gl.uniform1f(U.px, px); gl.uniform1f(U.nur, q.nur || 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); kadrlar++;
  };
  const yur = (v) => { kut = 0; if (!korinadi) return; chiz(v); kut = requestAnimationFrame(yur); };
  kanvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  kanvas.addEventListener("webglcontextrestored", () => { if (sozla()) olcham(); });
  // Sahifa fonda ochilsa, brauzer animatsiyani to'xtatadi: tayyor holatdagi bitta kadrni o'zimiz chizamiz
  setTimeout(() => { if (kadrlar < 6) { olcham(); chiz(performance.now()); chiz(performance.now() + 9000); } }, 1200);
  new ResizeObserver(olcham).observe(kanvas);
  if (!tinch) new IntersectionObserver(([e]) => { korinadi = e.isIntersecting; if (korinadi && !kut) kut = requestAnimationFrame(yur); }).observe(kanvas);
};
