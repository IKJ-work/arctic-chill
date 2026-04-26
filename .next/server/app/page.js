(()=>{var e={};e.id=931,e.ids=[931],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},779:(e,s,r)=>{"use strict";r.r(s),r.d(s,{GlobalError:()=>n.a,__next_app__:()=>h,originalPathname:()=>m,pages:()=>d,routeModule:()=>x,tree:()=>c}),r(646),r(1506),r(5866);var t=r(3191),a=r(8716),i=r(7922),n=r.n(i),l=r(5231),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);r.d(s,o);let c=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,646)),"/home/ibrahim/Downloads/damn/arctic-chill/app/page.tsx"]}]},{layout:[()=>Promise.resolve().then(r.bind(r,1506)),"/home/ibrahim/Downloads/damn/arctic-chill/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,5866,23)),"next/dist/client/components/not-found-error"]}],d=["/home/ibrahim/Downloads/damn/arctic-chill/app/page.tsx"],m="/page",h={require:r,loadChunk:()=>Promise.resolve()},x=new t.AppPageRouteModule({definition:{kind:a.x.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},3560:()=>{},7953:(e,s,r)=>{Promise.resolve().then(r.bind(r,321)),Promise.resolve().then(r.bind(r,6968)),Promise.resolve().then(r.bind(r,6e3)),Promise.resolve().then(r.t.bind(r,9404,23))},4973:(e,s,r)=>{Promise.resolve().then(r.t.bind(r,2994,23)),Promise.resolve().then(r.t.bind(r,6114,23)),Promise.resolve().then(r.t.bind(r,9727,23)),Promise.resolve().then(r.t.bind(r,9671,23)),Promise.resolve().then(r.t.bind(r,1868,23)),Promise.resolve().then(r.t.bind(r,4759,23))},321:(e,s,r)=>{"use strict";r.d(s,{default:()=>n});var t=r(326),a=r(7577);let i=[{id:"casing",label:"OUTER CASING"},{id:"compressor",label:"COMPRESSOR"},{id:"coils",label:"COILS"},{id:"fan",label:"TURBINE FAN"},{id:"pcb",label:"SMART PCB"},{id:"sensors",label:"AI SENSORS"},{id:"final",label:"EFFICIENCY A+"}];function n(){let e=(0,a.useRef)(null),s=(0,a.useRef)(null);(0,a.useRef)(0),(0,a.useRef)(0);let[r,n]=(0,a.useState)(0);return t.jsx("div",{ref:e,className:"ac-animation-section",children:t.jsx("div",{className:"ac-animation__scroll-track",children:(0,t.jsxs)("div",{className:"ac-animation__sticky",children:[t.jsx("div",{className:"ac-animation__progress",children:i.map((e,s)=>(0,t.jsxs)("div",{className:`ac-animation__progress-step ${s===r?"active":""}`,children:[t.jsx("div",{className:"ac-animation__progress-dot"}),e.label]},e.id))}),t.jsx("div",{className:"ac-animation__canvas-wrap",children:t.jsx("canvas",{ref:s,className:"ac-animation__canvas"})}),t.jsx("div",{style:{position:"absolute",top:"40px",left:"50%",transform:"translateX(-50%)",fontFamily:"var(--font-mono)",fontSize:"0.65rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--gray-mid)"},children:"SCROLL TO DISASSEMBLE"})]})})})}},6968:(e,s,r)=>{"use strict";r.d(s,{default:()=>o});var t=r(326),a=r(434),i=r(5047),n=r(7577);let l=[{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/contact",label:"Contact"}];function o(){let e=(0,i.usePathname)(),[s,r]=(0,n.useState)(!1);return(0,t.jsxs)(t.Fragment,{children:[t.jsx("header",{className:"header",children:(0,t.jsxs)("div",{className:"container header__inner",children:[(0,t.jsxs)(a.default,{href:"/",className:"header__logo",children:[t.jsx("div",{className:"header__logo-icon",children:"AC"}),"ARCTIC CHILL"]}),t.jsx("nav",{className:"header__nav",children:l.map(s=>t.jsx(a.default,{href:s.href,className:`header__nav-link ${e===s.href?"active":""}`,children:s.label},s.href))}),t.jsx(a.default,{href:"/contact",className:"header__cta",children:"Get Quote"}),(0,t.jsxs)("button",{className:"header__hamburger","aria-label":"Toggle menu",onClick:()=>r(!s),children:[t.jsx("span",{style:{transform:s?"translateY(6px) rotate(45deg)":"none"}}),t.jsx("span",{style:{opacity:s?0:1}}),t.jsx("span",{style:{transform:s?"translateY(-6px) rotate(-45deg)":"none"}})]})]})}),(0,t.jsxs)("div",{className:`header__mobile-menu ${s?"open":""}`,children:[l.map(s=>t.jsx(a.default,{href:s.href,onClick:()=>r(!1),style:{color:e===s.href?"#fff":void 0},children:s.label},s.href)),t.jsx(a.default,{href:"/contact",onClick:()=>r(!1),style:{color:"#fff",marginTop:"8px"},children:"→ Get Quote"})]})]})}},6e3:(e,s,r)=>{"use strict";r.d(s,{default:()=>o});var t=r(326),a=r(7577);let i=[{num:"01",title:"ENERGY EFFICIENCY",tag:"SEER 28+",body:"Our systems achieve an industry-leading SEER rating of 28+. Inverter-driven compressors modulate output in real time — consuming only the exact energy needed, reducing electricity bills by up to 60% versus legacy installations.",stat:"60%",statLabel:"energy saved"},{num:"02",title:"SMART SENSORS",tag:"AI DRIVEN",body:"Eight distributed AI micro-sensors continuously map room temperature, humidity, and occupancy. The neural scheduler predicts load 30 minutes ahead, pre-cooling spaces before you need it — invisible, frictionless comfort.",stat:"8",statLabel:"sensor nodes"},{num:"03",title:"PRECISION ENGINEERING",tag:"\xb10.1\xb0C",body:"Every Arctic Chill unit is calibrated to \xb10.1\xb0C tolerance. CNC-machined fins, hermetically sealed compressor chambers, and military-spec refrigerant lines eliminate vibration and noise below 19 dB — quieter than a library.",stat:"19dB",statLabel:"noise floor"}];function n({index:e,progress:s}){let r=(0,a.useRef)(null);return(0,a.useRef)(0),(0,a.useRef)(s),t.jsx("canvas",{ref:r,style:{display:"block",width:"100%",height:"100%"}})}function l({block:e,index:s}){let r=(0,a.useRef)(null),[i,l]=(0,a.useState)(0),[o,c]=(0,a.useState)(!1);(0,a.useRef)(0),(0,a.useRef)(0),(0,a.useRef)(0);let d=s%2==0;return(0,t.jsxs)("div",{ref:r,className:`trs-row ${o?"trs-row--visible":""} ${d?"trs-row--normal":"trs-row--reversed"}`,style:{"--row-progress":i},children:[(0,t.jsxs)("div",{className:"trs-row__canvas-wrap",children:[t.jsx(n,{index:s,progress:i}),(0,t.jsxs)("div",{className:"trs-row__overlay",children:[t.jsx("span",{className:"trs-overlay-tag",children:e.tag}),(0,t.jsxs)("div",{className:"trs-overlay-stat",children:[t.jsx("span",{className:"trs-stat-num",children:e.stat}),t.jsx("span",{className:"trs-stat-lbl",children:e.statLabel})]})]}),t.jsx("div",{className:"trs-row__corner trs-row__corner--tl"}),t.jsx("div",{className:"trs-row__corner trs-row__corner--br"})]}),t.jsx("div",{className:"trs-row__text",children:(0,t.jsxs)("div",{className:"trs-row__text-inner",children:[(0,t.jsxs)("div",{className:"trs-row__top",children:[t.jsx("span",{className:"trs-block-num",children:e.num}),t.jsx("span",{className:"trs-block-tag",children:e.tag})]}),t.jsx("h3",{className:"trs-block-title",children:e.title}),t.jsx("p",{className:"trs-block-body",children:e.body}),t.jsx("div",{className:"trs-block-bar",children:t.jsx("div",{className:"trs-block-bar-fill",style:{width:`${100*i}%`}})})]})})]})}function o(){return(0,t.jsxs)("section",{className:"trs-section",children:[(0,t.jsxs)("div",{className:"trs-header container",children:[t.jsx("span",{className:"label",children:"CORE TECHNOLOGY"}),t.jsx("h2",{className:"glitch","data-text":"BUILT DIFFERENT.",children:"BUILT DIFFERENT."}),t.jsx("p",{children:"Three pillars define every Arctic Chill installation. Not marketing — measurable, verifiable engineering decisions that you feel on day one."})]}),t.jsx("div",{className:"trs-blocks container",children:i.map((e,s)=>t.jsx(l,{block:e,index:s},e.num))}),t.jsx("style",{children:`
        /* ── Section ──────────────────────────────────────── */
        .trs-section {
          padding: clamp(80px, 10vw, 140px) 0;
          overflow: hidden;
        }

        .trs-header {
          margin-bottom: clamp(60px, 8vw, 100px);
        }
        .trs-header h2 { margin: 16px 0 16px; }
        .trs-header p  { max-width: 55ch; }

        /* ── Blocks container ─────────────────────────────── */
        .trs-blocks {
          display: flex;
          flex-direction: column;
          gap: clamp(48px, 8vw, 100px);
        }

        /* ── Single row ───────────────────────────────────── */
        .trs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 64px);
          align-items: center;
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        .trs-row--visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Reversed layout for odd blocks */
        .trs-row--reversed {
          direction: rtl;
        }
        .trs-row--reversed > * {
          direction: ltr;
        }

        /* ── Canvas panel ─────────────────────────────────── */
        .trs-row__canvas-wrap {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #090909;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
          transition: border-color 0.5s;
        }

        .trs-row--visible .trs-row__canvas-wrap {
          border-color: rgba(255,255,255,0.2);
        }

        /* Corner accents */
        .trs-row__corner {
          position: absolute;
          width: 16px;
          height: 16px;
          border-color: rgba(255,255,255,0.5);
          border-style: solid;
          transition: opacity 0.5s;
          opacity: 0;
        }
        .trs-row--visible .trs-row__corner { opacity: 1; }

        .trs-row__corner--tl {
          top: 10px; left: 10px;
          border-width: 1px 0 0 1px;
        }
        .trs-row__corner--br {
          bottom: 10px; right: 10px;
          border-width: 0 1px 1px 0;
        }

        /* Overlay stat */
        .trs-row__overlay {
          position: absolute;
          bottom: 16px;
          left: 18px;
          right: 18px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          pointer-events: none;
        }

        .trs-overlay-tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.38);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 4px 9px;
        }

        .trs-overlay-stat { text-align: right; }

        .trs-stat-num {
          display: block;
          font-family: var(--font-mono);
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1;
          color: #fff;
        }

        .trs-stat-lbl {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        /* ── Text panel ───────────────────────────────────── */
        .trs-row__text {
          display: flex;
          align-items: center;
        }

        .trs-row__text-inner {
          width: 100%;
        }

        .trs-row__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .trs-block-num {
          font-family: var(--font-mono);
          font-size: 0.66rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.2);
        }

        .trs-block-tag {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.15);
          padding: 3px 8px;
        }

        .trs-block-title {
          font-family: var(--font-mono);
          font-size: clamp(1.2rem, 2.5vw, 1.7rem);
          font-weight: 700;
          margin-bottom: 18px;
          color: #fff;
          letter-spacing: -0.01em;
          opacity: 0;
          transform: translateX(-12px);
          transition: opacity 0.6s 0.15s ease, transform 0.6s 0.15s ease;
        }

        .trs-row--reversed .trs-block-title {
          transform: translateX(12px);
        }

        .trs-row--visible .trs-block-title {
          opacity: 1;
          transform: translateX(0);
        }

        .trs-block-body {
          font-size: clamp(0.88rem, 1.2vw, 0.95rem);
          line-height: 1.85;
          color: rgba(170,170,170,0.75);
          max-width: 48ch;
          opacity: 0;
          transition: opacity 0.6s 0.3s ease;
        }

        .trs-row--visible .trs-block-body { opacity: 1; }

        /* Progress bar */
        .trs-block-bar {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin-top: 28px;
          overflow: hidden;
        }

        .trs-block-bar-fill {
          height: 100%;
          background: #fff;
          transition: width 0.04s linear;
        }

        /* ── Responsive ───────────────────────────────────── */
        @media (max-width: 760px) {
          .trs-row {
            grid-template-columns: 1fr;
          }

          .trs-row--reversed {
            direction: ltr;
          }

          .trs-row__canvas-wrap {
            aspect-ratio: 4 / 3;
          }
        }
      `})]})}},1506:(e,s,r)=>{"use strict";r.r(s),r.d(s,{default:()=>i,metadata:()=>a});var t=r(9510);r(7272);let a={title:"Arctic Chill — Precision AC Services",description:"Advanced air conditioning installation, maintenance, and repair. Futuristic precision engineering for your comfort."};function i({children:e}){return(0,t.jsxs)("html",{lang:"en",children:[(0,t.jsxs)("head",{children:[t.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),t.jsx("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"})]}),t.jsx("body",{children:e})]})}},646:(e,s,r)=>{"use strict";r.r(s),r.d(s,{default:()=>j});var t=r(9510),a=r(8570);let i=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/Header.tsx`),{__esModule:n,$$typeof:l}=i;i.default;let o=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/Header.tsx#default`);var c=r(1812),d=r.n(c);function m(){return t.jsx("footer",{className:"footer",children:(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{className:"footer__inner",children:[(0,t.jsxs)("div",{className:"footer__brand",children:[t.jsx("h3",{className:"mono",children:"ARCTIC CHILL"}),t.jsx("p",{children:"Precision air conditioning services powered by advanced diagnostics and smart engineering."})]}),(0,t.jsxs)("div",{className:"footer__col",children:[t.jsx("h4",{children:"Navigation"}),(0,t.jsxs)("ul",{children:[t.jsx("li",{children:t.jsx(d(),{href:"/",children:"Home"})}),t.jsx("li",{children:t.jsx(d(),{href:"/about",children:"About"})}),t.jsx("li",{children:t.jsx(d(),{href:"/services",children:"Services"})}),t.jsx("li",{children:t.jsx(d(),{href:"/contact",children:"Contact"})})]})]}),(0,t.jsxs)("div",{className:"footer__col",children:[t.jsx("h4",{children:"Services"}),(0,t.jsxs)("ul",{children:[t.jsx("li",{children:t.jsx(d(),{href:"/services",children:"AC Installation"})}),t.jsx("li",{children:t.jsx(d(),{href:"/services",children:"Smart Maintenance"})}),t.jsx("li",{children:t.jsx(d(),{href:"/services",children:"Emergency Repair"})}),t.jsx("li",{children:t.jsx(d(),{href:"/services",children:"Energy Audit"})})]})]})]}),(0,t.jsxs)("div",{className:"footer__bottom",children:[(0,t.jsxs)("p",{children:["\xa9 ",new Date().getFullYear()," Arctic Chill. All rights reserved."]}),t.jsx("p",{className:"mono",style:{fontSize:"0.72rem",letterSpacing:"0.1em"},children:"IBRAHIM KHAN JAGWAL"})]})]})})}function h(){return(0,t.jsxs)("section",{className:"hero",children:[t.jsx("div",{className:"hero__bg-grid"}),(0,t.jsxs)("div",{className:"container",style:{position:"relative",width:"100%"},children:[(0,t.jsxs)("div",{className:"hero__content",children:[t.jsx("div",{className:"hero__tag",children:"Est. 2009 \xb7 Karachi, PK"}),(0,t.jsxs)("h1",{className:"hero__title glitch","data-text":"PRECISION COOL.",children:[t.jsx("span",{children:"PRECISION"}),t.jsx("span",{className:"accent-line",children:"COOL."})]}),t.jsx("p",{className:"hero__subtitle",children:"Arctic Chill deploys military-grade diagnostic systems and AI-assisted calibration to deliver flawless air conditioning — every install, every time."}),(0,t.jsxs)("div",{className:"hero__actions",children:[t.jsx(d(),{href:"/services",className:"btn-primary",children:"Explore Services"}),t.jsx(d(),{href:"/contact",className:"btn-secondary",children:"Get a Free Quote"})]})]}),(0,t.jsxs)("div",{className:"hero__stats",children:[(0,t.jsxs)("div",{className:"hero__stat-item",children:[t.jsx("span",{className:"hero__stat-num mono",children:"15+"}),t.jsx("span",{className:"hero__stat-label",children:"Years Active"})]}),(0,t.jsxs)("div",{className:"hero__stat-item",children:[t.jsx("span",{className:"hero__stat-num mono",children:"4,200+"}),t.jsx("span",{className:"hero__stat-label",children:"Units Installed"})]}),(0,t.jsxs)("div",{className:"hero__stat-item",children:[t.jsx("span",{className:"hero__stat-num mono",children:"99.1%"}),t.jsx("span",{className:"hero__stat-label",children:"Uptime Rate"})]})]})]}),(0,t.jsxs)("div",{className:"hero__scroll-hint",children:[t.jsx("div",{className:"hero__scroll-line"}),t.jsx("span",{children:"SCROLL"})]})]})}let x=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/ACScrollAnimation.tsx`),{__esModule:p,$$typeof:f}=x;x.default;let u=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/ACScrollAnimation.tsx#default`),b=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/TextRevealSection.tsx`),{__esModule:v,$$typeof:g}=b;b.default;let _=(0,a.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/components/TextRevealSection.tsx#default`);function j(){return(0,t.jsxs)(t.Fragment,{children:[t.jsx(o,{}),(0,t.jsxs)("main",{children:[t.jsx(h,{}),t.jsx(u,{}),t.jsx(_,{}),t.jsx("section",{className:"cta-band",children:(0,t.jsxs)("div",{className:"container",children:[t.jsx("span",{className:"label",style:{color:"#777",display:"block",marginBottom:"16px"},children:"READY TO UPGRADE?"}),t.jsx("h2",{children:"Zero compromise. Maximum chill."}),t.jsx("p",{children:"Book a free site survey and get a precision quote within 24 hours. Our engineers work around your schedule."}),t.jsx(d(),{href:"/contact",className:"btn-primary",children:"Schedule a Survey"})]})})]}),t.jsx(m,{})]})}},1812:(e,s,r)=>{"use strict";let{createProxy:t}=r(8570);e.exports=t("/home/ibrahim/Downloads/damn/arctic-chill/node_modules/next/dist/client/link.js")},7272:()=>{}};var s=require("../webpack-runtime.js");s.C(e);var r=e=>s(s.s=e),t=s.X(0,[819,496],()=>r(779));module.exports=t})();