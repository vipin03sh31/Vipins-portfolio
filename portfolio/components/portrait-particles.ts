// Map every point in the name to one cell in a halftone of the existing hero photo.
type Source = {x: number; y: number; homeX: number; homeY: number; brightness: number; phase: number};
type Cell = {u: number; v: number; tone: number};
export const assemblyTime = 1770;
export const holdTime = 340;
export const resolveTime = 580;

const clamp = (x:number) => Math.max(0, Math.min(1,x));
const smooth = (v:number) => v*v*(3-2*v);
const lerp = (a:number,b:number,t:number) => a+(b-a)*t;

function samplePortrait(photo: HTMLImageElement, count: number, light: boolean) {
  if (!photo.complete || !photo.naturalWidth) return;
  const grid = Math.ceil(Math.sqrt(count / (light ? .275 : .19)));
  const size = grid*2;
  const buffer = document.createElement("canvas");
  buffer.width = buffer.height = size;
  const context = buffer.getContext("2d",{willReadFrequently:true});
  if (!context) return;
  context.imageSmoothingQuality = "high";
  context.drawImage(photo,0,0,size,size);
  const pixels = context.getImageData(0,0,size,size).data;
  const value = (offset:number) => light ? 1 - pixels[offset]/255 : pixels[offset]/255;
  const cells: Cell[] = [];
  for (let row=0;row<grid;row++) {
    const v = (row+.5)/grid;
    const fade = light
      ? Math.min(1,v/.06,clamp((.86-v)/.34)**1.55)
      : Math.min(1,v/.09,clamp((.96-v)/.35));
    for (let col=0;col<grid;col++) {
      const u = (col+.5)/grid;
      const i = (2*row*size + 2*col)*4;
      const a=value(i), b=value(i+4), c=value(i+size*4), d=value(i+size*4+4);
      // Preserve thin highlights around the hair and the edges of the face.
      const tone = ((a+b+c+d)*.145 + Math.max(a,b,c,d)*.42)*fade*Math.min(1,u/.14,(1-u)/.14);
      cells.push({u,v,tone});
    }
  }
  cells.sort((a,b)=>b.tone-a.tone);
  cells.length = count;
  return {cells,grid};
}

export function assemble(
  canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, dots: Source[], dotSize: number,
  light: boolean, photo: HTMLImageElement, portrait: HTMLImageElement
) {
  const sample = samplePortrait(photo,dots.length,light);
  if (!sample || !portrait.clientHeight) return;
  const {cells,grid} = sample;
  // Pair equal-population strips across the name and photo. Adjacent groups fly
  // together, while individual particles start wherever the cursor left them.
  const points = [...dots].sort((a,b)=>a.homeX-b.homeX);
  cells.sort((a,b)=>a.u-b.u);
  const band = Math.ceil(dots.length / 25);
  for (let start=0;start<points.length;start+=band) {
    const group = points.slice(start,start+band).sort((a,b)=>a.homeY-b.homeY);
    const targets = cells.slice(start,start+band).sort((a,b)=>a.v-b.v);
    for(let i=0;i<group.length;i++){
      points[start+i]=group[i];
      cells[start+i]=targets[i];
    }
  }
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const reach = Math.min(width,height);
  const paths = points.map((point,i)=>{
    const cell=cells[i];
    const direction = point.homeX < width/2 ? -1 : 1;
    const lane = Math.cos(point.phase);
    const luminance = Math.pow(cell.tone,.54);
    return {
      x:point.x+dotSize/2,y:point.y+dotSize/2,
      u:cell.u, v:cell.v,
      alpha:point.brightness * .92,
      finalAlpha: .18+.82*luminance,
      scale: .47+.56*luminance,
      delay: .15 * (point.homeX/width) + .09 * (point.phase/(Math.PI*2)),
      curl: direction * (.19 + .09*lane) * reach,
      bend: (.12*Math.sin(point.phase) + .09*Math.sin(cell.v * 12)) * reach
    };
  });
  const start = performance.now();
  return (now:number) => {
    const progress = clamp((now-start)/assemblyTime);
    // Use the live photo bounds so the final pixels match its current parallax.
    const frame=portrait.getBoundingClientRect(), bounds=canvas.getBoundingClientRect();
    const left=frame.left-bounds.left, top=frame.top-bounds.top;
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle=light ? "#12151d" : "#f5f7ff";
    for(const p of paths) {
      const t=clamp((progress-p.delay)/(1-p.delay));
      const mix=smooth(t);
      const sweep=Math.sin(Math.PI*mix);
      const x=lerp(p.x,left+p.u*frame.width,mix)+sweep*(p.bend + p.curl*(mix-.5));
      const y=lerp(p.y,top+p.v*frame.height,mix)+sweep*(p.curl + p.bend*(1-mix));
      const size=lerp(dotSize,frame.width/grid*p.scale,mix)*(1-.46*sweep);
      ctx.globalAlpha=lerp(p.alpha,p.finalAlpha,mix);
      ctx.fillRect(x-size*.5,y-size*.5,size,size);
    }
    ctx.globalAlpha=1;
  };
}
