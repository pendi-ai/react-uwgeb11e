<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="SaveIt"/>
<title>SaveIt</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>
  *{box-sizing:border-box;margin:0;padding:0;}
  html,body{background:#080d08;min-height:100vh;overscroll-behavior:none;}
  ::-webkit-scrollbar{width:3px;height:3px;}
  ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:#253525;border-radius:2px;}
  input,textarea,button,select{font-family:'DM Sans',sans-serif;}
  input::placeholder,textarea::placeholder{color:#5a6e5a;}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}
  @keyframes slideUp{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel">

const G = {
  bg:"#080d08", surface:"#0c130c", panel:"#101810",
  border:"#1a261a", borderHi:"#253525",
  racing:"#16301a", accent:"#27602d", accentHi:"#357a3d", accentGlow:"#4aad52",
  cream:"#f0ece4", muted:"#5a6e5a", faint:"#182018",
  sale:"#7a1818", saleLight:"#c43c3c",
  warnLight:"#c97820",
};

const CATS = [
  {id:"all",label:"All",icon:"◈"},
  {id:"fashion",label:"Fashion",icon:"◉"},
  {id:"home",label:"Home",icon:"⬡"},
  {id:"beauty",label:"Beauty",icon:"✿"},
  {id:"travel",label:"Travel",icon:"◎"},
  {id:"realestate",label:"Property",icon:"⬙"},
  {id:"books",label:"Books",icon:"▣"},
  {id:"social",label:"Social",icon:"⬟"},
  {id:"garden",label:"Garden",icon:"❋"},
];

const NAV = [
  {id:"saves",label:"Saves",icon:"◈"},
  {id:"sales",label:"On Sale",icon:"◉"},
  {id:"add",label:"",icon:"+"},
  {id:"alerts",label:"Alerts",icon:"◎"},
  {id:"profile",label:"Profile",icon:"◉"},
];

const ITEMS = [
  {id:1,cat:"fashion",title:"Teddy Bear Coat",brand:"Max Mara",price:2890,cur:"€",size:"S",
   img:"https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80",
   saved:"Apr 20",src:"screenshot",onSale:true,salePrice:2312,alert:false,fake:false,fav:true,
   stores:[{n:"Net-a-Porter",p:2890},{n:"Farfetch",p:2640},{n:"MATCHES",p:2750}],note:""},
  {id:2,cat:"fashion",title:"Puzzle Bag 19",brand:"Loewe",price:2450,cur:"€",size:"OS",
   img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
   saved:"Apr 18",src:"instagram",onSale:false,alert:true,fake:false,fav:false,
   stores:[{n:"Loewe.com",p:2450},{n:"Selfridges",p:2450}],note:"Tan colourway"},
  {id:3,cat:"home",title:"Pastel Blue Kettle",brand:"Smeg",price:149,cur:"£",size:"",
   img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
   saved:"Apr 17",src:"screenshot",onSale:false,alert:false,fake:false,fav:false,
   stores:[{n:"John Lewis",p:149},{n:"Amazon",p:131}],note:""},
  {id:4,cat:"travel",title:"Villa Igiea — 3 nights",brand:"Rocco Forte",price:1840,cur:"€",size:"",
   img:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
   saved:"Apr 15",src:"safari",onSale:false,alert:true,fake:false,fav:true,
   stores:[{n:"Direct",p:1840},{n:"Booking.com",p:1790}],note:"July 10–13"},
  {id:5,cat:"beauty",title:"Crème de la Mer 60ml",brand:"La Mer",price:395,cur:"£",size:"",
   img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
   saved:"Apr 14",src:"tiktok",onSale:true,salePrice:316,alert:false,fake:false,fav:false,
   stores:[{n:"La Mer",p:395},{n:"Space NK",p:395},{n:"Harrods",p:374}],note:""},
  {id:6,cat:"realestate",title:"3-bed, Notting Hill",brand:"Knight Frank",price:2750000,cur:"£",size:"",
   img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
   saved:"Apr 12",src:"screenshot",onSale:false,alert:true,fake:false,fav:true,
   stores:[{n:"Knight Frank",p:2750000},{n:"Savills",p:2900000}],note:"Check schools"},
  {id:7,cat:"fashion",title:"Striped Shirt",brand:"Toteme",price:320,cur:"€",size:"XS",
   img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4467?w=600&q=80",
   saved:"Apr 10",src:"instagram",onSale:false,alert:false,fake:true,fav:false,
   stores:[{n:"Toteme.com",p:320}],note:"⚠ Verify link"},
  {id:8,cat:"home",title:"Linen Cushion Set",brand:"H&M Home",price:89,cur:"€",size:"",
   img:"https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&q=80",
   saved:"Apr 8",src:"screenshot",onSale:false,alert:false,fake:false,fav:false,
   stores:[{n:"H&M Home",p:89},{n:"Zara Home",p:95}],note:""},
];

const fmt = (p,c) => p>=1000000 ? `${c}${(p/1e6).toFixed(2)}m` : p>=1000 ? `${c}${p.toLocaleString()}` : `${c}${p}`;
const srcIcon = s => ({screenshot:"📷",instagram:"📸",tiktok:"🎵",safari:"🌐"}[s]||"🌐");

const Tag = ({bg, color, border, children}) => (
  <span style={{background:bg,color,border:`1px solid ${border}`,borderRadius:2,
    fontSize:9,fontWeight:700,letterSpacing:"0.12em",padding:"2px 6px",
    textTransform:"uppercase",whiteSpace:"nowrap"}}>
    {children}
  </span>
);

// ── CARD ──────────────────────────────────────────────────────────────────────
function Card({item, onClick}) {
  const [hov, setHov] = React.useState(false);
  return (
    <div onClick={() => onClick(item)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{cursor:"pointer",borderRadius:3,overflow:"hidden",
        border:`1px solid ${hov ? G.borderHi : G.border}`,
        transform: hov ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hov ? "0 20px 50px rgba(0,0,0,0.7)" : "none",
        transition:"all 0.28s cubic-bezier(0.23,1,0.32,1)",
        background:G.surface}}>
      <div style={{position:"relative",aspectRatio:"3/4",overflow:"hidden"}}>
        <img src={item.img} alt={item.title}
          style={{width:"100%",height:"100%",objectFit:"cover",display:"block",
            transform: hov ? "scale(1.05)" : "scale(1)",
            transition:"transform 0.6s cubic-bezier(0.23,1,0.32,1)"}}/>
        <div style={{position:"absolute",inset:0,
          background:"linear-gradient(to top,rgba(8,13,8,0.95) 0%,rgba(8,13,8,0.05) 55%,transparent 100%)"}}/>
        <div style={{position:"absolute",top:9,left:9,display:"flex",flexDirection:"column",gap:4,alignItems:"flex-start"}}>
          {item.onSale && <Tag bg={G.sale} color="#ffb0b0" border={G.saleLight}>SALE</Tag>}
          {item.fake   && <Tag bg="#3a1500" color="#ffb060" border={G.warnLight}>⚠ VERIFY</Tag>}
          {item.alert  && <Tag bg={G.faint} color={G.accentGlow} border={G.accentHi}>WATCHING</Tag>}
        </div>
        {item.fav && <div style={{position:"absolute",top:9,right:10,color:"#fff",fontSize:14,opacity:0.9}}>♥</div>}
        <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"0 11px 12px"}}>
          <div style={{color:G.muted,fontSize:8,letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:2}}>{item.brand}</div>
          <div style={{color:G.cream,fontSize:12,fontFamily:"'Playfair Display',Georgia,serif",lineHeight:1.3,marginBottom:5}}>{item.title}</div>
          <div style={{display:"flex",alignItems:"baseline",gap:5}}>
            {item.onSale ? (
              <>
                <span style={{color:G.saleLight,fontSize:12,fontWeight:600}}>{fmt(item.salePrice,item.cur)}</span>
                <span style={{color:G.muted,fontSize:10,textDecoration:"line-through"}}>{fmt(item.price,item.cur)}</span>
              </>
            ) : (
              <span style={{color:G.cream,fontSize:12}}>{fmt(item.price,item.cur)}</span>
            )}
            <span style={{marginLeft:"auto",fontSize:10,opacity:0.4}}>{srcIcon(item.src)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── DETAIL MODAL ──────────────────────────────────────────────────────────────
function DetailModal({item, onClose, onToggleFav}) {
  const [neg, setNeg]   = React.useState(false);
  const [note, setNote] = React.useState(item.note);
  const [size, setSize] = React.useState(item.size || "");
  const cheapest = [...item.stores].sort((a,b) => a.p - b.p)[0];

  React.useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const inp = {width:"100%",background:G.faint,border:`1px solid ${G.border}`,borderRadius:3,
    padding:"9px 12px",color:G.cream,fontSize:11,outline:"none",boxSizing:"border-box"};

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()}
      style={{position:"fixed",inset:0,background:"rgba(4,8,4,0.92)",backdropFilter:"blur(24px)",
        zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:12,
        animation:"fadeIn 0.2s ease"}}>
      <div style={{background:G.panel,border:`1px solid ${G.borderHi}`,borderRadius:5,
        width:"100%",maxWidth:680,maxHeight:"92vh",overflow:"auto",
        display:"grid",gridTemplateColumns:"1fr 1fr"}}>

        {/* Image side */}
        <div style={{position:"relative",minHeight:400}}>
          <img src={item.img} alt={item.title}
            style={{width:"100%",height:"100%",objectFit:"cover",display:"block",borderRadius:"5px 0 0 5px"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(8,13,8,0.5) 0%,transparent 60%)",borderRadius:"5px 0 0 5px"}}/>
          {item.fake && (
            <div style={{position:"absolute",top:14,left:14,right:14,background:"rgba(60,15,0,0.93)",
              border:`1px solid ${G.warnLight}`,borderRadius:3,padding:"9px 13px",
              fontSize:10,color:"#ffb060",lineHeight:1.5}}>
              ⚠️ Possible counterfeit — verify seller before purchasing
            </div>
          )}
          <button onClick={onClose}
            style={{position:"absolute",top:12,right:12,background:"rgba(8,13,8,0.8)",
              border:`1px solid ${G.border}`,borderRadius:"50%",width:30,height:30,
              color:G.cream,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>
            ✕
          </button>
        </div>

        {/* Details side */}
        <div style={{padding:"24px 20px",display:"flex",flexDirection:"column",gap:16,overflowY:"auto"}}>
          <div>
            <div style={{color:G.muted,fontSize:8,letterSpacing:"0.18em",textTransform:"uppercase",marginBottom:3}}>{item.brand}</div>
            <div style={{color:G.cream,fontSize:20,fontFamily:"'Playfair Display',Georgia,serif",lineHeight:1.2,marginBottom:7}}>{item.title}</div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
              {item.onSale && <Tag bg={G.sale} color="#ffb0b0" border={G.saleLight}>On Sale</Tag>}
              {item.fake   && <Tag bg="#3a1500" color="#ffb060" border={G.warnLight}>Verify</Tag>}
              {item.alert  && <Tag bg={G.faint} color={G.accentGlow} border={G.accentHi}>Price Watch On</Tag>}
            </div>
          </div>

          {/* Price comparison */}
          <div>
            <div style={{color:G.muted,fontSize:8,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:7}}>Compare Prices</div>
            {item.stores.map((s,i) => {
              const best = s.p === cheapest.p;
              return (
                <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                  padding:"8px 11px",marginBottom:3,borderRadius:2,
                  background: best ? `${G.accent}18` : `${G.faint}99`,
                  border:`1px solid ${best ? G.accent : G.border}`}}>
                  <span style={{color: best ? G.cream : G.muted,fontSize:11}}>{s.n}</span>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    {best && <span style={{color:G.accentGlow,fontSize:8,fontWeight:700,letterSpacing:"0.1em"}}>BEST</span>}
                    <span style={{color: best ? G.accentGlow : G.cream,fontSize:12,fontWeight:600}}>{fmt(s.p,item.cur)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Size */}
          <div>
            <div style={{color:G.muted,fontSize:8,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:5}}>Your Size</div>
            <input value={size} onChange={e => setSize(e.target.value)} placeholder="e.g. S / 36 / UK 8" style={inp}/>
          </div>

          {/* Notes */}
          <div>
            <div style={{color:G.muted,fontSize:8,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:5}}>Notes</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} rows={2}
              placeholder="Add a note…" style={{...inp,resize:"none"}}/>
          </div>

          {/* Fav + Alert */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
            <button onClick={() => onToggleFav(item.id)}
              style={{padding:"10px 0",borderRadius:2,background:"none",
                border:`1px solid ${item.fav ? "#7a3333" : G.border}`,
                color: item.fav ? "#e07070" : G.muted,fontSize:10,cursor:"pointer",
                letterSpacing:"0.07em",transition:"all 0.2s"}}>
              {item.fav ? "♥  Saved" : "♡  Favourite"}
            </button>
            <button style={{padding:"10px 0",borderRadius:2,background:"none",
              border:`1px solid ${item.alert ? G.accent : G.border}`,
              color: item.alert ? G.accentGlow : G.muted,fontSize:10,cursor:"pointer",
              letterSpacing:"0.07em",transition:"all 0.2s"}}>
              {item.alert ? "🔔  Watching" : "🔕  Watch Price"}
            </button>
          </div>

          {/* Negotiate */}
          {!neg ? (
            <button onClick={() => setNeg(true)}
              style={{padding:"10px 0",borderRadius:2,background:"none",
                border:`1px solid ${G.border}`,color:G.muted,fontSize:10,
                cursor:"pointer",letterSpacing:"0.07em"}}>
              💬  Request Lower Price
            </button>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              <textarea rows={3} defaultValue="Hi, I'm very interested in this — any flexibility on the price?"
                style={{...inp,border:`1px solid ${G.accent}`,resize:"none"}}/>
              <button style={{padding:"9px",borderRadius:2,background:`${G.accent}28`,
                border:`1px solid ${G.accent}`,color:G.accentGlow,fontSize:10,
                cursor:"pointer",letterSpacing:"0.07em"}}>Send Message</button>
            </div>
          )}

          {/* Buy CTA */}
          <button
            onMouseEnter={e => e.currentTarget.style.opacity="0.82"}
            onMouseLeave={e => e.currentTarget.style.opacity="1"}
            style={{padding:"14px 0",borderRadius:2,
              background:`linear-gradient(135deg,${G.accentHi},${G.racing})`,
              border:"none",color:G.cream,fontSize:10,cursor:"pointer",
              fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",
              transition:"opacity 0.2s"}}>
            Buy at {cheapest.n} — {fmt(cheapest.p,item.cur)}
          </button>

          <div style={{color:G.muted,fontSize:8,textAlign:"center",letterSpacing:"0.1em"}}>
            SAVED {item.saved.toUpperCase()} · VIA {item.src.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ADD MODAL ─────────────────────────────────────────────────────────────────
function AddModal({onClose}) {
  const [loading, setLoading] = React.useState(false);
  const [done, setDone]       = React.useState(false);
  const [cat, setCat]         = React.useState("fashion");
  const [url, setUrl]         = React.useState("");

  React.useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const save = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1800);
    setTimeout(() => onClose(), 3000);
  };

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()}
      style={{position:"fixed",inset:0,background:"rgba(4,8,4,0.93)",backdropFilter:"blur(28px)",
        zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center",
        padding:"0 0 80px",animation:"fadeIn 0.2s ease"}}>
      <div style={{background:G.panel,border:`1px solid ${G.borderHi}`,
        borderTop:`2px solid ${G.accentHi}`,borderRadius:"12px 12px 0 0",
        width:"100%",maxWidth:480,padding:"28px 22px 22px",
        animation:"slideUp 0.32s cubic-bezier(0.23,1,0.32,1)"}}>

        <div style={{width:32,height:3,background:G.borderHi,borderRadius:2,margin:"-8px auto 22px"}}/>
        <div style={{color:G.cream,fontSize:18,fontFamily:"'Playfair Display',Georgia,serif",marginBottom:3}}>Save New Item</div>
        <div style={{color:G.muted,fontSize:10,letterSpacing:"0.04em",marginBottom:20}}>
          Paste a URL · Upload screenshot · Share from Instagram or TikTok
        </div>

        {/* Source tabs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,marginBottom:16}}>
          {[["📷","Screenshot"],["🌐","URL"],["📸","Instagram"],["🎵","TikTok"]].map(([icon,lbl],i) => (
            <button key={i} style={{padding:"8px 4px",borderRadius:2,fontSize:9,
              background: i===1 ? `${G.accent}22` : "none",
              border:`1px solid ${i===1 ? G.accent : G.border}`,
              color: i===1 ? G.accentGlow : G.muted,cursor:"pointer",letterSpacing:"0.04em"}}>
              {icon}<br/>{lbl}
            </button>
          ))}
        </div>

        <input value={url} onChange={e => setUrl(e.target.value)}
          placeholder="Paste URL or drop screenshot…"
          style={{width:"100%",background:G.faint,border:`1px solid ${G.border}`,borderRadius:2,
            padding:"11px 13px",color:G.cream,fontSize:11,outline:"none",
            boxSizing:"border-box",marginBottom:16}}/>

        <div style={{color:G.muted,fontSize:8,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:7}}>
          Category — AI will auto-detect, you can override
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:22}}>
          {CATS.filter(c => c.id !== "all").map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              style={{padding:"4px 10px",borderRadius:2,fontSize:9,
                background: cat===c.id ? `${G.accent}20` : "none",
                border:`1px solid ${cat===c.id ? G.accent : G.border}`,
                color: cat===c.id ? G.accentGlow : G.muted,
                cursor:"pointer",letterSpacing:"0.06em",transition:"all 0.18s"}}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>

        <button onClick={save}
          onMouseEnter={e => !loading && !done && (e.currentTarget.style.opacity="0.82")}
          onMouseLeave={e => e.currentTarget.style.opacity="1"}
          style={{width:"100%",padding:"15px 0",borderRadius:2,
            background: done ? "#0e2e12" : `linear-gradient(135deg,${G.accentHi},${G.racing})`,
            border:`1px solid ${done ? G.accentHi : "none"}`,
            color: done ? G.accentGlow : G.cream,fontSize:10,cursor:"pointer",
            fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",
            transition:"all 0.3s"}}>
          {done ? "✓  Saved & Comparing Prices…" : loading ? "Searching…" : "Save & Find Item"}
        </button>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
function SaveIt() {
  const [items, setItems]       = React.useState(ITEMS);
  const [activeCat, setActiveCat] = React.useState("all");
  const [activeNav, setActiveNav] = React.useState("saves");
  const [selected, setSelected] = React.useState(null);
  const [showAdd, setShowAdd]   = React.useState(false);
  const [sort, setSort]         = React.useState("date");
  const [search, setSearch]     = React.useState("");

  const saleCount  = items.filter(i => i.onSale).length;
  const alertCount = items.filter(i => i.alert).length;

  const filtered = items
    .filter(i => activeCat === "all" || i.cat === activeCat)
    .filter(i => activeNav === "sales" ? i.onSale : activeNav === "alerts" ? i.alert : true)
    .filter(i => !search ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.brand.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) =>
      sort === "price-asc"  ? a.price - b.price :
      sort === "price-desc" ? b.price - a.price : 0);

  const toggleFav = id => setItems(prev => prev.map(i => i.id === id ? {...i, fav: !i.fav} : i));

  return (
    <div style={{minHeight:"100vh",background:G.bg,color:G.cream,paddingBottom:90,fontFamily:"'DM Sans',sans-serif"}}>

      {/* ── TOP BAR ── */}
      <div style={{position:"sticky",top:0,zIndex:100,background:`${G.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${G.border}`}}>
        <div style={{maxWidth:900,margin:"0 auto",padding:"0 16px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:52}}>

            {/* Wordmark */}
            <div>
              <div style={{fontSize:16,fontFamily:"'Playfair Display',Georgia,serif",letterSpacing:"0.16em",color:G.cream}}>SAVEIT</div>
              <div style={{height:1,background:`linear-gradient(90deg,${G.accentGlow},transparent)`,width:42,marginTop:2}}/>
            </div>

            {/* Search */}
            <div style={{position:"relative",flex:1,maxWidth:240,margin:"0 14px"}}>
              <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:G.muted,fontSize:12}}>⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search saves…"
                style={{width:"100%",background:G.faint,border:`1px solid ${G.border}`,borderRadius:2,
                  padding:"8px 10px 8px 26px",color:G.cream,fontSize:10,outline:"none",letterSpacing:"0.03em"}}/>
            </div>

            {/* Sort */}
            <select value={sort} onChange={e => setSort(e.target.value)}
              style={{background:G.faint,border:`1px solid ${G.border}`,borderRadius:2,
                padding:"7px 8px",color:G.muted,fontSize:9,cursor:"pointer",outline:"none",
                letterSpacing:"0.08em",textTransform:"uppercase"}}>
              <option value="date">Date</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
            </select>
          </div>
        </div>

        {/* Sale banner */}
        {saleCount > 0 && (
          <div style={{background:`${G.sale}1a`,borderTop:`1px solid ${G.sale}44`,
            padding:"6px 16px",display:"flex",alignItems:"center",gap:9}}>
            <span style={{width:5,height:5,borderRadius:"50%",background:G.saleLight,
              display:"inline-block",flexShrink:0,animation:"pulse 2s infinite"}}/>
            <span style={{color:"#e07070",fontSize:10,letterSpacing:"0.07em"}}>
              {saleCount} item{saleCount>1?"s":""} on your list just dropped in price
            </span>
            <button onClick={() => setActiveNav("sales")}
              style={{marginLeft:"auto",background:"none",border:`1px solid ${G.sale}`,
                borderRadius:2,padding:"3px 8px",color:"#e07070",fontSize:8,
                cursor:"pointer",letterSpacing:"0.1em",textTransform:"uppercase"}}>
              VIEW
            </button>
          </div>
        )}

        {/* Category tabs */}
        <div style={{display:"flex",overflowX:"auto",padding:"0 16px",borderTop:`1px solid ${G.border}`}}>
          {CATS.map(c => {
            const active = activeCat === c.id;
            return (
              <button key={c.id} onClick={() => setActiveCat(c.id)}
                style={{padding:"10px 13px",background:"none",border:"none",
                  borderBottom:`2px solid ${active ? G.accentGlow : "transparent"}`,
                  color: active ? G.cream : G.muted,fontSize:9,cursor:"pointer",
                  letterSpacing:"0.12em",textTransform:"uppercase",whiteSpace:"nowrap",
                  transition:"all 0.2s",fontWeight: active ? 600 : 400}}>
                {c.icon} {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── GRID ── */}
      <div style={{maxWidth:900,margin:"0 auto",padding:"22px 16px 0"}}>
        <div style={{marginBottom:16,display:"flex",alignItems:"baseline",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:12,fontFamily:"'Playfair Display',Georgia,serif",fontStyle:"italic",color:G.muted,marginBottom:1}}>
              {activeNav==="sales" ? "On Sale" : activeNav==="alerts" ? "Being Watched" : CATS.find(c=>c.id===activeCat)?.label}
            </div>
            <div style={{fontSize:9,color:G.muted,letterSpacing:"0.1em"}}>{filtered.length} ITEMS</div>
          </div>
          <div style={{display:"flex",gap:10}}>
            {saleCount  > 0 && <div style={{color:G.saleLight, fontSize:9,letterSpacing:"0.1em"}}>{saleCount} SALE</div>}
            {alertCount > 0 && <div style={{color:G.accentGlow,fontSize:9,letterSpacing:"0.1em"}}>{alertCount} WATCHING</div>}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:"center",padding:"80px 0",color:G.muted}}>
            <div style={{fontSize:28,marginBottom:10,opacity:0.2}}>◈</div>
            <div style={{fontSize:10,letterSpacing:"0.14em",textTransform:"uppercase"}}>Nothing saved here yet</div>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:9}}>
            {filtered.map(item => <Card key={item.id} item={item} onClick={setSelected}/>)}
          </div>
        )}
      </div>

      {/* ── BOTTOM NAV (Instagram-style) ── */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:150,
        background:`${G.bg}f5`,backdropFilter:"blur(24px)",
        borderTop:`1px solid ${G.border}`,
        paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div style={{maxWidth:460,margin:"0 auto",display:"flex",alignItems:"center",padding:"5px 0 6px"}}>
          {NAV.map(n => {
            if (n.id === "add") return (
              <div key="add" style={{flex:1,display:"flex",justifyContent:"center"}}>
                <button onClick={() => setShowAdd(true)}
                  onMouseEnter={e => { e.currentTarget.style.transform="scale(1.1)"; e.currentTarget.style.boxShadow=`0 0 28px ${G.accentGlow}55`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform="scale(1)";   e.currentTarget.style.boxShadow=`0 0 16px ${G.accent}44`; }}
                  style={{width:48,height:48,borderRadius:"50%",
                    background:`linear-gradient(148deg,${G.accentHi},${G.racing})`,
                    border:`1.5px solid ${G.accentGlow}44`,
                    color:G.cream,fontSize:24,fontWeight:300,cursor:"pointer",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    boxShadow:`0 0 16px ${G.accent}44`,
                    transition:"all 0.22s cubic-bezier(0.23,1,0.32,1)",
                    position:"relative",top:-10}}>
                  +
                </button>
              </div>
            );
            const active = activeNav === n.id;
            return (
              <button key={n.id} onClick={() => setActiveNav(n.id)}
                style={{flex:1,background:"none",border:"none",cursor:"pointer",
                  display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 0",
                  color: active ? G.accentGlow : G.muted,transition:"color 0.2s"}}>
                <div style={{fontSize:17,lineHeight:1,opacity: active ? 1 : 0.55}}>{n.icon}</div>
                <div style={{fontSize:7,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight: active ? 600 : 400}}>
                  {n.label}
                  {n.id==="sales"  && saleCount>0  && <span style={{marginLeft:2,color:G.saleLight}}>{saleCount}</span>}
                  {n.id==="alerts" && alertCount>0 && <span style={{marginLeft:2,color:G.accentGlow}}>{alertCount}</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Modals */}
      {selected && (
        <DetailModal
          item={selected}
          onClose={() => setSelected(null)}
          onToggleFav={id => { toggleFav(id); setSelected(p => ({...p, fav: !p.fav})); }}
        />
      )}
      {showAdd && <AddModal onClose={() => setShowAdd(false)}/>}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<SaveIt/>);
</script>
</body>
</html>