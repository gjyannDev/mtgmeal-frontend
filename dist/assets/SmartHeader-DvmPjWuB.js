import{a as s,j as u}from"./vendor-query-Baa0D19n.js";const h="/assets/mtgmeal-logo-white-D9MCZbsL.svg";function d(o=0){const[r,n]=s.useState("up"),[t,a]=s.useState(0);return s.useEffect(()=>{const l=()=>{const e=window.scrollY;Math.abs(e-t)<o||(e>t?n("down"):n("up"),a(e))};return window.addEventListener("scroll",l,{passive:!0}),()=>window.removeEventListener("scroll",l)},[t,o]),r}function f({children:o}){const r=d(6),[n,t]=s.useState(!0),[a,l]=s.useState(!1);return s.useEffect(()=>{const e=()=>{const c=window.scrollY,i=c>0;l(i),r==="up"&&c>80?t(!1):t(!0)};return window.addEventListener("scroll",e,{passive:!0}),e(),()=>window.removeEventListener("scroll",e)},[r]),u.jsx("header",{className:`
        sticky top-0 z-50 bg-background transition-all duration-300
        ${n?"translate-y-0":"-translate-y-full"}
        ${a?"shadow-xs":"shadow-none"}
      `,children:o})}export{h as L,f as S};
