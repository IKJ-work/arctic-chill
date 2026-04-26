(()=>{var e={};e.id=327,e.ids=[327],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},8721:(e,a,r)=>{"use strict";r.r(a),r.d(a,{GlobalError:()=>s.a,__next_app__:()=>m,originalPathname:()=>p,pages:()=>d,routeModule:()=>f,tree:()=>o}),r(3871),r(1506),r(5866);var n=r(3191),i=r(8716),l=r(7922),s=r.n(l),t=r(5231),c={};for(let e in t)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(c[e]=()=>t[e]);r.d(a,c);let o=["",{children:["contact",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,3871)),"/home/ibrahim/Downloads/damn/arctic-chill/app/contact/page.tsx"]}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,1506)),"/home/ibrahim/Downloads/damn/arctic-chill/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,5866,23)),"next/dist/client/components/not-found-error"]}],d=["/home/ibrahim/Downloads/damn/arctic-chill/app/contact/page.tsx"],p="/contact/page",m={require:r,loadChunk:()=>Promise.resolve()},f=new n.AppPageRouteModule({definition:{kind:i.x.APP_PAGE,page:"/contact/page",pathname:"/contact",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:o}})},4867:(e,a,r)=>{Promise.resolve().then(r.bind(r,4062))},3560:()=>{},4973:(e,a,r)=>{Promise.resolve().then(r.t.bind(r,2994,23)),Promise.resolve().then(r.t.bind(r,6114,23)),Promise.resolve().then(r.t.bind(r,9727,23)),Promise.resolve().then(r.t.bind(r,9671,23)),Promise.resolve().then(r.t.bind(r,1868,23)),Promise.resolve().then(r.t.bind(r,4759,23))},4062:(e,a,r)=>{"use strict";r.r(a),r.d(a,{default:()=>u});var n=r(326),i=r(7577),l=r(6968),s=r(725);let t=["Precision Installation","Smart Maintenance Contract","Emergency Repair","Energy Audit","Enterprise / Commercial","Other"],c=[{label:"VOICE",value:"+92 300 9662279",sub:null},{label:"LinkedIn",value:"IBRAHIM KHAN JAGWAL",sub:null},{label:"EMERGENCY",value:"+92 300 9662279",sub:"24 / 7 / 365 ACTIVE"},{label:"STATIONS",value:"Karachi \xb7 Lahore \xb7 Islamabad",sub:null}],o=[["Monday – Saturday","08:00 – 20:00"],["Sunday","10:00 – 16:00"],["Emergency line","24 / 7"]];function d(){let e=(0,i.useRef)(null);return(0,i.useRef)(0),n.jsx("canvas",{ref:e,style:{position:"fixed",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:0,opacity:.6}})}function p(){let[e,a]=(0,i.useState)("");return(0,n.jsxs)("span",{className:"cp-clock",children:[e," PKT"]})}function m({onReset:e}){let[a,r]=(0,i.useState)(0),l=["> INITIALISING SECURE CHANNEL...","> ENCRYPTING PAYLOAD...","> ROUTING TO DISPATCH CENTRE...","> ENGINEER QUEUE UPDATED.","> CONFIRMATION DISPATCHED TO DATALINK.","","// TRANSMISSION COMPLETE"];return(0,n.jsxs)("div",{className:"cp-tx",children:[(0,n.jsxs)("div",{className:"cp-tx__header",children:[n.jsx("span",{className:"cp-tx__status",children:"TX_OK"}),n.jsx("div",{className:"cp-tx__pulse"})]}),(0,n.jsxs)("div",{className:"cp-tx__terminal",children:[l.slice(0,a).map((e,a)=>n.jsx("div",{className:`cp-tx__line ${e.startsWith("//")?"cp-tx__line--success":""}`,children:e},a)),a<l.length&&n.jsx("span",{className:"cp-cursor",children:"█"})]}),a>=l.length&&(0,n.jsxs)("div",{className:"cp-tx__footer",children:[(0,n.jsxs)("p",{children:["A senior engineer will respond within ",n.jsx("strong",{children:"24 hours"}),"."]}),n.jsx("button",{onClick:e,className:"btn-secondary cp-tx__reset",children:"← NEW TRANSMISSION"})]})]})}function f({label:e,id:a,type:r="text",placeholder:l,value:s,onChange:t,autoComplete:c}){let[o,d]=(0,i.useState)(!1),p=o||s.length>0;return(0,n.jsxs)("div",{className:`cp-field ${p?"cp-field--active":""} ${o?"cp-field--focused":""}`,children:[n.jsx("label",{className:"cp-field__label",htmlFor:a,children:e}),(0,n.jsxs)("div",{className:"cp-field__wrap",children:[n.jsx("span",{className:"cp-field__prefix",children:"›"}),n.jsx("input",{id:a,name:a,type:r,placeholder:l,value:s,onChange:t,autoComplete:c,onFocus:()=>d(!0),onBlur:()=>d(!1),className:"cp-field__input"}),o&&n.jsx("span",{className:"cp-cursor cp-field__cursor",children:"█"})]}),n.jsx("div",{className:"cp-field__underline",children:n.jsx("div",{className:"cp-field__underline-fill"})})]})}function h({label:e,id:a,value:r,onChange:l}){let[s,c]=(0,i.useState)(!1),o=s||r.length>0;return(0,n.jsxs)("div",{className:`cp-field ${o?"cp-field--active":""} ${s?"cp-field--focused":""}`,children:[n.jsx("label",{className:"cp-field__label",htmlFor:a,children:e}),(0,n.jsxs)("div",{className:"cp-field__wrap",children:[n.jsx("span",{className:"cp-field__prefix",children:"›"}),(0,n.jsxs)("select",{id:a,name:a,value:r,onChange:l,onFocus:()=>c(!0),onBlur:()=>c(!1),className:"cp-field__input cp-field__select",children:[n.jsx("option",{value:"",disabled:!0,children:"Select a service..."}),t.map(e=>n.jsx("option",{value:e,children:e},e))]}),s&&n.jsx("span",{className:"cp-cursor cp-field__cursor",children:"█"})]}),n.jsx("div",{className:"cp-field__underline",children:n.jsx("div",{className:"cp-field__underline-fill"})})]})}function x({label:e,id:a,placeholder:r,value:l,onChange:s}){let[t,c]=(0,i.useState)(!1),o=t||l.length>0;return(0,n.jsxs)("div",{className:`cp-field cp-field--tall ${o?"cp-field--active":""} ${t?"cp-field--focused":""}`,children:[n.jsx("label",{className:"cp-field__label",htmlFor:a,children:e}),(0,n.jsxs)("div",{className:"cp-field__wrap cp-field__wrap--textarea",children:[n.jsx("span",{className:"cp-field__prefix cp-field__prefix--top",children:"›"}),n.jsx("textarea",{id:a,name:a,placeholder:r,value:l,onChange:s,onFocus:()=>c(!0),onBlur:()=>c(!1),className:"cp-field__input cp-field__textarea"})]}),n.jsx("div",{className:"cp-field__underline",children:n.jsx("div",{className:"cp-field__underline-fill"})})]})}function u(){let[e,a]=(0,i.useState)(!1),[r,t]=(0,i.useState)({name:"",email:"",phone:"",city:"",service:"",message:""}),[u,g]=(0,i.useState)(0);function _(e){let{name:a,value:r}=e.target;t(e=>({...e,[a]:r})),"message"===a&&g(r.length)}let b=Object.values(r).filter(Boolean).length,v=Math.round(b/Object.keys(r).length*100);return(0,n.jsxs)(n.Fragment,{children:[n.jsx(l.default,{}),n.jsx(d,{}),(0,n.jsxs)("main",{className:"cp-main",children:[n.jsx("section",{className:"cp-hero",children:(0,n.jsxs)("div",{className:"container cp-hero__inner",children:[(0,n.jsxs)("div",{className:"cp-hero__meta",children:[n.jsx("span",{className:"label",children:"CONTACT"}),n.jsx(p,{})]}),(0,n.jsxs)("h1",{className:"cp-hero__h1",children:[n.jsx("span",{className:"cp-hero__line",children:"OPEN"}),n.jsx("span",{className:"cp-hero__line cp-hero__line--ghost",children:"CHANNEL."})]}),(0,n.jsxs)("div",{className:"cp-hero__status",children:[n.jsx("div",{className:"cp-status-dot"}),n.jsx("span",{children:"ALL SYSTEMS OPERATIONAL — ENGINEERS STANDING BY"})]})]})}),n.jsx("section",{className:"cp-body",children:(0,n.jsxs)("div",{className:"container cp-grid",children:[(0,n.jsxs)("div",{className:"cp-info",children:[n.jsx("div",{className:"cp-channels",children:c.map(e=>(0,n.jsxs)("div",{className:"cp-channel",children:[n.jsx("div",{className:"cp-channel__label",children:e.label}),n.jsx("div",{className:"cp-channel__value",children:e.value}),e.sub&&n.jsx("div",{className:"cp-channel__sub",children:e.sub})]},e.label))}),(0,n.jsxs)("div",{className:"cp-terminal-box",children:[(0,n.jsxs)("div",{className:"cp-terminal-box__header",children:[n.jsx("div",{className:"cp-terminal-box__dot"}),n.jsx("div",{className:"cp-terminal-box__dot"}),n.jsx("div",{className:"cp-terminal-box__dot"}),n.jsx("span",{children:"OFFICE_HOURS.sh"})]}),(0,n.jsxs)("div",{className:"cp-terminal-box__body",children:[n.jsx("div",{className:"cp-terminal-line cp-terminal-line--cmd",children:"$ cat hours.conf"}),o.map(([e,a])=>(0,n.jsxs)("div",{className:"cp-terminal-line",children:[n.jsx("span",{className:"cp-terminal-key",children:e.padEnd(20," ")}),n.jsx("span",{className:"cp-terminal-val",children:a})]},e)),n.jsx("div",{className:"cp-terminal-line cp-terminal-line--cmd",children:"$ █"})]})]}),(0,n.jsxs)("div",{className:"cp-guarantee",children:[n.jsx("div",{className:"cp-guarantee__num",children:"24"}),(0,n.jsxs)("div",{className:"cp-guarantee__text",children:[n.jsx("strong",{children:"Hour response"}),n.jsx("br",{}),"guaranteed or we escalate automatically"]})]})]}),(0,n.jsxs)("div",{className:"cp-form-col",children:[(0,n.jsxs)("div",{className:"cp-form-header",children:[n.jsx("span",{className:"label",children:"TRANSMISSION FORM"}),(0,n.jsxs)("div",{className:"cp-form-progress",children:[n.jsx("div",{className:"cp-form-progress__bar",children:n.jsx("div",{className:"cp-form-progress__fill",style:{width:`${v}%`}})}),(0,n.jsxs)("span",{className:"cp-form-progress__label",children:[v,"% COMPLETE"]})]})]}),e?n.jsx(m,{onReset:()=>a(!1)}):(0,n.jsxs)("div",{className:"cp-form",children:[(0,n.jsxs)("div",{className:"cp-form-row",children:[n.jsx(f,{label:"FULL NAME",id:"name",placeholder:"Ahmed Ali",value:r.name,onChange:_,autoComplete:"name"}),n.jsx(f,{label:"PHONE",id:"phone",type:"tel",placeholder:"+92 300 0000000",value:r.phone,onChange:_,autoComplete:"tel"})]}),(0,n.jsxs)("div",{className:"cp-form-row",children:[n.jsx(f,{label:"EMAIL ADDRESS",id:"email",type:"email",placeholder:"you@example.com",value:r.email,onChange:_,autoComplete:"email"}),n.jsx(f,{label:"CITY",id:"city",placeholder:"Karachi",value:r.city,onChange:_})]}),n.jsx(h,{label:"SERVICE REQUIRED",id:"service",value:r.service,onChange:_}),n.jsx(x,{label:"TRANSMISSION DETAILS",id:"message",placeholder:"Describe your space, current setup, and what you need...",value:r.message,onChange:_}),(0,n.jsxs)("div",{className:"cp-char-count",children:[u," CHARS"]}),(0,n.jsxs)("div",{className:"cp-form-submit",children:[(0,n.jsxs)("button",{className:"cp-submit-btn",onClick:function(e){e.preventDefault(),a(!0)},disabled:b<3,children:[n.jsx("span",{className:"cp-submit-btn__text",children:"SEND TRANSMISSION"}),n.jsx("span",{className:"cp-submit-btn__arrow",children:"→"})]}),n.jsx("p",{className:"cp-form-note",children:"ENCRYPTED \xb7 PRIVATE \xb7 NEVER SHARED"})]})]})]})]})})]}),n.jsx(s.Z,{}),n.jsx("style",{children:`
        /* ── Base ─────────────────────────────────── */
        .cp-main {
          position: relative;
          z-index: 1;
          min-height: 100vh;
        }

        /* ── HERO ─────────────────────────────────── */
        .cp-hero {
          min-height: 52vh;
          display: flex;
          align-items: flex-end;
          padding-top: var(--header-h);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          position: relative;
          overflow: hidden;
        }

        .cp-hero__inner {
          padding-bottom: clamp(40px,6vw,80px);
          width: 100%;
        }

        .cp-hero__meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
        }

        .cp-clock {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.3);
          font-variant-numeric: tabular-nums;
        }

        .cp-hero__h1 {
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.04em;
          font-size: clamp(5rem, 14vw, 10.5rem);
          margin-bottom: 32px;
        }

        .cp-hero__line {
          display: block;
          animation: cpSlide 0.75s cubic-bezier(0.16,1,0.3,1) both;
        }
        .cp-hero__line:nth-child(1) { animation-delay: 0.05s; }
        .cp-hero__line:nth-child(2) { animation-delay: 0.18s; }
        .cp-hero__line--ghost { color: rgba(255,255,255,0.15); }

        @keyframes cpSlide {
          from { transform: translateY(105%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }

        .cp-hero__status {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.3);
          animation: fadeUp 0.8s 0.4s both;
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0); }
        }

        .cp-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,100% { opacity:0.3; transform:scale(1); }
          50%      { opacity:1;   transform:scale(1.4); }
        }

        /* ── BODY GRID ────────────────────────────── */
        .cp-body {
          padding: clamp(60px,8vw,100px) 0 clamp(80px,10vw,140px);
        }

        .cp-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: clamp(32px,5vw,80px);
          align-items: start;
        }

        /* ── INFO PANEL ───────────────────────────── */
        .cp-info {
          display: flex;
          flex-direction: column;
          gap: 3px;
          animation: fadeUp 0.8s 0.3s both;
        }

        .cp-channels {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .cp-channel {
          border: 1px solid rgba(255,255,255,0.07);
          background: #080808;
          padding: clamp(16px,2.5vw,24px) clamp(18px,2.5vw,28px);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, background 0.3s;
        }
        .cp-channel:hover {
          border-color: rgba(255,255,255,0.18);
          background: #0f0f0f;
        }
        .cp-channel::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: rgba(255,255,255,0);
          transition: background 0.3s;
        }
        .cp-channel:hover::before { background: rgba(255,255,255,0.4); }

        .cp-channel__label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.22);
          margin-bottom: 6px;
        }
        .cp-channel__value {
          font-family: var(--font-mono);
          font-size: clamp(0.8rem,1.2vw,0.95rem);
          color: rgba(255,255,255,0.82);
          letter-spacing: 0.04em;
        }
        .cp-channel__sub {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.35);
          margin-top: 4px;
        }

        /* ── TERMINAL BOX ─────────────────────────── */
        .cp-terminal-box {
          border: 1px solid rgba(255,255,255,0.1);
          background: #050505;
          overflow: hidden;
        }
        .cp-terminal-box__header {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          background: #0a0a0a;
        }
        .cp-terminal-box__dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
        }
        .cp-terminal-box__header span {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.28);
          margin-left: 6px;
        }
        .cp-terminal-box__body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cp-terminal-line {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          display: flex;
          gap: 12px;
          color: rgba(255,255,255,0.45);
        }
        .cp-terminal-line--cmd {
          color: rgba(255,255,255,0.22);
          font-size: 0.68rem;
        }
        .cp-terminal-key {
          color: rgba(255,255,255,0.28);
          white-space: pre;
          min-width: 140px;
        }
        .cp-terminal-val {
          color: rgba(255,255,255,0.75);
        }

        /* ── GUARANTEE ────────────────────────────── */
        .cp-guarantee {
          border: 1px solid rgba(255,255,255,0.07);
          background: #080808;
          padding: clamp(20px,3vw,32px);
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .cp-guarantee__num {
          font-family: var(--font-mono);
          font-size: clamp(2.5rem,4vw,3.8rem);
          font-weight: 700;
          line-height: 1;
          color: rgba(255,255,255,0.85);
          flex-shrink: 0;
        }
        .cp-guarantee__text {
          font-size: 0.85rem;
          line-height: 1.6;
          color: rgba(170,170,170,0.6);
        }
        .cp-guarantee__text strong { color: rgba(255,255,255,0.75); }

        /* ── FORM COL ─────────────────────────────── */
        .cp-form-col {
          animation: fadeUp 0.8s 0.45s both;
        }

        .cp-form-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .cp-form-progress {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cp-form-progress__bar {
          width: 80px;
          height: 2px;
          background: rgba(255,255,255,0.08);
          overflow: hidden;
        }
        .cp-form-progress__fill {
          height: 100%;
          background: #fff;
          transition: width 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-form-progress__label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.28);
          font-variant-numeric: tabular-nums;
        }

        /* ── FORM ─────────────────────────────────── */
        .cp-form {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .cp-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        /* ── FIELD ────────────────────────────────── */
        .cp-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          position: relative;
        }
        .cp-field__label {
          font-family: var(--font-mono);
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.22);
          transition: color 0.25s;
        }
        .cp-field--focused .cp-field__label { color: rgba(255,255,255,0.65); }
        .cp-field--active:not(.cp-field--focused) .cp-field__label { color: rgba(255,255,255,0.35); }

        .cp-field__wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          padding: 13px 14px;
          transition: background 0.25s, border-color 0.25s;
          position: relative;
        }
        .cp-field--focused .cp-field__wrap {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.28);
        }
        .cp-field--wrap--textarea {
          align-items: flex-start;
        }
        .cp-field__wrap--textarea { align-items: flex-start; }

        .cp-field__prefix {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: rgba(255,255,255,0.15);
          flex-shrink: 0;
          transition: color 0.25s;
          user-select: none;
        }
        .cp-field--focused .cp-field__prefix { color: rgba(255,255,255,0.5); }
        .cp-field__prefix--top { margin-top: 2px; }

        .cp-field__input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          letter-spacing: 0.04em;
          color: rgba(255,255,255,0.85);
          width: 100%;
        }
        .cp-field__input::placeholder {
          color: rgba(255,255,255,0.15);
        }
        .cp-field__select {
          cursor: pointer;
          -webkit-appearance: none;
        }
        .cp-field__select option { background: #111; color: #fff; }
        .cp-field__textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.6;
        }
        .cp-field__cursor {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          animation: blink 1s step-end infinite;
          flex-shrink: 0;
        }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }

        /* Animated underline */
        .cp-field__underline {
          height: 1px;
          background: rgba(255,255,255,0.04);
          overflow: hidden;
        }
        .cp-field__underline-fill {
          height: 100%;
          background: rgba(255,255,255,0.5);
          width: 0;
          transition: width 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .cp-field--focused .cp-field__underline-fill { width: 100%; }

        /* char count */
        .cp-char-count {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
          text-align: right;
          margin-top: -16px;
        }

        /* ── SUBMIT ───────────────────────────────── */
        .cp-form-submit { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }

        .cp-submit-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          background: #fff;
          color: #000;
          border: 1px solid #fff;
          padding: 16px 32px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, gap 0.3s;
          position: relative;
          overflow: hidden;
        }
        .cp-submit-btn:hover:not(:disabled) {
          background: transparent;
          color: #fff;
          gap: 24px;
        }
        .cp-submit-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .cp-submit-btn__arrow { font-size: 1rem; }

        /* scan effect on hover */
        .cp-submit-btn::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
          transition: left 0.5s;
        }
        .cp-submit-btn:hover::after { left: 100%; }

        .cp-form-note {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          letter-spacing: 0.16em;
          color: rgba(255,255,255,0.18);
        }

        /* ── TRANSMISSION SCREEN ──────────────────── */
        .cp-tx {
          border: 1px solid rgba(255,255,255,0.2);
          background: #030303;
          padding: clamp(28px,4vw,48px);
          min-height: 360px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .cp-tx__header {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .cp-tx__status {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.85);
          border: 1px solid rgba(255,255,255,0.3);
          padding: 4px 10px;
        }
        .cp-tx__pulse {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #fff;
          animation: pulse 1.5s ease-in-out infinite;
        }
        .cp-tx__terminal {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-height: 220px;
        }
        .cp-tx__line {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.35);
          animation: lineIn 0.25s ease both;
        }
        @keyframes lineIn {
          from { opacity:0; transform:translateX(-6px); }
          to   { opacity:1; transform:translateX(0); }
        }
        .cp-tx__line--success {
          color: rgba(255,255,255,0.85);
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 8px;
        }
        .cp-tx__footer {
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: fadeUp 0.6s 0.2s both;
        }
        .cp-tx__footer p { font-size:0.9rem; color: rgba(170,170,170,0.7); }
        .cp-tx__footer strong { color: #fff; }
        .cp-tx__reset {
          align-self: flex-start;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.12em;
        }

        /* Shared cursor blink */
        .cp-cursor {
          display: inline-block;
          animation: blink 1s step-end infinite;
          opacity: 0.7;
        }

        /* ── Responsive ───────────────────────────── */
        @media (max-width: 900px) {
          .cp-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          .cp-form-row { grid-template-columns: 1fr; }
          .cp-hero__h1 { font-size: clamp(3.5rem,18vw,6rem); }
        }
      `})]})}},725:(e,a,r)=>{"use strict";r.d(a,{Z:()=>l});var n=r(326),i=r(434);function l(){return n.jsx("footer",{className:"footer",children:(0,n.jsxs)("div",{className:"container",children:[(0,n.jsxs)("div",{className:"footer__inner",children:[(0,n.jsxs)("div",{className:"footer__brand",children:[n.jsx("h3",{className:"mono",children:"ARCTIC CHILL"}),n.jsx("p",{children:"Precision air conditioning services powered by advanced diagnostics and smart engineering."})]}),(0,n.jsxs)("div",{className:"footer__col",children:[n.jsx("h4",{children:"Navigation"}),(0,n.jsxs)("ul",{children:[n.jsx("li",{children:n.jsx(i.default,{href:"/",children:"Home"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/about",children:"About"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/services",children:"Services"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/contact",children:"Contact"})})]})]}),(0,n.jsxs)("div",{className:"footer__col",children:[n.jsx("h4",{children:"Services"}),(0,n.jsxs)("ul",{children:[n.jsx("li",{children:n.jsx(i.default,{href:"/services",children:"AC Installation"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/services",children:"Smart Maintenance"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/services",children:"Emergency Repair"})}),n.jsx("li",{children:n.jsx(i.default,{href:"/services",children:"Energy Audit"})})]})]})]}),(0,n.jsxs)("div",{className:"footer__bottom",children:[(0,n.jsxs)("p",{children:["\xa9 ",new Date().getFullYear()," Arctic Chill. All rights reserved."]}),n.jsx("p",{className:"mono",style:{fontSize:"0.72rem",letterSpacing:"0.1em"},children:"IBRAHIM KHAN JAGWAL"})]})]})})}},6968:(e,a,r)=>{"use strict";r.d(a,{default:()=>c});var n=r(326),i=r(434),l=r(5047),s=r(7577);let t=[{href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/services",label:"Services"},{href:"/contact",label:"Contact"}];function c(){let e=(0,l.usePathname)(),[a,r]=(0,s.useState)(!1);return(0,n.jsxs)(n.Fragment,{children:[n.jsx("header",{className:"header",children:(0,n.jsxs)("div",{className:"container header__inner",children:[(0,n.jsxs)(i.default,{href:"/",className:"header__logo",children:[n.jsx("div",{className:"header__logo-icon",children:"AC"}),"ARCTIC CHILL"]}),n.jsx("nav",{className:"header__nav",children:t.map(a=>n.jsx(i.default,{href:a.href,className:`header__nav-link ${e===a.href?"active":""}`,children:a.label},a.href))}),n.jsx(i.default,{href:"/contact",className:"header__cta",children:"Get Quote"}),(0,n.jsxs)("button",{className:"header__hamburger","aria-label":"Toggle menu",onClick:()=>r(!a),children:[n.jsx("span",{style:{transform:a?"translateY(6px) rotate(45deg)":"none"}}),n.jsx("span",{style:{opacity:a?0:1}}),n.jsx("span",{style:{transform:a?"translateY(-6px) rotate(-45deg)":"none"}})]})]})}),(0,n.jsxs)("div",{className:`header__mobile-menu ${a?"open":""}`,children:[t.map(a=>n.jsx(i.default,{href:a.href,onClick:()=>r(!1),style:{color:e===a.href?"#fff":void 0},children:a.label},a.href)),n.jsx(i.default,{href:"/contact",onClick:()=>r(!1),style:{color:"#fff",marginTop:"8px"},children:"→ Get Quote"})]})]})}},3871:(e,a,r)=>{"use strict";r.r(a),r.d(a,{$$typeof:()=>s,__esModule:()=>l,default:()=>t});var n=r(8570);let i=(0,n.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/contact/page.tsx`),{__esModule:l,$$typeof:s}=i;i.default;let t=(0,n.createProxy)(String.raw`/home/ibrahim/Downloads/damn/arctic-chill/app/contact/page.tsx#default`)},1506:(e,a,r)=>{"use strict";r.r(a),r.d(a,{default:()=>l,metadata:()=>i});var n=r(9510);r(7272);let i={title:"Arctic Chill — Precision AC Services",description:"Advanced air conditioning installation, maintenance, and repair. Futuristic precision engineering for your comfort."};function l({children:e}){return(0,n.jsxs)("html",{lang:"en",children:[(0,n.jsxs)("head",{children:[n.jsx("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),n.jsx("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"})]}),n.jsx("body",{children:e})]})}},7272:()=>{}};var a=require("../../webpack-runtime.js");a.C(e);var r=e=>a(a.s=e),n=a.X(0,[819,496],()=>r(8721));module.exports=n})();