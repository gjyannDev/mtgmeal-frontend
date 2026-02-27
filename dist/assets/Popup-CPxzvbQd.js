import{c as s,r as t}from"./index-CPXuqJTX.js";import{d as i,l,a as d}from"./leaflet-BR8Guqch.js";/**
 * @license lucide-react v0.553.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],h=s("refresh-cw",v),C=i(function(a,p){const e=new l.Popup(a,p.overlayContainer);return d(e,p)},function(a,p,{position:e},r){t.useEffect(function(){const{instance:o}=a;function u(n){n.popup===o&&(o.update(),r(!0))}function c(n){n.popup===o&&r(!1)}return p.map.on({popupopen:u,popupclose:c}),p.overlayContainer==null?(e!=null&&o.setLatLng(e),o.openOn(p.map)):p.overlayContainer.bindPopup(o),function(){p.map.off({popupopen:u,popupclose:c}),p.overlayContainer?.unbindPopup(),p.map.removeLayer(o)}},[a,p,r,e])});export{C as P,h as R};
