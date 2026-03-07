import{c as i,r as s,j as u}from"./index-D4XeXXwE.js";/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],v=i("house",h);/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],m=i("log-out",w),L="/assets/mtgmeal-logo-white-D9MCZbsL.svg";function p(o=0){const[n,r]=s.useState("up"),[t,c]=s.useState(0);return s.useEffect(()=>{const a=()=>{const e=window.scrollY;Math.abs(e-t)<o||(e>t?r("down"):r("up"),c(e))};return window.addEventListener("scroll",a,{passive:!0}),()=>window.removeEventListener("scroll",a)},[t,o]),n}function y({children:o}){const n=p(6),[r,t]=s.useState(!0),[c,a]=s.useState(!1);return s.useEffect(()=>{const e=()=>{const l=window.scrollY,d=l>0;a(d),n==="up"&&l>80?t(!1):t(!0)};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[n]),u.jsx("header",{className:`
        sticky top-0 z-50 bg-background transition-all duration-300
        ${r?"translate-y-0":"-translate-y-full"}
        ${c?"shadow-xs":"shadow-none"}
      `,children:o})}export{v as H,L,y as S,m as a};
