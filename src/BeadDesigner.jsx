import { useState, useRef, useEffect, useCallback, useMemo } from "react";

// ─── MIYUKI COLOR DATABASE ────────────────────────────────────────────────
const MIYUKI_COLORS = [
  { id:"DB001", code:"DB-001", name:"Black", hex:"#1a1a1a", finish:"Opaque", type:"Delica", tags:["dark","classic"] },
  { id:"DB010", code:"DB-010", name:"White", hex:"#f5f5f0", finish:"Opaque", type:"Delica", tags:["light","classic"] },
  { id:"DB042", code:"DB-042", name:"Silver-Lined Crystal", hex:"#e8e8e8", finish:"Silver-Lined", type:"Delica", tags:["metallic","neutral"] },
  { id:"DB160", code:"DB-160", name:"Opaque Red", hex:"#c0392b", finish:"Opaque", type:"Delica", tags:["warm","bold"] },
  { id:"DB168", code:"DB-168", name:"Opaque Orange", hex:"#e67e22", finish:"Opaque", type:"Delica", tags:["warm","bright"] },
  { id:"DB733", code:"DB-733", name:"Opaque Yellow", hex:"#f1c40f", finish:"Opaque", type:"Delica", tags:["warm","bright"] },
  { id:"DB656", code:"DB-656", name:"Dyed Opaque Dark Green", hex:"#27ae60", finish:"Opaque", type:"Delica", tags:["cool","nature"] },
  { id:"DB277", code:"DB-277", name:"Opaque Cobalt", hex:"#2980b9", finish:"Opaque", type:"Delica", tags:["cool","bold"] },
  { id:"DB066", code:"DB-066", name:"Lined Amethyst", hex:"#8e44ad", finish:"Lined", type:"Delica", tags:["cool","jewel"] },
  { id:"DB151", code:"DB-151", name:"Opaque Pink", hex:"#e91e8c", finish:"Opaque", type:"Delica", tags:["warm","feminine"] },
  { id:"DB370", code:"DB-370", name:"Dark Brown", hex:"#4e342e", finish:"Opaque", type:"Delica", tags:["neutral","earth"] },
  { id:"DB352", code:"DB-352", name:"Matte Transparent Topaz", hex:"#b8860b", finish:"Matte", type:"Delica", tags:["earth","matte"] },
  { id:"DB117", code:"DB-117", name:"Transparent Crystal AB", hex:"#d5eaf8", finish:"AB", type:"Delica", tags:["iridescent","neutral"] },
  { id:"DB021", code:"DB-021", name:"24K Gold", hex:"#c8a951", finish:"Metallic", type:"Delica", tags:["metallic","luxury"] },
  { id:"DB035", code:"DB-035", name:"Metallic Dark Bronze", hex:"#6b4c2a", finish:"Metallic", type:"Delica", tags:["metallic","earth"] },
  { id:"SB001", code:"11/0-001", name:"Jet Black", hex:"#111111", finish:"Opaque", type:"Round", tags:["dark","classic"] },
  { id:"SB002", code:"11/0-002", name:"White Pearl", hex:"#f0ece0", finish:"Pearl", type:"Round", tags:["light","soft"] },
  { id:"SB003", code:"11/0-454", name:"Frosted Teal AB", hex:"#6ebfb5", finish:"Frosted AB", type:"Round", tags:["cool","iridescent"] },
  { id:"SB004", code:"11/0-432", name:"Seafoam", hex:"#93d9c5", finish:"Transparent", type:"Round", tags:["cool","soft"] },
  { id:"SB005", code:"11/0-006", name:"Transparent Amber", hex:"#d4860a", finish:"Transparent", type:"Round", tags:["warm","transparent"] },
  { id:"SB006", code:"11/0-008", name:"Transparent Garnet", hex:"#8b1a1a", finish:"Transparent", type:"Round", tags:["warm","jewel"] },
  { id:"SB007", code:"11/0-019", name:"Silver Gray", hex:"#9e9e9e", finish:"Opaque", type:"Round", tags:["neutral","soft"] },
  { id:"SB008", code:"11/0-F455", name:"Matte Sea Blue", hex:"#3d7a8a", finish:"Matte", type:"Round", tags:["cool","matte"] },
  { id:"MT001", code:"DB-761", name:"Matte Black", hex:"#2d2d2d", finish:"Matte", type:"Delica", tags:["dark","matte"] },
  { id:"MT002", code:"DB-856", name:"Matte Trans Ruby", hex:"#9b2335", finish:"Matte", type:"Delica", tags:["warm","matte"] },
  { id:"MT003", code:"DB-854", name:"Matte Trans Teal", hex:"#2e7d79", finish:"Matte", type:"Delica", tags:["cool","matte"] },
  { id:"MT004", code:"DB-883", name:"Matte Iris Green", hex:"#4caf50", finish:"Matte AB", type:"Delica", tags:["cool","matte","iridescent"] },
  { id:"HX001", code:"HX-001", name:"Hex Crystal", hex:"#e0e8f0", finish:"Silver-Lined", type:"Hex", tags:["metallic","neutral"] },
  { id:"HX002", code:"HX-002", name:"Hex Gold", hex:"#c9a227", finish:"Metallic", type:"Hex", tags:["metallic","warm"] },
  { id:"HX003", code:"HX-003", name:"Hex Copper", hex:"#b87333", finish:"Metallic", type:"Hex", tags:["metallic","warm"] },
  { id:"PS001", code:"DB-827", name:"Opaque Pale Rose", hex:"#f4a7b9", finish:"Opaque", type:"Delica", tags:["pastel","feminine"] },
  { id:"PS002", code:"DB-794", name:"Opaque Lavender", hex:"#c9b1d9", finish:"Opaque", type:"Delica", tags:["pastel","cool"] },
  { id:"PS003", code:"DB-786", name:"Opaque Baby Blue", hex:"#a8d5e5", finish:"Opaque", type:"Delica", tags:["pastel","cool"] },
  { id:"PS004", code:"DB-729", name:"Opaque Mint", hex:"#a8ddc4", finish:"Opaque", type:"Delica", tags:["pastel","cool"] },
  { id:"PS005", code:"DB-745", name:"Opaque Peach", hex:"#ffcba4", finish:"Opaque", type:"Delica", tags:["pastel","warm"] },
];

const FINISH_TYPES = ["All","Opaque","Transparent","Matte","Metallic","Silver-Lined","AB","Pearl","Lined","Frosted AB","Matte AB"];

// ─── MIYUKI DELICA 11/0 REAL DIMENSIONS (mm) ─────────────────────────────
// Hole diameter: 0.80 mm  |  Outer diameter: 1.60 mm  |  Height: 1.27 mm
// In loom weaving: bead width = diameter (1.60 mm), bead height = height (1.27 mm)
// A small gap of ~0.10 mm between beads is assumed for thread.
const DELICA_W_MM  = 1.60;  // diameter (across columns)
const DELICA_H_MM  = 1.27;  // height   (across rows)
const DELICA_GAP   = 0.10;  // thread gap in mm

// Round 11/0 seed bead: ~2.0 mm diameter
const ROUND_D_MM   = 2.00;

// ─── STITCH MODES ─────────────────────────────────────────────────────────
const STITCH_MODES = ["Loom","Peyote","Brick","Herringbone"];

