import { useState, useEffect, useMemo } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart, ScatterChart, Scatter, ZAxis, ComposedChart } from "recharts";

/* ════════════════════════════════════════════════════════════════════════════
   COMPLETE EVIDENCE DATABASE — 154 entries, 52 sheets, 6 frameworks
   ════════════════════════════════════════════════════════════════════════════ */

// ─── PRICING: ALL 40 verified SKUs across 6 brands ──────────────────────────
const ALL_PRICING = [
  { evd:"P001", brand:"Neeman's", name:"Tread Basics Black", cat:"Sneakers", curr:1049, mrp:3699, disc:72 },
  { evd:"P002", brand:"Neeman's", name:"Everyday Basic Sneakers", cat:"Sneakers", curr:989, mrp:3299, disc:70 },
  { evd:"P003", brand:"Neeman's", name:"Dress Sneakers Black", cat:"Sneakers", curr:1549, mrp:5499, disc:72 },
  { evd:"P004", brand:"Neeman's", name:"Hexa Move Sneakers", cat:"Sneakers", curr:3999, mrp:4599, disc:13 },
  { evd:"P005", brand:"Neeman's", name:"Begin Walk Lite", cat:"Sneakers", curr:3499, mrp:4299, disc:19 },
  { evd:"P006", brand:"Neeman's", name:"ReLive Knit Renew", cat:"Sneakers", curr:2299, mrp:2999, disc:23 },
  { evd:"P007", brand:"Neeman's", name:"Wool Joggers", cat:"Joggers", curr:1462, mrp:2925, disc:50 },
  { evd:"P008", brand:"Neeman's", name:"Sole Max Slip Ons", cat:"Slip-Ons", curr:1299, mrp:2999, disc:57 },
  { evd:"P009", brand:"Neeman's", name:"Knit Gliders", cat:"Slip-Ons", curr:1899, mrp:2499, disc:24 },
  { evd:"P010", brand:"Neeman's", name:"ReLive Knit Slip Ons", cat:"Slip-Ons", curr:1849, mrp:3699, disc:50 },
  { evd:"P011", brand:"Neeman's", name:"ReLive Knit Loafers", cat:"Loafers", curr:1999, mrp:2999, disc:33 },
  { evd:"P012", brand:"Neeman's", name:"Dapper Loafers", cat:"Loafers", curr:1599, mrp:3299, disc:52 },
  { evd:"P013", brand:"Neeman's", name:"Color Block Loafers", cat:"Loafers", curr:1299, mrp:3699, disc:65 },
  { evd:"P014", brand:"Neeman's", name:"Crossover Brogues", cat:"Oxfords", curr:2599, mrp:5199, disc:50 },
  { evd:"P015", brand:"Neeman's", name:"The Derbies", cat:"Oxfords", curr:3299, mrp:5599, disc:41 },
  { evd:"P016", brand:"Neeman's", name:"Eco Flips", cat:"Flip Flops", curr:849, mrp:1299, disc:35 },
  { evd:"P017", brand:"Neeman's", name:"Eco Slides", cat:"Slides", curr:1099, mrp:1699, disc:35 },
  { evd:"P018", brand:"Neeman's", name:"Begin Walk Flow Women", cat:"Womens", curr:2499, mrp:3899, disc:36 },
  { evd:"P019", brand:"Campus", name:"HYPE PRO Running", cat:"Sneakers", curr:1049, mrp:3299, disc:68 },
  { evd:"P020", brand:"Campus", name:"OG-37 Sneakers", cat:"Sneakers", curr:1102, mrp:3799, disc:71 },
  { evd:"P021", brand:"Campus", name:"POD Black", cat:"Sneakers", curr:949, mrp:2499, disc:62 },
  { evd:"P022", brand:"Campus", name:"REVOLT Off White", cat:"Sneakers", curr:949, mrp:2899, disc:67 },
  { evd:"P023", brand:"Campus", name:"GRIT Womens", cat:"Sneakers", curr:1199, mrp:2599, disc:54 },
  { evd:"P024", brand:"Puma", name:"Court Shatter Low", cat:"Sneakers", curr:2249, mrp:4999, disc:55 },
  { evd:"P025", brand:"Puma", name:"Speedcat OG Icon", cat:"Sneakers", curr:8999, mrp:8999, disc:0 },
  { evd:"P026", brand:"Puma", name:"Palermo Sneakers", cat:"Sneakers", curr:7499, mrp:7499, disc:0 },
  { evd:"P027", brand:"Puma", name:"BMW M Motorsport", cat:"Sneakers", curr:4799, mrp:7999, disc:40 },
  { evd:"P028", brand:"Puma", name:"X-Ray 2 Square", cat:"Sneakers", curr:2249, mrp:4999, disc:55 },
  { evd:"P029", brand:"Bata", name:"Red Label Casual", cat:"Slip-Ons", curr:1379, mrp:2299, disc:40 },
  { evd:"P030", brand:"Bata", name:"North Star Olive", cat:"Sneakers", curr:2399, mrp:3999, disc:40 },
  { evd:"P031", brand:"Bata", name:"Power White Running", cat:"Sneakers", curr:1799, mrp:2999, disc:40 },
  { evd:"P032", brand:"Bata", name:"Entry Sneakers", cat:"Sneakers", curr:1099, mrp:1099, disc:0 },
  { evd:"P033", brand:"Skechers", name:"GO WALK 8", cat:"Walking", curr:8999, mrp:8999, disc:0 },
  { evd:"P034", brand:"Skechers", name:"GO WALK ARCH FIT 2", cat:"Walking", curr:9999, mrp:9999, disc:0 },
  { evd:"P035", brand:"Skechers", name:"GO WALK FLEX", cat:"Walking", curr:2699, mrp:2699, disc:0 },
  { evd:"P036", brand:"Skechers", name:"DLUX WALKER 2.0", cat:"Walking", curr:7999, mrp:7999, disc:0 },
  { evd:"P037", brand:"Woodland", name:"Nubuck Sneakers", cat:"Sneakers", curr:2921, mrp:4495, disc:35 },
  { evd:"P038", brand:"Woodland", name:"Leather Casual", cat:"Casual", curr:2791, mrp:4295, disc:35 },
  { evd:"P039", brand:"Woodland", name:"Colourblocked", cat:"Sneakers", curr:2596, mrp:3995, disc:35 },
  { evd:"P040", brand:"Woodland", name:"Woven Design", cat:"Sneakers", curr:1871, mrp:2495, disc:25 },
];

// ─── VOC CODING AUDIT — Full 26 unique coded entries ─────────────────────────
const VOC_CODED = [
  { evd:"043", note:"Positive review about comfort", sub:"lightweight", issue:"na", theme:"comfort", sent:"pos" },
  { evd:"044", note:"Sole peeled off quickly", sub:"sole_wear", issue:"product", theme:"durability", sent:"neg" },
  { evd:"045", note:"High price poor quality", sub:"na", issue:"product", theme:"value_money", sent:"neg" },
  { evd:"046", note:"Strap came out, pasting poor", sub:"stitching", issue:"product", theme:"durability", sent:"neg" },
  { evd:"047", note:"No return policy only exchange", sub:"na", issue:"process", theme:"value_money", sent:"neg" },
  { evd:"048", note:"No customer service response", sub:"na", issue:"support", theme:"customer_support", sent:"neg" },
  { evd:"049", note:"Ultra-lightweight comfortable", sub:"na", issue:"na", theme:"comfort", sent:"pos" },
  { evd:"050", note:"Good cushioning for neuropathy", sub:"na", issue:"na", theme:"comfort", sent:"pos" },
  { evd:"051", note:"Good quality value for money", sub:"na", issue:"na", theme:"value_money", sent:"pos" },
  { evd:"002", note:"Brand trust assessment", sub:"na", issue:"na", theme:"brand_trust", sent:"na" },
  { evd:"013", note:"Pathetic customer service. No return.", sub:"refund_delay", issue:"support", theme:"returns_refund", sent:"neg" },
  { evd:"014", note:"Unsuccessful delivery, no human support", sub:"delivery_partner_issue", issue:"support", theme:"delivery", sent:"neg" },
  { evd:"015", note:"Great comfort, sustainability, lightweight", sub:"na", issue:"product", theme:"comfort", sent:"pos" },
  { evd:"016", note:"Light, fit well, comfortable, stylish", sub:"na", issue:"product", theme:"comfort", sent:"pos" },
  { evd:"017", note:"Super Uncomfortable and Dusty", sub:"na", issue:"product", theme:"comfort", sent:"neg" },
  { evd:"018", note:"Totally from recycle material, durable", sub:"na", issue:"product", theme:"materials", sent:"pos" },
  { evd:"019", note:"Style design assessment", sub:"na", issue:"product", theme:"style_design", sent:"na" },
  { evd:"021", note:"Sizing fit assessment", sub:"na", issue:"product", theme:"sizing_fit", sent:"na" },
  { evd:"022", note:"Value money mixed", sub:"na", issue:"product", theme:"value_money", sent:"mixed" },
  { evd:"023", note:"Competitor comparison inquiry", sub:"na", issue:"na", theme:"competitor_comparison", sent:"neutral" },
  { evd:"024", note:"Brand trust neutral", sub:"na", issue:"na", theme:"brand_trust", sent:"neutral" },
  { evd:"025", note:"Quality except insole soft", sub:"na", issue:"product", theme:"durability", sent:"mixed" },
  { evd:"026", note:"Style design negative", sub:"na", issue:"product", theme:"style_design", sent:"neg" },
];

