import{A as Rt,j as zt,s as $t,f as _t,e as Pt,g as Wt}from"./index-88e1bdc6.js";import{e as kt,g as $e,k as _e,u as At,o as Lt,S as de}from"./index-7404e8cb.js";import{f as J,r as W,bs as Bt,g as p,cd as Et,cp as ie,c7 as It,p as jt,E as Ne,aC as Nt,t as oe,M as Ot,al as Oe,P as Ht,ak as Ft,bC as Mt,cH as Dt,k as r,H as l,l as _,m as j,ag as Vt,u as Ut,v as He,cI as Gt,bW as ce,w as be,O as fe,a3 as Xt,I as U,B as Kt,x as O,bA as ae,y as qt,D as Pe,V as We,a8 as re,a5 as Yt,b5 as Jt,cJ as Qt,bX as Zt,ba as ea,bk as ta,bb as D,A as aa,aH as q,aI as ue,aQ as H,aR as P,aN as E,aL as z,aO as ne,aP as Y,a9 as K,aM as ke,b6 as ra,cK as na,be as oa,aK as ia}from"./index-e79a367a.js";import{_ as sa}from"./index-ddddd24e.js";import{d as la,b as Ae,N as da,a as ca}from"./logo-6c6a53ea.js";import"./_plugin-vue_export-helper-c27b6911.js";const ba=$e(".v-x-scroll",{overflow:"auto",scrollbarWidth:"none"},[$e("&::-webkit-scrollbar",{width:0,height:0})]),fa=J({name:"XScroll",props:{disabled:Boolean,onScroll:Function},setup(){const e=W(null);function n(s){!(s.currentTarget.offsetWidth<s.currentTarget.scrollWidth)||s.deltaY===0||(s.currentTarget.scrollLeft+=s.deltaY+s.deltaX,s.preventDefault())}const d=Bt();return ba.mount({id:"vueuc/x-scroll",head:!0,anchorMetaName:kt,ssr:d}),Object.assign({selfRef:e,handleWheel:n},{scrollTo(...s){var w;(w=e.value)===null||w===void 0||w.scrollTo(...s)}})},render(){return p("div",{ref:"selfRef",onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:"v-x-scroll"},this.$slots)}});var ua=/\s/;function pa(e){for(var n=e.length;n--&&ua.test(e.charAt(n)););return n}var va=/^\s+/;function ha(e){return e&&e.slice(0,pa(e)+1).replace(va,"")}var Le=0/0,ga=/^[-+]0x[0-9a-f]+$/i,ma=/^0b[01]+$/i,xa=/^0o[0-7]+$/i,ya=parseInt;function Be(e){if(typeof e=="number")return e;if(Et(e))return Le;if(ie(e)){var n=typeof e.valueOf=="function"?e.valueOf():e;e=ie(n)?n+"":n}if(typeof e!="string")return e===0?e:+e;e=ha(e);var d=ma.test(e);return d||xa.test(e)?ya(e.slice(2),d?2:8):ga.test(e)?Le:+e}var wa=function(){return It.Date.now()};const pe=wa;var Sa="Expected a function",Ca=Math.max,Ta=Math.min;function Ra(e,n,d){var x,s,w,g,o,y,m=0,C=!1,T=!1,S=!0;if(typeof e!="function")throw new TypeError(Sa);n=Be(n)||0,ie(d)&&(C=!!d.leading,T="maxWait"in d,w=T?Ca(Be(d.maxWait)||0,n):w,S="trailing"in d?!!d.trailing:S);function R(b){var B=x,F=s;return x=s=void 0,m=b,g=e.apply(F,B),g}function $(b){return m=b,o=setTimeout(k,n),C?R(b):g}function L(b){var B=b-y,F=b-m,V=n-B;return T?Ta(V,w-F):V}function A(b){var B=b-y,F=b-m;return y===void 0||B>=n||B<0||T&&F>=w}function k(){var b=pe();if(A(b))return f(b);o=setTimeout(k,L(b))}function f(b){return o=void 0,S&&x?R(b):(x=s=void 0,g)}function u(){o!==void 0&&clearTimeout(o),m=0,x=y=s=o=void 0}function v(){return o===void 0?g:f(pe())}function h(){var b=pe(),B=A(b);if(x=arguments,s=this,y=b,B){if(o===void 0)return $(y);if(T)return clearTimeout(o),o=setTimeout(k,n),R(y)}return o===void 0&&(o=setTimeout(k,n)),g}return h.cancel=u,h.flush=v,h}var za="Expected a function";function ve(e,n,d){var x=!0,s=!0;if(typeof e!="function")throw new TypeError(za);return ie(d)&&(x="leading"in d?!!d.leading:x,s="trailing"in d?!!d.trailing:s),Ra(e,n,{leading:x,maxWait:n,trailing:s})}const xe=jt("n-tabs"),Fe={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:"if"},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},he=J({__TAB_PANE__:!0,name:"TabPane",alias:["TabPanel"],props:Fe,setup(e){const n=Ne(xe,null);return n||Nt("tab-pane","`n-tab-pane` must be placed inside `n-tabs`."),{style:n.paneStyleRef,class:n.paneClassRef,mergedClsPrefix:n.mergedClsPrefixRef}},render(){return p("div",{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),$a=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},Dt(Fe,["displayDirective"])),me=J({__TAB__:!0,inheritAttrs:!1,name:"Tab",props:$a,setup(e){const{mergedClsPrefixRef:n,valueRef:d,typeRef:x,closableRef:s,tabStyleRef:w,tabChangeIdRef:g,onBeforeLeaveRef:o,triggerRef:y,handleAdd:m,activateTab:C,handleClose:T}=Ne(xe);return{trigger:y,mergedClosable:oe(()=>{if(e.internalAddable)return!1;const{closable:S}=e;return S===void 0?s.value:S}),style:w,clsPrefix:n,value:d,type:x,handleClose(S){S.stopPropagation(),!e.disabled&&T(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){m();return}const{name:S}=e,R=++g.id;if(S!==d.value){const{value:$}=o;$?Promise.resolve($(e.name,d.value)).then(L=>{L&&g.id===R&&C(S)}):C(S)}}}},render(){const{internalAddable:e,clsPrefix:n,name:d,disabled:x,label:s,tab:w,value:g,mergedClosable:o,style:y,trigger:m,$slots:{default:C}}=this,T=s??w;return p("div",{class:`${n}-tabs-tab-wrapper`},this.internalLeftPadded?p("div",{class:`${n}-tabs-tab-pad`}):null,p("div",Object.assign({key:d,"data-name":d,"data-disabled":x?!0:void 0},Ot({class:[`${n}-tabs-tab`,g===d&&`${n}-tabs-tab--active`,x&&`${n}-tabs-tab--disabled`,o&&`${n}-tabs-tab--closable`,e&&`${n}-tabs-tab--addable`],onClick:m==="click"?this.activateTab:void 0,onMouseenter:m==="hover"?this.activateTab:void 0,style:e?void 0:y},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),p("span",{class:`${n}-tabs-tab__label`},e?p(Oe,null,p("div",{class:`${n}-tabs-tab__height-placeholder`}," "),p(Ht,{clsPrefix:n},{default:()=>p(Rt,null)})):C?C():typeof T=="object"?T:Ft(T??d)),o&&this.type==="card"?p(Mt,{clsPrefix:n,class:`${n}-tabs-tab__close`,onClick:this.handleClose,disabled:x}):null))}}),_a=r("tabs",`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[l("segment-type",[r("tabs-rail",[_("&.transition-disabled","color: red;",[r("tabs-tab",`
 transition: none;
 `)])])]),l("top",[r("tab-pane",`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),l("left",[r("tab-pane",`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),l("left, right",`
 flex-direction: row;
 `,[r("tabs-bar",`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),r("tabs-tab",`
 padding: var(--n-tab-padding-vertical); 
 `)]),l("right",`
 flex-direction: row-reverse;
 `,[r("tab-pane",`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),r("tabs-bar",`
 left: 0;
 `)]),l("bottom",`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[r("tab-pane",`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),r("tabs-bar",`
 top: 0;
 `)]),r("tabs-rail",`
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[r("tabs-tab-wrapper",`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[r("tabs-tab",`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[l("active",`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 `),_("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])])]),l("flex",[r("tabs-nav",{width:"100%"},[r("tabs-wrapper",{width:"100%"},[r("tabs-tab",{marginRight:0})])])]),r("tabs-nav",`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[j("prefix, suffix",`
 display: flex;
 align-items: center;
 `),j("prefix","padding-right: 16px;"),j("suffix","padding-left: 16px;")]),l("top, bottom",[r("tabs-nav-scroll-wrapper",[_("&::before",`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),_("&::after",`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),l("shadow-start",[_("&::before",`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),l("shadow-end",[_("&::after",`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])]),l("left, right",[r("tabs-nav-scroll-content",`
 flex-direction: column;
 `),r("tabs-nav-scroll-wrapper",[_("&::before",`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),_("&::after",`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),l("shadow-start",[_("&::before",`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),l("shadow-end",[_("&::after",`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])]),r("tabs-nav-scroll-wrapper",`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[r("tabs-nav-y-scroll",`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[_("&::-webkit-scrollbar",`
 width: 0;
 height: 0;
 `)]),_("&::before, &::after",`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),r("tabs-nav-scroll-content",`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),r("tabs-wrapper",`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),r("tabs-tab-wrapper",`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),r("tabs-tab",`
 cursor: pointer;
 white-space: nowrap;
 flex-wrap: nowrap;
 display: inline-flex;
 align-items: center;
 color: var(--n-tab-text-color);
 font-size: var(--n-tab-font-size);
 background-clip: padding-box;
 padding: var(--n-tab-padding);
 transition:
 box-shadow .3s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[l("disabled",{cursor:"not-allowed"}),j("close",`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),j("label",`
 display: flex;
 align-items: center;
 `)]),r("tabs-bar",`
 position: absolute;
 bottom: 0;
 height: 2px;
 border-radius: 1px;
 background-color: var(--n-bar-color);
 transition:
 left .2s var(--n-bezier),
 max-width .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[_("&.transition-disabled",`
 transition: none;
 `),l("disabled",`
 background-color: var(--n-tab-text-color-disabled)
 `)]),r("tabs-pane-wrapper",`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),r("tab-pane",`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[_("&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),_("&.next-transition-leave-active, &.prev-transition-leave-active",`
 position: absolute;
 `),_("&.next-transition-enter-from, &.prev-transition-leave-to",`
 transform: translateX(32px);
 opacity: 0;
 `),_("&.next-transition-leave-to, &.prev-transition-enter-from",`
 transform: translateX(-32px);
 opacity: 0;
 `),_("&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to",`
 transform: translateX(0);
 opacity: 1;
 `)]),r("tabs-tab-pad",`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),l("line-type, bar-type",[r("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[_("&:hover",{color:"var(--n-tab-text-color-hover)"}),l("active",`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),l("disabled",{color:"var(--n-tab-text-color-disabled)"})])]),r("tabs-nav",[l("line-type",[l("top",[j("prefix, suffix",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),r("tabs-nav-scroll-content",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),r("tabs-bar",`
 bottom: -1px;
 `)]),l("left",[j("prefix, suffix",`
 border-right: 1px solid var(--n-tab-border-color);
 `),r("tabs-nav-scroll-content",`
 border-right: 1px solid var(--n-tab-border-color);
 `),r("tabs-bar",`
 right: -1px;
 `)]),l("right",[j("prefix, suffix",`
 border-left: 1px solid var(--n-tab-border-color);
 `),r("tabs-nav-scroll-content",`
 border-left: 1px solid var(--n-tab-border-color);
 `),r("tabs-bar",`
 left: -1px;
 `)]),l("bottom",[j("prefix, suffix",`
 border-top: 1px solid var(--n-tab-border-color);
 `),r("tabs-nav-scroll-content",`
 border-top: 1px solid var(--n-tab-border-color);
 `),r("tabs-bar",`
 top: -1px;
 `)]),j("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 `),r("tabs-nav-scroll-content",`
 transition: border-color .3s var(--n-bezier);
 `),r("tabs-bar",`
 border-radius: 0;
 `)]),l("card-type",[j("prefix, suffix",`
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-tab-border-color);
 `),r("tabs-pad",`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),r("tabs-tab-pad",`
 transition: border-color .3s var(--n-bezier);
 `),r("tabs-tab",`
 font-weight: var(--n-tab-font-weight);
 border: 1px solid var(--n-tab-border-color);
 background-color: var(--n-tab-color);
 box-sizing: border-box;
 position: relative;
 vertical-align: bottom;
 display: flex;
 justify-content: space-between;
 font-size: var(--n-tab-font-size);
 color: var(--n-tab-text-color);
 `,[l("addable",`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 `,[j("height-placeholder",`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),Vt("disabled",[_("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])]),l("closable","padding-right: 8px;"),l("active",`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),l("disabled","color: var(--n-tab-text-color-disabled);")]),r("tabs-scroll-padding","border-bottom: 1px solid var(--n-tab-border-color);")]),l("left, right",[r("tabs-wrapper",`
 flex-direction: column;
 `,[r("tabs-tab-wrapper",`
 flex-direction: column;
 `,[r("tabs-tab-pad",`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])])]),l("top",[l("card-type",[r("tabs-tab",`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[l("active",`
 border-bottom: 1px solid #0000;
 `)]),r("tabs-tab-pad",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),r("tabs-pad",`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),l("left",[l("card-type",[r("tabs-tab",`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[l("active",`
 border-right: 1px solid #0000;
 `)]),r("tabs-tab-pad",`
 border-right: 1px solid var(--n-tab-border-color);
 `),r("tabs-pad",`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),l("right",[l("card-type",[r("tabs-tab",`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[l("active",`
 border-left: 1px solid #0000;
 `)]),r("tabs-tab-pad",`
 border-left: 1px solid var(--n-tab-border-color);
 `),r("tabs-pad",`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),l("bottom",[l("card-type",[r("tabs-tab",`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[l("active",`
 border-top: 1px solid #0000;
 `)]),r("tabs-tab-pad",`
 border-top: 1px solid var(--n-tab-border-color);
 `),r("tabs-pad",`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),Pa=Object.assign(Object.assign({},He.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:"click"},type:{type:String,default:"bar"},closable:Boolean,justifyContent:String,size:{type:String,default:"medium"},placement:{type:String,default:"top"},tabStyle:[String,Object],barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),Wa=J({name:"Tabs",props:Pa,setup(e,{slots:n}){var d,x,s,w;const{mergedClsPrefixRef:g,inlineThemeDisabled:o}=Ut(e),y=He("Tabs","-tabs",_a,Gt,e,g),m=W(null),C=W(null),T=W(null),S=W(null),R=W(null),$=W(!0),L=W(!0),A=_e(e,["labelSize","size"]),k=_e(e,["activeName","value"]),f=W((x=(d=k.value)!==null&&d!==void 0?d:e.defaultValue)!==null&&x!==void 0?x:n.default?(w=(s=ce(n.default())[0])===null||s===void 0?void 0:s.props)===null||w===void 0?void 0:w.name:null),u=At(k,f),v={id:0},h=oe(()=>{if(!(!e.justifyContent||e.type==="card"))return{display:"flex",justifyContent:e.justifyContent}});be(u,()=>{v.id=0,V(),ye()});function b(){var t;const{value:a}=u;return a===null?null:(t=m.value)===null||t===void 0?void 0:t.querySelector(`[data-name="${a}"]`)}function B(t){if(e.type==="card")return;const{value:a}=C;if(a&&t){const i=`${g.value}-tabs-bar--disabled`,{barWidth:c,placement:I}=e;if(t.dataset.disabled==="true"?a.classList.add(i):a.classList.remove(i),["top","bottom"].includes(I)){if(F(["top","maxHeight","height"]),typeof c=="number"&&t.offsetWidth>=c){const N=Math.floor((t.offsetWidth-c)/2)+t.offsetLeft;a.style.left=`${N}px`,a.style.maxWidth=`${c}px`}else a.style.left=`${t.offsetLeft}px`,a.style.maxWidth=`${t.offsetWidth}px`;a.style.width="8192px",a.offsetWidth}else{if(F(["left","maxWidth","width"]),typeof c=="number"&&t.offsetHeight>=c){const N=Math.floor((t.offsetHeight-c)/2)+t.offsetTop;a.style.top=`${N}px`,a.style.maxHeight=`${c}px`}else a.style.top=`${t.offsetTop}px`,a.style.maxHeight=`${t.offsetHeight}px`;a.style.height="8192px",a.offsetHeight}}}function F(t){const{value:a}=C;if(a)for(const i of t)a.style[i]=""}function V(){if(e.type==="card")return;const t=b();t&&B(t)}function ye(t){var a;const i=(a=R.value)===null||a===void 0?void 0:a.$el;if(!i)return;const c=b();if(!c)return;const{scrollLeft:I,offsetWidth:N}=i,{offsetLeft:X,offsetWidth:ee}=c;I>X?i.scrollTo({top:0,left:X,behavior:"smooth"}):X+ee>I+N&&i.scrollTo({top:0,left:X+ee-N,behavior:"smooth"})}const Q=W(null);let se=0,M=null;function Me(t){const a=Q.value;if(a){se=t.getBoundingClientRect().height;const i=`${se}px`,c=()=>{a.style.height=i,a.style.maxHeight=i};M?(c(),M(),M=null):M=c}}function De(t){const a=Q.value;if(a){const i=t.getBoundingClientRect().height,c=()=>{document.body.offsetHeight,a.style.maxHeight=`${i}px`,a.style.height=`${Math.max(se,i)}px`};M?(M(),M=null,c()):M=c}}function Ve(){const t=Q.value;if(t){t.style.maxHeight="",t.style.height="";const{paneWrapperStyle:a}=e;if(typeof a=="string")t.style.cssText=a;else if(a){const{maxHeight:i,height:c}=a;i!==void 0&&(t.style.maxHeight=i),c!==void 0&&(t.style.height=c)}}}const we={value:[]},Se=W("next");function Ue(t){const a=u.value;let i="next";for(const c of we.value){if(c===a)break;if(c===t){i="prev";break}}Se.value=i,Ge(t)}function Ge(t){const{onActiveNameChange:a,onUpdateValue:i,"onUpdate:value":c}=e;a&&re(a,t),i&&re(i,t),c&&re(c,t),f.value=t}function Xe(t){const{onClose:a}=e;a&&re(a,t)}function Ce(){const{value:t}=C;if(!t)return;const a="transition-disabled";t.classList.add(a),V(),t.classList.remove(a)}let Te=0;function Ke(t){var a;if(t.contentRect.width===0&&t.contentRect.height===0||Te===t.contentRect.width)return;Te=t.contentRect.width;const{type:i}=e;(i==="line"||i==="bar")&&Ce(),i!=="segment"&&le(((a=R.value)===null||a===void 0?void 0:a.$el)||null)}const qe=ve(Ke,64);be([()=>e.justifyContent,()=>e.size],()=>{fe(()=>{const{type:t}=e;(t==="line"||t==="bar")&&Ce()})});const Z=W(!1);function Ye(t){var a;const{target:i,contentRect:{width:c}}=t,I=i.parentElement.offsetWidth;if(!Z.value)I<c&&(Z.value=!0);else{const{value:N}=S;if(!N)return;I-c>N.$el.offsetWidth&&(Z.value=!1)}le(((a=R.value)===null||a===void 0?void 0:a.$el)||null)}const Je=ve(Ye,64);function Qe(){const{onAdd:t}=e;t&&t(),fe(()=>{const a=b(),{value:i}=R;!a||!i||i.scrollTo({left:a.offsetLeft,top:0,behavior:"smooth"})})}function le(t){if(!t)return;const{placement:a}=e;if(a==="top"||a==="bottom"){const{scrollLeft:i,scrollWidth:c,offsetWidth:I}=t;$.value=i<=0,L.value=i+I>=c}else{const{scrollTop:i,scrollHeight:c,offsetHeight:I}=t;$.value=i<=0,L.value=i+I>=c}}const Ze=ve(t=>{le(t.target)},64);Xt(xe,{triggerRef:U(e,"trigger"),tabStyleRef:U(e,"tabStyle"),paneClassRef:U(e,"paneClass"),paneStyleRef:U(e,"paneStyle"),mergedClsPrefixRef:g,typeRef:U(e,"type"),closableRef:U(e,"closable"),valueRef:u,tabChangeIdRef:v,onBeforeLeaveRef:U(e,"onBeforeLeave"),activateTab:Ue,handleClose:Xe,handleAdd:Qe}),Lt(()=>{V(),ye()}),Kt(()=>{const{value:t}=T;if(!t)return;const{value:a}=g,i=`${a}-tabs-nav-scroll-wrapper--shadow-start`,c=`${a}-tabs-nav-scroll-wrapper--shadow-end`;$.value?t.classList.remove(i):t.classList.add(i),L.value?t.classList.remove(c):t.classList.add(c)});const Re=W(null);be(u,()=>{if(e.type==="segment"){const t=Re.value;t&&fe(()=>{t.classList.add("transition-disabled"),t.offsetWidth,t.classList.remove("transition-disabled")})}});const et={syncBarPosition:()=>{V()}},ze=oe(()=>{const{value:t}=A,{type:a}=e,i={card:"Card",bar:"Bar",line:"Line",segment:"Segment"}[a],c=`${t}${i}`,{self:{barColor:I,closeIconColor:N,closeIconColorHover:X,closeIconColorPressed:ee,tabColor:tt,tabBorderColor:at,paneTextColor:rt,tabFontWeight:nt,tabBorderRadius:ot,tabFontWeightActive:it,colorSegment:st,fontWeightStrong:lt,tabColorSegment:dt,closeSize:ct,closeIconSize:bt,closeColorHover:ft,closeColorPressed:ut,closeBorderRadius:pt,[O("panePadding",t)]:te,[O("tabPadding",c)]:vt,[O("tabPaddingVertical",c)]:ht,[O("tabGap",c)]:gt,[O("tabGap",`${c}Vertical`)]:mt,[O("tabTextColor",a)]:xt,[O("tabTextColorActive",a)]:yt,[O("tabTextColorHover",a)]:wt,[O("tabTextColorDisabled",a)]:St,[O("tabFontSize",t)]:Ct},common:{cubicBezierEaseInOut:Tt}}=y.value;return{"--n-bezier":Tt,"--n-color-segment":st,"--n-bar-color":I,"--n-tab-font-size":Ct,"--n-tab-text-color":xt,"--n-tab-text-color-active":yt,"--n-tab-text-color-disabled":St,"--n-tab-text-color-hover":wt,"--n-pane-text-color":rt,"--n-tab-border-color":at,"--n-tab-border-radius":ot,"--n-close-size":ct,"--n-close-icon-size":bt,"--n-close-color-hover":ft,"--n-close-color-pressed":ut,"--n-close-border-radius":pt,"--n-close-icon-color":N,"--n-close-icon-color-hover":X,"--n-close-icon-color-pressed":ee,"--n-tab-color":tt,"--n-tab-font-weight":nt,"--n-tab-font-weight-active":it,"--n-tab-padding":vt,"--n-tab-padding-vertical":ht,"--n-tab-gap":gt,"--n-tab-gap-vertical":mt,"--n-pane-padding-left":ae(te,"left"),"--n-pane-padding-right":ae(te,"right"),"--n-pane-padding-top":ae(te,"top"),"--n-pane-padding-bottom":ae(te,"bottom"),"--n-font-weight-strong":lt,"--n-tab-color-segment":dt}}),G=o?qt("tabs",oe(()=>`${A.value[0]}${e.type[0]}`),ze,e):void 0;return Object.assign({mergedClsPrefix:g,mergedValue:u,renderedNames:new Set,tabsRailElRef:Re,tabsPaneWrapperRef:Q,tabsElRef:m,barElRef:C,addTabInstRef:S,xScrollInstRef:R,scrollWrapperElRef:T,addTabFixed:Z,tabWrapperStyle:h,handleNavResize:qe,mergedSize:A,handleScroll:Ze,handleTabsResize:Je,cssVars:o?void 0:ze,themeClass:G==null?void 0:G.themeClass,animationDirection:Se,renderNameListRef:we,onAnimationBeforeLeave:Me,onAnimationEnter:De,onAnimationAfterEnter:Ve,onRender:G==null?void 0:G.onRender},et)},render(){const{mergedClsPrefix:e,type:n,placement:d,addTabFixed:x,addable:s,mergedSize:w,renderNameListRef:g,onRender:o,paneWrapperClass:y,paneWrapperStyle:m,$slots:{default:C,prefix:T,suffix:S}}=this;o==null||o();const R=C?ce(C()).filter(h=>h.type.__TAB_PANE__===!0):[],$=C?ce(C()).filter(h=>h.type.__TAB__===!0):[],L=!$.length,A=n==="card",k=n==="segment",f=!A&&!k&&this.justifyContent;g.value=[];const u=()=>{const h=p("div",{style:this.tabWrapperStyle,class:[`${e}-tabs-wrapper`]},f?null:p("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}),L?R.map((b,B)=>(g.value.push(b.props.name),ge(p(me,Object.assign({},b.props,{internalCreatedByPane:!0,internalLeftPadded:B!==0&&(!f||f==="center"||f==="start"||f==="end")}),b.children?{default:b.children.tab}:void 0)))):$.map((b,B)=>(g.value.push(b.props.name),ge(B!==0&&!f?je(b):b))),!x&&s&&A?Ie(s,(L?R.length:$.length)!==0):null,f?null:p("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return p("div",{ref:"tabsElRef",class:`${e}-tabs-nav-scroll-content`},A&&s?p(We,{onResize:this.handleTabsResize},{default:()=>h}):h,A?p("div",{class:`${e}-tabs-pad`}):null,A?null:p("div",{ref:"barElRef",class:`${e}-tabs-bar`}))},v=k?"top":d;return p("div",{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${n}-type`,`${e}-tabs--${w}-size`,f&&`${e}-tabs--flex`,`${e}-tabs--${v}`],style:this.cssVars},p("div",{class:[`${e}-tabs-nav--${n}-type`,`${e}-tabs-nav--${v}`,`${e}-tabs-nav`]},Pe(T,h=>h&&p("div",{class:`${e}-tabs-nav__prefix`},h)),k?p("div",{class:`${e}-tabs-rail`,ref:"tabsRailElRef"},L?R.map((h,b)=>(g.value.push(h.props.name),p(me,Object.assign({},h.props,{internalCreatedByPane:!0,internalLeftPadded:b!==0}),h.children?{default:h.children.tab}:void 0))):$.map((h,b)=>(g.value.push(h.props.name),b===0?h:je(h)))):p(We,{onResize:this.handleNavResize},{default:()=>p("div",{class:`${e}-tabs-nav-scroll-wrapper`,ref:"scrollWrapperElRef"},["top","bottom"].includes(v)?p(fa,{ref:"xScrollInstRef",onScroll:this.handleScroll},{default:u}):p("div",{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll},u()))}),x&&s&&A?Ie(s,!0):null,Pe(S,h=>h&&p("div",{class:`${e}-tabs-nav__suffix`},h))),L&&(this.animated&&(v==="top"||v==="bottom")?p("div",{ref:"tabsPaneWrapperRef",style:m,class:[`${e}-tabs-pane-wrapper`,y]},Ee(R,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):Ee(R,this.mergedValue,this.renderedNames)))}});function Ee(e,n,d,x,s,w,g){const o=[];return e.forEach(y=>{const{name:m,displayDirective:C,"display-directive":T}=y.props,S=$=>C===$||T===$,R=n===m;if(y.key!==void 0&&(y.key=m),R||S("show")||S("show:lazy")&&d.has(m)){d.has(m)||d.add(m);const $=!S("if");o.push($?Yt(y,[[Jt,R]]):y)}}),g?p(Qt,{name:`${g}-transition`,onBeforeLeave:x,onEnter:s,onAfterEnter:w},{default:()=>o}):o}function Ie(e,n){return p(me,{ref:"addTabInstRef",key:"__addable",name:"__addable",internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:n,disabled:typeof e=="object"&&e.disabled})}function je(e){const n=Zt(e);return n.props?n.props.internalLeftPadded=!0:n.props={internalLeftPadded:!0},n}function ge(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes("internalLeftPadded")||e.dynamicProps.push("internalLeftPadded"):e.dynamicProps=["internalLeftPadded"],e}const ka={class:"h-full"},Aa={class:"p-2"},La={class:"mb-2"},Ba={class:"overflow-auto w-full mt-3 rounded-xl",style:{height:"calc(100% - 76px)"}},Ea={class:"flex items-center"},Ia={class:"mr-[10px]"},ja={class:"ml-auto"},Na={class:"ml-[10px]"},Ua=J({__name:"index",setup(e){const n=W(null),d=ea(),x=ta(),s=W(!1),w=[{label:"本地服务",value:"local"},{label:"常用导航",value:"website"},{label:"网页收藏",value:"webpage"}],g={title:"",icon:"material-symbols:folder-outline",sort:9999,groupType:"local"},o=W({show:!1,editStatus:1,model:g,rules:{title:[{required:!0,trigger:"blur",message:D("form.required")}]}}),y=W([]),m=W("local");function C(){o.value.show=!o.value.show,o.value.editStatus=1,o.value.model={...g,groupType:m.value}}function T(f){o.value.show=!0,o.value.model={...f,groupType:f.groupType||m.value},o.value.editStatus=2}function S(f){m.value=f,k()}function R(){s.value=!0}function $(){const f=[];for(let u=0;u<y.value.length;u++){const v=y.value[u];f.push({id:v.id,sort:u+1})}$t(f).then(({code:u,msg:v})=>{u===0?(d.success(D("common.saveSuccess")),s.value=!1):d.error(`${D("common.saveFail")}:${v}`)})}function L(f){x.warning({title:D("common.warning"),content:D("apps.itemGroupManage.deleteWarnText",{name:f.title}),positiveText:D("common.confirm"),negativeText:D("common.cancel"),onPositiveClick:()=>{f.id&&_t([f.id]).then(({code:u,msg:v})=>{u!==0?d.error(D("common.deleteFail")):k()})}})}function A(){var f;(f=n.value)==null||f.validate(u=>{u?console.log(u):Pt({...o.value.model,groupType:o.value.model.groupType||m.value}).then(({code:v,msg:h})=>{v!==0&&d.error(h),k(),o.value.show=!1,o.value.model={...g,groupType:m.value}})})}function k(){Wt(m.value).then(({code:f,data:u})=>{y.value=u.list})}return aa(()=>{k()}),(f,u)=>(q(),ue("div",ka,[H("div",Aa,[H("div",La,[P(z(Wa),{size:"small",type:"segment",value:m.value,"onUpdate:value":u[0]||(u[0]=v=>S(v))},{default:E(()=>[P(z(he),{name:"local",tab:"本地服务"}),P(z(he),{name:"website",tab:"常用导航"}),P(z(he),{name:"webpage",tab:"网页收藏"})]),_:1},8,["value"])]),P(z(K),{type:"success",size:"small",style:{"margin-right":"10px"},onClick:C},{default:E(()=>[ne(Y(f.$t("common.add")),1)]),_:1}),s.value?(q(),ke(z(K),{key:1,type:"warning",size:"small",onClick:$},{default:E(()=>[ne(Y(f.$t("common.saveSort")),1)]),_:1})):(q(),ke(z(K),{key:0,size:"small",onClick:R},{default:E(()=>[ne(Y(f.$t("common.sort")),1)]),_:1}))]),H("div",Ba,[P(z(zt),{modelValue:y.value,"onUpdate:modelValue":u[1]||(u[1]=v=>y.value=v),"item-key":"sort",animation:300,style:ia({padding:s.value?"20px":"10px"}),disabled:!s.value},{default:E(()=>[(q(!0),ue(Oe,null,ra(y.value,(v,h)=>(q(),ue("div",{key:h,class:"w-full"},[P(z(na),{size:"small",style:{"border-radius":"10px","margin-bottom":"10px"}},{default:E(()=>[H("div",{class:oa(["flex",s.value?"cursor-move":""])},[H("div",Ea,[H("span",Ia,[P(z(de),{class:"text-[20px]",icon:"material-symbols:ad-group-outline-rounded"})]),H("span",null,Y(v.title),1)]),H("div",ja,[H("span",null,[P(z(K),{strong:"",secondary:"",type:"success",size:"small",onClick:b=>T(v)},{icon:E(()=>[P(z(de),{icon:"basil:edit-solid"})]),_:2},1032,["onClick"])]),H("span",Na,[P(z(K),{strong:"",secondary:"",type:"error",size:"small",class:"ml-[10px]",onClick:b=>L(v)},{icon:E(()=>[P(z(de),{icon:"material-symbols:delete"})]),_:2},1032,["onClick"])])])],2)]),_:2},1024)]))),128))]),_:1},8,["modelValue","style","disabled"])]),P(z(sa),{show:o.value.show,"onUpdate:show":u[4]||(u[4]=v=>o.value.show=v),size:"small",type:"small",title:o.value.editStatus===1?"添加":"编辑",style:{width:"400px"}},{footer:E(()=>[P(z(K),{type:"success",size:"small",class:"float-right",onClick:A},{default:E(()=>[ne(Y(f.$t("common.confirm")),1)]),_:1})]),default:E(()=>[P(z(la),{ref_key:"formRef",ref:n,model:o.value.model,rules:o.value.rules},{default:E(()=>[P(z(Ae),{path:"title",label:f.$t("apps.itemGroupManage.groupName")},{default:E(()=>[P(z(da),{value:o.value.model.title,"onUpdate:value":u[2]||(u[2]=v=>o.value.model.title=v),type:"text",maxlength:20,"show-count":""},null,8,["value"])]),_:1},8,["label"]),P(z(Ae),{path:"groupType",label:"所属分类"},{default:E(()=>[P(z(ca),{value:o.value.model.groupType,"onUpdate:value":u[3]||(u[3]=v=>o.value.model.groupType=v),options:w},null,8,["value"])]),_:1})]),_:1},8,["model","rules"])]),_:1},8,["show","title"])]))}});export{Ua as default};
