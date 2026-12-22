import * as T from "three";
import { artwork } from "./art";

export type Pose = {
  id: number;
  x: number;
  y: number;
  w: number;
  rx: number;
  ry: number;
  rz: number;
  inside?: boolean;
};
const vertexShader = `
varying vec3 n,p,v;
void main(){
 p=position;
 n=normalize(normalMatrix*normal);
 vec4 mv=modelViewMatrix*vec4(position,1.);
 v=-mv.xyz;
 gl_Position=projectionMatrix*mv;
}`;
const fragmentShader = `
uniform sampler2D art;
uniform float kind,time;
varying vec3 n,p,v;
float noise(vec2 st){return fract(sin(dot(st,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 uv=p.xy/vec2(1.,.63)+.5;
 vec3 N=normalize(n),V=normalize(v),R=reflect(-V,N);
 float f=pow(1.-abs(dot(N,V)),3.);
 float band=uv.y+.23*uv.x+.29*R.y+.36*R.x-.61+.39*sin(time*.83+R.x);
 float l=exp(-12.*band*band);
 float shine=pow(max(0.,dot(R,normalize(vec3(.32,.42,1.)))),18.);
 float grain=noise(floor(uv*1450.))-.5;
 vec3 base;
 if(kind<.5){
  base=vec3(.945,.895,.98)+.08*l+.035*cos(vec3(1.,3.,5.)+band*6.)+.13*shine;
 }else if(kind<1.5){
  base=mix(vec3(.36,0.,.73),vec3(.59,0.,.945),uv.y*.75+.18);
  base+=l*mix(vec3(.29,.21,.11),vec3(.105,.30,.125),smoothstep(.05,.68,uv.x+.18*sin(time)));
  base+=.11*shine+.005*cos(95.*length(uv-vec2(.98,-.55)))*l;
 }else{
  base=vec3(.12,.045,.225)+.095*l+.055*shine+.04*(noise(vec2(floor(uv.y*1800.),1.))-.5);
 }
 base+=.022*grain+.36*f;
 vec4 a=texture2D(art,uv);
 vec3 col=mix(base,a.rgb*(.94+.12*l-.33*abs(R.x)),a.a*.97);
 if(abs(p.z)<.0068) col=mix(base*.59,vec3(1.),.15+.73*pow(abs(N.y*.76+N.x*.62),4.));
 gl_FragColor=vec4(col,1.);
}`;
export function renderer(host: HTMLElement) {
  const art = [0, 1, 2].map((i) => artwork(i));
  const outline = document.querySelector<HTMLImageElement>(".outline")!;
  outline.src = artwork(1, true).toDataURL();
  const canvas = document.createElement("canvas");
  const gl = location.search.includes("flat")
    ? null
    : canvas.getContext("webgl2", {
        antialias: true,
        alpha: true,
        stencil: true,
      });
  if (!gl || !gl.getContextAttributes()?.stencil) {
    const items = Array.from({ length: 22 }, () => {
      const el = document.createElement("div");
      el.className = "flat";
      host.append(el);
      return el;
    });
    const urls = art.map((c) => "url(" + c.toDataURL() + ")");
    return (
      poses: Pose[],
      w: number,
      h: number,
      time: number,
      hole: number,
    ) => {
      host.style.perspective = 2 * h + "px";
      items.forEach((el, i) => {
        const o = poses[i];
        el.hidden = !o;
        if (!o) return;
        const { x, y, w: size, rx, ry, rz, id } = o;
        el.style.backgroundImage =
          urls[id] +
          "," +
          [
            "linear-gradient(130deg,#fff,#eccdff,#fff)",
            "linear-gradient(150deg,#5c00ba,#9600f1,#c96cff,#8800e3)",
            "linear-gradient(120deg,#200044,#4a0089,#140a32)",
          ][id];
        el.style.width = size + "px";
        el.style.transform = `translate(-50%,-50%) translate(${x - w / 2}px,${y - h / 2}px) rotateZ(${-rz}rad) rotateY(${ry}rad) rotateX(${rx}rad)`;
        el.style.clipPath =
          o.inside && hole
            ? `inset(${Math.max(0, (size - hole) * 0.315)}px ${Math.max(0, (size - hole) / 2)}px round 5%)`
            : "";

        el.style.maskImage =
          hole && !o.inside
            ? "linear-gradient(black 0 0),linear-gradient(black 0 0)"
            : "";
        el.style.maskSize = "100% 100%, " + hole + "px " + hole * 0.63 + "px";
        el.style.maskPosition = "center";
        el.style.maskRepeat = "no-repeat";
        el.style.maskComposite = "exclude";
      });
    };
  }
  const r = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
    stencil: true,
  });
  host.append(canvas);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera();
  const path = new T.Shape();
  path.moveTo(-0.46, -0.315);
  path.lineTo(0.46, -0.315);
  path.absarc(0.46, -0.275, 0.04, -Math.PI / 2, 0, false);
  path.lineTo(0.5, 0.275);
  path.absarc(0.46, 0.275, 0.04, 0, Math.PI / 2, false);
  path.lineTo(-0.46, 0.315);
  path.absarc(-0.46, 0.275, 0.04, Math.PI / 2, Math.PI, false);
  path.lineTo(-0.5, -0.275);
  path.absarc(-0.46, -0.275, 0.04, Math.PI, 1.5 * Math.PI, false);

  const box = new T.ExtrudeGeometry(path, {
    depth: 0.008,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 4,
    curveSegments: 10,
  });
  box.translate(0, 0, -0.004);
  const textures = art.map((a) => new T.CanvasTexture(a));
  const meshes = Array.from({ length: 22 }, () => {
    const m = new T.Mesh(
      box,
      new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          art: { value: textures[0] },
          kind: { value: 0 },
          time: { value: 0 },
        },
        stencilRef: 1,
        stencilZPass: T.KeepStencilOp,
      }),
    );
    scene.add(m);
    return m;
  });
  const mask = new T.Mesh(
    new T.ShapeGeometry(path),
    new T.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      depthTest: false,
      stencilWrite: true,
      stencilRef: 1,
      stencilFunc: T.AlwaysStencilFunc,
      stencilZPass: T.ReplaceStencilOp,
    }),
  );
  mask.renderOrder = -1;
  scene.add(mask);
  let width = 0,
    height = 0;
  return (poses: Pose[], w: number, h: number, time: number, hole: number) => {
    if (width !== w || height !== h) {
      width = w;
      height = h;
      r.setPixelRatio(Math.min(devicePixelRatio, 1.8));
      r.setSize(w, h);
      camera.near = h * 0.4;
      camera.position.z = 2 * h;
      camera.fov = (2 * Math.atan(0.25) * 180) / Math.PI;
      camera.aspect = w / h;
      camera.far = h * 6;
      camera.updateProjectionMatrix();
    }
    mask.visible = hole > 0;
    mask.scale.setScalar(hole);
    meshes.forEach((m, i) => {
      const o = poses[i];
      m.visible = !!o;
      if (!o) return;
      m.position.set(o.x - w / 2, h / 2 - o.y, i * 0.35);
      m.scale.setScalar(o.w);
      m.rotation.set(o.rx, o.ry, o.rz, "ZYX");
      const mat = m.material;
      m.renderOrder = i;
      mat.depthTest = poses.length < 2;
      mat.stencilWrite = hole > 0;
      mat.stencilFunc = o.inside ? T.EqualStencilFunc : T.NotEqualStencilFunc;
      mat.uniforms.kind.value = o.id;
      mat.uniforms.time.value = time;
      mat.uniforms.art.value = textures[o.id];
    });
    r.render(scene, camera);
  };
}