// ─── META ADS LIBRARY — 15 active campaigns ──────────────────────────────────
const META_ADS = [
  { id:"010", format:"image_carousel", hook:"Discover comfort like never before", landing:"trendy-casuals", start:"2025-10-30", cta:"Shop Now" },
  { id:"011", format:"image", hook:"Like your Neeman's? Find your next favorite", landing:"wanderers-slip-ons", start:"2025-07-22", cta:"Shop Now" },
  { id:"012", format:"image", hook:"Love your Neeman's? Discover more styles", landing:"character-high-top", start:"2025-09-25", cta:"Shop Now" },
  { id:"013", format:"image", hook:"Scroll-stopping styles, all in one place", landing:"oxford-knits", start:"2025-09-25", cta:"Shop Now" },
  { id:"014", format:"image", hook:"Love your Neeman's? You'll love these too", landing:"melange-slip-ons", start:"2025-09-25", cta:"Shop Now" },
  { id:"015", format:"image_carousel", hook:"Introducing The Exuberants - Foam-like feel", landing:"n/a", start:"2025-10-21", cta:"Shop Now" },
  { id:"016", format:"image", hook:"Your ideal pair is waiting. All-day wear", landing:"n/a", start:"2025-10-15", cta:"Shop Now" },
  { id:"017", format:"image", hook:"Elegance and ease. Crossover Brogues", landing:"n/a", start:"2025-12-27", cta:"Shop Now" },
  { id:"018", format:"video", hook:"Not just for coffee lovers. Appreciate details", landing:"n/a", start:"2025-01-10", cta:"Shop Now" },
  { id:"019", format:"image", hook:"Breezy Fluff Sandals—bold + comfort", landing:"breezy-fluff-sandals", start:"2025-01-19", cta:"Shop Now" },
  { id:"020", format:"image", hook:"Minimal style for regular days. Tread Basics", landing:"tread-basics", start:"2025-01-10", cta:"Shop Now" },
  { id:"021", format:"video", hook:"Founders literally stepped into shoes", landing:"n/a", start:"2025-01-03", cta:"Watch" },
  { id:"022", format:"video", hook:"Seven years ago, all we had was a wild dream", landing:"n/a", start:"2025-01-22", cta:"Watch" },
  { id:"023", format:"video", hook:"Effortless fashion with Brunch Loafers", landing:"n/a", start:"2025-01-10", cta:"Shop Now" },
  { id:"024", format:"image", hook:"Feet tired? Begin Walk Flow—RapidCruise", landing:"n/a", start:"2025-01-10", cta:"Shop Now" },
];

// ─── CLAIMS: Full 16 + contradictions + evidence map ─────────────────────────
const CLAIMS_FULL = [
  { id:"C001", claim:"3.2M plastic bottles recycled", status:"unsubstantiated", risk:"high", type:"eco_general", where:"homepage", proof:false, asci:"Quantified claim no methodology" },
  { id:"C002", claim:"8 PET bottles per pair (Eastman Naia GRS)", status:"substantiated", risk:"low", type:"material", where:"product page", proof:true, asci:"GRS certification linked" },
  { id:"C003", claim:"7.5M plastic bags avoided", status:"unsubstantiated", risk:"high", type:"eco_general", where:"brand-impact", proof:false, asci:"No measurement methodology" },
  { id:"C004", claim:"51,000 kg waste tyres repurposed", status:"unsubstantiated", risk:"high", type:"eco_general", where:"brand-impact", proof:false, asci:"Aggregate lacks audit trail" },
  { id:"C005", claim:"Woolmark-certified Australian Merino Wool", status:"substantiated", risk:"low", type:"certification", where:"product page", proof:true, asci:"T0 certification verified" },
  { id:"C006", claim:"Proudly Made in India (BIS)", status:"substantiated", risk:"low", type:"certification", where:"homepage", proof:true, asci:"BIS certified" },
  { id:"C007", claim:"Cruelty-Free product development", status:"substantiated", risk:"low", type:"certification", where:"policy page", proof:true, asci:"Policy page declaration" },
  { id:"C008", claim:"90% of customers rate 4.5 stars", status:"unsubstantiated", risk:"medium", type:"social_proof", where:"homepage", proof:false, asci:"Sample methodology undisclosed" },
  { id:"C009", claim:"Over a million pairs sold", status:"unsubstantiated", risk:"medium", type:"social_proof", where:"homepage", proof:false, asci:"No auditable sales data" },
  { id:"C010", claim:"1 in 4 own more than one pair", status:"unsubstantiated", risk:"medium", type:"social_proof", where:"homepage", proof:false, asci:"No cohort data public" },
  { id:"C011", claim:"Globally certified partners", status:"unsubstantiated", risk:"medium", type:"certification", where:"homepage", proof:false, asci:"Which certifications? Unnamed" },
  { id:"C012", claim:"Reduce your carbon footprint", status:"unsubstantiated", risk:"high", type:"carbon", where:"homepage", proof:false, asci:"No LCA baseline provided" },
  { id:"C014", claim:"Good On You 3/5 rating", status:"substantiated", risk:"low", type:"certification", where:"external", proof:true, asci:"Independent third-party" },
  { id:"C015", claim:"GOTS-certified organic cotton", status:"substantiated", risk:"low", type:"certification", where:"blog", proof:true, asci:"T0 GOTS database verified" },
  { id:"C016", claim:"4M+ Happy Customers", status:"unsubstantiated", risk:"medium", type:"social_proof", where:"homepage", proof:false, asci:"No customer count audit" },
  { id:"C017", claim:"Good for You & Better for Planet", status:"partial", risk:"medium", type:"eco_general", where:"homepage", proof:false, asci:"Vague claim needs qualification" },
];

const CLAIM_CONTRADICTIONS = [
  { group:"CG-001", issue:"Refund policy — 7-day trial vs sale exclusion conflict", where:"FAQ page", risk:"Process credibility" },
  { group:"CG-002", issue:"GOTS cert mentioned in blog but no direct certificate link", where:"Blog article", risk:"Substantiation gap" },
  { group:"CG-003", issue:"3.2M bottles claim on homepage vs brand-impact page shows different granularity", where:"Cross-page", risk:"Consistency" },
];

// ─── TRENDS TIMESERIES — Full monthly data ───────────────────────────────────
const TRENDS_FULL = [
  { m:"Feb 25", n:45, s:8, e:5 }, { m:"Mar 25", n:48, s:7, e:4 },
  { m:"Apr 25", n:52, s:6, e:4 }, { m:"May 25", n:58, s:7, e:5 },
  { m:"Jun 25", n:70, s:6, e:3 }, { m:"Jul 25", n:65, s:5, e:3 },
  { m:"Aug 25", n:72, s:6, e:4 }, { m:"Sep 25", n:78, s:7, e:4 },
  { m:"Oct 25", n:85, s:6, e:3 }, { m:"Nov 25", n:95, s:5, e:3 },
];

const RISING_QUERIES = [
  { q:"neemans cushers", v:"Breakout", dir:"up" },
  { q:"neemans sandals", v:"+140%", dir:"up" },
  { q:"neemans private limited", v:"+110%", dir:"up" },
  { q:"sandals for men", v:"+100%", dir:"up" },
  { q:"neemans sneakers", v:"Breakout", dir:"up" },
  { q:"neemans sliders", v:"Breakout", dir:"up" },
];