function getStitchGeom(mode) {
  switch(mode) {
    case "Peyote": {
      const bw=11, bh=14, gap=2;
      return {
        bw, bh, shape:"rect",
        canvasW:(cols)=>20+cols*(bw+gap)+20,
        canvasH:(rows)=>20+rows*(bh+gap)+Math.floor(bh/2)+20,
        getXY:(c,r)=>({
          x:20+c*(bw+gap),
          y:20+r*(bh+gap)+(c%2===1?Math.floor(bh/2):0),
        }),
      };
    }
    case "Brick": {
      const bw=14, bh=11, gap=2;
      return {
        bw, bh, shape:"rect",
        canvasW:(cols)=>20+cols*(bw+gap)+Math.floor(bw/2)+20,
        canvasH:(rows)=>20+rows*(bh+gap)+20,
        getXY:(c,r)=>({
          x:20+c*(bw+gap)+(r%2===1?Math.floor(bw/2):0),
          y:20+r*(bh+gap),
        }),
      };
    }
    case "Herringbone": {
      const bw=11, bh=14, gap=2, tilt=3;
      return {
        bw, bh, shape:"rect",
        canvasW:(cols)=>20+cols*(bw+gap)+20,
        canvasH:(rows)=>20+rows*(bh+gap)+tilt+20,
        getXY:(c,r)=>({
          x:20+c*(bw+gap),
          y:20+r*(bh+gap)+(c%2===0?0:tilt),
        }),
      };
    }
    default: { // Loom
      const bw=12, bh=12, gap=2;
      return {
        bw, bh, shape:"rect",
        canvasW:(cols)=>20+cols*(bw+gap)+20,
        canvasH:(rows)=>20+rows*(bh+gap)+20,
        getXY:(c,r)=>({x:20+c*(bw+gap), y:20+r*(bh+gap)}),
      };
    }
  }
}

// ─── BRACELET SIZE CALCULATOR ──────────────────────────────────────────────
// Returns { delicaW, delicaH, roundW } all in mm, rounded to 2 decimals.
// For peyote/brick the "offset" axis grows by half a bead extra, but we
// report the bounding box (same formula, just note the stitch).
function calcBraceletSize(cols, rows, mode) {
  const gapD = DELICA_GAP;
  // Delica: width = cols × (diameter + gap) − gap  (no trailing gap)
  const delicaW = cols * (DELICA_W_MM + gapD) - gapD;
  // Delica: height = rows × (height + gap) − gap
  const delicaH = rows * (DELICA_H_MM + gapD) - gapD;
  // Peyote: one extra half-bead in the height direction
  const peyoteExtra = mode === "Peyote" ? DELICA_H_MM / 2 : 0;
  // Brick: one extra half-bead in the width direction
  const brickExtra  = mode === "Brick"  ? DELICA_W_MM / 2 : 0;

  // Round 11/0 (2 mm per bead, same gap assumption)
  const roundW = cols * (ROUND_D_MM + gapD) - gapD;
  const roundH = rows * (ROUND_D_MM + gapD) - gapD;

  return {
    delicaW: +(delicaW + brickExtra).toFixed(2),
    delicaH: +(delicaH + peyoteExtra).toFixed(2),
    roundW:  +roundW.toFixed(2),
    roundH:  +roundH.toFixed(2),
  };
}

// ─── COLOR UTILITIES ──────────────────────────────────────────────────────
function rgbToHex(r,g,b){return"#"+[r,g,b].map(v=>v.toString(16).padStart(2,"0")).join("");}

function quantizePixels(pixels, maxK) {
  if(!pixels.length) return [];
  function avg(bucket){
    const s=bucket.reduce(([ar,ag,ab],[r,g,b])=>[ar+r,ag+g,ab+b],[0,0,0]);
    return rgbToHex(...s.map(v=>Math.round(v/bucket.length)));
  }
  function cut(bucket,depth){
    if(depth===0||bucket.length<2) return [avg(bucket)];
    const ranges=[0,1,2].map(ch=>Math.max(...bucket.map(p=>p[ch]))-Math.min(...bucket.map(p=>p[ch])));
    const ch=ranges.indexOf(Math.max(...ranges));
    bucket.sort((a,b)=>a[ch]-b[ch]);
    const mid=Math.floor(bucket.length/2);
    return [...cut(bucket.slice(0,mid),depth-1),...cut(bucket.slice(mid),depth-1)];
  }
  const depth=Math.ceil(Math.log2(Math.max(2,maxK)));
  return [...new Set(cut(pixels,depth))].slice(0,maxK);
}

// ─── LOCAL STORAGE ────────────────────────────────────────────────────────
const LS_KEY="beadloom_v2_saves";
function loadSaves(){try{return JSON.parse(localStorage.getItem(LS_KEY)||"{}");}catch{return{};}}
function writeSaves(s){localStorage.setItem(LS_KEY,JSON.stringify(s));}

