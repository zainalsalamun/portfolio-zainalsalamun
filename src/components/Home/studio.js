import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function studio(canvas, symbol) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4, 4, 4, -4, .1, 60);
  camera.position.z = 20;
  const group = parent => {
    const obj = new T.Group();
    parent.add(obj);
    return obj;
  };
  const root = group(scene), monitor = group(root), base = group(root);
  const keys = group(root), mouse = group(root), screen = group(monitor);
  const cream = 0xfff2d6, edge = 0xc1b299, dark = 0x272526, orange = 0xff5214;
  const geometries = new Map(), materials = new Map();
  function box(parent, color, w, h, d, x, y, z, r = .035) {
    const key = [w,h,d,r].join();
    if (!geometries.has(key)) geometries.set(key, new RoundedBoxGeometry(w,h,d,3,r));
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({color}));
    const obj = new T.Mesh(geometries.get(key), materials.get(color));
    obj.position.set(x,y,z);
    parent.add(obj);
    return obj;
  }
  box(monitor,cream,3.64,3.6,2.76,0,.46,0,.23);
  box(monitor,edge,3.66,3.56,.09,0,.46,1.02);
  box(monitor,cream,3.71,3.65,.54,0,.46,1.23,.16);
  box(monitor,edge,3.21,2.46,.14,0,.78,1.48,.07);
  box(monitor,dark,3.08,2.33,.23,0,.78,1.5,.115);
  const display = document.createElement("canvas");
  display.width = 640;
  display.height = 480;
  const ctx = display.getContext("2d");
  const texture = new T.CanvasTexture(display);
  texture.colorSpace = T.SRGBColorSpace;
  const face = new T.Mesh(new T.PlaneGeometry(2.88,2.13), new T.MeshBasicMaterial({map:texture}));
  face.position.set(0,.78,1.62);
  screen.add(face);
  let last;
  function paint(chapter) {
    if (chapter === last) return;
    last = chapter;
    ctx.fillStyle = "#191a1a";
    ctx.fillRect(0,0,640,480);
    ctx.fillStyle = "#ffdb46";
    if (!chapter && !symbol) {
      for (const x of [225,365]) ctx.fillRect(x,114,48,118);
      for (let i=0;i<4;i++) {
        ctx.fillRect(158+i*25,267+i*22,26,26);
        ctx.fillRect(456-i*25,267+i*22,26,26);
      }
      ctx.fillRect(257,355,126,24);
    } else {
      ctx.font = "bold 166px monospace";
      ctx.textAlign = "center";
      ctx.fillText(symbol || (chapter === 1 ? "{ }" : "</>"),320,293);
    }
    ctx.fillStyle = "rgba(0,0,0,.17)";
    for(let i=0;i<480;i+=5) ctx.fillRect(0,i,640,2);
    texture.needsUpdate = true;
  }
  box(monitor,dark,1.42,.102,.07,.82,-.86,1.49);
  box(monitor,orange,.33,.33,.09,-1.4,-.87,1.5,.05);
  box(monitor,edge,.28,.09,.08,1.35,-1.07,1.5);
  for(let i=0;i<14;i++){
    for(const dir of [-1,1]) box(monitor,0x645a4d,.024,.58,.054,dir*1.82,-.75,-1+i*.129);
    box(monitor,0x776d60,.055,.02,.58,-1.31+i*.13,2.26,-.65);
  }
  box(base,dark,3.21,.32,2.6,0,-1.39,0,.07);
  box(base,edge,3.38,.55,2.77,0,-1.69,0,.105);
  box(base,cream,3.44,.22,2.83,0,-1.88,0,.08);
  for(let i=0;i<12;i++) box(base,dark,.052,.22,.02,-1.43+i*.092,-1.61,1.39);
  keys.rotation.x=.09;
  box(keys,cream,3.91,.21,1.34,0,0,0,.085);
  box(keys,edge,3.68,.07,1.18,0,.1,0);
  for(let j=0;j<4;j++) for(let i=0;i<13;i++){
    if(j===3 && i>2 && i<9) continue;
    const space=j===3 && i===2;
    const color=(!i && !j) || (i===12 && j===2) ? orange : space || i===12 || !i ? edge : cream;
    box(keys,color,space?1.86:.24,.15,.24,space?-.27:(i-6)*.27,.2,(j-1.5)*.275,.034);
  }
  box(mouse,cream,.66,.37,.98,0,0,0,.16);
  box(mouse,edge,.52,.1,.34,0,.16,-.18,.05);
  const cable = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([
    [1,-1.87,-.5],[2.5,-1.87,-.65],[3,-1.87,.2],[2.48,-1.87,1.1],[2.48,-1.87,2.17]
  ].map(p=>new T.Vector3(...p))),64,.041,10),materials.get(edge));
  root.add(cable);
  scene.add(new T.HemisphereLight(0xfffaff,0xc19d87,1.64));
  const light=new T.DirectionalLight(0xfffaff,2.26);
  light.position.set(-4,7,4);
  scene.add(light);
  const rim=new T.DirectionalLight(0xffedc0,2);
  rim.position.set(3,3,-4);
  scene.add(rim);
  const bounds = new T.Box3(), center = new T.Vector3(), size = new T.Vector3();
  return {
    resize(){
      renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
      renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    },
    draw(p,chapter,yaw){
      paint(chapter);
      const split=Math.sin(p*Math.PI)**2;
      monitor.position.y=split*.9;
      base.position.y=-split*.14;
      keys.position.set(-.34,-1.91-split*.48,2.57+split*.65);
      mouse.position.set(2.48,-1.83,2.56);
      const turn = T.MathUtils.smoothstep(p,.04,.42);
      root.rotation.set(.31+split*.12,yaw-.52+Math.PI*2*turn+split*.92,.07-split*.15);
      root.position.set(0,0,0);
      root.scale.setScalar(1.25-.27*split);
      // Fit the projected assembly even when the keyboard swings toward the edge.
      bounds.setFromObject(root);
      bounds.getCenter(center);
      bounds.getSize(size);
      const fit = Math.min(1,7.65/size.x,7.05/size.y);
      root.scale.multiplyScalar(fit);
      root.position.set(-center.x*fit,.15-center.y*fit,0);
      renderer.render(scene,camera);
    },
    dispose(){
      scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
      texture.dispose();
      renderer.dispose();
    }
  };
}