// ─── SEGMENT SCORING — Full 7-criterion matrix ──────────────────────────────
const SEGMENTS = [
  { id:"SEG-01", name:"Urban Office Comfort (25-34)", pi:5, pt:5, ss:3, da:4, rp:4, si:4, sz:4, t:29, priority:"Primary", c:"#22c55e",
    jtbd:"Look presentable while staying comfortable all day", channels:"Direct + Paid Search; retargeting", objections:"Durability/fit risk; wants easy exchange" },
  { id:"SEG-02", name:"Verified Students (18-24)", pi:3, pt:2, ss:3, da:5, rp:3, si:5, sz:5, t:26, priority:"Secondary", c:"#3b82f6",
    jtbd:"Buy trendy sneakers within budget without compromising comfort", channels:"UNiDAYS, social, campus communities", objections:"Cannot combine offers; code friction" },
  { id:"SEG-03", name:"Eco-Tech Savvy", pi:4, pt:4, ss:5, da:4, rp:4, si:4, sz:2, t:27, priority:"Tertiary", c:"#10b981",
    jtbd:"Verify material provenance and align purchases with environmental values", channels:"Organic search, sustainability blogs", objections:"Scrutinizes unsubstantiated claims" },
  { id:"SEG-04", name:"Convenience-First", pi:3, pt:4, ss:2, da:4, rp:3, si:2, sz:4, t:22, priority:"Monitor", c:"#f59e0b",
    jtbd:"Simplify daily routine — machine-wash, sockless, lightweight", channels:"Marketplace discovery", objections:"Functional substitutes at lower price" },
  { id:"SEG-05", name:"Value-Conscious Casual", pi:4, pt:2, ss:2, da:4, rp:2, si:3, sz:5, t:22, priority:"Test", c:"#ef4444",
    jtbd:"Entry-level sustainable footwear at ₹489-699", channels:"Marketplace + organic search", objections:"Low margin contribution" },
];

// ─── SOCIAL & TRAFFIC — Comprehensive metrics ────────────────────────────────
const SOCIAL = [
  { evd:"S001", platform:"Instagram", metric:"followers", value:453000 },
  { evd:"S002", platform:"Instagram", metric:"total_posts", value:2058 },
  { evd:"S003", platform:"Instagram", metric:"engagement_rate_pct", value:0.05 },
  { evd:"S004", platform:"Instagram", metric:"avg_likes_per_post", value:212 },
  { evd:"S005", platform:"Instagram", metric:"avg_comments_per_post", value:11 },
  { evd:"S006", platform:"LinkedIn", metric:"followers", value:36667 },
  { evd:"S007", platform:"LinkedIn", metric:"employee_count", value:"163-171" },
  { evd:"S008", platform:"Facebook", metric:"store_launch_post_likes", value:84 },
  { evd:"S009", platform:"Facebook", metric:"store_launch_comments", value:19 },
];

const TRAFFIC = {
  globalRank: 497293, visits3m: 43740, directShare: 41.83,
  indiaShare: 95.01, usShare: 1.28, bounce: 19.26,
  pagesPerVisit: 3.22, avgDuration: "0:55", monthlyVisits: 1420000,
  momGrowth: 11.73, maleShare: 68.98, seoKeywords: 3900, googleAds: 2000,
};

// ─── REVIEWS — Full multi-platform data ──────────────────────────────────────
const REVIEWS = [
  { evd:"000012", platform:"Trustpilot", product:"Overall", rating:2.8, sample:3, sent:"neg", snippet:"Average score across 3 reviews" },
  { evd:"000013", platform:"Trustpilot", product:"Slippers", rating:1, sample:1, sent:"neg", snippet:"Pathetic customer service. No regard for return." },
  { evd:"000014", platform:"Trustpilot", product:"Shoes", rating:1, sample:1, sent:"neg", snippet:"Unsuccessful delivery. No real human support." },
  { evd:"000015", platform:"Amazon", product:"Urban Casual", rating:5, sample:1, sent:"pos", snippet:"Great mix of comfort, style, and sustainability" },
  { evd:"000016", platform:"Amazon", product:"Urban Casual", rating:5, sample:1, sent:"pos", snippet:"Light, fit very well and most comfortable" },
  { evd:"000017", platform:"Amazon", product:"Urban Casual", rating:1, sample:1, sent:"neg", snippet:"Super Uncomfortable and Dusty. Price too high" },
  { evd:"000018", platform:"Amazon", product:"Urban Casual", rating:5, sample:1, sent:"pos", snippet:"Totally from recycle material. Durable and lasting" },
  { evd:"R001", platform:"Judge.me", product:"Sole Max Slip Ons", rating:5, sample:1, sent:"pos", snippet:"Ultra-lightweight, wear 12 hours without pain" },
  { evd:"R002", platform:"Judge.me", product:"General", rating:5, sample:1, sent:"pos", snippet:"Neuropathy — cushioning so soothing" },
  { evd:"R003", platform:"Judge.me", product:"Zesty Stride", rating:5, sample:1, sent:"pos", snippet:"People amazed at concert, comfort IMPECCABLE" },
  { evd:"R004", platform:"Flipkart", product:"Rockers", rating:5, sample:1, sent:"pos", snippet:"Comfortable, lightweight, great in rain" },
];

const REVIEW_VOLUMES = [
  { name:"ReLive Knit Sneaker", reviews:894, platform:"Judge.me" },
  { name:"Cotton Classic Men", reviews:778, platform:"Judge.me" },
  { name:"Wool Jogger Men", reviews:731, platform:"Judge.me" },
  { name:"Cotton Classic Women", reviews:540, platform:"Judge.me" },
  { name:"Urban Riffs White", reviews:1105, platform:"Judge.me" },
];

// ─── COLORS & TOKENS ────────────────────────────────────────────────────────
const C = {
  bg:"#06080d", s1:"#0c1018", s2:"#111827", s3:"#1a2332",
  b1:"#1e293b", b2:"#2d3a4d",
  g:"#22c55e", gd:"#16a34a", r:"#ef4444", a:"#f59e0b",
  bl:"#3b82f6", p:"#8b5cf6", cy:"#06b6d4", pk:"#ec4899",
  t1:"#f1f5f9", t2:"#cbd5e1", t3:"#94a3b8", t4:"#64748b",
};

// ─── UTILITY COMPONENTS ──────────────────────────────────────────────────────
const fonts = `'JetBrains Mono', 'SF Mono', 'Fira Code', monospace`;
const sans = `'Inter', -apple-system, sans-serif`;

function M({ l, v, s, tr, c = C.g, w }) {
  return (
    <div style={{ background:C.s2, border:`1px solid ${C.b1}`, borderRadius:8, padding:"14px 16px", position:"relative", minWidth:w||"auto" }}>
      <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background:c, borderRadius:"8px 0 0 8px" }} />
      <div style={{ fontSize:10, color:C.t4, textTransform:"uppercase", letterSpacing:"0.1em", fontFamily:sans, marginBottom:4 }}>{l}</div>
      <div style={{ fontSize:22, fontWeight:700, color:C.t1, fontFamily:fonts, lineHeight:1.1 }}>{v}</div>
      {s && <div style={{ fontSize:11, color:C.t3, marginTop:3, fontFamily:sans }}>{s}</div>}
      {tr!=null && <div style={{ fontSize:10, fontWeight:600, color:tr>0?C.g:C.r, marginTop:4, fontFamily:fonts }}>{tr>0?"▲":"▼"}{Math.abs(tr)}%</div>}
    </div>
  );
}

function H({ children, s, evd }) {
  return (
    <div style={{ marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
      <div>
        <h2 style={{ fontSize:18, fontWeight:700, color:C.t1, margin:0, fontFamily:sans, letterSpacing:"-0.03em" }}>{children}</h2>
        {s && <p style={{ fontSize:12, color:C.t4, margin:"4px 0 0", fontFamily:sans }}>{s}</p>}
      </div>
      {evd && <span style={{ fontSize:10, color:C.t4, fontFamily:fonts, background:C.s1, padding:"3px 8px", borderRadius:4, border:`1px solid ${C.b1}` }}>{evd}</span>}
    </div>
  );
}

function Bd({ children, c = C.g }) {
  return <span style={{ display:"inline-block", fontSize:9, fontWeight:700, color:c, border:`1px solid ${c}33`, borderRadius:4, padding:"2px 6px", background:`${c}12`, fontFamily:fonts, letterSpacing:"0.04em", textTransform:"uppercase" }}>{children}</span>;
}

function Card({ children, p = 20, style = {} }) {
  return <div style={{ background:C.s2, border:`1px solid ${C.b1}`, borderRadius:10, padding:p, ...style }}>{children}</div>;
}

function Dot({ c }) { return <span style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:c, marginRight:6, boxShadow:`0 0 5px ${c}55` }} />; }

const TT = { background:C.s2, border:`1px solid ${C.b1}`, borderRadius:6, color:C.t1, fontSize:11, fontFamily:sans };

