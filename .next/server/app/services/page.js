(()=>{var e={};e.id=469,e.ids=[469],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},98:(e,s,r)=>{"use strict";r.r(s),r.d(s,{GlobalError:()=>n.a,__next_app__:()=>m,originalPathname:()=>p,pages:()=>d,routeModule:()=>h,tree:()=>c}),r(4539),r(1506),r(5866);var a=r(3191),t=r(8716),i=r(7922),n=r.n(i),o=r(5231),l={};for(let e in o)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(l[e]=()=>o[e]);r.d(s,l);let c=["",{children:["services",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,4539)),"/home/ibrahim/Downloads/damn/arctic-chill/app/services/page.tsx"]}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,1506)),"/home/ibrahim/Downloads/damn/arctic-chill/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,5866,23)),"next/dist/client/components/not-found-error"]}],d=["/home/ibrahim/Downloads/damn/arctic-chill/app/services/page.tsx"],p="/services/page",m={require:r,loadChunk:()=>Promise.resolve()},h=new a.AppPageRouteModule({definition:{kind:t.x.APP_PAGE,page:"/services/page",pathname:"/services",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},3560:()=>{},2695:(e,s,r)=>{Promise.resolve().then(r.bind(r,555))},4973:(e,s,r)=>{Promise.resolve().then(r.t.bind(r,2994,23)),Promise.resolve().then(r.t.bind(r,6114,23)),Promise.resolve().then(r.t.bind(r,9727,23)),Promise.resolve().then(r.t.bind(r,9671,23)),Promise.resolve().then(r.t.bind(r,1868,23)),Promise.resolve().then(r.t.bind(r,4759,23))},555:(e,s,r)=>{"use strict";r.r(s),r.d(s,{default:()=>x});var a=r(326),t=r(7577),i=r(6968),n=r(725),o=r(434);let l=[{icon:"⬡",num:"01",title:"Precision Installation",description:"Full site survey, load calculation, and CAD-modelled placement before a single bracket is drilled. We size every unit to the exact BTU requirement of your space — no guesswork, no oversizing.",price:"From PKR 8,500",features:["Load calculation report","CAD layout plan","3-year labour warranty","Same-day commissioning"],acLayer:"OUTER CASING",acPart:"Precision-fitted housing calibrated to \xb10.1mm"},{icon:"◈",num:"02",title:"Smart Maintenance",description:"Annual contract covering two full system services per year. Our 40-point diagnostic checklist catches degradation before it becomes failure. Includes remote monitoring via the Arctic Chill app.",price:"From PKR 4,200 / yr",features:["40-point diagnostic","Remote monitoring","Filter replacement","Priority response"],acLayer:"FRONT GRILLE & FILTER",acPart:"Multi-layer filtration system, inspected at every service"},{icon:"◉",num:"03",title:"Emergency Repair",description:"When it breaks at 2am in July, we answer. Our rapid-response fleet carries over 800 SKUs of spare parts. Average time-to-fix: 87 minutes from your call.",price:"From PKR 2,000",features:["24/7 availability","800+ parts in-van","87 min avg fix time","No call-out surcharge"],acLayer:"FAN & MOTOR ASSEMBLY",acPart:"800+ spare SKUs carried in-fleet for immediate replacement"},{icon:"◎",num:"04",title:"Energy Audit",description:"Full thermal imaging and energy-consumption analysis. We model potential savings with precise ROI timelines — typically 18-24 months payback.",price:"From PKR 6,000",features:["Thermal imaging","Energy consumption report","ROI modelling","Upgrade roadmap"],acLayer:"EVAPORATOR COIL",acPart:"Thermal-imaged for hotspots and refrigerant charge verification"},{icon:"◑",num:"05",title:"Enterprise Deployment",description:"End-to-end VRF and chiller system design, procurement, installation, and ongoing managed services — under one contract, one point of contact.",price:"Custom quote",features:["VRF & chiller design","BMS integration","Dedicated account engineer","SLA-backed uptime"],acLayer:"COMPRESSOR CORE",acPart:"Industrial-grade compressor units for multi-floor deployments"}],c=[{step:"01",title:"You Call",desc:"A real engineer picks up, 24/7. Not a bot."},{step:"02",title:"Site Survey",desc:"We visit, measure, model. Precise scope agreed in writing."},{step:"03",title:"Installation",desc:"Trained team, clean job, zero mess left behind."},{step:"04",title:"Commissioning",desc:"Full test, remote monitoring activated, handover complete."}];function d({activeLayer:e}){let s=(0,t.useRef)(null);return(0,t.useRef)(0),(0,t.useRef)(e),a.jsx("canvas",{ref:s,style:{display:"block",width:"100%",height:"100%"}})}function p(){let e=(0,t.useRef)(null),[s,r]=(0,t.useState)(0),[i,n]=(0,t.useState)(0),o=(0,t.useRef)([]);(0,t.useRef)(!1),(0,t.useRef)(0),(0,t.useRef)(0);let[c,p]=(0,t.useState)(0);return(0,t.useRef)(0),(0,a.jsxs)("div",{ref:e,className:"se-wrap",children:[a.jsx("div",{className:"se-sticky",children:(0,a.jsxs)("div",{className:"se-canvas-box",style:{transform:`translateX(${(i-2)*6}%)`},children:[a.jsx(d,{activeLayer:s}),(0,a.jsxs)("div",{className:"se-annotation",children:[a.jsx("div",{className:"se-annotation__num",children:String(i+1).padStart(2,"0")}),a.jsx("div",{className:"se-annotation__layer",children:l[i]?.acLayer}),a.jsx("div",{className:"se-annotation__part",children:l[i]?.acPart})]}),a.jsx("div",{className:"se-progress",children:l.map((e,s)=>a.jsx("div",{className:`se-progress__dot ${s===i?"active":s<i?"done":""}`},s))}),a.jsx("div",{className:"se-blueprint-grid"})]})}),a.jsx("div",{className:"se-blocks",children:l.map((e,s)=>a.jsx("div",{ref:e=>{o.current[s]=e},className:`se-block ${s===i?"active":""}`,children:(0,a.jsxs)("div",{className:"se-block__inner",children:[(0,a.jsxs)("div",{className:"se-block__header",children:[a.jsx("span",{className:"se-block__num",children:e.num}),a.jsx("span",{className:"se-block__icon",children:e.icon})]}),a.jsx("h3",{className:"se-block__title",children:e.title}),a.jsx("p",{className:"se-block__desc",children:e.description}),a.jsx("ul",{className:"se-block__features",children:e.features.map(e=>(0,a.jsxs)("li",{children:[a.jsx("span",{className:"se-block__feat-arrow",children:"→"}),e]},e))}),(0,a.jsxs)("div",{className:"se-block__footer",children:[a.jsx("span",{className:"se-block__price",children:e.price}),a.jsx("div",{className:"se-block__bar",children:a.jsx("div",{className:"se-block__bar-fill",style:{width:s===i?"100%":"0%"}})})]})]})},e.num))}),a.jsx("style",{children:`
        .se-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: var(--max-w);
          margin: 0 auto;
          padding: 0 clamp(20px,5vw,60px);
          gap: clamp(24px,4vw,60px);
          align-items: start;
        }

        /* sticky canvas col */
        .se-sticky {
          position: sticky;
          top: calc(var(--header-h) + 20px);
        }

        .se-canvas-box {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #030303;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        /* Blueprint crosshatch overlay */
        .se-blueprint-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        /* annotation bottom */
        .se-annotation {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          pointer-events: none;
        }
        .se-annotation__num {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.2);
          margin-bottom: 4px;
        }
        .se-annotation__layer {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.65);
          margin-bottom: 3px;
        }
        .se-annotation__part {
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.25);
        }

        /* dot progress */
        .se-progress {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .se-progress__dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25);
          transition: background 0.35s, border-color 0.35s;
        }
        .se-progress__dot.active {
          background: #fff;
          border-color: #fff;
        }
        .se-progress__dot.done {
          background: rgba(255,255,255,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        /* scrollable blocks */
        .se-blocks {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .se-block {
          border: 1px solid rgba(255,255,255,0.06);
          background: #080808;
          transition: border-color 0.45s, background 0.45s, transform 0.3s ease;
        }
        .se-block.active {
          border-color: rgba(255,255,255,0.22);
          background: #111;
          transform: translateX(4px);
        }

        .se-block__inner {
          padding: clamp(24px,3.5vw,44px);
        }

        .se-block__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .se-block__num {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.18);
        }
        .se-block__icon {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.2);
          transition: color 0.45s;
        }
        .se-block.active .se-block__icon {
          color: rgba(255,255,255,0.7);
        }

        .se-block__title {
          font-family: var(--font-mono);
          font-size: clamp(1rem, 1.8vw, 1.3rem);
          font-weight: 700;
          margin-bottom: 12px;
          color: rgba(255,255,255,0.22);
          transition: color 0.45s;
          letter-spacing: -0.01em;
        }
        .se-block.active .se-block__title { color: #fff; }

        .se-block__desc {
          font-size: 0.88rem;
          line-height: 1.8;
          color: rgba(170,170,170,0.28);
          max-width: 44ch;
          transition: color 0.45s;
          margin-bottom: 18px;
        }
        .se-block.active .se-block__desc { color: rgba(170,170,170,0.75); }

        .se-block__features {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 22px;
        }
        .se-block__features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.18);
          transition: color 0.45s;
        }
        .se-block.active .se-block__features li { color: rgba(255,255,255,0.55); }
        .se-block__feat-arrow {
          color: rgba(255,255,255,0.15);
          transition: color 0.45s;
        }
        .se-block.active .se-block__feat-arrow { color: rgba(255,255,255,0.5); }

        .se-block__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .se-block__price {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.2);
          transition: color 0.45s;
          white-space: nowrap;
        }
        .se-block.active .se-block__price { color: rgba(255,255,255,0.65); }

        .se-block__bar {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.05);
          overflow: hidden;
        }
        .se-block__bar-fill {
          height: 100%;
          background: #fff;
          transition: width 0.8s cubic-bezier(0.16,1,0.3,1);
        }

        @media (max-width: 820px) {
          .se-wrap {
            grid-template-columns: 1fr;
          }
          .se-sticky {
            position: relative;
            top: 0;
            margin-bottom: 32px;
          }
          .se-canvas-box {
            aspect-ratio: 4 / 3;
          }
        }
      `})]})}function m({item:e,index:s}){let r=(0,t.useRef)(null),i=function(e,s=.15){let[r,a]=(0,t.useState)(!1);return r}(0,.3);return(0,a.jsxs)("div",{ref:r,className:`ps-card ${i?"ps-visible":""}`,style:{transitionDelay:`${.1*s}s`},children:[a.jsx("div",{className:"ps-num",children:e.step}),a.jsx("div",{className:"ps-connector"}),a.jsx("h3",{className:"ps-title",children:e.title}),a.jsx("p",{className:"ps-desc",children:e.desc})]})}function h(){let e=(0,t.useRef)(null);return(0,t.useRef)(0),a.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}})}function x(){return(0,a.jsxs)(a.Fragment,{children:[a.jsx(i.default,{}),(0,a.jsxs)("main",{className:"sp-main",children:[(0,a.jsxs)("section",{className:"sp-hero",children:[a.jsx(h,{}),(0,a.jsxs)("div",{className:"container sp-hero__content",children:[(0,a.jsxs)("div",{className:"sp-hero__eyebrow",children:[a.jsx("span",{className:"label",children:"SERVICES"}),(0,a.jsxs)("span",{className:"sp-hero__count",children:[l.length," DISCIPLINES"]})]}),(0,a.jsxs)("h1",{className:"sp-hero__h1",children:[a.jsx("span",{className:"sp-hero__line",children:"WHAT"}),a.jsx("span",{className:"sp-hero__line sp-hero__line--ghost",children:"WE"}),a.jsx("span",{className:"sp-hero__line",children:"DO."})]}),a.jsx("p",{className:"sp-hero__sub",children:"From single-room splits to building-wide VRF deployments. Every service is backed by transparent pricing and a named engineer."}),a.jsx("div",{className:"sp-hero__tags",children:l.map(e=>(0,a.jsxs)("span",{className:"sp-hero__tag",children:[e.num," ",e.title]},e.num))})]})]}),a.jsx("section",{className:"sp-intro",children:a.jsx("div",{className:"container",children:(0,a.jsxs)("div",{className:"sp-intro__inner",children:[a.jsx("span",{className:"label",children:"ENGINEERING BREAKDOWN"}),(0,a.jsxs)("h2",{children:["Every service.",a.jsx("br",{}),"One machine."]}),a.jsx("p",{children:"Scroll through each discipline as the unit builds itself — layer by layer, part by part."})]})})}),a.jsx("section",{className:"sp-exploded",children:a.jsx(p,{})}),a.jsx("hr",{className:"divider",style:{marginTop:"clamp(60px,8vw,120px)"}}),a.jsx("section",{className:"section",children:(0,a.jsxs)("div",{className:"container",children:[(0,a.jsxs)("div",{className:"section-header",children:[a.jsx("span",{className:"label",children:"HOW IT WORKS"}),(0,a.jsxs)("h2",{children:["From call to cold air —",a.jsx("br",{}),"four steps."]})]}),a.jsx("div",{className:"sp-process-grid",children:c.map((e,s)=>a.jsx(m,{item:e,index:s},e.step))})]})}),(0,a.jsxs)("section",{className:"sp-cta",children:[a.jsx("div",{className:"sp-cta__grid-bg"}),(0,a.jsxs)("div",{className:"container sp-cta__inner",children:[a.jsx("div",{className:"sp-cta__tag",children:a.jsx("span",{className:"label",style:{color:"#555"},children:"GET STARTED"})}),(0,a.jsxs)("h2",{className:"sp-cta__h2",children:["Your quote in",a.jsx("br",{}),a.jsx("em",{children:"24 hours."})," Guaranteed."]}),a.jsx("p",{children:"Fill in our contact form and a senior engineer will respond with a fully itemised quote within one business day."}),a.jsx(o.default,{href:"/contact",className:"btn-primary sp-cta__btn",children:"Request a Quote →"})]})]})]}),a.jsx(n.Z,{}),a.jsx("style",{children:`
        .sp-main { overflow-x: hidden; }

        /* ── HERO ────────────────────────────── */
        .sp-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: #000;
          padding-top: var(--header-h);
          overflow: hidden;
        }
        .sp-hero__content {
          position: relative;
          z-index: 2;
          padding-top: 60px;
          padding-bottom: 60px;
        }
        .sp-hero__eyebrow {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 36px;
          max-width: 70ch;
        }
        .sp-hero__count {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
        }
        .sp-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 15vw, 11rem);
          margin-bottom: 36px;
        }
        .sp-hero__line {
          display: block;
          overflow: hidden;
          animation: heroSlide 0.8s cubic-bezier(0.16,1,0.3,1) both;
        }
        .sp-hero__line:nth-child(1) { animation-delay: 0.05s; }
        .sp-hero__line:nth-child(2) { animation-delay: 0.15s; }
        .sp-hero__line:nth-child(3) { animation-delay: 0.25s; }
        .sp-hero__line--ghost { color: rgba(255,255,255,0.18); }

        @keyframes heroSlide {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .sp-hero__sub {
          max-width: 46ch;
          color: rgba(170,170,170,0.65);
          font-size: clamp(0.9rem,1.4vw,1rem);
          line-height: 1.8;
          margin-bottom: 36px;
          animation: fadeUp 0.9s 0.4s both;
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .sp-hero__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          animation: fadeUp 0.9s 0.55s both;
        }
        .sp-hero__tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          color: rgba(255,255,255,0.28);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 5px 12px;
        }

        /* ── INTRO ───────────────────────────── */
        .sp-intro {
          padding: clamp(60px,8vw,100px) 0 clamp(40px,5vw,60px);
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .sp-intro__inner {
          max-width: 52ch;
        }
        .sp-intro__inner .label { display:block; margin-bottom:16px; }
        .sp-intro__inner h2  { margin-bottom:16px; }

        /* ── EXPLODED ────────────────────────── */
        .sp-exploded {
          padding-bottom: clamp(60px,8vw,120px);
        }

        /* ── PROCESS ─────────────────────────── */
        .sp-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          position: relative;
        }

        .ps-card {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px,3.5vw,48px);
          position: relative;
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s, transform 0.6s, border-color 0.3s;
          overflow: hidden;
        }
        .ps-visible { opacity:1; transform:translateY(0); }
        .ps-card:hover { border-color: rgba(255,255,255,0.18); }

        .ps-num {
          font-family: var(--font-mono);
          font-size: clamp(2.2rem,4vw,3.4rem);
          font-weight: 700;
          color: rgba(255,255,255,0.06);
          line-height: 1;
          margin-bottom: 24px;
          transition: color 0.3s;
        }
        .ps-card:hover .ps-num { color: rgba(255,255,255,0.14); }

        .ps-connector {
          position: absolute;
          top: clamp(28px,3.5vw,48px);
          right: -1px;
          width: 1px;
          height: clamp(2.2rem,4vw,3.4rem);
          background: rgba(255,255,255,0.08);
        }
        .ps-card:last-child .ps-connector { display:none; }

        .ps-title {
          font-family: var(--font-mono);
          font-size: clamp(0.9rem,1.4vw,1.1rem);
          font-weight: 700;
          margin-bottom: 10px;
          color: #fff;
        }
        .ps-desc {
          font-size: 0.87rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.6);
          max-width: 26ch;
        }

        /* ── CTA ─────────────────────────────── */
        .sp-cta {
          position: relative;
          background: #fff;
          padding: clamp(80px,10vw,140px) 0;
          overflow: hidden;
        }
        .sp-cta__grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 44px 44px;
          pointer-events: none;
        }
        .sp-cta__inner { position: relative; z-index:2; }
        .sp-cta__h2 {
          font-family: var(--font-mono);
          font-size: clamp(2rem,5vw,3.8rem);
          font-weight: 700;
          color: #000;
          line-height: 1.08;
          margin: 16px 0 20px;
          letter-spacing: -0.03em;
        }
        .sp-cta__h2 em {
          font-style: italic;
          color: rgba(0,0,0,0.35);
        }
        .sp-cta__inner p { color: #555; }
        .sp-cta__btn {
          background: #000;
          color: #fff;
          border-color: #000;
          margin-top: 36px;
          display: inline-block;
        }
        .sp-cta__btn:hover {
          background: transparent;
          color: #000;
        }

        /* ── Responsive ──────────────────────── */
        @media (max-width: 860px) {
          .sp-process-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 540px) {
          .sp-process-grid { grid-template-columns: 1fr; }
          .ps-connector { display:none; }
        }
      `})]})}},725:(e,s,r)=>{"use strict";r.d(s,{Z:()=>i});var a=r(326),t=r(434);function i(){return a.jsx("footer",{className:"footer",children:(0,a.jsxs)("div",{className:"container",children:[(0,a.jsxs)("div",{className:"footer__inner",children:[(0,a.jsxs)("div",{className:"footer__brand",children:[a.jsx("h3",{className:"mono",children:"ARCTIC CHILL"}),a.jsx("p",{children:"Precision air conditioning services powered by advanced diagnostics and smart engineering."})]}),(0,a.jsxs)("div",{className:"footer__col",children:[a.jsx("h4",{children:"Navigation"}),(0,a.jsxs)("ul",{children:[a.jsx("li",{children:a.jsx(t.default,{href:"/",children:"Home"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/about",children:"About"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/services",children:"Services"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/contact",children:"Contact"})})]})]}),(0,a.jsxs)("div",{className:"footer__col",children:[a.jsx("h4",{children:"Services"}),(0,a.jsxs)("ul",{children:[a.jsx("li",{children:a.jsx(t.default,{href:"/services",children:"AC Installation"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/services",children:"Smart Maintenance"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/services",children:"Emergency Repair"})}),a.jsx("li",{children:a.jsx(t.default,{href:"/services",children:"Energy Audit"})})]})]})]}),(0,a.jsxs)("div",{className:"footer__bottom",children:[(0,a.jsxs)("p",{children:["\xa9 ",new Date().getFullYear()," Arctic Chill. All rights reserved."]}),a.jsx("p",{className:"mono",style:{fontSize:"0.72rem",letterSpacing:"0.1em"},children:"IBRAHIM KHAN JAGWAL"})]})]})})}},6968:(e,s,r)=>{"use strict";r.d(s,{default:()=>l});var a=r(326),t=r(434),i=r(5047),n=r(7577);let o=[{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/contact",label:"Contact"}];function l(){let e=(0,i.usePathname)(),[s,r]=(0,n.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[a.jsx("header",{className:"header",children:(0,a.jsxs)("div",{className:"container header__inner",children:[(0,a.jsxs)(t.default,{href:"/",className:"header__logo",children:[a.jsx("div",{className:"header__logo-icon",children:"AC"}),"ARCTIC CHILL"]}),a.jsx("nav",{className:"header__nav",children:o.map(s=>a.jsx(t.default,{href:s.href,className:`header__nav-link ${e===s.href?"active":""}`,children:s.label},s.href))}),a.jsx(t.default,{href:"/contact",className:"header__cta",children:"Get Quote"}),(0,a.jsxs)("button",{className:"header__hamburger","aria-label":"Toggle menu",onClick:()=>r(!s),children:[a.jsx("span",{style:{transform:s?"translateY(6px) rotate(45deg)":"none"}}),a.jsx("span",{style:{opacity:s?0:1}}),a.jsx("span",{style:{transform:s?"translateY(-6px) rotate(-45deg)":"none"}})]})]})}),(0,a.jsxs)("div",{className:`header__mobile-menu ${s?"open":""}`,children:[o.map(s=>a.jsx(t.default,{href:s.href,onClick:()=>r(!1),style:{color:e===s.href?"#fff":void 0},children:s.label},s.href)),a.jsx(t.default,{href:"/contact",onClick:()=>r(!1),style:{color:"#fff",marginTop:"8px"},children:"→ Get Quote"})]})]})}},1506:(e,s,r)=>{"use strict";r.r(s),r.d(s,{default:()=>i,metadata:()=>t});var a=r(9510);r(7272);let t={title:"Arctic Chill — Precision AC Services",description:"Advanced air conditioning installation, maintenance, and repair. Futuristic precision engineering for your comfort."};function i({children:e}){return(0,a.jsxs)("html",{lang:"en",children:[(0,a.jsxs)("head",{children:[a.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),a.jsx("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"})]}),a.jsx("body",{children:e})]})}},4539:(e,s,r)=>{"use strict";r.r(s),r.d(s,{$$typeof:()=>n,__esModule:()=>i,default:()=>o});var a=r(8570);let t=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/services/page.tsx`),{__esModule:i,$$typeof:n}=t;t.default;let o=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/services/page.tsx#default`)},7272:()=>{}};var s=require("../../webpack-runtime.js");s.C(e);var r=e=>s(s.s=e),a=s.X(0,[819,496],()=>r(98));module.exports=a})();