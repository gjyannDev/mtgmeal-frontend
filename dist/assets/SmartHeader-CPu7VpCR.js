import{c as l,r as s,j as h}from"./index-DB0ZMeJ0.js";/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],k=l("clipboard-list",u);/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],v=l("house",w);/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],g=l("log-out",p),m="/assets/mtgmeal-logo-white-D9MCZbsL.svg";function y(o=0){const[a,r]=s.useState("up"),[e,c]=s.useState(0);return s.useEffect(()=>{const n=()=>{const t=window.scrollY;Math.abs(t-e)<o||(t>e?r("down"):r("up"),c(t))};return window.addEventListener("scroll",n,{passive:!0}),()=>window.removeEventListener("scroll",n)},[e,o]),a}function L({children:o}){const a=y(6),[r,e]=s.useState(!0),[c,n]=s.useState(!1);return s.useEffect(()=>{const t=()=>{const i=window.scrollY,d=i>0;n(d),a==="up"&&i>80?e(!1):e(!0)};return window.addEventListener("scroll",t,{passive:!0}),t(),()=>window.removeEventListener("scroll",t)},[a]),h.jsx("header",{className:`
        sticky top-0 z-50 bg-background transition-all duration-300
        ${r?"translate-y-0":"-translate-y-full"}
        ${c?"shadow-xs":"shadow-none"}
      `,children:o})}export{k as C,v as H,m as L,L as S,g as a};