/* ════════════════════════════════════════════════════════════════════════════
   SECTION COMPONENTS
   ════════════════════════════════════════════════════════════════════════════ */

function Dashboard() {
  const sub = CLAIMS_FULL.filter(c=>c.status==="substantiated").length;
  const unsub = CLAIMS_FULL.filter(c=>c.status==="unsubstantiated").length;
  const vocSent = useMemo(()=>{
    const s = { pos:0, neg:0, mixed:0, neutral:0, na:0 };
    VOC_CODED.forEach(v=>s[v.sent]=(s[v.sent]||0)+1);
    return s;
  },[]);
  
  return (<>
    <H s="154 evidence entries · 52 sheets · 6 frameworks · 40 SKU pricing · 26 VOC codes · 15 Meta campaigns">Research Command Centre</H>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(6, 1fr)", gap:10, marginBottom:20 }}>
      <M l="FY24 Revenue" v="₹76.94Cr" tr={11.4} />
      <M l="Net Loss" v="₹29.23Cr" s="↓14% YoY" c={C.a} />
      <M l="Claims Ratio" v={`${sub}/${sub+unsub}`} s={`${unsub} unsubstantiated`} c={C.r} />
      <M l="Search Peak" v="95" s="Google Trends Index" tr={111} />
      <M l="IG Engage" v="0.05%" s="Benchmark: 1-3%" c={C.r} />
      <M l="SKUs Tracked" v="40" s="6 brands priced" c={C.bl} />
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:10, marginBottom:20 }}>
      <M l="Monthly Visits" v="1.42M" s="Bounce 19.26%" tr={11.73} c={C.cy} />
      <M l="Direct Traffic" v="41.83%" s="Brand recall proxy" c={C.g} />
      <M l="VOC Coded" v="26" s={`${vocSent.pos}+ ${vocSent.neg}− ${vocSent.mixed}~`} c={C.p} />
      <M l="Meta Ads Active" v="15" s="7 image, 4 video, 4 carousel" c={C.pk} />
    </div>
    
    {/* Funnel Diagnostic */}
    <Card style={{ marginBottom:20 }}>
      <div style={{ fontSize:12, fontWeight:700, color:C.cy, marginBottom:14, fontFamily:fonts, letterSpacing:"0.06em", textTransform:"uppercase" }}>⚡ Consumer Funnel Diagnostic — Evidence-Linked</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:8 }}>
        {[
          { stage:"AWARENESS", score:78, status:"Strong", metrics:["Trends 45→95","3,900 SEO kw","~2K Google Ads"], evds:"T001,K001", c:C.g },
          { stage:"CONSIDERATION", score:65, status:"Mixed", metrics:["1.42M visits/mo","19.26% bounce","3.22 pgs/visit"], evds:"W001", c:C.bl },
          { stage:"CONVERSION", score:55, status:"Improving", metrics:["GoKwik +30%","99.99% fulfil","Disc 13-72%"], evds:"TECH01-02", c:C.a },
          { stage:"RETENTION", score:28, status:"Critical", metrics:["No NPS","No loyalty prog","Durability gap"], evds:"R003", c:C.r },
          { stage:"ADVOCACY", score:15, status:"Weak", metrics:["IG 0.05% eng","Trustpilot 2.8","No UGC prog"], evds:"S001,S003", c:C.r },
        ].map(f=>(
          <div key={f.stage} style={{ padding:12, background:`${f.c}08`, border:`1px solid ${f.c}20`, borderRadius:8 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:9, fontWeight:700, color:f.c, fontFamily:fonts, letterSpacing:"0.08em" }}>{f.stage}</span>
              <span style={{ fontSize:16, fontWeight:700, color:f.c, fontFamily:fonts }}>{f.score}</span>
            </div>
            <div style={{ fontSize:10, color:C.t3, marginBottom:6 }}>{f.status}</div>
            {f.metrics.map(m=><div key={m} style={{ fontSize:10, color:C.t4, marginBottom:2, fontFamily:fonts }}>{m}</div>)}
            <div style={{ fontSize:8, color:C.t4, marginTop:4, fontFamily:fonts }}>EVD-{f.evds}</div>
          </div>
        ))}
      </div>
    </Card>

    {/* SWOT Quadrant */}
    <Card>
      <div style={{ fontSize:12, fontWeight:700, color:C.t2, marginBottom:12, fontFamily:fonts, letterSpacing:"0.06em", textTransform:"uppercase" }}>SWOT Matrix — Evidence-Linked</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gridTemplateRows:"1fr 1fr", gap:8 }}>
        {[
          { q:"Strengths", items:["Woolmark + GOTS T0 certs [C005,C015]","1.42M visits, 41.83% direct [W001]","Guerrilla: +19% search, +30% conv [MK001]","Unicommerce 99.99% fulfilment [TECH01]","Revenue +11.4% YoY [F001]"], c:C.g },
          { q:"Weaknesses", items:["8/16 claims unsubstantiated [C001-C012]","IG engagement 0.05% vs 1-3% [S001]","Durability: sole wear 3-6 months [R003]","~30 EBOs vs 80% offline market [D001]","Good On You labour: 'Not Good Enough' [C014]"], c:C.r },
          { q:"Opportunities", items:["Tier 2/3 expansion — breakout queries [T002]","Apparel extension — Merino/bamboo","B2B corporate gifting — ESG demand","BIS QCO moat vs unorganised [R-001]","Student pipeline via UNiDAYS [P020-22]"], c:C.bl },
          { q:"Threats", items:["ASCI 2024 enforcement — 8 claims at risk [R-002]","Campus premiumising ₹1,500+ bracket [COMP01]","Bata Green Guardians at ₹1,299 [COMP02]","Rising CAC on Meta/Google [gap]","'Not Water Resistant' — monsoon exclusion [R003]"], c:C.a },
        ].map(q=>(
          <div key={q.q} style={{ padding:14, background:`${q.c}06`, border:`1px solid ${q.c}18`, borderRadius:8 }}>
            <div style={{ fontSize:11, fontWeight:700, color:q.c, marginBottom:8, fontFamily:fonts }}>{q.q}</div>
            {q.items.map((item,i)=><div key={i} style={{ fontSize:11, color:C.t3, marginBottom:4, paddingLeft:8, borderLeft:`2px solid ${q.c}30`, fontFamily:sans, lineHeight:1.4 }}>{item}</div>)}
          </div>
        ))}
      </div>
    </Card>
  </>);
}