// ─── MAIN APP ─────────────────────────────────────────────────────────────
export default function BeadDesigner(){
  const [darkMode,setDarkMode]=useState(false);
  const [cols,setCols]=useState(24);
  const [rows,setRows]=useState(18);
  const [grid,setGrid]=useState(()=>Array(18).fill(null).map(()=>Array(24).fill(null)));
  const [mode,setMode]=useState("Loom");
  const [tool,setTool]=useState("pencil");
  const [activeColor,setActiveColor]=useState(MIYUKI_COLORS[7]);
  const [zoom,setZoom]=useState(1);
  const [pan,setPan]=useState({x:0,y:0});
  const [isPainting,setIsPainting]=useState(false);
  const [history,setHistory]=useState([]);
  const [histIdx,setHistIdx]=useState(-1);
  const [projectName,setProjectName]=useState("My Bracelet");
  const [mirrorH,setMirrorH]=useState(false);
  const [mirrorV,setMirrorV]=useState(false);

  const [rightTab,setRightTab]=useState("colors");
  const [colorSearch,setColorSearch]=useState("");
  const [finishFilter,setFinishFilter]=useState("All");
  const [typeFilter,setTypeFilter]=useState("All");
  const [favorites,setFavorites]=useState(new Set());
  const [customColors,setCustomColors]=useState([]);
  const [colorAliases,setColorAliases]=useState({});
  const [editingColorId,setEditingColorId]=useState(null);
  const [editingName,setEditingName]=useState("");
  const [showAddColor,setShowAddColor]=useState(false);
  const [newColorHex,setNewColorHex]=useState("#ff6b6b");
  const [newColorName,setNewColorName]=useState("");
  const [panStart,setPanStart]=useState(null);
  const [panOrigin,setPanOrigin]=useState({x:0,y:0});

  const [saves,setSaves]=useState(()=>loadSaves());
  const [showSaveModal,setShowSaveModal]=useState(false);
  const [showLoadModal,setShowLoadModal]=useState(false);
  const [saveName,setSaveName]=useState("");
  const [confirmDeleteName,setConfirmDeleteName]=useState(null);
  const [saveMsg,setSaveMsg]=useState("");

  const [showImgModal,setShowImgModal]=useState(false);
  const [imgMaxColors,setImgMaxColors]=useState(8);
  const [imgPreviewColors,setImgPreviewColors]=useState([]);
  const [imgDragging,setImgDragging]=useState(false);
  const imgCanvasRef=useRef(null);
  const imgFileRef=useRef(null);
  const importJsonRef=useRef(null);

  const canvasRef=useRef(null);

  // ── History ──────────────────────────────────────────────────────────────
  const pushHistory=useCallback((g)=>{
    setHistory(h=>[...h.slice(0,histIdx+1),g.map(r=>[...r])]);
    setHistIdx(i=>i+1);
  },[histIdx]);

  const undo=()=>{ if(histIdx<1)return; setGrid(history[histIdx-1].map(r=>[...r])); setHistIdx(i=>i-1); };
  const redo=()=>{ if(histIdx>=history.length-1)return; setGrid(history[histIdx+1].map(r=>[...r])); setHistIdx(i=>i+1); };

  useEffect(()=>{ if(history.length===0) pushHistory(grid); },[history, grid, pushHistory]);

  // ── Resize grid ──────────────────────────────────────────────────────────
  useEffect(()=>{
    setGrid(g=>Array(rows).fill(null).map((_,ri)=>Array(cols).fill(null).map((_,ci)=>g[ri]?.[ci]??null)));
  },[rows,cols]);

  // ── Canvas render ────────────────────────────────────────────────────────
  const geom=useMemo(()=>getStitchGeom(mode),[mode]);

  const drawCanvas=useCallback(()=>{
    const canvas=canvasRef.current; if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const {bw,bh,canvasW,canvasH,getXY,shape}=geom;
    canvas.width=canvasW(cols);
    canvas.height=canvasH(rows);
    ctx.clearRect(0,0,canvas.width,canvas.height);

    const emptyFill=darkMode?"#2a2a38":"#eeece6";
    const emptyStroke=darkMode?"#444":"#c8c4bc";
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const {x,y}=getXY(c,r);
        const color=grid[r]?.[c];
        const filled=color&&color.hex!=="transparent";

        ctx.beginPath();
        beadPath(ctx,shape,x,y,bw,bh);
        ctx.fillStyle=filled?color.hex:emptyFill;
        ctx.fill();

        if(filled){
          ctx.fillStyle="rgba(255,255,255,0.2)";
          ctx.beginPath();
          ctx.ellipse(x+bw*0.3,y+bh*0.22,bw*0.25,bh*0.18,0,0,Math.PI*2);
          ctx.fill();
          ctx.strokeStyle="rgba(0,0,0,0.22)";
          ctx.lineWidth=0.8;
        } else {
          ctx.strokeStyle=emptyStroke;
          ctx.lineWidth=0.5;
        }
        ctx.beginPath(); beadPath(ctx,shape,x,y,bw,bh); ctx.stroke();
      }
    }
  },[grid,rows,cols,geom,darkMode]);

  useEffect(()=>{ drawCanvas(); },[drawCanvas]);

  function beadPath(ctx,shape,x,y,bw,bh){
    if(shape==="rect"){
      const r=3;
      ctx.moveTo(x+r,y); ctx.lineTo(x+bw-r,y);
      ctx.quadraticCurveTo(x+bw,y,x+bw,y+r);
      ctx.lineTo(x+bw,y+bh-r);
      ctx.quadraticCurveTo(x+bw,y+bh,x+bw-r,y+bh);
      ctx.lineTo(x+r,y+bh);
      ctx.quadraticCurveTo(x,y+bh,x,y+bh-r);
      ctx.lineTo(x,y+r);
      ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
    } else if(shape==="ellipse"){
      ctx.ellipse(x+bw/2,y+bh/2,bw/2,bh/2,0,0,Math.PI*2);
    } else {
      ctx.arc(x+bw/2,y+bh/2,Math.min(bw,bh)/2,0,Math.PI*2);
    }
  }

  // ── Hit test ─────────────────────────────────────────────────────────────
  function coordsToCell(ex,ey){
    const canvas=canvasRef.current; if(!canvas)return null;
    const rect=canvas.getBoundingClientRect();
    const {bw,bh,getXY}=geom;
    const cx=(ex-rect.left)/zoom, cy=(ey-rect.top)/zoom;
    let found=null;
    for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){
      const {x,y}=getXY(c,r);
      if(cx>=x&&cx<=x+bw&&cy>=y&&cy<=y+bh) found={r,c};
    }
    return found;
  }

  function paintCell(r,c,ng){
    if(r<0||r>=rows||c<0||c>=cols)return;
    const val=tool==="eraser"?null:activeColor;
    ng[r][c]=val;
    if(mirrorH) ng[r][cols-1-c]=val;
    if(mirrorV) ng[rows-1-r][c]=val;
    if(mirrorH&&mirrorV) ng[rows-1-r][cols-1-c]=val;
  }

  function floodFill(sr,sc,ng){
    const tid=ng[sr][sc]?.id??null;
    const fv=tool==="eraser"?null:activeColor;
    if((fv?.id??null)===tid)return;
    const stack=[[sr,sc]]; const vis=new Set();
    while(stack.length){
      const [r,c]=stack.pop(); const k=`${r},${c}`;
      if(vis.has(k)||r<0||r>=rows||c<0||c>=cols)continue;
      if((ng[r][c]?.id??null)!==tid)continue;
      vis.add(k); ng[r][c]=fv;
      stack.push([r+1,c],[r-1,c],[r,c+1],[r,c-1]);
    }
  }

  const onDblClick=e=>{
    const cell=coordsToCell(e.clientX,e.clientY); if(!cell)return;
    const ng=grid.map(r=>[...r]);
    ng[cell.r][cell.c]=null;
    if(mirrorH) ng[cell.r][cols-1-cell.c]=null;
    if(mirrorV) ng[rows-1-cell.r][cell.c]=null;
    if(mirrorH&&mirrorV) ng[rows-1-cell.r][cols-1-cell.c]=null;
    setGrid(ng); pushHistory(ng);
  };

  const onMouseDown=e=>{
    if(e.button===1||(e.button===0&&e.altKey)){ setPanStart({x:e.clientX,y:e.clientY}); setPanOrigin({...pan}); return; }
    setIsPainting(true);
    const cell=coordsToCell(e.clientX,e.clientY); if(!cell)return;
    const ng=grid.map(r=>[...r]);
    tool==="fill"?floodFill(cell.r,cell.c,ng):paintCell(cell.r,cell.c,ng);
    setGrid(ng);
  };
  const onMouseMove=e=>{
    if(panStart){ setPan({x:panOrigin.x+(e.clientX-panStart.x),y:panOrigin.y+(e.clientY-panStart.y)}); return; }
    if(!isPainting||tool==="fill")return;
    const cell=coordsToCell(e.clientX,e.clientY); if(!cell)return;
    const ng=grid.map(r=>[...r]); paintCell(cell.r,cell.c,ng); setGrid(ng);
  };
  const onMouseUp=()=>{ if(isPainting)pushHistory(grid); setIsPainting(false); setPanStart(null); };

  const clearGrid=()=>{ const g=Array(rows).fill(null).map(()=>Array(cols).fill(null)); setGrid(g); pushHistory(g); };

  // ── Color data ────────────────────────────────────────────────────────────
  const allColors=useMemo(()=>[...MIYUKI_COLORS,...customColors],[customColors]);
  const filteredColors=useMemo(()=>allColors.filter(c=>{
    if(finishFilter!=="All"&&c.finish!==finishFilter)return false;
    if(typeFilter!=="All"&&c.type!==typeFilter)return false;
    if(colorSearch){const q=colorSearch.toLowerCase(); return c.name.toLowerCase().includes(q)||c.code.toLowerCase().includes(q)||(c.tags||[]).some(t=>t.includes(q));}
    return true;
  }),[allColors,colorSearch,finishFilter,typeFilter]);

  const report=useMemo(()=>{
    const counts={}; let total=0;
    grid.forEach(row=>row.forEach(b=>{ if(b){counts[b.id]=counts[b.id]||{color:b,count:0}; counts[b.id].count++; total++;} }));
    return {total,byColor:Object.values(counts).sort((a,b)=>b.count-a.count)};
  },[grid]);

  // ── Bracelet size (live, uses real Delica dimensions) ────────────────────
  const braceletSize=useMemo(()=>calcBraceletSize(cols,rows,mode),[cols,rows,mode]);

  // ── Export PNG ────────────────────────────────────────────────────────────
  const exportPNG=()=>{
    const SCALE=4;
    const {bw,bh,canvasW,canvasH,getXY,shape}=geom;
    const off=document.createElement("canvas");
    off.width=canvasW(cols)*SCALE; off.height=canvasH(rows)*SCALE;
    const ctx=off.getContext("2d");
    ctx.scale(SCALE,SCALE);
    ctx.fillStyle="#ffffff";
    ctx.fillRect(0,0,canvasW(cols),canvasH(rows));
    for(let r=0;r<rows;r++){
      for(let c=0;c<cols;c++){
        const {x,y}=getXY(c,r);
        const color=grid[r]?.[c];
        const filled=color&&color.hex!=="transparent";
        ctx.beginPath(); beadPath(ctx,shape,x,y,bw,bh);
        ctx.fillStyle=filled?color.hex:"#eeece6"; ctx.fill();
        if(filled){
          ctx.fillStyle="rgba(255,255,255,0.2)";
          ctx.beginPath();
          ctx.ellipse(x+bw*0.3,y+bh*0.22,bw*0.25,bh*0.18,0,0,Math.PI*2);
          ctx.fill();
          ctx.strokeStyle="rgba(0,0,0,0.22)"; ctx.lineWidth=0.8;
        } else { ctx.strokeStyle="#c8c4bc"; ctx.lineWidth=0.5; }
        ctx.beginPath(); beadPath(ctx,shape,x,y,bw,bh); ctx.stroke();
      }
    }
    const dataURL=off.toDataURL("image/png");
    const win=window.open();
    if(win){
      win.document.title=projectName;
      win.document.body.style.cssText="margin:0;background:#1a1a1a;display:flex;align-items:center;justify-content:center;min-height:100vh;";
      const img=win.document.createElement("img");
      img.src=dataURL;
      img.style.cssText="max-width:100%;max-height:100vh;image-rendering:pixelated;";
      const note=win.document.createElement("p");
      note.textContent="Right-click the image → Save image as… to download";
      note.style.cssText="color:#aaa;font-family:sans-serif;font-size:13px;position:fixed;bottom:12px;left:0;right:0;text-align:center;";
      win.document.body.appendChild(img);
      win.document.body.appendChild(note);
    }
  };

  // ── SAVE / LOAD ───────────────────────────────────────────────────────────
  const saveProject=()=>{
    const name=(saveName.trim()||projectName); if(!name)return;
    const data={name,cols,rows,mode,savedAt:Date.now(),grid:grid.map(r=>r.map(c=>c?c.id:null)),customColors};
    const updated={...saves,[name]:data};
    writeSaves(updated); setSaves(updated);
    setSaveMsg(`Saved "${name}"!`);
    setTimeout(()=>{setSaveMsg("");setShowSaveModal(false);},1300);
  };

  const loadProject=(data)=>{
    const allC=[...MIYUKI_COLORS,...(data.customColors||[])];
    const cmap=Object.fromEntries(allC.map(c=>[c.id,c]));
    const ng=(data.grid||[]).map(r=>r.map(id=>id?(cmap[id]||null):null));
    setCols(data.cols||24); setRows(data.rows||18);
    setMode(data.mode||"Loom"); setGrid(ng);
    setCustomColors(data.customColors||[]);
    setProjectName(data.name);
    setHistory([ng.map(r=>[...r])]); setHistIdx(0);
    setShowLoadModal(false);
  };

  const deleteProject=name=>{
    const updated={...saves}; delete updated[name];
    writeSaves(updated); setSaves(updated);
  };

  const exportJSON=()=>{
    const data={name:projectName,cols,rows,mode,exportedAt:Date.now(),
      grid:grid.map(r=>r.map(c=>c?c.id:null)),customColors};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const link=document.createElement("a");
    link.download=`${projectName.replace(/\s+/g,"-")}.beadloom.json`;
    link.href=URL.createObjectURL(blob); link.click();
  };

  const importJSON=file=>{
    if(!file)return;
    const reader=new FileReader();
    reader.onload=e=>{
      try{
        const data=JSON.parse(e.target.result);
        loadProject(data);
        const updated={...saves,[data.name]:data};
        writeSaves(updated); setSaves(updated);
      }catch{alert("Invalid .beadloom.json file.");}
    };
    reader.readAsText(file);
  };

  // ── IMAGE COLOR IMPORT ────────────────────────────────────────────────────
  const processImageFile=file=>{
    if(!file||!file.type.startsWith("image/"))return;
    const reader=new FileReader();
    reader.onload=e=>{
      const img=new Image();
      img.onload=()=>{
        const offscreen=imgCanvasRef.current;
        const MAX=100;
        const scale=Math.min(1,MAX/Math.max(img.width,img.height));
        offscreen.width=Math.round(img.width*scale);
        offscreen.height=Math.round(img.height*scale);
        const ctx=offscreen.getContext("2d");
        ctx.drawImage(img,0,0,offscreen.width,offscreen.height);
        const {data}=ctx.getImageData(0,0,offscreen.width,offscreen.height);
        const pixels=[];
        for(let i=0;i<data.length;i+=4){
          if(data[i+3]<128)continue;
          pixels.push([data[i],data[i+1],data[i+2]]);
        }
        const step=Math.max(1,Math.floor(pixels.length/2000));
        const sampled=pixels.filter((_,i)=>i%step===0);
        setImgPreviewColors(quantizePixels(sampled,imgMaxColors));
      };
      img.src=e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const addImgColors=()=>{
    const ncs=imgPreviewColors.map((hex,i)=>({
      id:`IMG${Date.now()}_${i}`,code:"Custom",
      name:`Sampled ${hex.toUpperCase()}`,
      hex,finish:"Custom",type:"Custom",tags:["custom","image"],
    }));
    setCustomColors(c=>[...c,...ncs]);
    setShowImgModal(false); setImgPreviewColors([]); setRightTab("colors");
  };

  const addCustomColor=()=>{
    if(!newColorName.trim())return;
    const cc={id:`CC${Date.now()}`,code:"Custom",name:newColorName,hex:newColorHex,finish:"Custom",type:"Custom",tags:["custom"]};
    setCustomColors(c=>[...c,cc]); setActiveColor(cc); setShowAddColor(false); setNewColorName("");
  };

  // ── Styles ────────────────────────────────────────────────────────────────
  const C=darkMode
    ?{bg:"#1a1a1e",dark:"#0f0f12",gold:"#d4b896",accent:"#c4956a",border:"#3a3830",panelBg:"#22222a",white:"#2a2a34",text:"#e0ddd5",textMuted:"#888",textDim:"#555",canvasBg:"#111116",overlayBg:"rgba(0,0,0,0.7)"}
    :{bg:"#f7f4ef",dark:"#2c2c28",gold:"#d4b896",accent:"#c4956a",border:"#d4cfc0",panelBg:"#f0ece4",white:"#ffffff",text:"#2c2c28",textMuted:"#888",textDim:"#aaa",canvasBg:"#e8e4da",overlayBg:"rgba(0,0,0,0.45)"};
  const s={
    app:{fontFamily:"'Georgia',serif",display:"flex",flexDirection:"column",height:"100vh",minHeight:600,background:C.bg,overflow:"hidden",color:C.text},
    header:{display:"flex",alignItems:"center",gap:9,padding:"7px 14px",background:C.dark,color:"#000",borderBottom:"1px solid #444",flexShrink:0,flexWrap:"wrap"},
    title:{fontSize:15,fontWeight:700,letterSpacing:"0.04em",color:C.gold,marginRight:4},
    projInput:{background:"transparent",border:"none",borderBottom:"1px solid #666",color:"#f0ece0",fontSize:12,padding:"2px 4px",outline:"none",width:120},
    modeBtn:a=>({padding:"3px 9px",borderRadius:10,border:`1px solid ${a?C.gold:"#555"}`,background:a?C.gold:"transparent",color:a?C.dark:"#ccc",fontSize:10,cursor:"pointer",fontFamily:"inherit"}),
    iconBtn:a=>({minWidth:28,height:26,padding:"0 7px",borderRadius:4,border:`1px solid ${a?C.gold:"#555"}`,background:a?"rgba(212,184,150,0.18)":"transparent",color:a?C.gold:"#aaa",cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",gap:3,fontFamily:"inherit"}),
    body:{display:"flex",flex:1,overflow:"hidden"},
    left:{width:50,background:C.dark,display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 0",gap:3,borderRight:"1px solid #444",flexShrink:0},
    toolBtn:a=>({width:36,height:36,borderRadius:7,border:`1px solid ${a?C.gold:"#4a4a44"}`,background:a?"rgba(212,184,150,0.14)":"transparent",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:1}),
    toolIcon:{fontSize:15,lineHeight:1},toolLabel:{fontSize:7,color:"#777"},
    div:{height:1,width:28,background:"#3e3e3a",margin:"4px 0"},
    canvas:{flex:1,overflow:"hidden",position:"relative",background:C.canvasBg},
    right:{width:254,background:C.panelBg,borderLeft:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden",flexShrink:0},
    tabs:{display:"flex",borderBottom:`1px solid ${C.border}`,flexShrink:0},
    tab:a=>({flex:1,padding:"7px 2px",fontSize:9,textAlign:"center",cursor:"pointer",background:a?C.bg:"transparent",color:a?C.text:C.textMuted,borderBottom:a?`2px solid ${C.accent}`:"none",letterSpacing:"0.05em",textTransform:"uppercase",fontFamily:"inherit"}),
    tc:{flex:1,overflowY:"auto",padding:9},
    swatch:(hex,active)=>({width:20,height:20,borderRadius:"50%",border:`2px solid ${active?C.accent:"transparent"}`,background:hex==="transparent"?"repeating-conic-gradient(#ccc 0% 25%,#fff 0% 50%) 0 0/6px 6px":hex,cursor:"pointer",flexShrink:0}),
    sec:{marginBottom:11},
    secT:{fontSize:9,textTransform:"uppercase",letterSpacing:"0.08em",color:C.textMuted,marginBottom:5,fontWeight:700},
    inp:{width:"100%",fontSize:11,padding:"4px 6px",border:`1px solid ${C.border}`,borderRadius:4,background:C.white,color:C.text,boxSizing:"border-box",fontFamily:"inherit"},
    row:{display:"flex",gap:6,alignItems:"center",marginBottom:5},
    btn:{padding:"4px 8px",borderRadius:4,border:`1px solid ${C.border}`,background:C.white,fontSize:10,cursor:"pointer",fontFamily:"inherit",color:C.text},
    btnA:{padding:"4px 10px",borderRadius:4,border:"none",background:C.accent,color:"#fff",fontSize:10,cursor:"pointer",fontFamily:"inherit"},
    btnDanger:{padding:"4px 10px",borderRadius:4,border:"none",background:"#c0392b",color:"#fff",fontSize:10,cursor:"pointer",fontFamily:"inherit"},
    cRow:{display:"flex",alignItems:"center",gap:5,padding:"3px 2px",cursor:"pointer",borderRadius:3},
    rRow:{display:"flex",alignItems:"center",gap:5,padding:"3px 0",borderBottom:`1px solid ${C.border}`},
    status:{padding:"3px 14px",background:C.dark,color:"#777",fontSize:9,display:"flex",gap:14,flexShrink:0},
    overlay:{position:"fixed",inset:0,background:C.overlayBg,display:"flex",alignItems:"center",justifyContent:"center",zIndex:999},
    modal:{background:C.white,borderRadius:10,padding:20,width:350,maxWidth:"94vw",color:C.text,border:`1px solid ${C.border}`},
    modalT:{fontSize:14,fontWeight:700,color:C.text,marginBottom:13},
  };

  const renameColor=(id,newName)=>{
    setColorAliases(a=>({...a,[id]:newName}));
    if(activeColor.id===id) setActiveColor(c=>({...c,name:newName}));
    setCustomColors(cs=>cs.map(c=>c.id===id?{...c,name:newName}:c));
  };

  const displayName=(c)=>colorAliases[c.id]||c.name;

  const TOOLS=[{id:"pencil",icon:"✏️",label:"Pencil"},{id:"eraser",icon:"⬜",label:"Eraser"},{id:"fill",icon:"🪣",label:"Fill"}];
  const stitchDesc={
    Loom:"On-loom weaving: beads sit on a rigid warp in perfectly straight rows and columns.",
    Peyote:"Off-loom drop peyote: odd columns shift down by half a bead, so each bead nestles between two neighbours — creates the classic stepped texture.",
    Brick:"Off-loom brick stitch: odd rows shift right by half a bead width, stacking like brickwork. Built from the bottom up, bead by bead.",
    Herringbone:"Off-loom Ndebele herringbone: beads are worked in pairs, with each pair angling outward in a V-shape, producing a distinctive ridge and chevron texture.",
  };

  return(
    <div style={s.app}>

      {/* HEADER */}
      <div style={s.header}>
        <span style={s.title}>✦ BeadLoom</span>
        <input style={s.projInput} value={projectName} onChange={e=>setProjectName(e.target.value)} title="Project name"/>
        <div style={{display:"flex",gap:3,marginLeft:6}}>
          {STITCH_MODES.map(m=><button key={m} style={s.modeBtn(mode===m)} onClick={()=>setMode(m)}>{m}</button>)}
        </div>
        <div style={{display:"flex",gap:3,marginLeft:"auto",alignItems:"center",flexWrap:"wrap"}}>
          <button style={s.iconBtn(false)} onClick={undo} title="Undo">↩</button>
          <button style={s.iconBtn(false)} onClick={redo} title="Redo">↪</button>
          <span style={{width:1,height:18,background:"#555",margin:"0 1px"}}/>
          <button style={s.iconBtn(mirrorH)} onClick={()=>setMirrorH(v=>!v)}>↔ H</button>
          <button style={s.iconBtn(mirrorV)} onClick={()=>setMirrorV(v=>!v)}>↕ V</button>
          <span style={{width:1,height:18,background:"#555",margin:"0 1px"}}/>
          <button style={s.iconBtn(false)} onClick={()=>{setSaveName(projectName);setShowSaveModal(true);}}>💾 Save</button>
          <button style={s.iconBtn(false)} onClick={()=>setShowLoadModal(true)}>📂 Load</button>
          <button style={{...s.iconBtn(false),color:C.gold,border:`1px solid ${C.gold}`}} onClick={exportPNG}>Export PNG</button>
          <button style={{...s.iconBtn(false),color:C.gold,border:`1px solid ${C.gold}`}} onClick={exportJSON} title="Export JSON">📄 JSON</button>
          <span style={{width:1,height:18,background:"#555",margin:"0 1px"}}/>
          <button style={{...s.iconBtn(darkMode),fontSize:14}} onClick={()=>setDarkMode(v=>!v)} title={darkMode?"Switch to Light Mode":"Switch to Dark Mode"}>{darkMode?"☀️":"🌙"}</button>
        </div>
      </div>

      <div style={s.body}>
        {/* LEFT TOOLS */}
        <div style={s.left}>
          {TOOLS.map(t=>(
            <button key={t.id} style={s.toolBtn(tool===t.id)} onClick={()=>setTool(t.id)} title={t.label}>
              <span style={s.toolIcon}>{t.icon}</span>
              <span style={s.toolLabel}>{t.label.slice(0,3).toUpperCase()}</span>
            </button>
          ))}
          <div style={s.div}/>
          <div title={activeColor.name} style={{...s.swatch(activeColor.hex,false),width:28,height:28,borderRadius:7,border:"2px solid #666"}}/>
          <div style={s.div}/>
          <button style={s.toolBtn(false)} onClick={()=>setZoom(z=>Math.min(z+0.25,4))} title="Zoom In"><span style={s.toolIcon}>＋</span></button>
          <button style={s.toolBtn(false)} onClick={()=>setZoom(z=>Math.max(z-0.25,0.5))} title="Zoom Out"><span style={s.toolIcon}>－</span></button>
          <button style={s.toolBtn(false)} onClick={()=>{setZoom(1);setPan({x:0,y:0});}} title="Reset View"><span style={s.toolIcon}>⊡</span></button>
          <div style={s.div}/>
          <button style={s.toolBtn(false)} onClick={clearGrid} title="Clear all"><span style={s.toolIcon}>🗑</span><span style={s.toolLabel}>CLR</span></button>
        </div>

        {/* CANVAS */}
        <div style={s.canvas}
          onMouseDown={onMouseDown} onMouseMove={onMouseMove}
          onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
          onDoubleClick={onDblClick}
          onWheel={e=>{e.preventDefault();setZoom(z=>Math.max(0.5,Math.min(4,z-e.deltaY*0.001)));}}
        >
          <div style={{position:"absolute",inset:0,overflow:"hidden"}}>
            <canvas ref={canvasRef} style={{
              transformOrigin:"top left",imageRendering:"pixelated",
              transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`,
              cursor:tool==="eraser"?"cell":tool==="fill"?"crosshair":"default",
            }}/>
          </div>
          <div style={{position:"absolute",bottom:7,left:7,background:"rgba(44,44,40,0.72)",color:"#ccc",fontSize:9,padding:"2px 8px",borderRadius:4}}>
            {Math.round(zoom*100)}% · {cols}×{rows} · {mode}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={s.right}>
          <div style={s.tabs}>
            {[["colors","Colors"],["pattern","Pattern"],["report","Report"]].map(([id,label])=>(
              <button key={id} style={s.tab(rightTab===id)} onClick={()=>setRightTab(id)}>{label}</button>
            ))}
          </div>
          <div style={s.tc}>

            {/* ── COLORS ── */}
            {rightTab==="colors"&&<>
              <div style={s.sec}>
                <div style={s.secT}>Active color</div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{...s.swatch(activeColor.hex,true),width:30,height:30,borderRadius:6}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:11,fontWeight:700,color:C.text}}>{displayName(activeColor)}</div>
                    <div style={{fontSize:9,color:C.textMuted}}>{activeColor.code} · {activeColor.finish}</div>
                  </div>
                  <button title="Rename this color" style={{border:"none",background:"none",cursor:"pointer",fontSize:12,color:"#aaa",padding:"2px 4px"}}
                    onClick={()=>{setEditingColorId(activeColor.id);setEditingName(displayName(activeColor));}}>✎</button>
                </div>
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Search & filter</div>
                <input style={{...s.inp,marginBottom:4}} placeholder="Name or code…" value={colorSearch} onChange={e=>setColorSearch(e.target.value)}/>
                <div style={{display:"flex",gap:3,flexWrap:"wrap",marginBottom:4}}>
                  {["All","Delica","Round","Hex","Custom"].map(t=>(
                    <button key={t} style={{...s.btn,background:typeFilter===t?C.gold:C.white,color:typeFilter===t?C.dark:"#555",fontSize:9}} onClick={()=>setTypeFilter(t)}>{t}</button>
                  ))}
                </div>
                <select style={{...s.inp,fontSize:10}} value={finishFilter} onChange={e=>setFinishFilter(e.target.value)}>
                  {FINISH_TYPES.map(f=><option key={f}>{f}</option>)}
                </select>
              </div>
              <div style={s.sec}>
                <div style={{...s.secT,display:"flex",justifyContent:"space-between"}}><span>Palette</span><span style={{color:"#bbb"}}>{filteredColors.length}</span></div>
                <div style={{display:"flex",flexWrap:"wrap",gap:3,marginBottom:7}}>
                  {filteredColors.slice(0,48).map(c=>(
                    <div key={c.id} title={`${displayName(c)} (${c.code})`} style={s.swatch(c.hex,activeColor.id===c.id)} onClick={()=>{setActiveColor(c);setTool("pencil");}}/>
                  ))}
                </div>
                {filteredColors.map(c=>(
                  <div key={c.id} style={{...s.cRow,background:activeColor.id===c.id?"rgba(196,149,106,0.1)":"transparent"}} onClick={()=>{setActiveColor(c);setTool("pencil");}}>
                    <div style={{...s.swatch(c.hex,false),width:16,height:16}}/>
                    <div style={{flex:1,minWidth:0}}>
                      {editingColorId===c.id?(
                        <input
                          autoFocus
                          style={{fontSize:10,width:"100%",border:"1px solid #c4956a",borderRadius:3,padding:"1px 4px",outline:"none",fontFamily:"inherit",background:C.white,color:C.text}}
                          value={editingName}
                          onChange={e=>setEditingName(e.target.value)}
                          onBlur={()=>{renameColor(c.id,editingName.trim()||displayName(c));setEditingColorId(null);}}
                          onKeyDown={e=>{
                            if(e.key==="Enter"){renameColor(c.id,editingName.trim()||displayName(c));setEditingColorId(null);}
                            if(e.key==="Escape") setEditingColorId(null);
                          }}
                          onClick={e=>e.stopPropagation()}
                        />
                      ):(
                        <div style={{fontSize:10,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{displayName(c)}</div>
                      )}
                      <div style={{fontSize:8,color:C.textMuted}}>{c.finish} · {c.type}</div>
                    </div>
                    <div style={{fontSize:9,color:C.textMuted,flexShrink:0}}>{c.code}</div>
                    <button title="Rename" style={{border:"none",background:"none",cursor:"pointer",fontSize:11,color:"#ccc",padding:"0 1px",flexShrink:0}}
                      onClick={e=>{e.stopPropagation();setEditingColorId(c.id);setEditingName(displayName(c));}}>✎</button>
                    <button style={{border:"none",background:"none",cursor:"pointer",fontSize:11,color:favorites.has(c.id)?"#e67e22":"#ccc",padding:"0 1px",flexShrink:0}}
                      onClick={e=>{e.stopPropagation();setFavorites(f=>{const n=new Set(f);n.has(c.id)?n.delete(c.id):n.add(c.id);return n;});}}>
                      {favorites.has(c.id)?"★":"☆"}
                    </button>
                  </div>
                ))}
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Add custom color</div>
                {showAddColor?(
                  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:6,padding:8}}>
                    <div style={s.row}>
                      <input type="color" value={newColorHex} onChange={e=>setNewColorHex(e.target.value)} style={{width:34,height:26,border:"none",padding:0,cursor:"pointer"}}/>
                      <input style={{...s.inp,flex:1}} placeholder="Name" value={newColorName} onChange={e=>setNewColorName(e.target.value)}/>
                    </div>
                    <div style={s.row}>
                      <button style={s.btnA} onClick={addCustomColor}>Add</button>
                      <button style={s.btn} onClick={()=>setShowAddColor(false)}>Cancel</button>
                    </div>
                  </div>
                ):(
                  <div style={{display:"flex",gap:4}}>
                    <button style={{...s.btn,flex:1}} onClick={()=>setShowAddColor(true)}>+ Hex color</button>
                    <button style={{...s.btn,flex:1}} onClick={()=>setShowImgModal(true)}>📷 From image</button>
                  </div>
                )}
                {customColors.length>0&&(
                  <div style={{display:"flex",flexWrap:"wrap",gap:3,marginTop:6}}>
                    {customColors.map(c=><div key={c.id} title={c.name} style={s.swatch(c.hex,activeColor.id===c.id)} onClick={()=>setActiveColor(c)}/>)}
                  </div>
                )}
              </div>
              <div style={s.sec}>
                <button style={{...s.btn,width:"100%",background:tool==="eraser"?(darkMode?"#3a3020":C.accent):C.white,color:tool==="eraser"?(darkMode?"#f0ece0":"#fff"):C.text}} onClick={()=>setTool("eraser")}>⬜ Eraser tool</button>
                <div style={{fontSize:9,color:C.textDim,marginTop:4,textAlign:"center"}}>Tip: Double-click any bead to erase it instantly</div>
              </div>
            </>}

            {/* ── PATTERN ── */}
            {rightTab==="pattern"&&<>
              <div style={s.sec}>
                <div style={s.secT}>Dimensions</div>
                {[["Columns",cols,setCols,4,128],["Rows",rows,setRows,4,128]].map(([label,val,setter,mn,mx])=>(
                  <div key={label} style={s.row}>
                    <label style={{fontSize:10,color:C.textMuted,width:50}}>{label}</label>
                    <input type="range" min={mn} max={mx} value={val} onChange={e=>setter(Number(e.target.value))} style={{flex:1}}/>
                    <input
                      type="number" min={mn} max={mx} value={val}
                      onChange={e=>{const v=Math.max(mn,Math.min(mx,Number(e.target.value)));setter(v);}}
                      style={{...s.inp,width:46,textAlign:"center",padding:"2px 4px",flexShrink:0}}
                    />
                  </div>
                ))}
                <div style={{fontSize:9,color:C.textDim,marginTop:2}}>Range: 4–128. Tip: large grids may slow rendering.</div>
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Stitch mode</div>
                <div style={{display:"flex",gap:4}}>
                  {STITCH_MODES.map(m=>(
                    <button key={m} style={{...s.btn,background:mode===m?C.accent:C.white,color:mode===m?C.white:"#444",flex:1}} onClick={()=>setMode(m)}>{m}</button>
                  ))}
                </div>
                <div style={{marginTop:7,padding:8,background:C.white,borderRadius:6,border:`1px solid ${C.border}`,fontSize:9,color:C.textMuted,lineHeight:1.6}}>{stitchDesc[mode]}</div>
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Symmetry</div>
                {[["Mirror horizontal ↔",mirrorH,setMirrorH],["Mirror vertical ↕",mirrorV,setMirrorV]].map(([label,val,setter])=>(
                  <div key={label} style={s.row}>
                    <label style={{fontSize:10,color:"#666",flex:1}}>{label}</label>
                    <button style={{...s.btn,background:val?C.accent:C.white,color:val?C.white:"#444",minWidth:34}} onClick={()=>setter(v=>!v)}>{val?"ON":"OFF"}</button>
                  </div>
                ))}
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Zoom</div>
                <div style={s.row}>
                  <input type="range" min={50} max={400} value={Math.round(zoom*100)} onChange={e=>setZoom(e.target.value/100)} style={{flex:1}}/>
                  <span style={{fontSize:11,color:"#555",width:34}}>{Math.round(zoom*100)}%</span>
                </div>
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Save & export</div>
                <button style={{...s.btn,width:"100%",marginBottom:4}} onClick={()=>{setSaveName(projectName);setShowSaveModal(true);}}>💾 Save to browser</button>
                <button style={{...s.btn,width:"100%",marginBottom:4}} onClick={exportJSON}>📄 Export .beadloom.json</button>
                <button style={{...s.btn,width:"100%",marginBottom:4}} onClick={exportPNG}>🖼 Export PNG</button>
                <label style={{...s.btn,display:"block",textAlign:"center",cursor:"pointer",boxSizing:"border-box",width:"100%"}}>
                  📂 Import .beadloom.json
                  <input ref={importJsonRef} type="file" accept=".json" style={{display:"none"}} onChange={e=>importJSON(e.target.files[0])}/>
                </label>
              </div>

              {/* ── BRACELET ESTIMATE (real Delica dimensions) ── */}
              <div style={s.sec}>
                <div style={s.secT}>Bracelet size estimate</div>
                <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:6,padding:10,fontSize:10,color:C.textMuted,lineHeight:2}}>
                  <div style={{marginBottom:4,paddingBottom:4,borderBottom:`1px solid ${C.border}`}}>
                    <span style={{fontSize:8,textTransform:"uppercase",letterSpacing:"0.06em",color:C.textDim,display:"block",marginBottom:2}}>Miyuki Delica 11/0</span>
                    <div>Width: <strong>{braceletSize.delicaW} mm</strong> ({(braceletSize.delicaW/10).toFixed(2)} cm)</div>
                    <div>Height: <strong>{braceletSize.delicaH} mm</strong> ({(braceletSize.delicaH/10).toFixed(2)} cm)</div>
                  </div>
                  <div>
                    <span style={{fontSize:8,textTransform:"uppercase",letterSpacing:"0.06em",color:C.textDim,display:"block",marginBottom:2}}>Round 11/0 seed bead</span>
                    <div>Width: <strong>{braceletSize.roundW} mm</strong></div>
                    <div>Height: <strong>{braceletSize.roundH} mm</strong></div>
                  </div>
                  <div style={{marginTop:6,padding:"4px 6px",background:darkMode?"#1e1e28":"#faf9f7",borderRadius:4,fontSize:8,color:C.textDim,lineHeight:1.5}}>
                    Delica specs: ⌀ 1.60 mm · h 1.27 mm · hole 0.80 mm<br/>
                    +0.10 mm thread gap per bead assumed
                  </div>
                </div>
              </div>

              <div style={s.sec}>
                <button style={{...s.btn,width:"100%",color:"#c0392b",border:"1px solid #e0b0a0"}} onClick={clearGrid}>🗑 Clear all beads</button>
              </div>
            </>}

            {/* ── REPORT ── */}
            {rightTab==="report"&&<>
              <div style={s.sec}>
                <div style={s.secT}>Summary</div>
                <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:6,padding:10,marginBottom:7,textAlign:"center"}}>
                  <div style={{fontSize:24,fontWeight:700,color:C.text}}>{report.total}</div>
                  <div style={{fontSize:9,color:C.textMuted}}>total beads placed</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                  {[["colors used",report.byColor.length],["empty cells",cols*rows-report.total]].map(([l,v])=>(
                    <div key={l} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:6,padding:7,textAlign:"center"}}>
                      <div style={{fontSize:15,fontWeight:700,color:C.accent}}>{v}</div>
                      <div style={{fontSize:9,color:C.textMuted}}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={s.sec}>
                <div style={s.secT}>Count by color</div>
                {report.byColor.length===0&&<div style={{fontSize:10,color:C.textDim,fontStyle:"italic"}}>No beads placed yet.</div>}
                {report.byColor.map(({color,count})=>(
                  <div key={color.id} style={s.rRow}>
                    <div style={{...s.swatch(color.hex,false),width:14,height:14,flexShrink:0}}/>
                    <div style={{flex:1}}>
                      <div style={{fontSize:10,color:C.text}}>{displayName(color)}</div>
                      <div style={{fontSize:8,color:C.textDim}}>{color.code}</div>
                    </div>
                    <div style={{fontSize:12,fontWeight:700,color:C.text}}>{count}</div>
                    <div style={{fontSize:8,color:C.textDim,width:26,textAlign:"right"}}>{((count/(report.total||1))*100).toFixed(0)}%</div>
                  </div>
                ))}
              </div>
              {report.byColor.length>0&&(
                <div style={s.sec}>
                  <div style={s.secT}>Shopping list</div>
                  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:6,padding:8,fontSize:9,fontFamily:"monospace",lineHeight:1.9,color:C.text,maxHeight:160,overflowY:"auto"}}>
                    {report.byColor.map(({color,count})=><div key={color.id}>{color.code} — {displayName(color)} × {count}</div>)}
                  </div>
                  <button style={{...s.btn,width:"100%",marginTop:5}} onClick={()=>{
                    const txt=report.byColor.map(({color,count})=>`${color.code}\t${displayName(color)}\t${count}`).join("\n");
                    navigator.clipboard?.writeText("Code\tName\tCount\n"+txt);
                  }}>Copy to clipboard</button>
                </div>
              )}
            </>}

          </div>
        </div>
      </div>

      {/* STATUS BAR */}
      <div style={s.status}>
        <span>Tool: {tool}</span>
        <span>Color: {activeColor.name}</span>
        <span>{cols}×{rows}</span><span>{mode}</span>
        <span>{Math.round(zoom*100)}%</span>
        <span style={{marginLeft:"auto"}}>Alt+drag to pan · Scroll to zoom · Double-click = erase · Undo: {histIdx+1}/{history.length}</span>
      </div>

      {/* ══ SAVE MODAL ══ */}
      {showSaveModal&&(
        <div style={s.overlay} onClick={()=>setShowSaveModal(false)}>
          <div style={s.modal} onClick={e=>e.stopPropagation()}>
            <div style={s.modalT}>💾 Save project</div>
            <label style={{fontSize:11,color:C.textMuted,display:"block",marginBottom:4}}>Save slot name</label>
            <input style={{...s.inp,marginBottom:10}} value={saveName} onChange={e=>setSaveName(e.target.value)} placeholder="My Bracelet…"/>
            {saveMsg&&<div style={{color:"#27ae60",fontSize:11,marginBottom:8}}>{saveMsg}</div>}
            <div style={{display:"flex",gap:8,marginBottom:14}}>
              <button style={s.btnA} onClick={saveProject}>Save</button>
              <button style={s.btn} onClick={()=>setShowSaveModal(false)}>Cancel</button>
            </div>
            {Object.keys(saves).length>0&&(
              <>
                <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6}}>Existing saves</div>
                {Object.entries(saves).sort((a,b)=>b[1].savedAt-a[1].savedAt).map(([name,data])=>(
                  <div key={name} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 0",borderBottom:`1px solid ${C.border}`}}>
                    <div style={{flex:1}}>
                      <div style={{fontSize:11,color:C.text}}>{name}</div>
                      <div style={{fontSize:9,color:C.textDim}}>{data.cols}×{data.rows} · {data.mode} · {new Date(data.savedAt).toLocaleDateString()}</div>
                    </div>
                    <button style={{...s.btn,fontSize:9}} onClick={()=>setSaveName(name)}>↑ Select</button>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* ══ LOAD MODAL ══ */}
      {showLoadModal&&(
        <div style={s.overlay} onClick={()=>{setShowLoadModal(false);setConfirmDeleteName(null);}}>
          <div style={s.modal} onClick={e=>e.stopPropagation()}>
            <div style={s.modalT}>📂 Load project</div>
            {Object.keys(saves).length===0
              ?<div style={{fontSize:11,color:C.textDim,fontStyle:"italic",marginBottom:12}}>No saved projects yet.</div>
              :Object.entries(saves).sort((a,b)=>b[1].savedAt-a[1].savedAt).map(([name,data])=>(
                <div key={name} style={{borderBottom:`1px solid ${C.border}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 0"}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:12,fontWeight:700,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{name}</div>
                      <div style={{fontSize:9,color:C.textDim}}>{data.cols}×{data.rows} · {data.mode} · {new Date(data.savedAt).toLocaleDateString()}</div>
                    </div>
                    <button style={s.btnA} onClick={()=>loadProject(data)}>Load</button>
                    <button
                      title="Delete this save"
                      style={{...s.btn,color:confirmDeleteName===name?"#fff":"#c0392b",background:confirmDeleteName===name?"#c0392b":"#fff",fontSize:9,minWidth:28,padding:"4px 7px"}}
                      onClick={()=>setConfirmDeleteName(confirmDeleteName===name?null:name)}>
                      🗑
                    </button>
                  </div>
                  {confirmDeleteName===name&&(
                    <div style={{display:"flex",alignItems:"center",gap:8,padding:"6px 10px",marginBottom:6,background:darkMode?"#2a1a1a":"#fff5f5",borderRadius:6,border:"1px solid #f5c0c0"}}>
                      <span style={{flex:1,fontSize:10,color:"#c0392b"}}>Delete "{name}"? This cannot be undone.</span>
                      <button style={s.btnDanger} onClick={()=>{deleteProject(name);setConfirmDeleteName(null);}}>Confirm delete</button>
                      <button style={{...s.btn,fontSize:10}} onClick={()=>setConfirmDeleteName(null)}>Cancel</button>
                    </div>
                  )}
                </div>
              ))
            }
            <div style={{marginTop:10}}>
              <label style={{...s.btn,display:"block",textAlign:"center",cursor:"pointer"}}>
                📄 Import .beadloom.json
                <input type="file" accept=".json" style={{display:"none"}} onChange={e=>{importJSON(e.target.files[0]);setShowLoadModal(false);}}/>
              </label>
            </div>
            <button style={{...s.btn,marginTop:8,width:"100%"}} onClick={()=>{setShowLoadModal(false);setConfirmDeleteName(null);}}>Close</button>
          </div>
        </div>
      )}

      {/* ══ IMAGE COLOR IMPORT MODAL ══ */}
      {showImgModal&&(
        <div style={s.overlay} onClick={()=>setShowImgModal(false)}>
          <div style={{...s.modal,width:380}} onClick={e=>e.stopPropagation()}>
            <div style={s.modalT}>📷 Extract colors from image</div>
            <div style={{fontSize:10,color:C.textMuted,marginBottom:10,lineHeight:1.5}}>
              Upload a reference photo, gradient swatch, or color palette image. The app will extract the most representative colors using median-cut quantisation and add them to your custom library.
            </div>
            <div
              style={{border:`2px dashed ${imgDragging?C.accent:C.border}`,borderRadius:8,padding:18,textAlign:"center",cursor:"pointer",background:imgDragging?"rgba(196,149,106,0.07)":darkMode?"#1e1e28":"#faf9f7",marginBottom:10,transition:"border-color 0.15s"}}
              onDragOver={e=>{e.preventDefault();setImgDragging(true);}}
              onDragLeave={()=>setImgDragging(false)}
              onDrop={e=>{e.preventDefault();setImgDragging(false);processImageFile(e.dataTransfer.files[0]);}}
              onClick={()=>imgFileRef.current?.click()}
            >
              <div style={{fontSize:26,marginBottom:5}}>🖼</div>
              <div style={{fontSize:11,color:C.textMuted}}>Drop image here or click to browse</div>
              <div style={{fontSize:9,color:C.textDim,marginTop:2}}>PNG · JPG · GIF · WebP</div>
              <input ref={imgFileRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>processImageFile(e.target.files[0])}/>
            </div>
            <div style={{...s.row,marginBottom:10}}>
              <label style={{fontSize:10,color:"#666",minWidth:110}}>Max colors: <strong>{imgMaxColors}</strong></label>
              <input type="range" min={2} max={24} value={imgMaxColors} onChange={e=>setImgMaxColors(Number(e.target.value))} style={{flex:1}}/>
            </div>
            {imgPreviewColors.length>0&&(
              <div style={{marginBottom:14}}>
                <div style={{fontSize:9,color:C.textDim,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6}}>Extracted colors ({imgPreviewColors.length})</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                  {imgPreviewColors.map((hex,i)=>(
                    <div key={i} title={hex} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                      <div style={{width:26,height:26,borderRadius:6,background:hex,border:"1px solid #ddd"}}/>
                      <span style={{fontSize:7,color:"#999"}}>{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <canvas ref={imgCanvasRef} style={{display:"none"}}/>
            <div style={{display:"flex",gap:8}}>
              {imgPreviewColors.length>0&&<button style={s.btnA} onClick={addImgColors}>Add {imgPreviewColors.length} colors to library</button>}
              <button style={s.btn} onClick={()=>{setShowImgModal(false);setImgPreviewColors([]);}}>Cancel</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
