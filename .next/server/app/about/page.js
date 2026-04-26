(()=>{var e={};e.id=301,e.ids=[301],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},2124:(e,a,t)=>{"use strict";t.r(a),t.d(a,{GlobalError:()=>n.a,__next_app__:()=>h,originalPathname:()=>p,pages:()=>d,routeModule:()=>m,tree:()=>c}),t(2358),t(1506),t(5866);var r=t(3191),s=t(8716),i=t(7922),n=t.n(i),l=t(5231),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);t.d(a,o);let c=["",{children:["about",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(t.bind(t,2358)),"/home/ibrahim/Downloads/damn/arctic-chill/app/about/page.tsx"]}]},{}]},{layout:[()=>Promise.resolve().then(t.bind(t,1506)),"/home/ibrahim/Downloads/damn/arctic-chill/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(t.t.bind(t,5866,23)),"next/dist/client/components/not-found-error"]}],d=["/home/ibrahim/Downloads/damn/arctic-chill/app/about/page.tsx"],p="/about/page",h={require:t,loadChunk:()=>Promise.resolve()},m=new r.AppPageRouteModule({definition:{kind:s.x.APP_PAGE,page:"/about/page",pathname:"/about",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},222:(e,a,t)=>{Promise.resolve().then(t.bind(t,8569))},3560:()=>{},4973:(e,a,t)=>{Promise.resolve().then(t.t.bind(t,2994,23)),Promise.resolve().then(t.t.bind(t,6114,23)),Promise.resolve().then(t.t.bind(t,9727,23)),Promise.resolve().then(t.t.bind(t,9671,23)),Promise.resolve().then(t.t.bind(t,1868,23)),Promise.resolve().then(t.t.bind(t,4759,23))},8569:(e,a,t)=>{"use strict";t.r(a),t.d(a,{default:()=>v});var r=t(326),s=t(7577),i=t(6968),n=t(725),l=t(434);let o=[{num:15,suffix:"+",label:"Years in operation"},{num:4200,suffix:"+",label:"Units installed"},{num:99.1,suffix:"%",label:"First-fix rate",decimal:!0},{num:18,suffix:"min",label:"Avg. response time"}],c=[{initials:"AK",name:"Adeel Khan",role:"Chief Engineer",bio:"HVAC systems architect with 20 years designing industrial-scale climate solutions across South Asia."},{initials:"SR",name:"Sana Raza",role:"AI Systems Lead",bio:"Computational thermofluid specialist. Developed the Arctic Chill predictive scheduling engine."},{initials:"FM",name:"Farhan Mirza",role:"Field Operations",bio:"Leads a team of 32 certified technicians. Personally oversees every Tier-1 installation."}],d=[{label:"PRECISION",text:"Calibration to \xb10.1\xb0C. No approximations, no shortcuts."},{label:"TRANSPARENCY",text:"Fixed-price quotes. Every component itemised before we start."},{label:"LONGEVITY",text:"10-year parts warranty. We build systems meant to outlast expectations."},{label:"SPEED",text:"Same-day emergency response. 24 / 7 / 365 support line."}];function p(e,a=.2){let[t,r]=(0,s.useState)(!1);return t}function h(){let e=(0,s.useRef)(null);return(0,s.useRef)(0),(0,s.useRef)(0),r.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}})}function m(){let e=(0,s.useRef)(null),a=(0,s.useRef)(null);return(0,s.useRef)(0),(0,s.useRef)(0),p(e,.05),r.jsx("div",{ref:e,className:"lp-wrap",children:(0,r.jsxs)("div",{className:"lp-sticky",children:[r.jsx("canvas",{ref:a,className:"lp-canvas"}),(0,r.jsxs)("div",{className:"lp-labels",children:[(0,r.jsxs)("div",{className:"lp-label lp-label--tl",children:[r.jsx("span",{children:"LAYER 01"}),r.jsx("span",{children:"OUTER SHELL"})]}),(0,r.jsxs)("div",{className:"lp-label lp-label--tr",children:[r.jsx("span",{children:"LAYER 04"}),r.jsx("span",{children:"CORE ENGINE"})]}),r.jsx("div",{className:"lp-label lp-label--bl",children:r.jsx("span",{children:"∅ 2400mm"})}),r.jsx("div",{className:"lp-label lp-label--br",children:r.jsx("span",{children:"REV. 2024.3"})})]})]})})}function x({num:e,suffix:a,label:t,decimal:i}){let n=(0,s.useRef)(null),l=p(n,.5),[o,c]=(0,s.useState)(0);(0,s.useRef)(!1);let d=i?o.toFixed(1):o>=1e3?Math.floor(o).toLocaleString():Math.floor(o);return(0,r.jsxs)("div",{ref:n,className:"stat-card",children:[(0,r.jsxs)("div",{className:"stat-card__num",children:[d,r.jsx("span",{className:"stat-card__suffix",children:a})]}),r.jsx("div",{className:"stat-card__label",children:t}),r.jsx("div",{className:"stat-card__bar",children:r.jsx("div",{className:"stat-card__bar-fill",style:{width:l?"100%":"0%"}})})]})}function f({member:e,index:a}){let t=(0,s.useRef)(null),i=p(t,.2),[n,l]=(0,s.useState)({x:.5,y:.5}),o=-((n.y-.5)*14),c=(n.x-.5)*14;return r.jsx("div",{ref:t,className:`tc ${i?"tc--visible":""}`,style:{transitionDelay:`${.12*a}s`},onMouseMove:e=>{let a=e.currentTarget.getBoundingClientRect();l({x:(e.clientX-a.left)/a.width,y:(e.clientY-a.top)/a.height})},onMouseLeave:()=>l({x:.5,y:.5}),children:(0,r.jsxs)("div",{className:"tc__inner",style:{transform:`perspective(800px) rotateX(${o}deg) rotateY(${c}deg)`},children:[r.jsx("div",{className:"tc__holo",style:{background:`radial-gradient(ellipse at ${100*n.x}% ${100*n.y}%, rgba(255,255,255,0.08) 0%, transparent 70%)`}}),r.jsx("div",{className:"tc__avatar",children:(0,r.jsxs)("svg",{viewBox:"0 0 60 60",width:"60",height:"60",children:[r.jsx("circle",{cx:"30",cy:"30",r:"29",fill:"none",stroke:"rgba(255,255,255,0.2)",strokeWidth:"1"}),r.jsx("circle",{cx:"30",cy:"30",r:"22",fill:"none",stroke:"rgba(255,255,255,0.08)",strokeWidth:"1",strokeDasharray:"4 4"}),r.jsx("text",{x:"30",y:"36",textAnchor:"middle",fill:"#fff",fontFamily:"Space Mono, monospace",fontSize:"14",fontWeight:"700",children:e.initials})]})}),r.jsx("h3",{className:"tc__name",children:e.name}),r.jsx("span",{className:"tc__role",children:e.role}),r.jsx("p",{className:"tc__bio",children:e.bio}),r.jsx("div",{className:"tc__corner tc__corner--tl"}),r.jsx("div",{className:"tc__corner tc__corner--br"})]})})}function g({v:e,index:a}){let t=(0,s.useRef)(null),i=p(t,.3);return(0,r.jsxs)("div",{ref:t,className:`vc ${i?"vc--visible":""}`,style:{transitionDelay:`${.1*a}s`},children:[r.jsx("div",{className:"vc__index",children:String(a+1).padStart(2,"0")}),r.jsx("span",{className:"vc__label",children:e.label}),r.jsx("p",{className:"vc__text",children:e.text}),r.jsx("div",{className:"vc__line"})]})}function b(){let e=(0,s.useRef)(null),a=p(e,.1);return(0,r.jsxs)("div",{ref:e,className:`story ${a?"story--visible":""}`,children:[(0,r.jsxs)("div",{className:"story__text",children:[r.jsx("span",{className:"label",style:{display:"block",marginBottom:16},children:"OUR STORY"}),(0,r.jsxs)("h2",{style:{marginBottom:24},children:["Fifteen years of",r.jsx("br",{}),"getting it right."]}),r.jsx("p",{style:{marginBottom:20},children:"Arctic Chill started with a single premise: that AC installation in Pakistan was treated as a commodity, not a craft. Our founders — both trained refrigeration engineers — set out to change that."}),r.jsx("p",{style:{marginBottom:20},children:"Today we operate across Karachi, Lahore, and Islamabad with a fleet of sensor-equipped vans, a 24/7 remote monitoring centre, and a diagnostic lab that can model an entire building's thermal profile before a single bracket is drilled."}),r.jsx("p",{children:"We have never lost a client to a competitor. That is not a boast — it is a benchmark we hold ourselves accountable to, every day."})]}),r.jsx("div",{className:"story__diagram",children:r.jsx(u,{})})]})}function u(){let e=(0,s.useRef)(null);return(0,s.useRef)(0),r.jsx("canvas",{ref:e,style:{width:"100%",height:"100%",display:"block"}})}function v(){return(0,r.jsxs)(r.Fragment,{children:[r.jsx(i.default,{}),(0,r.jsxs)("main",{className:"about-page",children:[(0,r.jsxs)("section",{className:"ap-hero",children:[r.jsx(h,{}),(0,r.jsxs)("div",{className:"ap-hero__content container",children:[(0,r.jsxs)("div",{className:"ap-hero__tag",children:[r.jsx("span",{children:"EST. 2009"}),r.jsx("span",{className:"ap-hero__tag-sep",children:"///"}),r.jsx("span",{children:"KARACHI, PK"})]}),(0,r.jsxs)("h1",{className:"ap-hero__h1",children:[r.jsx("span",{className:"ap-hero__line ap-hero__line--1",children:"WHO"}),r.jsx("span",{className:"ap-hero__line ap-hero__line--2",children:"WE"}),r.jsx("span",{className:"ap-hero__line ap-hero__line--3 ap-hero__line--dim",children:"ARE."})]}),r.jsx("p",{className:"ap-hero__sub",children:"Founded in 2009 in Karachi, Arctic Chill has grown from a two-man service team into the region's most technically advanced AC company. We combine aerospace-grade diagnostics with old-fashioned accountability."}),(0,r.jsxs)("div",{className:"ap-hero__scroll-hint",children:[r.jsx("div",{className:"ap-hero__scroll-line"}),r.jsx("span",{children:"SCROLL"})]})]}),(0,r.jsxs)("div",{className:"ap-hero__corner ap-hero__corner--tl",children:[r.jsx("span",{children:"ABOUT"}),r.jsx("span",{children:"PAGE_01"})]}),r.jsx("div",{className:"ap-hero__corner ap-hero__corner--tr",children:r.jsx("span",{children:"AC_SYS_v3.2"})}),r.jsx("div",{className:"ap-hero__corner ap-hero__corner--bl",children:r.jsx("span",{children:"24.87\xb0N 67.06\xb0E"})})]}),r.jsx("section",{className:"section",children:r.jsx("div",{className:"container",children:r.jsx(b,{})})}),(0,r.jsxs)("section",{className:"ap-parallax-section",children:[r.jsx("div",{className:"ap-parallax-label",children:r.jsx("span",{className:"label",children:"SCROLL TO DISASSEMBLE"})}),r.jsx(m,{}),(0,r.jsxs)("div",{className:"ap-parallax-caption container",children:[r.jsx("span",{className:"label",children:"ENGINEERING LAYERS"}),(0,r.jsxs)("h2",{children:["Built in depth,",r.jsx("br",{}),"not just on the surface."]}),r.jsx("p",{children:"Four concentric engineering disciplines converge in every Arctic Chill unit. Outer thermal shell, airflow geometry, compressor assembly, and the AI processing core — each tuned in isolation, lethal in combination."})]})]}),r.jsx("section",{className:"section",children:(0,r.jsxs)("div",{className:"container",children:[(0,r.jsxs)("div",{className:"ap-stats-header",children:[r.jsx("span",{className:"label",children:"BY THE NUMBERS"}),r.jsx("h2",{children:"Performance, measured."})]}),r.jsx("div",{className:"ap-stats-grid",children:o.map(e=>r.jsx(x,{...e},e.label))})]})}),r.jsx("hr",{className:"divider"}),r.jsx("section",{className:"section",children:(0,r.jsxs)("div",{className:"container",children:[(0,r.jsxs)("div",{className:"section-header",children:[r.jsx("span",{className:"label",children:"WHAT DRIVES US"}),(0,r.jsxs)("h2",{children:["Core values, not",r.jsx("br",{}),"talking points."]})]}),r.jsx("div",{className:"ap-values-grid",children:d.map((e,a)=>r.jsx(g,{v:e,index:a},e.label))})]})}),r.jsx("hr",{className:"divider"}),r.jsx("section",{className:"section",children:(0,r.jsxs)("div",{className:"container",children:[(0,r.jsxs)("div",{className:"section-header",children:[r.jsx("span",{className:"label",children:"THE TEAM"}),(0,r.jsxs)("h2",{children:["The engineers",r.jsx("br",{}),"behind the system."]}),r.jsx("p",{children:"Every client has a named lead engineer responsible for their account — not a ticket number, a person."})]}),r.jsx("div",{className:"ap-team-grid",children:c.map((e,a)=>r.jsx(f,{member:e,index:a},e.name))})]})}),(0,r.jsxs)("section",{className:"ap-cta",children:[r.jsx("div",{className:"ap-cta__bg"}),(0,r.jsxs)("div",{className:"container ap-cta__inner",children:[r.jsx("span",{className:"label",style:{color:"#555",display:"block",marginBottom:16},children:"WORK WITH US"}),(0,r.jsxs)("h2",{className:"ap-cta__h2",children:["Let's build something",r.jsx("br",{}),r.jsx("em",{children:"cold"})," together."]}),r.jsx("p",{children:"Whether it's a single split unit or a 40-floor commercial deployment, we apply the same obsessive precision."}),r.jsx(l.default,{href:"/contact",className:"btn-primary",style:{marginTop:40,display:"inline-block"},children:"Get in Touch →"})]})]})]}),r.jsx(n.Z,{}),r.jsx("style",{children:`
        /* ── Global page ─────────────────────────────────── */
        .about-page {
          overflow-x: hidden;
        }

        /* ── HERO ────────────────────────────────────────── */
        .ap-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding-top: var(--header-h);
          background: #000;
        }

        .ap-hero__content {
          position: relative;
          z-index: 2;
          padding-top: 60px;
          padding-bottom: 60px;
        }

        .ap-hero__tag {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.35);
          margin-bottom: 40px;
        }
        .ap-hero__tag-sep { color: rgba(255,255,255,0.15); }

        .ap-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 16vw, 13rem);
          margin-bottom: 40px;
        }

        .ap-hero__line { display: block; overflow: hidden; }
        .ap-hero__line--1 { animation: slideUp 0.8s 0.1s both; }
        .ap-hero__line--2 { animation: slideUp 0.8s 0.22s both; }
        .ap-hero__line--3 { animation: slideUp 0.8s 0.34s both; }
        .ap-hero__line--dim { color: rgba(255,255,255,0.22); }

        @keyframes slideUp {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .ap-hero__sub {
          max-width: 46ch;
          font-size: clamp(0.9rem, 1.4vw, 1rem);
          color: rgba(170,170,170,0.7);
          line-height: 1.8;
          animation: fadeIn 1s 0.6s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .ap-hero__scroll-hint {
          position: absolute;
          bottom: 36px;
          right: clamp(20px, 5vw, 60px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
        }
        .ap-hero__scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, rgba(255,255,255,0.3), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }
        @keyframes scrollPulse {
          0%,100% { opacity:0.3; } 50% { opacity:1; }
        }

        /* Corner readouts */
        .ap-hero__corner {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 2;
        }
        .ap-hero__corner--tl { top: calc(var(--header-h) + 20px); left: clamp(20px,5vw,60px); }
        .ap-hero__corner--tr { top: calc(var(--header-h) + 20px); right: clamp(20px,5vw,60px); text-align: right; }
        .ap-hero__corner--bl { bottom: 40px; left: clamp(20px,5vw,60px); }

        /* ── STORY ───────────────────────────────────────── */
        .story {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 6vw, 90px);
          align-items: center;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.8s, transform 0.8s;
        }
        .story--visible { opacity: 1; transform: translateY(0); }

        .story__text h2 { margin-bottom: 24px; }
        .story__text p  { color: rgba(170,170,170,0.75); max-width: 46ch; }

        .story__diagram {
          aspect-ratio: 1 / 1;
          border: 1px solid rgba(255,255,255,0.08);
          background: #060606;
          position: relative;
          overflow: hidden;
        }

        /* ── PARALLAX SECTION ────────────────────────────── */
        .ap-parallax-section {
          position: relative;
          padding-bottom: clamp(60px, 8vw, 120px);
        }

        .ap-parallax-label {
          text-align: center;
          padding: clamp(40px, 5vw, 70px) 0 20px;
          position: relative;
          z-index: 2;
        }

        .lp-wrap {
          height: 250vh;
          position: relative;
        }

        .lp-sticky {
          position: sticky;
          top: 0;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }

        .lp-canvas {
          width: min(80vw, 80vh);
          height: min(80vw, 80vh);
          display: block;
        }

        .lp-labels {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .lp-label {
          position: absolute;
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.2);
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .lp-label--tl { top: clamp(20px,4vw,48px); left: clamp(20px,4vw,48px); }
        .lp-label--tr { top: clamp(20px,4vw,48px); right: clamp(20px,4vw,48px); text-align: right; }
        .lp-label--bl { bottom: clamp(20px,4vw,48px); left: clamp(20px,4vw,48px); }
        .lp-label--br { bottom: clamp(20px,4vw,48px); right: clamp(20px,4vw,48px); text-align: right; }

        .ap-parallax-caption {
          text-align: center;
          padding-top: clamp(40px, 5vw, 80px);
          max-width: 52ch;
          margin: 0 auto;
        }
        .ap-parallax-caption .label { display: block; margin-bottom: 16px; }
        .ap-parallax-caption h2 { margin-bottom: 16px; }
        .ap-parallax-caption p { margin: 0 auto; }

        /* ── STATS ───────────────────────────────────────── */
        .ap-stats-header { margin-bottom: clamp(40px,5vw,60px); }
        .ap-stats-header h2 { margin-top: 12px; }

        .ap-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        .stat-card {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px, 4vw, 48px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.4s;
        }
        .stat-card:hover { border-color: rgba(255,255,255,0.2); }

        .stat-card__num {
          font-family: var(--font-mono);
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1;
          color: #fff;
          display: block;
          margin-bottom: 10px;
        }
        .stat-card__suffix {
          font-size: 0.55em;
          color: rgba(255,255,255,0.45);
          margin-left: 2px;
        }
        .stat-card__label {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          display: block;
        }
        .stat-card__bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: rgba(255,255,255,0.04);
          overflow: hidden;
        }
        .stat-card__bar-fill {
          height: 100%;
          background: #fff;
          transition: width 1.6s cubic-bezier(0.16,1,0.3,1);
        }

        /* ── VALUES ──────────────────────────────────────── */
        .ap-values-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        .vc {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.07);
          padding: clamp(28px, 4vw, 52px);
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s, transform 0.6s, border-color 0.3s;
        }
        .vc--visible { opacity: 1; transform: translateY(0); }
        .vc:hover { border-color: rgba(255,255,255,0.18); }

        .vc__index {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.12);
          margin-bottom: 20px;
        }
        .vc__label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          color: #fff;
          margin-bottom: 14px;
        }
        .vc__text {
          font-size: 0.92rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.7);
          max-width: 38ch;
        }
        .vc__line {
          position: absolute;
          bottom: 0; left: 0;
          height: 1px;
          width: 0;
          background: rgba(255,255,255,0.2);
          transition: width 0.8s 0.3s ease;
        }
        .vc--visible .vc__line { width: 100%; }

        /* ── TEAM ────────────────────────────────────────── */
        .ap-team-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .tc {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.7s, transform 0.7s;
          cursor: default;
        }
        .tc--visible { opacity: 1; transform: translateY(0); }

        .tc__inner {
          background: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.08);
          padding: clamp(28px, 4vw, 48px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, transform 0.1s ease;
          will-change: transform;
        }
        .tc--visible .tc__inner:hover { border-color: rgba(255,255,255,0.22); }

        .tc__holo {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: background 0.1s ease;
        }

        .tc__avatar {
          margin-bottom: 24px;
        }

        .tc__name {
          font-family: var(--font-mono);
          font-size: clamp(1rem, 1.5vw, 1.15rem);
          font-weight: 700;
          margin-bottom: 6px;
          color: #fff;
        }
        .tc__role {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 18px;
        }
        .tc__bio {
          font-size: 0.88rem;
          line-height: 1.75;
          color: rgba(170,170,170,0.65);
        }

        /* corner accents on team cards */
        .tc__corner {
          position: absolute;
          width: 12px;
          height: 12px;
          border-color: rgba(255,255,255,0.22);
          border-style: solid;
          opacity: 0;
          transition: opacity 0.4s;
        }
        .tc--visible .tc__corner { opacity: 1; }
        .tc__corner--tl { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
        .tc__corner--br { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }

        /* ── CTA ─────────────────────────────────────────── */
        .ap-cta {
          position: relative;
          padding: clamp(80px, 10vw, 140px) 0;
          overflow: hidden;
          background: #fff;
        }
        .ap-cta__bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .ap-cta__inner {
          position: relative;
          z-index: 2;
        }
        .ap-cta__h2 {
          font-size: clamp(2rem, 5vw, 3.8rem);
          color: #000;
          margin-bottom: 20px;
          line-height: 1.1;
        }
        .ap-cta__h2 em {
          font-style: italic;
          color: rgba(0,0,0,0.4);
        }
        .ap-cta__inner p { color: #555; margin-bottom: 0; }
        .ap-cta__inner .btn-primary {
          background: #000;
          color: #fff;
          border-color: #000;
        }
        .ap-cta__inner .btn-primary:hover {
          background: transparent;
          color: #000;
        }

        /* ── Responsive ──────────────────────────────────── */
        @media (max-width: 900px) {
          .story { grid-template-columns: 1fr; }
          .story__diagram { aspect-ratio: 4/3; }
          .ap-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .ap-team-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 600px) {
          .ap-hero__h1 { font-size: clamp(4rem, 20vw, 7rem); }
          .ap-values-grid { grid-template-columns: 1fr; }
          .ap-stats-grid { grid-template-columns: 1fr 1fr; }
        }
      `})]})}},725:(e,a,t)=>{"use strict";t.d(a,{Z:()=>i});var r=t(326),s=t(434);function i(){return r.jsx("footer",{className:"footer",children:(0,r.jsxs)("div",{className:"container",children:[(0,r.jsxs)("div",{className:"footer__inner",children:[(0,r.jsxs)("div",{className:"footer__brand",children:[r.jsx("h3",{className:"mono",children:"ARCTIC CHILL"}),r.jsx("p",{children:"Precision air conditioning services powered by advanced diagnostics and smart engineering."})]}),(0,r.jsxs)("div",{className:"footer__col",children:[r.jsx("h4",{children:"Navigation"}),(0,r.jsxs)("ul",{children:[r.jsx("li",{children:r.jsx(s.default,{href:"/",children:"Home"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/about",children:"About"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/services",children:"Services"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/contact",children:"Contact"})})]})]}),(0,r.jsxs)("div",{className:"footer__col",children:[r.jsx("h4",{children:"Services"}),(0,r.jsxs)("ul",{children:[r.jsx("li",{children:r.jsx(s.default,{href:"/services",children:"AC Installation"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/services",children:"Smart Maintenance"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/services",children:"Emergency Repair"})}),r.jsx("li",{children:r.jsx(s.default,{href:"/services",children:"Energy Audit"})})]})]})]}),(0,r.jsxs)("div",{className:"footer__bottom",children:[(0,r.jsxs)("p",{children:["\xa9 ",new Date().getFullYear()," Arctic Chill. All rights reserved."]}),r.jsx("p",{className:"mono",style:{fontSize:"0.72rem",letterSpacing:"0.1em"},children:"IBRAHIM KHAN JAGWAL"})]})]})})}},6968:(e,a,t)=>{"use strict";t.d(a,{default:()=>o});var r=t(326),s=t(434),i=t(5047),n=t(7577);let l=[{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/contact",label:"Contact"}];function o(){let e=(0,i.usePathname)(),[a,t]=(0,n.useState)(!1);return(0,r.jsxs)(r.Fragment,{children:[r.jsx("header",{className:"header",children:(0,r.jsxs)("div",{className:"container header__inner",children:[(0,r.jsxs)(s.default,{href:"/",className:"header__logo",children:[r.jsx("div",{className:"header__logo-icon",children:"AC"}),"ARCTIC CHILL"]}),r.jsx("nav",{className:"header__nav",children:l.map(a=>r.jsx(s.default,{href:a.href,className:`header__nav-link ${e===a.href?"active":""}`,children:a.label},a.href))}),r.jsx(s.default,{href:"/contact",className:"header__cta",children:"Get Quote"}),(0,r.jsxs)("button",{className:"header__hamburger","aria-label":"Toggle menu",onClick:()=>t(!a),children:[r.jsx("span",{style:{transform:a?"translateY(6px) rotate(45deg)":"none"}}),r.jsx("span",{style:{opacity:a?0:1}}),r.jsx("span",{style:{transform:a?"translateY(-6px) rotate(-45deg)":"none"}})]})]})}),(0,r.jsxs)("div",{className:`header__mobile-menu ${a?"open":""}`,children:[l.map(a=>r.jsx(s.default,{href:a.href,onClick:()=>t(!1),style:{color:e===a.href?"#fff":void 0},children:a.label},a.href)),r.jsx(s.default,{href:"/contact",onClick:()=>t(!1),style:{color:"#fff",marginTop:"8px"},children:"→ Get Quote"})]})]})}},2358:(e,a,t)=>{"use strict";t.r(a),t.d(a,{$$typeof:()=>n,__esModule:()=>i,default:()=>l});var r=t(8570);let s=(0,r.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/about/page.tsx`),{__esModule:i,$$typeof:n}=s;s.default;let l=(0,r.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/about/page.tsx#default`)},1506:(e,a,t)=>{"use strict";t.r(a),t.d(a,{default:()=>i,metadata:()=>s});var r=t(9510);t(7272);let s={title:"Arctic Chill — Precision AC Services",description:"Advanced air conditioning installation, maintenance, and repair. Futuristic precision engineering for your comfort."};function i({children:e}){return(0,r.jsxs)("html",{lang:"en",children:[(0,r.jsxs)("head",{children:[r.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),r.jsx("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"})]}),r.jsx("body",{children:e})]})}},7272:()=>{}};var a=require("../../webpack-runtime.js");a.C(e);var t=e=>a(a.s=e),r=a.X(0,[819,496],()=>t(2124));module.exports=r})();