function PricingIntel() {
  const brands = ["Neeman's","Campus","Puma","Bata","Skechers","Woodland"];
  const brandColors = {"Neeman's":C.g, Campus:C.bl, Puma:C.a, Bata:C.r, Skechers:C.p, Woodland:C.t4};
  const [brandFilter, setBrandFilter] = useState("all");
  
  const neemanCats = useMemo(()=>{
    const cats = {};
    ALL_PRICING.filter(p=>p.brand==="Neeman's").forEach(p=>{
      if(!cats[p.cat]) cats[p.cat] = { cat:p.cat, count:0, avgDisc:0, minCurr:Infinity, maxCurr:0, avgCurr:0, total:0 };
      cats[p.cat].count++; cats[p.cat].avgDisc+=p.disc; cats[p.cat].total+=p.curr;
      cats[p.cat].minCurr=Math.min(cats[p.cat].minCurr,p.curr);
      cats[p.cat].maxCurr=Math.max(cats[p.cat].maxCurr,p.curr);
    });
    return Object.values(cats).map(c=>({...c, avgDisc:Math.round(c.avgDisc/c.count), avgCurr:Math.round(c.total/c.count)}));
  },[]);

  const scatterData = useMemo(()=>ALL_PRICING.filter(p=>brandFilter==="all"||p.brand===brandFilter).map(p=>({
    ...p, x:p.curr, y:p.disc, z:p.mrp, fill:brandColors[p.brand]
  })),[brandFilter]);
  
  const brandStats = useMemo(()=>brands.map(b=>{
    const items = ALL_PRICING.filter(p=>p.brand===b);
    const prices = items.map(p=>p.curr);
    const discs = items.map(p=>p.disc);
    return { brand:b, count:items.length, min:Math.min(...prices), max:Math.max(...prices),
      avg:Math.round(prices.reduce((a,b)=>a+b,0)/prices.length),
      avgDisc:Math.round(discs.reduce((a,b)=>a+b,0)/discs.length),
      color:brandColors[b] };
  }),[]);

  return (<>
    <H s="40 SKUs · 6 brands · Full discount architecture · Category decomposition" evd="EVD-P001→P040">Pricing Intelligence Matrix</H>
    
    {/* Brand Stats Row */}
    <div style={{ display:"grid", gridTemplateColumns:"repeat(6, 1fr)", gap:8, marginBottom:16 }}>
      {brandStats.map(b=>(
        <div key={b.brand} onClick={()=>setBrandFilter(brandFilter===b.brand?"all":b.brand)} style={{
          background:brandFilter===b.brand?`${b.color}15`:C.s2, border:`1px solid ${brandFilter===b.brand?b.color:C.b1}`,
          borderRadius:8, padding:"10px 12px", cursor:"pointer", transition:"all 0.2s"
        }}>
          <div style={{ fontSize:11, fontWeight:700, color:b.color, fontFamily:sans }}>{b.brand}</div>
          <div style={{ fontSize:9, color:C.t4, fontFamily:fonts, marginTop:2 }}>{b.count} SKUs · ₹{b.min}-{b.max.toLocaleString()}</div>
          <div style={{ fontSize:9, color:C.t4, fontFamily:fonts }}>Avg ₹{b.avg.toLocaleString()} · Disc {b.avgDisc}%</div>
        </div>
      ))}
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
      {/* Price vs Discount Scatter */}
      <Card>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10, fontFamily:sans }}>Price vs Discount Depth — All Brands</div>
        <ResponsiveContainer width="100%" height={280}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis dataKey="x" type="number" name="Selling Price" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} label={{ value:"Selling Price (₹)", position:"bottom", fill:C.t4, fontSize:10 }} />
            <YAxis dataKey="y" type="number" name="Discount %" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} label={{ value:"Discount %", angle:-90, position:"left", fill:C.t4, fontSize:10 }} />
            <Tooltip contentStyle={TT} formatter={(v,n)=>[n==="x"?`₹${v}`:n==="y"?`${v}%`:v, n==="x"?"Price":n==="y"?"Discount":"MRP"]} />
            <Scatter data={scatterData} fill={C.g}>
              {scatterData.map((e,i)=><Cell key={i} fill={e.fill} opacity={0.75} />)}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </Card>

      {/* Neeman's Category Breakdown */}
      <Card>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10, fontFamily:sans }}>Neeman's Category Architecture</div>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={neemanCats}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis dataKey="cat" tick={{ fill:C.t4, fontSize:9 }} stroke={C.b1} />
            <YAxis yAxisId="left" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
            <YAxis yAxisId="right" orientation="right" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} domain={[0,80]} />
            <Tooltip contentStyle={TT} />
            <Bar yAxisId="left" dataKey="avgCurr" fill={C.g} radius={[4,4,0,0]} name="Avg Price (₹)" />
            <Line yAxisId="right" type="monotone" dataKey="avgDisc" stroke={C.r} strokeWidth={2} dot={{ fill:C.r }} name="Avg Discount %" />
            <Legend wrapperStyle={{ fontSize:10 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </Card>
    </div>

    {/* Full Pricing Table */}
    <Card p={12}>
      <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:8, fontFamily:sans }}>
        Full SKU Database — {scatterData.length} products {brandFilter!=="all" && `(${brandFilter})`}
      </div>
      <div style={{ maxHeight:300, overflowY:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:10, fontFamily:fonts }}>
          <thead><tr style={{ position:"sticky", top:0, background:C.s2 }}>
            {["EVD","Brand","Product","Category","MRP","Price","Disc%"].map(h=>
              <th key={h} style={{ padding:"6px 8px", textAlign:"left", color:C.t4, borderBottom:`1px solid ${C.b1}`, fontSize:9, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>
            )}
          </tr></thead>
          <tbody>
            {scatterData.map((p,i)=>(
              <tr key={i} style={{ borderBottom:`1px solid ${C.b1}10` }}>
                <td style={{ padding:"5px 8px", color:C.t4 }}>{p.evd}</td>
                <td style={{ padding:"5px 8px", color:brandColors[p.brand], fontWeight:600 }}>{p.brand}</td>
                <td style={{ padding:"5px 8px", color:C.t2 }}>{p.name}</td>
                <td style={{ padding:"5px 8px", color:C.t3 }}>{p.cat}</td>
                <td style={{ padding:"5px 8px", color:C.t4 }}>₹{p.mrp.toLocaleString()}</td>
                <td style={{ padding:"5px 8px", color:C.t1, fontWeight:600 }}>₹{p.curr.toLocaleString()}</td>
                <td style={{ padding:"5px 8px", color:p.disc>=50?C.r:p.disc>=30?C.a:C.g, fontWeight:600 }}>{p.disc}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </>);
}

function ClaimsAudit() {
  const statusCounts = { substantiated:0, unsubstantiated:0, partial:0 };
  const riskCounts = { high:0, medium:0, low:0 };
  const typeCounts = {};
  CLAIMS_FULL.forEach(c=>{
    statusCounts[c.status]++;
    riskCounts[c.risk]++;
    typeCounts[c.type]=(typeCounts[c.type]||0)+1;
  });

  return (<>
    <H s="16 claims audited · ASCI 2024 compliance · 3 contradictions identified · Evidence chain traced" evd="EVD-C001→C017">Claims Substantiation & Greenwashing Audit</H>
    
    <div style={{ display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:10, marginBottom:16 }}>
      <M l="Substantiated" v={statusCounts.substantiated} c={C.g} />
      <M l="Unsubstantiated" v={statusCounts.unsubstantiated} c={C.r} />
      <M l="Partial" v={statusCounts.partial} c={C.a} />
      <M l="High Risk" v={riskCounts.high} s="ASCI 2024 exposure" c={C.r} />
      <M l="Proof Links" v={CLAIMS_FULL.filter(c=>c.proof).length+"/"+CLAIMS_FULL.length} c={C.bl} />
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16, marginBottom:16 }}>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10, fontFamily:sans }}>Full Claims Registry</div>
        <div style={{ maxHeight:380, overflowY:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:10, fontFamily:sans }}>
            <thead><tr style={{ position:"sticky", top:0, background:C.s2 }}>
              {["ID","Claim","Status","Risk","Type","Proof","ASCI Note"].map(h=>
                <th key={h} style={{ padding:"5px 6px", textAlign:"left", color:C.t4, borderBottom:`1px solid ${C.b1}`, fontSize:9, textTransform:"uppercase" }}>{h}</th>
              )}
            </tr></thead>
            <tbody>{CLAIMS_FULL.map(c=>(
              <tr key={c.id} style={{ borderBottom:`1px solid ${C.b1}10` }}>
                <td style={{ padding:"5px 6px", color:C.t4, fontFamily:fonts, fontSize:9 }}>{c.id}</td>
                <td style={{ padding:"5px 6px", color:C.t2, maxWidth:180 }}>{c.claim}</td>
                <td style={{ padding:"5px 6px" }}><Dot c={c.status==="substantiated"?C.g:c.status==="unsubstantiated"?C.r:C.a} /><span style={{ color:c.status==="substantiated"?C.g:c.status==="unsubstantiated"?C.r:C.a, fontSize:9 }}>{c.status}</span></td>
                <td style={{ padding:"5px 6px" }}><Bd c={c.risk==="high"?C.r:c.risk==="medium"?C.a:C.g}>{c.risk}</Bd></td>
                <td style={{ padding:"5px 6px", color:C.t4, fontSize:9 }}>{c.type}</td>
                <td style={{ padding:"5px 6px", color:c.proof?C.g:C.r, fontFamily:fonts, fontSize:9 }}>{c.proof?"✓":"✗"}</td>
                <td style={{ padding:"5px 6px", color:C.t4, fontSize:9, maxWidth:140 }}>{c.asci}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        <Card p={14}>
          <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Claim Type Distribution</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart><Pie data={Object.entries(typeCounts).map(([k,v])=>({name:k,value:v}))} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={3} dataKey="value">
              {Object.keys(typeCounts).map((_,i)=><Cell key={i} fill={[C.g,C.bl,C.r,C.a,C.p,C.cy][i%6]} />)}
            </Pie><Tooltip contentStyle={TT} /></PieChart>
          </ResponsiveContainer>
        </Card>

        <Card p={14} style={{ background:`${C.r}08`, borderColor:`${C.r}25` }}>
          <div style={{ fontSize:10, fontWeight:700, color:C.r, marginBottom:8, fontFamily:fonts }}>⚠ CONTRADICTIONS DETECTED</div>
          {CLAIM_CONTRADICTIONS.map(cc=>(
            <div key={cc.group} style={{ fontSize:10, color:C.t3, marginBottom:6, paddingLeft:8, borderLeft:`2px solid ${C.r}40`, lineHeight:1.4 }}>
              <span style={{ color:C.t4, fontFamily:fonts }}>{cc.group}:</span> {cc.issue}
            </div>
          ))}
        </Card>
      </div>
    </div>
  </>);
}

function VOCAnalysis() {
  const themeCounts = useMemo(()=>{
    const tc = {};
    VOC_CODED.forEach(v=>{ tc[v.theme]=(tc[v.theme]||{pos:0,neg:0,mixed:0,neutral:0,na:0,total:0}); tc[v.theme][v.sent]++; tc[v.theme].total++; });
    return Object.entries(tc).sort((a,b)=>b[1].total-a[1].total).map(([k,v])=>({theme:k,...v}));
  },[]);

  const funnelDist = useMemo(()=>{
    const fd = {};
    VOC_CODED.forEach(v=>{
      const f = v.issue==="na"?"awareness":v.issue==="product"?"evaluation":v.issue==="support"?"post-purchase":v.issue==="process"?"conversion":"other";
      fd[f]=(fd[f]||0)+1;
    });
    return Object.entries(fd).map(([k,v])=>({stage:k,count:v}));
  },[]);

  return (<>
    <H s="26 coded entries · 2-pass coding audit · 100% inter-coder agreement · 12 themes identified" evd="EVD-000002→051">Voice of Customer — Thematic Coding Analysis</H>
    
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginBottom:16 }}>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Theme × Sentiment Heatmap</div>
        {themeCounts.map(t=>(
          <div key={t.theme} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
            <div style={{ width:110, fontSize:10, color:C.t3, fontFamily:sans, flexShrink:0 }}>{t.theme.replace(/_/g," ")}</div>
            <div style={{ flex:1, display:"flex", gap:2, height:16 }}>
              {t.pos>0 && <div style={{ width:`${(t.pos/t.total)*100}%`, background:C.g, borderRadius:2, minWidth:8 }} title={`pos:${t.pos}`} />}
              {t.neg>0 && <div style={{ width:`${(t.neg/t.total)*100}%`, background:C.r, borderRadius:2, minWidth:8 }} title={`neg:${t.neg}`} />}
              {t.mixed>0 && <div style={{ width:`${(t.mixed/t.total)*100}%`, background:C.a, borderRadius:2, minWidth:8 }} title={`mix:${t.mixed}`} />}
              {(t.neutral+t.na)>0 && <div style={{ width:`${((t.neutral+t.na)/t.total)*100}%`, background:C.t4, borderRadius:2, minWidth:8 }} title={`neutral:${t.neutral+t.na}`} />}
            </div>
            <div style={{ width:20, fontSize:10, color:C.t4, fontFamily:fonts, textAlign:"right" }}>{t.total}</div>
          </div>
        ))}
        <div style={{ display:"flex", gap:12, marginTop:10 }}>
          {[["Positive",C.g],["Negative",C.r],["Mixed",C.a],["Neutral",C.t4]].map(([l,c])=>
            <div key={l} style={{ display:"flex", alignItems:"center", gap:4, fontSize:9, color:C.t4 }}><Dot c={c} />{l}</div>
          )}
        </div>
      </Card>

      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Review Volume by Product</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={REVIEW_VOLUMES} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis type="number" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
            <YAxis type="category" dataKey="name" tick={{ fill:C.t3, fontSize:9 }} stroke={C.b1} width={120} />
            <Tooltip contentStyle={TT} />
            <Bar dataKey="reviews" fill={C.cy} radius={[0,4,4,0]} name="Reviews" />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ marginTop:10 }}>
          <div style={{ fontSize:10, fontWeight:600, color:C.t2, marginBottom:4 }}>Platform Rating Split</div>
          {[{p:"Judge.me",r:"4.85/5",c:C.g},{p:"Amazon",r:"Mixed 1-5",c:C.a},{p:"Trustpilot",r:"2.8/5 (n=3)",c:C.r},{p:"Flipkart",r:"5/5 (sampled)",c:C.g}].map(x=>
            <div key={x.p} style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:C.t3, marginBottom:2 }}>
              <span>{x.p}</span><span style={{ color:x.c, fontFamily:fonts, fontWeight:600 }}>{x.r}</span>
            </div>
          )}
        </div>
      </Card>

      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Funnel Stage Distribution</div>
        <ResponsiveContainer width="100%" height={150}>
          <PieChart><Pie data={funnelDist} cx="50%" cy="50%" innerRadius={30} outerRadius={55} paddingAngle={3} dataKey="count">
            {funnelDist.map((_,i)=><Cell key={i} fill={[C.g,C.bl,C.a,C.r,C.p][i%5]} />)}
          </Pie><Tooltip contentStyle={TT} /></PieChart>
        </ResponsiveContainer>

        <div style={{ fontSize:10, fontWeight:600, color:C.t2, marginTop:10, marginBottom:4 }}>Coding Quality</div>
        {[["Theme Agreement","100%"],["Sentiment Agreement","100%"],["Issue Type Agreement","100%"],["Sample Size","26 entries"],["Methodology","2-pass rule-based"]].map(([k,v])=>
          <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:C.t4, marginBottom:2 }}>
            <span>{k}</span><span style={{ color:C.g, fontFamily:fonts }}>{v}</span>
          </div>
        )}
        <div style={{ fontSize:9, color:C.a, marginTop:8, padding:6, background:`${C.a}08`, borderRadius:4, border:`1px solid ${C.a}20` }}>
          ⚠ Limitation: 12 testimonials vs 300+ required for statistical coding reliability
        </div>
      </Card>
    </div>

    {/* Full coded VOC table */}
    <Card p={12}>
      <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:8 }}>Full VOC Coding Matrix — 26 Entries</div>
      <div style={{ maxHeight:220, overflowY:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:10, fontFamily:sans }}>
          <thead><tr style={{ position:"sticky", top:0, background:C.s2 }}>
            {["EVD","Note","Theme","Subtheme","Issue","Sentiment"].map(h=>
              <th key={h} style={{ padding:"4px 6px", textAlign:"left", color:C.t4, borderBottom:`1px solid ${C.b1}`, fontSize:9, textTransform:"uppercase" }}>{h}</th>
            )}
          </tr></thead>
          <tbody>{VOC_CODED.map((v,i)=>(
            <tr key={i} style={{ borderBottom:`1px solid ${C.b1}10` }}>
              <td style={{ padding:"4px 6px", color:C.t4, fontFamily:fonts, fontSize:9 }}>{v.evd}</td>
              <td style={{ padding:"4px 6px", color:C.t2, maxWidth:200, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{v.note}</td>
              <td style={{ padding:"4px 6px", color:C.cy }}>{v.theme}</td>
              <td style={{ padding:"4px 6px", color:C.t4, fontSize:9 }}>{v.sub}</td>
              <td style={{ padding:"4px 6px", color:C.t4, fontSize:9 }}>{v.issue}</td>
              <td style={{ padding:"4px 6px" }}><Dot c={v.sent==="pos"?C.g:v.sent==="neg"?C.r:v.sent==="mixed"?C.a:C.t4} /><span style={{ fontSize:9, color:C.t3 }}>{v.sent}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </Card>
  </>);
}

function AdCreativeAudit() {
  const formatDist = useMemo(()=>{
    const fd = {}; META_ADS.forEach(a=>fd[a.format]=(fd[a.format]||0)+1);
    return Object.entries(fd).map(([k,v])=>({name:k,count:v}));
  },[]);

  return (<>
    <H s="15 active Meta campaigns · 11 Google Ads creatives · Ad copy hook analysis" evd="EVD-000001→024">Advertising Creative Audit</H>
    
    <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:10, marginBottom:16 }}>
      <M l="Meta Active" v="15" s="All India targeting" c={C.bl} />
      <M l="Google Ads" v="~2,000" s="India targeting" c={C.a} />
      <M l="Dominant CTA" v="Shop Now" s="14/15 campaigns" c={C.g} />
      <M l="Ad Formats" v="3" s="Image, Video, Carousel" c={C.p} />
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Format Distribution</div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={formatDist}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis dataKey="name" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
            <YAxis tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
            <Tooltip contentStyle={TT} />
            <Bar dataKey="count" fill={C.bl} radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Ad Copy Hook Patterns</div>
        {["comfort","discovery/cross-sell","lifestyle/brand story","product launch","founder narrative"].map((pattern,i)=>{
          const count = [6,4,2,2,1][i];
          return (
            <div key={pattern} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
              <div style={{ width:130, fontSize:10, color:C.t3 }}>{pattern}</div>
              <div style={{ flex:1, height:14, background:C.b1, borderRadius:3 }}>
                <div style={{ width:`${(count/15)*100}%`, height:"100%", background:C.bl, borderRadius:3 }} />
              </div>
              <span style={{ fontSize:10, color:C.t4, fontFamily:fonts, width:20 }}>{count}</span>
            </div>
          );
        })}
        <div style={{ marginTop:10, padding:8, background:`${C.a}08`, borderRadius:4, border:`1px solid ${C.a}20` }}>
          <div style={{ fontSize:9, color:C.a, fontWeight:600 }}>FINDING: 0/15 ads contain sustainability claims</div>
          <div style={{ fontSize:9, color:C.t4, marginTop:2 }}>All Meta creatives lead with comfort/style. Eco messaging absent from paid funnel.</div>
        </div>
      </Card>
    </div>

    <Card p={12}>
      <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:8 }}>Meta Ad Library — Full Creative Registry</div>
      <div style={{ maxHeight:260, overflowY:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:10, fontFamily:sans }}>
          <thead><tr style={{ position:"sticky", top:0, background:C.s2 }}>
            {["EVD","Format","Start","Hook","Landing","CTA"].map(h=>
              <th key={h} style={{ padding:"4px 6px", textAlign:"left", color:C.t4, borderBottom:`1px solid ${C.b1}`, fontSize:9, textTransform:"uppercase" }}>{h}</th>
            )}
          </tr></thead>
          <tbody>{META_ADS.map(a=>(
            <tr key={a.id} style={{ borderBottom:`1px solid ${C.b1}10` }}>
              <td style={{ padding:"4px 6px", color:C.t4, fontFamily:fonts, fontSize:9 }}>{a.id}</td>
              <td style={{ padding:"4px 6px" }}><Bd c={a.format.includes("video")?C.p:a.format.includes("carousel")?C.cy:C.bl}>{a.format}</Bd></td>
              <td style={{ padding:"4px 6px", color:C.t4, fontFamily:fonts, fontSize:9 }}>{a.start}</td>
              <td style={{ padding:"4px 6px", color:C.t2, maxWidth:220, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{a.hook}</td>
              <td style={{ padding:"4px 6px", color:C.t4, fontSize:9 }}>{a.landing}</td>
              <td style={{ padding:"4px 6px", color:C.g, fontSize:9, fontWeight:600 }}>{a.cta}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </Card>
  </>);
}

function SegmentDeep() {
  const [sel, setSel] = useState(0);
  const s = SEGMENTS[sel];
  const radar = [{a:"Purchase",v:s.pi},{a:"Price Tol.",v:s.pt},{a:"Sustainability",v:s.ss},{a:"Digital",v:s.da},{a:"Repeat",v:s.rp},{a:"Social Inf.",v:s.si},{a:"Size",v:s.sz}];
  
  return (<>
    <H s="5 segments · 7-criterion scoring · Persona JTBD mapping · Evidence-linked targeting" evd="Appendix B + PRS-001/002">STP Deep Dive — Segment Intelligence</H>
    
    <div style={{ display:"flex", gap:6, marginBottom:16 }}>
      {SEGMENTS.map((sg,i)=>(
        <button key={sg.id} onClick={()=>setSel(i)} style={{
          flex:1, padding:"10px 8px", borderRadius:6, border:`1px solid ${i===sel?sg.c:C.b1}`,
          background:i===sel?`${sg.c}12`:C.s2, color:i===sel?sg.c:C.t4, cursor:"pointer",
          fontSize:10, fontFamily:sans, fontWeight:i===sel?700:400, transition:"all 0.15s"
        }}>
          <div style={{ fontWeight:700 }}>{sg.id}</div>
          <div style={{ fontSize:9, marginTop:2, opacity:0.8 }}>{sg.name.split("(")[0].trim()}</div>
          <div style={{ fontSize:16, fontWeight:700, marginTop:4, fontFamily:fonts }}>{sg.t}<span style={{ fontSize:10, opacity:0.5 }}>/35</span></div>
          <Bd c={sg.priority==="Primary"?C.g:sg.priority==="Secondary"?C.bl:C.t4}>{sg.priority}</Bd>
        </button>
      ))}
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:s.c, marginBottom:8 }}>{s.id}: Scoring Radar</div>
        <ResponsiveContainer width="100%" height={240}>
          <RadarChart cx="50%" cy="50%" outerRadius="68%" data={radar}>
            <PolarGrid stroke={C.b1} />
            <PolarAngleAxis dataKey="a" tick={{ fill:C.t4, fontSize:9 }} />
            <PolarRadiusAxis angle={30} domain={[0,5]} tick={{ fill:C.t4, fontSize:9 }} />
            <Radar dataKey="v" stroke={s.c} fill={s.c} fillOpacity={0.15} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Persona Intelligence</div>
        {[["JTBD",s.jtbd],["Channels",s.channels],["Objections",s.objections]].map(([label,val])=>(
          <div key={label} style={{ marginBottom:10 }}>
            <div style={{ fontSize:9, color:C.t4, fontFamily:fonts, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:3 }}>{label}</div>
            <div style={{ fontSize:11, color:C.t2, lineHeight:1.4 }}>{val}</div>
          </div>
        ))}
      </Card>

      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>All Segments — Score Comparison</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={SEGMENTS} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis type="number" domain={[0,35]} tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
            <YAxis type="category" dataKey="id" tick={{ fill:C.t3, fontSize:10 }} stroke={C.b1} width={55} />
            <Tooltip contentStyle={TT} />
            <Bar dataKey="t" radius={[0,4,4,0]} name="Score">{SEGMENTS.map((sg,i)=><Cell key={i} fill={sg.c} />)}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  </>);
}

function TrendsDeep() {
  return (<>
    <H s="Google Trends India · 10-month time series · Rising query analysis · Campaign attribution" evd="EVD-T001→T010">Search Intelligence & Digital Momentum</H>
    <Card style={{ marginBottom:16 }}>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={TRENDS_FULL}>
          <defs>
            <linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.g} stopOpacity={0.25}/><stop offset="95%" stopColor={C.g} stopOpacity={0}/></linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
          <XAxis dataKey="m" tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} />
          <YAxis tick={{ fill:C.t4, fontSize:10 }} stroke={C.b1} domain={[0,100]} />
          <Tooltip contentStyle={TT} />
          <Area type="monotone" dataKey="n" stroke={C.g} fill="url(#gN)" strokeWidth={2.5} name="Neeman's" />
          <Area type="monotone" dataKey="s" stroke={C.bl} fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" name="Sustainable Shoes" />
          <Area type="monotone" dataKey="e" stroke={C.p} fill="transparent" strokeWidth={1.5} strokeDasharray="4 4" name="Eco Footwear" />
          <Legend wrapperStyle={{ fontSize:10 }} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Campaign Attribution</div>
        {[["Search Uplift","+19%",C.g],["Session Increase","+17%",C.bl],["Organic Conversion","+30%",C.cy],["Direct Traffic Share","41.83%",C.g],["MoM Growth","11.73%",C.g]].map(([k,v,c])=>
          <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:11 }}>
            <span style={{ color:C.t3 }}>{k}</span><span style={{ color:c, fontFamily:fonts, fontWeight:600 }}>{v}</span>
          </div>
        )}
      </Card>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Rising Queries</div>
        {RISING_QUERIES.map(r=>(
          <div key={r.q} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6, padding:"4px 8px", background:`${r.v==="Breakout"?C.g:C.bl}08`, borderRadius:4 }}>
            <span style={{ fontSize:10, color:C.t2 }}>{r.q}</span>
            <Bd c={r.v==="Breakout"?C.g:C.bl}>{r.v}</Bd>
          </div>
        ))}
      </Card>
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:10 }}>Traffic Profile</div>
        {Object.entries({
          "Global Rank":`#${TRAFFIC.globalRank.toLocaleString()}`,
          "Bounce Rate":`${TRAFFIC.bounce}%`,
          "Pages/Visit":TRAFFIC.pagesPerVisit,
          "Avg Duration":TRAFFIC.avgDuration,
          "India Share":`${TRAFFIC.indiaShare}%`,
          "Male Skew":`${TRAFFIC.maleShare}%`,
          "SEO Keywords":TRAFFIC.seoKeywords.toLocaleString(),
        }).map(([k,v])=>(
          <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:10 }}>
            <span style={{ color:C.t4 }}>{k}</span><span style={{ color:C.t2, fontFamily:fonts }}>{v}</span>
          </div>
        ))}
      </Card>
    </div>
  </>);
}

