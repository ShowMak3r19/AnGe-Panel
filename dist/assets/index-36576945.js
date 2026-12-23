import{A as Tt,j as Rt,s as zt,f as $t,e as _t,g as Pt}from"./index-58213bbb.js";import{e as Wt,g as ze,k as $e,u as kt,o as Bt,S as de}from"./index-0ecb29b3.js";import{f as J,r as W,br as Lt,g as v,cc as At,co as ie,c6 as Et,p as It,E as je,aC as jt,t as oe,M as Nt,al as Ne,P as Ot,ak as Ht,bB as Ft,cG as Mt,k as r,H as l,l as $,m as j,ag as Dt,u as Vt,v as Oe,cH as Gt,bV as ce,w as be,O as fe,a3 as Ut,I as G,B as Xt,x as O,bz as ae,y as qt,D as _e,V as Pe,a8 as re,a5 as Kt,b5 as Yt,cI as Jt,bW as Qt,ba as Zt,bk as ea,bb as D,A as ta,aH as K,aI as ue,aQ as H,aR as k,aN as I,aL as P,aO as ne,aP as Y,a9 as q,aM as We,b6 as aa,cJ as ra,be as na,aK as oa}from"./index-ef156326.js";import{_ as ia}from"./index-1f845b8e.js";import{d as sa,b as la,N as da}from"./FormItem-f263b0bb.js";import"./_plugin-vue_export-helper-c27b6911.js";const ca=ze(".v-x-scroll",{overflow:"auto",scrollbarWidth:"none"},[ze("&::-webkit-scrollbar",{width:0,height:0})]),ba=J({name:"XScroll",props:{disabled:Boolean,onScroll:Function},setup(){const e=W(null);function n(s){!(s.currentTarget.offsetWidth<s.currentTarget.scrollWidth)||s.deltaY===0||(s.currentTarget.scrollLeft+=s.deltaY+s.deltaX,s.preventDefault())}const d=Lt();return ca.mount({id:"vueuc/x-scroll",head:!0,anchorMetaName:Wt,ssr:d}),Object.assign({selfRef:e,handleWheel:n},{scrollTo(...s){var y;(y=e.value)===null||y===void 0||y.scrollTo(...s)}})},render(){return v("div",{ref:"selfRef",onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:"v-x-scroll"},this.$slots)}});var fa=/\s/;function ua(e){for(var n=e.length;n--&&fa.test(e.charAt(n)););return n}var pa=/^\s+/;function va(e){return e&&e.slice(0,ua(e)+1).replace(pa,"")}var ke=0/0,ha=/^[-+]0x[0-9a-f]+$/i,ga=/^0b[01]+$/i,ma=/^0o[0-7]+$/i,xa=parseInt;function Be(e){if(typeof e=="number")return e;if(At(e))return ke;if(ie(e)){var n=typeof e.valueOf=="function"?e.valueOf():e;e=ie(n)?n+"":n}if(typeof e!="string")return e===0?e:+e;e=va(e);var d=ga.test(e);return d||ma.test(e)?xa(e.slice(2),d?2:8):ha.test(e)?ke:+e}var ya=function(){return Et.Date.now()};const pe=ya;var wa="Expected a function",Sa=Math.max,Ca=Math.min;function Ta(e,n,d){var m,s,y,o,u,x,w=0,C=!1,T=!1,S=!0;if(typeof e!="function")throw new TypeError(wa);n=Be(n)||0,ie(d)&&(C=!!d.leading,T="maxWait"in d,y=T?Sa(Be(d.maxWait)||0,n):y,S="trailing"in d?!!d.trailing:S);function R(f){var A=m,F=s;return m=s=void 0,w=f,o=e.apply(F,A),o}function z(f){return w=f,u=setTimeout(p,n),C?R(f):o}function B(f){var A=f-x,F=f-w,V=n-A;return T?Ca(V,y-F):V}function _(f){var A=f-x,F=f-w;return x===void 0||A>=n||A<0||T&&F>=y}function p(){var f=pe();if(_(f))return b(f);u=setTimeout(p,B(f))}function b(f){return u=void 0,S&&m?R(f):(m=s=void 0,o)}function h(){u!==void 0&&clearTimeout(u),w=0,m=x=s=u=void 0}function L(){return u===void 0?o:b(pe())}function g(){var f=pe(),A=_(f);if(m=arguments,s=this,x=f,A){if(u===void 0)return z(x);if(T)return clearTimeout(u),u=setTimeout(p,n),R(x)}return u===void 0&&(u=setTimeout(p,n)),o}return g.cancel=h,g.flush=L,g}var Ra="Expected a function";function ve(e,n,d){var m=!0,s=!0;if(typeof e!="function")throw new TypeError(Ra);return ie(d)&&(m="leading"in d?!!d.leading:m,s="trailing"in d?!!d.trailing:s),Ta(e,n,{leading:m,maxWait:n,trailing:s})}const me=It("n-tabs"),He={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:"if"},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},Le=J({__TAB_PANE__:!0,name:"TabPane",alias:["TabPanel"],props:He,setup(e){const n=je(me,null);return n||jt("tab-pane","`n-tab-pane` must be placed inside `n-tabs`."),{style:n.paneStyleRef,class:n.paneClassRef,mergedClsPrefix:n.mergedClsPrefixRef}},render(){return v("div",{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),za=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},Mt(He,["displayDirective"])),ge=J({__TAB__:!0,inheritAttrs:!1,name:"Tab",props:za,setup(e){const{mergedClsPrefixRef:n,valueRef:d,typeRef:m,closableRef:s,tabStyleRef:y,tabChangeIdRef:o,onBeforeLeaveRef:u,triggerRef:x,handleAdd:w,activateTab:C,handleClose:T}=je(me);return{trigger:x,mergedClosable:oe(()=>{if(e.internalAddable)return!1;const{closable:S}=e;return S===void 0?s.value:S}),style:y,clsPrefix:n,value:d,type:m,handleClose(S){S.stopPropagation(),!e.disabled&&T(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){w();return}const{name:S}=e,R=++o.id;if(S!==d.value){const{value:z}=u;z?Promise.resolve(z(e.name,d.value)).then(B=>{B&&o.id===R&&C(S)}):C(S)}}}},render(){const{internalAddable:e,clsPrefix:n,name:d,disabled:m,label:s,tab:y,value:o,mergedClosable:u,style:x,trigger:w,$slots:{default:C}}=this,T=s??y;return v("div",{class:`${n}-tabs-tab-wrapper`},this.internalLeftPadded?v("div",{class:`${n}-tabs-tab-pad`}):null,v("div",Object.assign({key:d,"data-name":d,"data-disabled":m?!0:void 0},Nt({class:[`${n}-tabs-tab`,o===d&&`${n}-tabs-tab--active`,m&&`${n}-tabs-tab--disabled`,u&&`${n}-tabs-tab--closable`,e&&`${n}-tabs-tab--addable`],onClick:w==="click"?this.activateTab:void 0,onMouseenter:w==="hover"?this.activateTab:void 0,style:e?void 0:x},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),v("span",{class:`${n}-tabs-tab__label`},e?v(Ne,null,v("div",{class:`${n}-tabs-tab__height-placeholder`}," "),v(Ot,{clsPrefix:n},{default:()=>v(Tt,null)})):C?C():typeof T=="object"?T:Ht(T??d)),u&&this.type==="card"?v(Ft,{clsPrefix:n,class:`${n}-tabs-tab__close`,onClick:this.handleClose,disabled:m}):null))}}),$a=r("tabs",`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[l("segment-type",[r("tabs-rail",[$("&.transition-disabled","color: red;",[r("tabs-tab",`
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
 `),$("&:hover",`
 color: var(--n-tab-text-color-hover);
 `)])])]),l("flex",[r("tabs-nav",{width:"100%"},[r("tabs-wrapper",{width:"100%"},[r("tabs-tab",{marginRight:0})])])]),r("tabs-nav",`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[j("prefix, suffix",`
 display: flex;
 align-items: center;
 `),j("prefix","padding-right: 16px;"),j("suffix","padding-left: 16px;")]),l("top, bottom",[r("tabs-nav-scroll-wrapper",[$("&::before",`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),$("&::after",`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),l("shadow-start",[$("&::before",`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),l("shadow-end",[$("&::after",`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])]),l("left, right",[r("tabs-nav-scroll-content",`
 flex-direction: column;
 `),r("tabs-nav-scroll-wrapper",[$("&::before",`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),$("&::after",`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),l("shadow-start",[$("&::before",`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),l("shadow-end",[$("&::after",`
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
 `,[$("&::-webkit-scrollbar",`
 width: 0;
 height: 0;
 `)]),$("&::before, &::after",`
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
 `,[$("&.transition-disabled",`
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
 `,[$("&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),$("&.next-transition-leave-active, &.prev-transition-leave-active",`
 position: absolute;
 `),$("&.next-transition-enter-from, &.prev-transition-leave-to",`
 transform: translateX(32px);
 opacity: 0;
 `),$("&.next-transition-leave-to, &.prev-transition-enter-from",`
 transform: translateX(-32px);
 opacity: 0;
 `),$("&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to",`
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
 `,[$("&:hover",{color:"var(--n-tab-text-color-hover)"}),l("active",`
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
 `),Dt("disabled",[$("&:hover",`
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
 `)])])])]),_a=Object.assign(Object.assign({},Oe.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:"click"},type:{type:String,default:"bar"},closable:Boolean,justifyContent:String,size:{type:String,default:"medium"},placement:{type:String,default:"top"},tabStyle:[String,Object],barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),Pa=J({name:"Tabs",props:_a,setup(e,{slots:n}){var d,m,s,y;const{mergedClsPrefixRef:o,inlineThemeDisabled:u}=Vt(e),x=Oe("Tabs","-tabs",$a,Gt,e,o),w=W(null),C=W(null),T=W(null),S=W(null),R=W(null),z=W(!0),B=W(!0),_=$e(e,["labelSize","size"]),p=$e(e,["activeName","value"]),b=W((m=(d=p.value)!==null&&d!==void 0?d:e.defaultValue)!==null&&m!==void 0?m:n.default?(y=(s=ce(n.default())[0])===null||s===void 0?void 0:s.props)===null||y===void 0?void 0:y.name:null),h=kt(p,b),L={id:0},g=oe(()=>{if(!(!e.justifyContent||e.type==="card"))return{display:"flex",justifyContent:e.justifyContent}});be(h,()=>{L.id=0,V(),xe()});function f(){var t;const{value:a}=h;return a===null?null:(t=w.value)===null||t===void 0?void 0:t.querySelector(`[data-name="${a}"]`)}function A(t){if(e.type==="card")return;const{value:a}=C;if(a&&t){const i=`${o.value}-tabs-bar--disabled`,{barWidth:c,placement:E}=e;if(t.dataset.disabled==="true"?a.classList.add(i):a.classList.remove(i),["top","bottom"].includes(E)){if(F(["top","maxHeight","height"]),typeof c=="number"&&t.offsetWidth>=c){const N=Math.floor((t.offsetWidth-c)/2)+t.offsetLeft;a.style.left=`${N}px`,a.style.maxWidth=`${c}px`}else a.style.left=`${t.offsetLeft}px`,a.style.maxWidth=`${t.offsetWidth}px`;a.style.width="8192px",a.offsetWidth}else{if(F(["left","maxWidth","width"]),typeof c=="number"&&t.offsetHeight>=c){const N=Math.floor((t.offsetHeight-c)/2)+t.offsetTop;a.style.top=`${N}px`,a.style.maxHeight=`${c}px`}else a.style.top=`${t.offsetTop}px`,a.style.maxHeight=`${t.offsetHeight}px`;a.style.height="8192px",a.offsetHeight}}}function F(t){const{value:a}=C;if(a)for(const i of t)a.style[i]=""}function V(){if(e.type==="card")return;const t=f();t&&A(t)}function xe(t){var a;const i=(a=R.value)===null||a===void 0?void 0:a.$el;if(!i)return;const c=f();if(!c)return;const{scrollLeft:E,offsetWidth:N}=i,{offsetLeft:X,offsetWidth:ee}=c;E>X?i.scrollTo({top:0,left:X,behavior:"smooth"}):X+ee>E+N&&i.scrollTo({top:0,left:X+ee-N,behavior:"smooth"})}const Q=W(null);let se=0,M=null;function Fe(t){const a=Q.value;if(a){se=t.getBoundingClientRect().height;const i=`${se}px`,c=()=>{a.style.height=i,a.style.maxHeight=i};M?(c(),M(),M=null):M=c}}function Me(t){const a=Q.value;if(a){const i=t.getBoundingClientRect().height,c=()=>{document.body.offsetHeight,a.style.maxHeight=`${i}px`,a.style.height=`${Math.max(se,i)}px`};M?(M(),M=null,c()):M=c}}function De(){const t=Q.value;if(t){t.style.maxHeight="",t.style.height="";const{paneWrapperStyle:a}=e;if(typeof a=="string")t.style.cssText=a;else if(a){const{maxHeight:i,height:c}=a;i!==void 0&&(t.style.maxHeight=i),c!==void 0&&(t.style.height=c)}}}const ye={value:[]},we=W("next");function Ve(t){const a=h.value;let i="next";for(const c of ye.value){if(c===a)break;if(c===t){i="prev";break}}we.value=i,Ge(t)}function Ge(t){const{onActiveNameChange:a,onUpdateValue:i,"onUpdate:value":c}=e;a&&re(a,t),i&&re(i,t),c&&re(c,t),b.value=t}function Ue(t){const{onClose:a}=e;a&&re(a,t)}function Se(){const{value:t}=C;if(!t)return;const a="transition-disabled";t.classList.add(a),V(),t.classList.remove(a)}let Ce=0;function Xe(t){var a;if(t.contentRect.width===0&&t.contentRect.height===0||Ce===t.contentRect.width)return;Ce=t.contentRect.width;const{type:i}=e;(i==="line"||i==="bar")&&Se(),i!=="segment"&&le(((a=R.value)===null||a===void 0?void 0:a.$el)||null)}const qe=ve(Xe,64);be([()=>e.justifyContent,()=>e.size],()=>{fe(()=>{const{type:t}=e;(t==="line"||t==="bar")&&Se()})});const Z=W(!1);function Ke(t){var a;const{target:i,contentRect:{width:c}}=t,E=i.parentElement.offsetWidth;if(!Z.value)E<c&&(Z.value=!0);else{const{value:N}=S;if(!N)return;E-c>N.$el.offsetWidth&&(Z.value=!1)}le(((a=R.value)===null||a===void 0?void 0:a.$el)||null)}const Ye=ve(Ke,64);function Je(){const{onAdd:t}=e;t&&t(),fe(()=>{const a=f(),{value:i}=R;!a||!i||i.scrollTo({left:a.offsetLeft,top:0,behavior:"smooth"})})}function le(t){if(!t)return;const{placement:a}=e;if(a==="top"||a==="bottom"){const{scrollLeft:i,scrollWidth:c,offsetWidth:E}=t;z.value=i<=0,B.value=i+E>=c}else{const{scrollTop:i,scrollHeight:c,offsetHeight:E}=t;z.value=i<=0,B.value=i+E>=c}}const Qe=ve(t=>{le(t.target)},64);Ut(me,{triggerRef:G(e,"trigger"),tabStyleRef:G(e,"tabStyle"),paneClassRef:G(e,"paneClass"),paneStyleRef:G(e,"paneStyle"),mergedClsPrefixRef:o,typeRef:G(e,"type"),closableRef:G(e,"closable"),valueRef:h,tabChangeIdRef:L,onBeforeLeaveRef:G(e,"onBeforeLeave"),activateTab:Ve,handleClose:Ue,handleAdd:Je}),Bt(()=>{V(),xe()}),Xt(()=>{const{value:t}=T;if(!t)return;const{value:a}=o,i=`${a}-tabs-nav-scroll-wrapper--shadow-start`,c=`${a}-tabs-nav-scroll-wrapper--shadow-end`;z.value?t.classList.remove(i):t.classList.add(i),B.value?t.classList.remove(c):t.classList.add(c)});const Te=W(null);be(h,()=>{if(e.type==="segment"){const t=Te.value;t&&fe(()=>{t.classList.add("transition-disabled"),t.offsetWidth,t.classList.remove("transition-disabled")})}});const Ze={syncBarPosition:()=>{V()}},Re=oe(()=>{const{value:t}=_,{type:a}=e,i={card:"Card",bar:"Bar",line:"Line",segment:"Segment"}[a],c=`${t}${i}`,{self:{barColor:E,closeIconColor:N,closeIconColorHover:X,closeIconColorPressed:ee,tabColor:et,tabBorderColor:tt,paneTextColor:at,tabFontWeight:rt,tabBorderRadius:nt,tabFontWeightActive:ot,colorSegment:it,fontWeightStrong:st,tabColorSegment:lt,closeSize:dt,closeIconSize:ct,closeColorHover:bt,closeColorPressed:ft,closeBorderRadius:ut,[O("panePadding",t)]:te,[O("tabPadding",c)]:pt,[O("tabPaddingVertical",c)]:vt,[O("tabGap",c)]:ht,[O("tabGap",`${c}Vertical`)]:gt,[O("tabTextColor",a)]:mt,[O("tabTextColorActive",a)]:xt,[O("tabTextColorHover",a)]:yt,[O("tabTextColorDisabled",a)]:wt,[O("tabFontSize",t)]:St},common:{cubicBezierEaseInOut:Ct}}=x.value;return{"--n-bezier":Ct,"--n-color-segment":it,"--n-bar-color":E,"--n-tab-font-size":St,"--n-tab-text-color":mt,"--n-tab-text-color-active":xt,"--n-tab-text-color-disabled":wt,"--n-tab-text-color-hover":yt,"--n-pane-text-color":at,"--n-tab-border-color":tt,"--n-tab-border-radius":nt,"--n-close-size":dt,"--n-close-icon-size":ct,"--n-close-color-hover":bt,"--n-close-color-pressed":ft,"--n-close-border-radius":ut,"--n-close-icon-color":N,"--n-close-icon-color-hover":X,"--n-close-icon-color-pressed":ee,"--n-tab-color":et,"--n-tab-font-weight":rt,"--n-tab-font-weight-active":ot,"--n-tab-padding":pt,"--n-tab-padding-vertical":vt,"--n-tab-gap":ht,"--n-tab-gap-vertical":gt,"--n-pane-padding-left":ae(te,"left"),"--n-pane-padding-right":ae(te,"right"),"--n-pane-padding-top":ae(te,"top"),"--n-pane-padding-bottom":ae(te,"bottom"),"--n-font-weight-strong":st,"--n-tab-color-segment":lt}}),U=u?qt("tabs",oe(()=>`${_.value[0]}${e.type[0]}`),Re,e):void 0;return Object.assign({mergedClsPrefix:o,mergedValue:h,renderedNames:new Set,tabsRailElRef:Te,tabsPaneWrapperRef:Q,tabsElRef:w,barElRef:C,addTabInstRef:S,xScrollInstRef:R,scrollWrapperElRef:T,addTabFixed:Z,tabWrapperStyle:g,handleNavResize:qe,mergedSize:_,handleScroll:Qe,handleTabsResize:Ye,cssVars:u?void 0:Re,themeClass:U==null?void 0:U.themeClass,animationDirection:we,renderNameListRef:ye,onAnimationBeforeLeave:Fe,onAnimationEnter:Me,onAnimationAfterEnter:De,onRender:U==null?void 0:U.onRender},Ze)},render(){const{mergedClsPrefix:e,type:n,placement:d,addTabFixed:m,addable:s,mergedSize:y,renderNameListRef:o,onRender:u,paneWrapperClass:x,paneWrapperStyle:w,$slots:{default:C,prefix:T,suffix:S}}=this;u==null||u();const R=C?ce(C()).filter(g=>g.type.__TAB_PANE__===!0):[],z=C?ce(C()).filter(g=>g.type.__TAB__===!0):[],B=!z.length,_=n==="card",p=n==="segment",b=!_&&!p&&this.justifyContent;o.value=[];const h=()=>{const g=v("div",{style:this.tabWrapperStyle,class:[`${e}-tabs-wrapper`]},b?null:v("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}),B?R.map((f,A)=>(o.value.push(f.props.name),he(v(ge,Object.assign({},f.props,{internalCreatedByPane:!0,internalLeftPadded:A!==0&&(!b||b==="center"||b==="start"||b==="end")}),f.children?{default:f.children.tab}:void 0)))):z.map((f,A)=>(o.value.push(f.props.name),he(A!==0&&!b?Ie(f):f))),!m&&s&&_?Ee(s,(B?R.length:z.length)!==0):null,b?null:v("div",{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return v("div",{ref:"tabsElRef",class:`${e}-tabs-nav-scroll-content`},_&&s?v(Pe,{onResize:this.handleTabsResize},{default:()=>g}):g,_?v("div",{class:`${e}-tabs-pad`}):null,_?null:v("div",{ref:"barElRef",class:`${e}-tabs-bar`}))},L=p?"top":d;return v("div",{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${n}-type`,`${e}-tabs--${y}-size`,b&&`${e}-tabs--flex`,`${e}-tabs--${L}`],style:this.cssVars},v("div",{class:[`${e}-tabs-nav--${n}-type`,`${e}-tabs-nav--${L}`,`${e}-tabs-nav`]},_e(T,g=>g&&v("div",{class:`${e}-tabs-nav__prefix`},g)),p?v("div",{class:`${e}-tabs-rail`,ref:"tabsRailElRef"},B?R.map((g,f)=>(o.value.push(g.props.name),v(ge,Object.assign({},g.props,{internalCreatedByPane:!0,internalLeftPadded:f!==0}),g.children?{default:g.children.tab}:void 0))):z.map((g,f)=>(o.value.push(g.props.name),f===0?g:Ie(g)))):v(Pe,{onResize:this.handleNavResize},{default:()=>v("div",{class:`${e}-tabs-nav-scroll-wrapper`,ref:"scrollWrapperElRef"},["top","bottom"].includes(L)?v(ba,{ref:"xScrollInstRef",onScroll:this.handleScroll},{default:h}):v("div",{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll},h()))}),m&&s&&_?Ee(s,!0):null,_e(S,g=>g&&v("div",{class:`${e}-tabs-nav__suffix`},g))),B&&(this.animated&&(L==="top"||L==="bottom")?v("div",{ref:"tabsPaneWrapperRef",style:w,class:[`${e}-tabs-pane-wrapper`,x]},Ae(R,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):Ae(R,this.mergedValue,this.renderedNames)))}});function Ae(e,n,d,m,s,y,o){const u=[];return e.forEach(x=>{const{name:w,displayDirective:C,"display-directive":T}=x.props,S=z=>C===z||T===z,R=n===w;if(x.key!==void 0&&(x.key=w),R||S("show")||S("show:lazy")&&d.has(w)){d.has(w)||d.add(w);const z=!S("if");u.push(z?Kt(x,[[Yt,R]]):x)}}),o?v(Jt,{name:`${o}-transition`,onBeforeLeave:m,onEnter:s,onAfterEnter:y},{default:()=>u}):u}function Ee(e,n){return v(ge,{ref:"addTabInstRef",key:"__addable",name:"__addable",internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:n,disabled:typeof e=="object"&&e.disabled})}function Ie(e){const n=Qt(e);return n.props?n.props.internalLeftPadded=!0:n.props={internalLeftPadded:!0},n}function he(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes("internalLeftPadded")||e.dynamicProps.push("internalLeftPadded"):e.dynamicProps=["internalLeftPadded"],e}const Wa={class:"h-full"},ka={class:"p-2"},Ba={class:"mb-2"},La={class:"overflow-auto w-full mt-3 rounded-xl",style:{height:"calc(100% - 76px)"}},Aa={class:"flex items-center"},Ea={class:"mr-[10px]"},Ia={class:"ml-auto"},ja={class:"ml-[10px]"},Va=J({__name:"index",setup(e){const n=W(null),d=Zt(),m=ea(),s=W(!1),y={title:"",icon:"material-symbols:folder-outline",sort:9999,groupType:"website"},o=W({show:!1,editStatus:1,model:y,rules:{title:[{required:!0,trigger:"blur",message:D("form.required")}]}}),u=W([]),x=W("website");function w(){o.value.show=!o.value.show,o.value.editStatus=1,o.value.model={...y,groupType:x.value}}function C(p){o.value.show=!0,o.value.model=p,o.value.editStatus=2}function T(p){x.value=p,_()}function S(){s.value=!0}function R(){const p=[];for(let b=0;b<u.value.length;b++){const h=u.value[b];p.push({id:h.id,sort:b+1})}zt(p).then(({code:b,msg:h})=>{b===0?(d.success(D("common.saveSuccess")),s.value=!1):d.error(`${D("common.saveFail")}:${h}`)})}function z(p){m.warning({title:D("common.warning"),content:D("apps.itemGroupManage.deleteWarnText",{name:p.title}),positiveText:D("common.confirm"),negativeText:D("common.cancel"),onPositiveClick:()=>{p.id&&$t([p.id]).then(({code:b,msg:h})=>{b!==0?d.error(D("common.deleteFail")):_()})}})}function B(){var p;(p=n.value)==null||p.validate(b=>{b?console.log(b):_t({...o.value.model,groupType:o.value.model.groupType||x.value}).then(({code:h,msg:L})=>{h!==0&&d.error(L),_(),o.value.show=!1,o.value.model={...y,groupType:x.value}})})}function _(){Pt(x.value).then(({code:p,data:b})=>{u.value=b.list})}return ta(()=>{_()}),(p,b)=>(K(),ue("div",Wa,[H("div",ka,[H("div",Ba,[k(P(Pa),{size:"small",type:"segment",value:x.value,"onUpdate:value":b[0]||(b[0]=h=>T(h))},{default:I(()=>[k(P(Le),{name:"website",tab:"网站导航"}),k(P(Le),{name:"webpage",tab:"网页收藏"})]),_:1},8,["value"])]),k(P(q),{type:"success",size:"small",style:{"margin-right":"10px"},onClick:w},{default:I(()=>[ne(Y(p.$t("common.add")),1)]),_:1}),s.value?(K(),We(P(q),{key:1,type:"warning",size:"small",onClick:R},{default:I(()=>[ne(Y(p.$t("common.saveSort")),1)]),_:1})):(K(),We(P(q),{key:0,size:"small",onClick:S},{default:I(()=>[ne(Y(p.$t("common.sort")),1)]),_:1}))]),H("div",La,[k(P(Rt),{modelValue:u.value,"onUpdate:modelValue":b[1]||(b[1]=h=>u.value=h),"item-key":"sort",animation:300,style:oa({padding:s.value?"20px":"10px"}),disabled:!s.value},{default:I(()=>[(K(!0),ue(Ne,null,aa(u.value,(h,L)=>(K(),ue("div",{key:L,class:"w-full"},[k(P(ra),{size:"small",style:{"border-radius":"10px","margin-bottom":"10px"}},{default:I(()=>[H("div",{class:na(["flex",s.value?"cursor-move":""])},[H("div",Aa,[H("span",Ea,[k(P(de),{class:"text-[20px]",icon:"material-symbols:ad-group-outline-rounded"})]),H("span",null,Y(h.title),1)]),H("div",Ia,[H("span",null,[k(P(q),{strong:"",secondary:"",type:"success",size:"small",onClick:g=>C(h)},{icon:I(()=>[k(P(de),{icon:"basil:edit-solid"})]),_:2},1032,["onClick"])]),H("span",ja,[k(P(q),{strong:"",secondary:"",type:"error",size:"small",class:"ml-[10px]",onClick:g=>z(h)},{icon:I(()=>[k(P(de),{icon:"material-symbols:delete"})]),_:2},1032,["onClick"])])])],2)]),_:2},1024)]))),128))]),_:1},8,["modelValue","style","disabled"])]),k(P(ia),{show:o.value.show,"onUpdate:show":b[3]||(b[3]=h=>o.value.show=h),size:"small",type:"small",title:o.value.editStatus===1?"添加":"编辑",style:{width:"400px"}},{footer:I(()=>[k(P(q),{type:"success",size:"small",class:"float-right",onClick:B},{default:I(()=>[ne(Y(p.$t("common.confirm")),1)]),_:1})]),default:I(()=>[k(P(sa),{ref_key:"formRef",ref:n,model:o.value.model,rules:o.value.rules},{default:I(()=>[k(P(la),{path:"title",label:p.$t("apps.itemGroupManage.groupName")},{default:I(()=>[k(P(da),{value:o.value.model.title,"onUpdate:value":b[2]||(b[2]=h=>o.value.model.title=h),type:"text",maxlength:20,"show-count":""},null,8,["value"])]),_:1},8,["label"])]),_:1},8,["model","rules"])]),_:1},8,["show","title"])]))}});export{Va as default};