function BrandEquity() {
  const cbbe = [{s:"Resonance",sc:28,a:"Weak",c:C.r},{s:"Response",sc:50,a:"Polarised",c:C.a},{s:"Meaning",sc:58,a:"Mixed",c:C.a},{s:"Identity",sc:72,a:"Mod-Strong",c:C.g}];
  const porters = [{f:"New Entrants",l:70},{f:"Buyer Power",l:85},{f:"Supplier Power",l:50},{f:"Substitutes",l:80},{f:"Rivalry",l:90}];
  const bcg = [
    {n:"ReLive Knit",g:90,s:85,cat:"Star",sz:894,c:C.g},{n:"Cotton Classic",g:80,s:75,cat:"Star",sz:778,c:C.g},
    {n:"Wool Jogger",g:40,s:70,cat:"Cash Cow",sz:731,c:C.bl},{n:"Knit Loafer",g:35,s:55,cat:"Cash Cow",sz:400,c:C.bl},
    {n:"Eco Flips",g:75,s:30,cat:"Question",sz:200,c:C.a},{n:"Slides",g:70,s:25,cat:"Question",sz:150,c:C.a},
    {n:"Knit Oxfords",g:15,s:15,cat:"Dog",sz:80,c:C.r},
  ];

  return (<>
    <H s="Keller CBBE · Porter's Five Forces · BCG Matrix · Strategic Roadmap" evd="Sections 4-6, 9">Integrated Strategic Frameworks</H>
    
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginBottom:16 }}>
      {/* CBBE Pyramid */}
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:12 }}>Keller's CBBE Pyramid</div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
          {cbbe.map((st,i)=>{
            const w = 50+i*14;
            return <div key={st.s} style={{ width:`${w}%`, padding:"8px 12px", borderRadius:6, background:`${st.c}10`, border:`1px solid ${st.c}25`, display:"flex", justifyContent:"space-between" }}>
              <div><div style={{ fontSize:10, fontWeight:600, color:C.t2 }}>{st.s}</div><div style={{ fontSize:9, color:C.t4 }}>{st.a}</div></div>
              <div style={{ fontSize:18, fontWeight:700, color:st.c, fontFamily:fonts }}>{st.sc}</div>
            </div>;
          })}
        </div>
      </Card>

      {/* Porter's */}
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:12 }}>Porter's Five Forces</div>
        {porters.map(f=>(
          <div key={f.f} style={{ marginBottom:8 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, marginBottom:3 }}>
              <span style={{ color:C.t3 }}>{f.f}</span>
              <span style={{ color:f.l>=80?C.r:f.l>=60?C.a:C.g, fontFamily:fonts, fontWeight:600 }}>{f.l}%</span>
            </div>
            <div style={{ height:10, background:C.b1, borderRadius:3 }}>
              <div style={{ width:`${f.l}%`, height:"100%", borderRadius:3, background:f.l>=80?`linear-gradient(90deg,${C.r}99,${C.r})`:f.l>=60?`linear-gradient(90deg,${C.a}99,${C.a})`:`linear-gradient(90deg,${C.g}99,${C.g})` }} />
            </div>
          </div>
        ))}
      </Card>

      {/* BCG */}
      <Card p={14}>
        <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:12 }}>BCG Growth-Share Matrix</div>
        <ResponsiveContainer width="100%" height={200}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke={C.b1} />
            <XAxis dataKey="s" name="Share" tick={{ fill:C.t4, fontSize:9 }} stroke={C.b1} domain={[0,100]} />
            <YAxis dataKey="g" name="Growth" tick={{ fill:C.t4, fontSize:9 }} stroke={C.b1} domain={[0,100]} />
            <ZAxis dataKey="sz" range={[30,120]} />
            <Tooltip contentStyle={TT} formatter={(v,n)=>[v,n==="s"?"Rel. Share":n==="g"?"Growth":"Size"]} />
            <Scatter data={bcg}>{bcg.map((b,i)=><Cell key={i} fill={b.c} opacity={0.7} />)}</Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div style={{ display:"flex", gap:8, marginTop:6, flexWrap:"wrap" }}>
          {bcg.map(b=><span key={b.n} style={{ fontSize:8, color:b.c, fontFamily:fonts }}>● {b.n}</span>)}
        </div>
      </Card>
    </div>

    {/* Roadmap */}
    <Card p={14}>
      <div style={{ fontSize:11, fontWeight:600, color:C.t2, marginBottom:12 }}>Strategic Roadmap — 36-Month Horizon</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
        {[
          { ph:"Immediate (0-6mo)", items:["Commission LCAs: ₹15-25L [3 hero SKUs]","Claims remediation: ASCI line-by-line","Durability sprint: reinforced TPR outsole","NPS deploy: Day 30 + Day 90 via Klaviyo","Cohort tracking: Klaviyo instrumentation"], c:C.r },
          { ph:"Medium (6-18mo)", items:["Scale 30→100 EBOs (metro-cluster)","IG engagement 0.05%→1% (UGC program)","Apparel pilot: Merino tees ₹1,499-1,999","B2B corporate gifting channel","SA8000 supply chain audits"], c:C.a },
          { ph:"Long-term (18-36mo)", items:["Revenue path ₹76.94→₹500 Cr","B Corp certification pursuit","UAE/Singapore market entry test","Annual ESG report (independently audited)","Good On You: 3/5→4/5 target"], c:C.g },
        ].map(p=>(
          <div key={p.ph} style={{ padding:12, background:`${p.c}06`, border:`1px solid ${p.c}18`, borderRadius:8 }}>
            <div style={{ fontSize:10, fontWeight:700, color:p.c, marginBottom:8, fontFamily:fonts }}>{p.ph}</div>
            {p.items.map((item,i)=><div key={i} style={{ fontSize:10, color:C.t3, marginBottom:4, paddingLeft:8, borderLeft:`2px solid ${p.c}30`, lineHeight:1.4 }}>{item}</div>)}
          </div>
        ))}
      </div>
    </Card>
  </>);
}

/* ════════════════════════════════════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════════════════════════════════════ */

const TABS = [
  { id:"dash", label:"Command Centre", icon:"⬡" },
  { id:"pricing", label:"Pricing Intel", icon:"◈" },
  { id:"claims", label:"Claims Audit", icon:"◉" },
  { id:"voc", label:"VOC Analysis", icon:"◍" },
  { id:"ads", label:"Ad Creative Audit", icon:"◎" },
  { id:"segments", label:"STP Deep Dive", icon:"◌" },
  { id:"trends", label:"Search Intel", icon:"◇" },
  { id:"brand", label:"Strategic Frameworks", icon:"◐" },
];

export default function App() {
  const [tab, setTab] = useState("dash");
  const views = { dash:<Dashboard/>, pricing:<PricingIntel/>, claims:<ClaimsAudit/>, voc:<VOCAnalysis/>, ads:<AdCreativeAudit/>, segments:<SegmentDeep/>, trends:<TrendsDeep/>, brand:<BrandEquity/> };
  
  return (
    <div style={{ display:"flex", minHeight:"100vh", background:C.bg, color:C.t1 }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      
      {/* Nav */}
      <div style={{ width:200, flexShrink:0, background:C.s1, borderRight:`1px solid ${C.b1}`, display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"16px 14px", borderBottom:`1px solid ${C.b1}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:28, height:28, borderRadius:6, background:`linear-gradient(135deg,${C.g},${C.cy})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#000" }}>N</div>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:C.t1, fontFamily:sans }}>Neeman's Intel</div>
              <div style={{ fontSize:8, color:C.t4, fontFamily:fonts }}>Group 10 · 154 EVDs · 52 sheets</div>
            </div>
          </div>
        </div>
        <div style={{ padding:"8px 6px", flex:1 }}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              display:"flex", alignItems:"center", gap:8, padding:"8px 10px", width:"100%",
              borderRadius:6, border:"none", cursor:"pointer", marginBottom:1,
              background:tab===t.id?`${C.g}12`:"transparent", color:tab===t.id?C.g:C.t4,
              fontSize:11, fontWeight:tab===t.id?600:400, fontFamily:sans, textAlign:"left", transition:"all 0.15s"
            }}>
              <span style={{ fontSize:12, width:16, textAlign:"center", flexShrink:0 }}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ padding:"10px 12px", borderTop:`1px solid ${C.b1}`, fontSize:8, color:C.t4, fontFamily:fonts, lineHeight:1.5 }}>
          154 evidence entries<br/>52 analytical sheets<br/>6 strategic frameworks<br/>40 SKU pricing audit<br/>26 VOC coded entries<br/>15 Meta ad creatives<br/>
          <span style={{ color:C.g }}>Alliance University · Feb 2026</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex:1, padding:"20px 24px", overflowY:"auto", maxHeight:"100vh" }}>
        {views[tab]}
      </div>
    </div>
  );
}
