import{f as oe,g as p,k as h,H as $,m as w,l as L,aE as Gt,u as be,r as F,t as N,v as de,cK as Wt,a3 as vt,ac as gt,y as Se,p as mt,a8 as G,cL as Kt,I as ze,a5 as bt,b5 as wt,aD as Xt,ad as Yt,ab as qt,E as xt,aC as Jt,bF as tt,P as Ct,cM as Qt,C as Ye,a9 as me,D as re,aw as Zt,bL as ea,cN as ta,ap as aa,cG as na,cO as oa,G as at,q as la,s as sa,cP as ia,a2 as yt,w as qe,O as We,b as ra,K as da,T as ca,e as Ie,c as De,aa as nt,ag as ot,cQ as ua,x as ce,az as Ke,bu as ae,cy as Xe,ae as pa,bA as ha,b4 as fa,bl as va,ba as ga,bb as ee,bo as ue,bd as Ue,bn as lt,aH as J,aI as ne,aR as v,aN as D,aQ as n,aP as m,al as st,b6 as it,aL as t,be as ma,b1 as ba,cJ as Ve,aK as rt,aO as _e,aS as Fe,aM as dt,b8 as wa,b9 as xa}from"./index-1b32b688.js";import{_ as Ca,h as ya,k as _a,j as ka,l as Sa}from"./index-77b697c1.js";import{u as Qe,a as ct,N as za,p as Pa,b as Je,V as $a,c as Ra,d as Ta}from"./index-6f9b3e2c.js";import{N as Ba}from"./ButtonGroup-849aaa66.js";import{N as Me,a as ut}from"./FormItem-dd84a9e5.js";import{C as Na,a as Ia,N as Da,k as Ua,l as Va}from"./index-d5d748a6.js";import{_ as Fa}from"./_plugin-vue_export-helper-c27b6911.js";const Ma=oe({name:"ChevronLeft",render(){return p("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},p("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),Ea=h("collapse","width: 100%;",[h("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[$("disabled",[w("header","cursor: not-allowed;",[w("header-main",`
 color: var(--n-title-text-color-disabled);
 `),h("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),h("collapse-item","margin-left: 32px;"),L("&:first-child","margin-top: 0;"),L("&:first-child >",[w("header","padding-top: 0;")]),$("left-arrow-placement",[w("header",[h("collapse-item-arrow","margin-right: 4px;")])]),$("right-arrow-placement",[w("header",[h("collapse-item-arrow","margin-left: 4px;")])]),w("content-wrapper",[w("content-inner","padding-top: 16px;"),Gt({duration:"0.15s"})]),$("active",[w("header",[$("active",[h("collapse-item-arrow","transform: rotate(90deg);")])])]),L("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),w("header",`
 font-size: var(--n-title-font-size);
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 transition: color .3s var(--n-bezier);
 position: relative;
 padding: var(--n-title-padding);
 color: var(--n-title-text-color);
 cursor: pointer;
 `,[w("header-main",`
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 color: var(--n-title-text-color);
 `),w("header-extra",`
 display: flex;
 align-items: center;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),h("collapse-item-arrow",`
 display: flex;
 transition:
 transform .15s var(--n-bezier),
 color .3s var(--n-bezier);
 font-size: 18px;
 color: var(--n-arrow-color);
 `)])])]),Oa=Object.assign(Object.assign({},de.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),_t=mt("n-collapse"),Ha=oe({name:"Collapse",props:Oa,setup(e,{slots:c}){const{mergedClsPrefixRef:a,inlineThemeDisabled:f,mergedRtlRef:g}=be(e),u=F(e.defaultExpandedNames),P=N(()=>e.expandedNames),b=Qe(P,u),_=de("Collapse","-collapse",Ea,Wt,e,a);function z(V){const{"onUpdate:expandedNames":B,onUpdateExpandedNames:R,onExpandedNamesChange:j}=e;R&&G(R,V),B&&G(B,V),j&&G(j,V),u.value=V}function S(V){const{onItemHeaderClick:B}=e;B&&G(B,V)}function k(V,B,R){const{accordion:j}=e,{value:W}=b;if(j)V?(z([B]),S({name:B,expanded:!0,event:R})):(z([]),S({name:B,expanded:!1,event:R}));else if(!Array.isArray(W))z([B]),S({name:B,expanded:!0,event:R});else{const H=W.slice(),d=H.findIndex(s=>B===s);~d?(H.splice(d,1),z(H),S({name:B,expanded:!1,event:R})):(H.push(B),z(H),S({name:B,expanded:!0,event:R}))}}vt(_t,{props:e,mergedClsPrefixRef:a,expandedNamesRef:b,slots:c,toggleItem:k});const x=gt("Collapse",g,a),U=N(()=>{const{common:{cubicBezierEaseInOut:V},self:{titleFontWeight:B,dividerColor:R,titlePadding:j,titleTextColor:W,titleTextColorDisabled:H,textColor:d,arrowColor:s,fontSize:l,titleFontSize:C,arrowColorDisabled:K,itemMargin:Q}}=_.value;return{"--n-font-size":l,"--n-bezier":V,"--n-text-color":d,"--n-divider-color":R,"--n-title-padding":j,"--n-title-font-size":C,"--n-title-text-color":W,"--n-title-text-color-disabled":H,"--n-title-font-weight":B,"--n-arrow-color":s,"--n-arrow-color-disabled":K,"--n-item-margin":Q}}),I=f?Se("collapse",void 0,U,e):void 0;return{rtlEnabled:x,mergedTheme:_,mergedClsPrefix:a,cssVars:f?void 0:U,themeClass:I==null?void 0:I.themeClass,onRender:I==null?void 0:I.onRender}},render(){var e;return(e=this.onRender)===null||e===void 0||e.call(this),p("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),ja=oe({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(e){return{onceTrue:Kt(ze(e,"show"))}},render(){return p(Xt,null,{default:()=>{const{show:e,displayDirective:c,onceTrue:a,clsPrefix:f}=this,g=c==="show"&&a,u=p("div",{class:`${f}-collapse-item__content-wrapper`},p("div",{class:`${f}-collapse-item__content-inner`},this.$slots));return g?bt(u,[[wt,e]]):e?u:null}})}}),Aa={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},La=oe({name:"CollapseItem",props:Aa,setup(e){const{mergedRtlRef:c}=be(e),a=Yt(),f=qt(()=>{var k;return(k=e.name)!==null&&k!==void 0?k:a}),g=xt(_t);g||Jt("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:u,props:P,mergedClsPrefixRef:b,slots:_}=g,z=N(()=>{const{value:k}=u;if(Array.isArray(k)){const{value:x}=f;return!~k.findIndex(U=>U===x)}else if(k){const{value:x}=f;return x!==k}return!0});return{rtlEnabled:gt("Collapse",c,b),collapseSlots:_,randomName:a,mergedClsPrefix:b,collapsed:z,mergedDisplayDirective:N(()=>{const{displayDirective:k}=e;return k||P.displayDirective}),arrowPlacement:N(()=>P.arrowPlacement),handleClick(k){g&&!e.disabled&&g.toggleItem(z.value,f.value,k)}}},render(){const{collapseSlots:e,$slots:c,arrowPlacement:a,collapsed:f,mergedDisplayDirective:g,mergedClsPrefix:u,disabled:P}=this,b=tt(c.header,{collapsed:f},()=>[this.title]),_=c["header-extra"]||e["header-extra"],z=c.arrow||e.arrow;return p("div",{class:[`${u}-collapse-item`,`${u}-collapse-item--${a}-arrow-placement`,P&&`${u}-collapse-item--disabled`,!f&&`${u}-collapse-item--active`]},p("div",{class:[`${u}-collapse-item__header`,!f&&`${u}-collapse-item__header--active`]},p("div",{class:`${u}-collapse-item__header-main`,onClick:this.handleClick},a==="right"&&b,p("div",{class:`${u}-collapse-item-arrow`,key:this.rtlEnabled?0:1},tt(z,{collapsed:f},()=>{var S;return[p(Ct,{clsPrefix:u},{default:(S=e.expandIcon)!==null&&S!==void 0?S:()=>this.rtlEnabled?p(Ma,null):p(Na,null)})]})),a==="left"&&b),Qt(_,{collapsed:f},S=>p("div",{class:`${u}-collapse-item__header-extra`,onClick:this.handleClick},S))),p(ja,{clsPrefix:u,displayDirective:g,show:!f},c))}}),kt=mt("n-popconfirm"),St={positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},onPositiveClick:{type:Function,required:!0},onNegativeClick:{type:Function,required:!0}},pt=ea(St),Ga=oe({name:"NPopconfirmPanel",props:St,setup(e){const{localeRef:c}=ct("Popconfirm"),{inlineThemeDisabled:a}=be(),{mergedClsPrefixRef:f,mergedThemeRef:g,props:u}=xt(kt),P=N(()=>{const{common:{cubicBezierEaseInOut:_},self:{fontSize:z,iconSize:S,iconColor:k}}=g.value;return{"--n-bezier":_,"--n-font-size":z,"--n-icon-size":S,"--n-icon-color":k}}),b=a?Se("popconfirm-panel",void 0,P,u):void 0;return Object.assign(Object.assign({},ct("Popconfirm")),{mergedClsPrefix:f,cssVars:a?void 0:P,localizedPositiveText:N(()=>e.positiveText||c.value.positiveText),localizedNegativeText:N(()=>e.negativeText||c.value.negativeText),positiveButtonProps:ze(u,"positiveButtonProps"),negativeButtonProps:ze(u,"negativeButtonProps"),handlePositiveClick(_){e.onPositiveClick(_)},handleNegativeClick(_){e.onNegativeClick(_)},themeClass:b==null?void 0:b.themeClass,onRender:b==null?void 0:b.onRender})},render(){var e;const{mergedClsPrefix:c,showIcon:a,$slots:f}=this,g=Ye(f.action,()=>this.negativeText===null&&this.positiveText===null?[]:[this.negativeText!==null&&p(me,Object.assign({size:"small",onClick:this.handleNegativeClick},this.negativeButtonProps),{default:()=>this.localizedNegativeText}),this.positiveText!==null&&p(me,Object.assign({size:"small",type:"primary",onClick:this.handlePositiveClick},this.positiveButtonProps),{default:()=>this.localizedPositiveText})]);return(e=this.onRender)===null||e===void 0||e.call(this),p("div",{class:[`${c}-popconfirm__panel`,this.themeClass],style:this.cssVars},re(f.default,u=>a||u?p("div",{class:`${c}-popconfirm__body`},a?p("div",{class:`${c}-popconfirm__icon`},Ye(f.icon,()=>[p(Ct,{clsPrefix:c},{default:()=>p(Zt,null)})])):null,u):null),g?p("div",{class:[`${c}-popconfirm__action`]},g):null)}}),Wa=h("popconfirm",[w("body",`
 font-size: var(--n-font-size);
 display: flex;
 align-items: center;
 flex-wrap: nowrap;
 position: relative;
 `,[w("icon",`
 display: flex;
 font-size: var(--n-icon-size);
 color: var(--n-icon-color);
 transition: color .3s var(--n-bezier);
 margin: 0 8px 0 0;
 `)]),w("action",`
 display: flex;
 justify-content: flex-end;
 `,[L("&:not(:first-child)","margin-top: 8px"),h("button",[L("&:not(:last-child)","margin-right: 8px;")])])]),Ka=Object.assign(Object.assign(Object.assign({},de.props),Pa),{positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},trigger:{type:String,default:"click"},positiveButtonProps:Object,negativeButtonProps:Object,onPositiveClick:Function,onNegativeClick:Function}),Xa=oe({name:"Popconfirm",props:Ka,__popover__:!0,setup(e){const{mergedClsPrefixRef:c}=be(),a=de("Popconfirm","-popconfirm",Wa,ta,e,c),f=F(null);function g(b){var _;if(!(!((_=f.value)===null||_===void 0)&&_.getMergedShow()))return;const{onPositiveClick:z,"onUpdate:show":S}=e;Promise.resolve(z?z(b):!0).then(k=>{var x;k!==!1&&((x=f.value)===null||x===void 0||x.setShow(!1),S&&G(S,!1))})}function u(b){var _;if(!(!((_=f.value)===null||_===void 0)&&_.getMergedShow()))return;const{onNegativeClick:z,"onUpdate:show":S}=e;Promise.resolve(z?z(b):!0).then(k=>{var x;k!==!1&&((x=f.value)===null||x===void 0||x.setShow(!1),S&&G(S,!1))})}return vt(kt,{mergedThemeRef:a,mergedClsPrefixRef:c,props:e}),{setShow(b){var _;(_=f.value)===null||_===void 0||_.setShow(b)},syncPosition(){var b;(b=f.value)===null||b===void 0||b.syncPosition()},mergedTheme:a,popoverInstRef:f,handlePositiveClick:g,handleNegativeClick:u}},render(){const{$slots:e,$props:c,mergedTheme:a}=this;return p(za,na(c,pt,{theme:a.peers.Popover,themeOverrides:a.peerOverrides.Popover,internalExtraClass:["popconfirm"],ref:"popoverInstRef"}),{trigger:e.activator||e.trigger,default:()=>{const f=aa(c,pt);return p(Ga,Object.assign(Object.assign({},f),{onPositiveClick:this.handlePositiveClick,onNegativeClick:this.handleNegativeClick}),e)}})}});function ht(e){return window.TouchEvent&&e instanceof window.TouchEvent}function ft(){const e=new Map,c=a=>f=>{e.set(a,f)};return oa(()=>{e.clear()}),[e,c]}const Ya=L([h("slider",`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[$("reverse",[h("slider-handles",[h("slider-handle-wrapper",`
 transform: translate(50%, -50%);
 `)]),h("slider-dots",[h("slider-dot",`
 transform: translateX(50%, -50%);
 `)]),$("vertical",[h("slider-handles",[h("slider-handle-wrapper",`
 transform: translate(-50%, -50%);
 `)]),h("slider-marks",[h("slider-mark",`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),h("slider-dots",[h("slider-dot",`
 transform: translateX(-50%) translateY(0);
 `)])])]),$("vertical",`
 padding: 0 calc((var(--n-handle-size) - var(--n-rail-height)) / 2);
 width: var(--n-rail-width-vertical);
 height: 100%;
 `,[h("slider-handles",`
 top: calc(var(--n-handle-size) / 2);
 right: 0;
 bottom: calc(var(--n-handle-size) / 2);
 left: 0;
 `,[h("slider-handle-wrapper",`
 top: unset;
 left: 50%;
 transform: translate(-50%, 50%);
 `)]),h("slider-rail",`
 height: 100%;
 `,[w("fill",`
 top: unset;
 right: 0;
 bottom: unset;
 left: 0;
 `)]),$("with-mark",`
 width: var(--n-rail-width-vertical);
 margin: 0 32px 0 8px;
 `),h("slider-marks",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 22px;
 font-size: var(--n-mark-font-size);
 `,[h("slider-mark",`
 transform: translateY(50%);
 white-space: nowrap;
 `)]),h("slider-dots",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 50%;
 `,[h("slider-dot",`
 transform: translateX(-50%) translateY(50%);
 `)])]),$("disabled",`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[h("slider-handle",`
 cursor: not-allowed;
 `)]),$("with-mark",`
 width: 100%;
 margin: 8px 0 32px 0;
 `),L("&:hover",[h("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),h("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),$("active",[h("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),h("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),h("slider-marks",`
 position: absolute;
 top: 18px;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[h("slider-mark",`
 position: absolute;
 transform: translateX(-50%);
 white-space: nowrap;
 `)]),h("slider-rail",`
 width: 100%;
 position: relative;
 height: var(--n-rail-height);
 background-color: var(--n-rail-color);
 transition: background-color .3s var(--n-bezier);
 border-radius: calc(var(--n-rail-height) / 2);
 `,[w("fill",`
 position: absolute;
 top: 0;
 bottom: 0;
 border-radius: calc(var(--n-rail-height) / 2);
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-fill-color);
 `)]),h("slider-handles",`
 position: absolute;
 top: 0;
 right: calc(var(--n-handle-size) / 2);
 bottom: 0;
 left: calc(var(--n-handle-size) / 2);
 `,[h("slider-handle-wrapper",`
 outline: none;
 position: absolute;
 top: 50%;
 transform: translate(-50%, -50%);
 cursor: pointer;
 display: flex;
 `,[h("slider-handle",`
 height: var(--n-handle-size);
 width: var(--n-handle-size);
 border-radius: 50%;
 overflow: hidden;
 transition: box-shadow .2s var(--n-bezier), background-color .3s var(--n-bezier);
 background-color: var(--n-handle-color);
 box-shadow: var(--n-handle-box-shadow);
 `,[L("&:hover",`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),L("&:focus",[h("slider-handle",`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[L("&:hover",`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),h("slider-dots",`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[$("transition-disabled",[h("slider-dot","transition: none;")]),h("slider-dot",`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 transform: translate(-50%, -50%);
 height: var(--n-dot-height);
 width: var(--n-dot-width);
 border-radius: var(--n-dot-border-radius);
 overflow: hidden;
 box-sizing: border-box;
 border: var(--n-dot-border);
 background-color: var(--n-dot-color);
 `,[$("active","border: var(--n-dot-border-active);")])])]),h("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[at()]),h("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[$("top",`
 margin-bottom: 12px;
 `),$("right",`
 margin-left: 12px;
 `),$("bottom",`
 margin-top: 12px;
 `),$("left",`
 margin-right: 12px;
 `),at()]),la(h("slider",[h("slider-dot","background-color: var(--n-dot-color-modal);")])),sa(h("slider",[h("slider-dot","background-color: var(--n-dot-color-popover);")]))]),qa=0,Ja=Object.assign(Object.assign({},de.props),{to:Je.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]}),A=oe({name:"Slider",props:Ja,setup(e){const{mergedClsPrefixRef:c,namespaceRef:a,inlineThemeDisabled:f}=be(e),g=de("Slider","-slider",Ya,ia,e,c),u=F(null),[P,b]=ft(),[_,z]=ft(),S=F(new Set),k=yt(e),{mergedDisabledRef:x}=k,U=N(()=>{const{step:o}=e;if(Number(o)<=0||o==="mark")return 0;const i=o.toString();let r=0;return i.includes(".")&&(r=i.length-i.indexOf(".")-1),r}),I=F(e.defaultValue),V=ze(e,"value"),B=Qe(V,I),R=N(()=>{const{value:o}=B;return(e.range?o:[o]).map(le)}),j=N(()=>R.value.length>2),W=N(()=>e.placement===void 0?e.vertical?"right":"top":e.placement),H=N(()=>{const{marks:o}=e;return o?Object.keys(o).map(parseFloat):null}),d=F(-1),s=F(-1),l=F(-1),C=F(!1),K=F(!1),Q=N(()=>{const{vertical:o,reverse:i}=e;return o?i?"top":"bottom":i?"right":"left"}),pe=N(()=>{if(j.value)return;const o=R.value,i=he(e.range?Math.min(...o):e.min),r=he(e.range?Math.max(...o):o[0]),{value:y}=Q;return e.vertical?{[y]:`${i}%`,height:`${r-i}%`}:{[y]:`${i}%`,width:`${r-i}%`}}),we=N(()=>{const o=[],{marks:i}=e;if(i){const r=R.value.slice();r.sort((E,O)=>E-O);const{value:y}=Q,{value:T}=j,{range:M}=e,Z=T?()=>!1:E=>M?E>=r[0]&&E<=r[r.length-1]:E<=r[0];for(const E of Object.keys(i)){const O=Number(E);o.push({active:Z(O),label:i[E],style:{[y]:`${he(O)}%`}})}}return o});function xe(o,i){const r=he(o),{value:y}=Q;return{[y]:`${r}%`,zIndex:i===d.value?1:0}}function Pe(o){return e.showTooltip||l.value===o||d.value===o&&C.value}function Ee(o){return C.value?!(d.value===o&&s.value===o):!0}function Oe(o){var i;~o&&(d.value=o,(i=P.get(o))===null||i===void 0||i.focus())}function He(){_.forEach((o,i)=>{Pe(i)&&o.syncPosition()})}function q(o){const{"onUpdate:value":i,onUpdateValue:r}=e,{nTriggerFormInput:y,nTriggerFormChange:T}=k;r&&G(r,o),i&&G(i,o),I.value=o,y(),T()}function $e(o){const{range:i}=e;if(i){if(Array.isArray(o)){const{value:r}=R;o.join()!==r.join()&&q(o)}}else Array.isArray(o)||R.value[0]!==o&&q(o)}function Ce(o,i){if(e.range){const r=R.value.slice();r.splice(i,1,o),$e(r)}else $e(o)}function X(o,i,r){const y=r!==void 0;r||(r=o-i>0?1:-1);const T=H.value||[],{step:M}=e;if(M==="mark"){const O=se(o,T.concat(i),y?r:void 0);return O?O.value:i}if(M<=0)return i;const{value:Z}=U;let E;if(y){const O=Number((i/M).toFixed(Z)),ie=Math.floor(O),Le=O>ie?ie:ie-1,Ge=O<ie?ie:ie+1;E=se(i,[Number((Le*M).toFixed(Z)),Number((Ge*M).toFixed(Z)),...T],r)}else{const O=Ae(o);E=se(o,[...T,O])}return E?le(E.value):i}function le(o){return Math.min(e.max,Math.max(e.min,o))}function he(o){const{max:i,min:r}=e;return(o-r)/(i-r)*100}function je(o){const{max:i,min:r}=e;return r+(i-r)*o}function Ae(o){const{step:i,min:r}=e;if(Number(i)<=0||i==="mark")return o;const y=Math.round((o-r)/i)*i+r;return Number(y.toFixed(U.value))}function se(o,i=H.value,r){if(!(i!=null&&i.length))return null;let y=null,T=-1;for(;++T<i.length;){const M=i[T]-o,Z=Math.abs(M);(r===void 0||M*r>0)&&(y===null||Z<y.distance)&&(y={index:T,distance:Z,value:i[T]})}return y}function fe(o){const i=u.value;if(!i)return;const r=ht(o)?o.touches[0]:o,y=i.getBoundingClientRect();let T;return e.vertical?T=(y.bottom-r.clientY)/y.height:T=(r.clientX-y.left)/y.width,e.reverse&&(T=1-T),je(T)}function ye(o){if(x.value||!e.keyboard)return;const{vertical:i,reverse:r}=e;switch(o.key){case"ArrowUp":o.preventDefault(),Re(i&&r?-1:1);break;case"ArrowRight":o.preventDefault(),Re(!i&&r?-1:1);break;case"ArrowDown":o.preventDefault(),Re(i&&r?1:-1);break;case"ArrowLeft":o.preventDefault(),Re(!i&&r?1:-1);break}}function Re(o){const i=d.value;if(i===-1)return;const{step:r}=e,y=R.value[i],T=Number(r)<=0||r==="mark"?y:y+r*o;Ce(X(T,y,o>0?1:-1),i)}function zt(o){var i,r;if(x.value||!ht(o)&&o.button!==qa)return;const y=fe(o);if(y===void 0)return;const T=R.value.slice(),M=e.range?(r=(i=se(y,T))===null||i===void 0?void 0:i.index)!==null&&r!==void 0?r:-1:0;M!==-1&&(o.preventDefault(),Oe(M),Pt(),Ce(X(y,R.value[M]),M))}function Pt(){C.value||(C.value=!0,e.onDragstart&&G(e.onDragstart),Ie("touchend",document,Ne),Ie("mouseup",document,Ne),Ie("touchmove",document,Be),Ie("mousemove",document,Be))}function Te(){C.value&&(C.value=!1,e.onDragend&&G(e.onDragend),De("touchend",document,Ne),De("mouseup",document,Ne),De("touchmove",document,Be),De("mousemove",document,Be))}function Be(o){const{value:i}=d;if(!C.value||i===-1){Te();return}const r=fe(o);r!==void 0&&Ce(X(r,R.value[i]),i)}function Ne(){Te()}function $t(o){d.value=o,x.value||(l.value=o)}function Rt(o){d.value===o&&(d.value=-1,Te()),l.value===o&&(l.value=-1)}function Tt(o){l.value=o}function Bt(o){l.value===o&&(l.value=-1)}qe(d,(o,i)=>void We(()=>s.value=i)),qe(B,()=>{if(e.marks){if(K.value)return;K.value=!0,We(()=>{K.value=!1})}We(He)}),ra(()=>{Te()});const Ze=N(()=>{const{self:{markFontSize:o,railColor:i,railColorHover:r,fillColor:y,fillColorHover:T,handleColor:M,opacityDisabled:Z,dotColor:E,dotColorModal:O,handleBoxShadow:ie,handleBoxShadowHover:Le,handleBoxShadowActive:Ge,handleBoxShadowFocus:Nt,dotBorder:It,dotBoxShadow:Dt,railHeight:Ut,railWidthVertical:Vt,handleSize:Ft,dotHeight:Mt,dotWidth:Et,dotBorderRadius:Ot,fontSize:Ht,dotBorderActive:jt,dotColorPopover:At},common:{cubicBezierEaseInOut:Lt}}=g.value;return{"--n-bezier":Lt,"--n-dot-border":It,"--n-dot-border-active":jt,"--n-dot-border-radius":Ot,"--n-dot-box-shadow":Dt,"--n-dot-color":E,"--n-dot-color-modal":O,"--n-dot-color-popover":At,"--n-dot-height":Mt,"--n-dot-width":Et,"--n-fill-color":y,"--n-fill-color-hover":T,"--n-font-size":Ht,"--n-handle-box-shadow":ie,"--n-handle-box-shadow-active":Ge,"--n-handle-box-shadow-focus":Nt,"--n-handle-box-shadow-hover":Le,"--n-handle-color":M,"--n-handle-size":Ft,"--n-opacity-disabled":Z,"--n-rail-color":i,"--n-rail-color-hover":r,"--n-rail-height":Ut,"--n-rail-width-vertical":Vt,"--n-mark-font-size":o}}),ve=f?Se("slider",void 0,Ze,e):void 0,et=N(()=>{const{self:{fontSize:o,indicatorColor:i,indicatorBoxShadow:r,indicatorTextColor:y,indicatorBorderRadius:T}}=g.value;return{"--n-font-size":o,"--n-indicator-border-radius":T,"--n-indicator-box-shadow":r,"--n-indicator-color":i,"--n-indicator-text-color":y}}),ge=f?Se("slider-indicator",void 0,et,e):void 0;return{mergedClsPrefix:c,namespace:a,uncontrolledValue:I,mergedValue:B,mergedDisabled:x,mergedPlacement:W,isMounted:da(),adjustedTo:Je(e),dotTransitionDisabled:K,markInfos:we,isShowTooltip:Pe,shouldKeepTooltipTransition:Ee,handleRailRef:u,setHandleRefs:b,setFollowerRefs:z,fillStyle:pe,getHandleStyle:xe,activeIndex:d,arrifiedValues:R,followerEnabledIndexSet:S,handleRailMouseDown:zt,handleHandleFocus:$t,handleHandleBlur:Rt,handleHandleMouseEnter:Tt,handleHandleMouseLeave:Bt,handleRailKeyDown:ye,indicatorCssVars:f?void 0:et,indicatorThemeClass:ge==null?void 0:ge.themeClass,indicatorOnRender:ge==null?void 0:ge.onRender,cssVars:f?void 0:Ze,themeClass:ve==null?void 0:ve.themeClass,onRender:ve==null?void 0:ve.onRender}},render(){var e;const{mergedClsPrefix:c,themeClass:a,formatTooltip:f}=this;return(e=this.onRender)===null||e===void 0||e.call(this),p("div",{class:[`${c}-slider`,a,{[`${c}-slider--disabled`]:this.mergedDisabled,[`${c}-slider--active`]:this.activeIndex!==-1,[`${c}-slider--with-mark`]:this.marks,[`${c}-slider--vertical`]:this.vertical,[`${c}-slider--reverse`]:this.reverse}],style:this.cssVars,onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},p("div",{class:`${c}-slider-rail`},p("div",{class:`${c}-slider-rail__fill`,style:this.fillStyle}),this.marks?p("div",{class:[`${c}-slider-dots`,this.dotTransitionDisabled&&`${c}-slider-dots--transition-disabled`]},this.markInfos.map(g=>p("div",{key:g.label,class:[`${c}-slider-dot`,{[`${c}-slider-dot--active`]:g.active}],style:g.style}))):null,p("div",{ref:"handleRailRef",class:`${c}-slider-handles`},this.arrifiedValues.map((g,u)=>{const P=this.isShowTooltip(u);return p($a,null,{default:()=>[p(Ra,null,{default:()=>p("div",{ref:this.setHandleRefs(u),class:`${c}-slider-handle-wrapper`,tabindex:this.mergedDisabled?-1:0,style:this.getHandleStyle(g,u),onFocus:()=>{this.handleHandleFocus(u)},onBlur:()=>{this.handleHandleBlur(u)},onMouseenter:()=>{this.handleHandleMouseEnter(u)},onMouseleave:()=>{this.handleHandleMouseLeave(u)}},Ye(this.$slots.thumb,()=>[p("div",{class:`${c}-slider-handle`})]))}),this.tooltip&&p(Ta,{ref:this.setFollowerRefs(u),show:P,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(u),teleportDisabled:this.adjustedTo===Je.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>p(ca,{name:"fade-in-scale-up-transition",appear:this.isMounted,css:this.shouldKeepTooltipTransition(u),onEnter:()=>{this.followerEnabledIndexSet.add(u)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(u)}},{default:()=>{var b;return P?((b=this.indicatorOnRender)===null||b===void 0||b.call(this),p("div",{class:[`${c}-slider-handle-indicator`,this.indicatorThemeClass,`${c}-slider-handle-indicator--${this.mergedPlacement}`],style:this.indicatorCssVars},typeof f=="function"?f(g):g)):null}})})]})})),this.marks?p("div",{class:`${c}-slider-marks`},this.markInfos.map(g=>p("div",{key:g.label,class:`${c}-slider-mark`,style:g.style},g.label))):null))}}),Qa=h("switch",`
 height: var(--n-height);
 min-width: var(--n-width);
 vertical-align: middle;
 user-select: none;
 -webkit-user-select: none;
 display: inline-flex;
 outline: none;
 justify-content: center;
 align-items: center;
`,[w("children-placeholder",`
 height: var(--n-rail-height);
 display: flex;
 flex-direction: column;
 overflow: hidden;
 pointer-events: none;
 visibility: hidden;
 `),w("rail-placeholder",`
 display: flex;
 flex-wrap: none;
 `),w("button-placeholder",`
 width: calc(1.75 * var(--n-rail-height));
 height: var(--n-rail-height);
 `),h("base-loading",`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 font-size: calc(var(--n-button-width) - 4px);
 color: var(--n-loading-color);
 transition: color .3s var(--n-bezier);
 `,[nt({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),w("checked, unchecked",`
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 box-sizing: border-box;
 position: absolute;
 white-space: nowrap;
 top: 0;
 bottom: 0;
 display: flex;
 align-items: center;
 line-height: 1;
 `),w("checked",`
 right: 0;
 padding-right: calc(1.25 * var(--n-rail-height) - var(--n-offset));
 `),w("unchecked",`
 left: 0;
 justify-content: flex-end;
 padding-left: calc(1.25 * var(--n-rail-height) - var(--n-offset));
 `),L("&:focus",[w("rail",`
 box-shadow: var(--n-box-shadow-focus);
 `)]),$("round",[w("rail","border-radius: calc(var(--n-rail-height) / 2);",[w("button","border-radius: calc(var(--n-button-height) / 2);")])]),ot("disabled",[ot("icon",[$("rubber-band",[$("pressed",[w("rail",[w("button","max-width: var(--n-button-width-pressed);")])]),w("rail",[L("&:active",[w("button","max-width: var(--n-button-width-pressed);")])]),$("active",[$("pressed",[w("rail",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])]),w("rail",[L("&:active",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])])])])])]),$("active",[w("rail",[w("button","left: calc(100% - var(--n-button-width) - var(--n-offset))")])]),w("rail",`
 overflow: hidden;
 height: var(--n-rail-height);
 min-width: var(--n-rail-width);
 border-radius: var(--n-rail-border-radius);
 cursor: pointer;
 position: relative;
 transition:
 opacity .3s var(--n-bezier),
 background .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-rail-color);
 `,[w("button-icon",`
 color: var(--n-icon-color);
 transition: color .3s var(--n-bezier);
 font-size: calc(var(--n-button-height) - 4px);
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 display: flex;
 justify-content: center;
 align-items: center;
 line-height: 1;
 `,[nt()]),w("button",`
 align-items: center; 
 top: var(--n-offset);
 left: var(--n-offset);
 height: var(--n-button-height);
 width: var(--n-button-width-pressed);
 max-width: var(--n-button-width);
 border-radius: var(--n-button-border-radius);
 background-color: var(--n-button-color);
 box-shadow: var(--n-button-box-shadow);
 box-sizing: border-box;
 cursor: inherit;
 content: "";
 position: absolute;
 transition:
 background-color .3s var(--n-bezier),
 left .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 max-width .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 `)]),$("active",[w("rail","background-color: var(--n-rail-color-active);")]),$("loading",[w("rail",`
 cursor: wait;
 `)]),$("disabled",[w("rail",`
 cursor: not-allowed;
 opacity: .5;
 `)])]),Za=Object.assign(Object.assign({},de.props),{size:{type:String,default:"medium"},value:{type:[String,Number,Boolean],default:void 0},loading:Boolean,defaultValue:{type:[String,Number,Boolean],default:!1},disabled:{type:Boolean,default:void 0},round:{type:Boolean,default:!0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],checkedValue:{type:[String,Number,Boolean],default:!0},uncheckedValue:{type:[String,Number,Boolean],default:!1},railStyle:Function,rubberBand:{type:Boolean,default:!0},onChange:[Function,Array]});let ke;const Y=oe({name:"Switch",props:Za,setup(e){ke===void 0&&(typeof CSS<"u"?typeof CSS.supports<"u"?ke=CSS.supports("width","max(1px)"):ke=!1:ke=!0);const{mergedClsPrefixRef:c,inlineThemeDisabled:a}=be(e),f=de("Switch","-switch",Qa,ua,e,c),g=yt(e),{mergedSizeRef:u,mergedDisabledRef:P}=g,b=F(e.defaultValue),_=ze(e,"value"),z=Qe(_,b),S=N(()=>z.value===e.checkedValue),k=F(!1),x=F(!1),U=N(()=>{const{railStyle:C}=e;if(C)return C({focused:x.value,checked:S.value})});function I(C){const{"onUpdate:value":K,onChange:Q,onUpdateValue:pe}=e,{nTriggerFormInput:we,nTriggerFormChange:xe}=g;K&&G(K,C),pe&&G(pe,C),Q&&G(Q,C),b.value=C,we(),xe()}function V(){const{nTriggerFormFocus:C}=g;C()}function B(){const{nTriggerFormBlur:C}=g;C()}function R(){e.loading||P.value||(z.value!==e.checkedValue?I(e.checkedValue):I(e.uncheckedValue))}function j(){x.value=!0,V()}function W(){x.value=!1,B(),k.value=!1}function H(C){e.loading||P.value||C.key===" "&&(z.value!==e.checkedValue?I(e.checkedValue):I(e.uncheckedValue),k.value=!1)}function d(C){e.loading||P.value||C.key===" "&&(C.preventDefault(),k.value=!0)}const s=N(()=>{const{value:C}=u,{self:{opacityDisabled:K,railColor:Q,railColorActive:pe,buttonBoxShadow:we,buttonColor:xe,boxShadowFocus:Pe,loadingColor:Ee,textColor:Oe,iconColor:He,[ce("buttonHeight",C)]:q,[ce("buttonWidth",C)]:$e,[ce("buttonWidthPressed",C)]:Ce,[ce("railHeight",C)]:X,[ce("railWidth",C)]:le,[ce("railBorderRadius",C)]:he,[ce("buttonBorderRadius",C)]:je},common:{cubicBezierEaseInOut:Ae}}=f.value;let se,fe,ye;return ke?(se=`calc((${X} - ${q}) / 2)`,fe=`max(${X}, ${q})`,ye=`max(${le}, calc(${le} + ${q} - ${X}))`):(se=Ke((ae(X)-ae(q))/2),fe=Ke(Math.max(ae(X),ae(q))),ye=ae(X)>ae(q)?le:Ke(ae(le)+ae(q)-ae(X))),{"--n-bezier":Ae,"--n-button-border-radius":je,"--n-button-box-shadow":we,"--n-button-color":xe,"--n-button-width":$e,"--n-button-width-pressed":Ce,"--n-button-height":q,"--n-height":fe,"--n-offset":se,"--n-opacity-disabled":K,"--n-rail-border-radius":he,"--n-rail-color":Q,"--n-rail-color-active":pe,"--n-rail-height":X,"--n-rail-width":le,"--n-width":ye,"--n-box-shadow-focus":Pe,"--n-loading-color":Ee,"--n-text-color":Oe,"--n-icon-color":He}}),l=a?Se("switch",N(()=>u.value[0]),s,e):void 0;return{handleClick:R,handleBlur:W,handleFocus:j,handleKeyup:H,handleKeydown:d,mergedRailStyle:U,pressed:k,mergedClsPrefix:c,mergedValue:z,checked:S,mergedDisabled:P,cssVars:a?void 0:s,themeClass:l==null?void 0:l.themeClass,onRender:l==null?void 0:l.onRender}},render(){const{mergedClsPrefix:e,mergedDisabled:c,checked:a,mergedRailStyle:f,onRender:g,$slots:u}=this;g==null||g();const{checked:P,unchecked:b,icon:_,"checked-icon":z,"unchecked-icon":S}=u,k=!(Xe(_)&&Xe(z)&&Xe(S));return p("div",{role:"switch","aria-checked":a,class:[`${e}-switch`,this.themeClass,k&&`${e}-switch--icon`,a&&`${e}-switch--active`,c&&`${e}-switch--disabled`,this.round&&`${e}-switch--round`,this.loading&&`${e}-switch--loading`,this.pressed&&`${e}-switch--pressed`,this.rubberBand&&`${e}-switch--rubber-band`],tabindex:this.mergedDisabled?void 0:0,style:this.cssVars,onClick:this.handleClick,onFocus:this.handleFocus,onBlur:this.handleBlur,onKeyup:this.handleKeyup,onKeydown:this.handleKeydown},p("div",{class:`${e}-switch__rail`,"aria-hidden":"true",style:f},re(P,x=>re(b,U=>x||U?p("div",{"aria-hidden":!0,class:`${e}-switch__children-placeholder`},p("div",{class:`${e}-switch__rail-placeholder`},p("div",{class:`${e}-switch__button-placeholder`}),x),p("div",{class:`${e}-switch__rail-placeholder`},p("div",{class:`${e}-switch__button-placeholder`}),U)):null)),p("div",{class:`${e}-switch__button`},re(_,x=>re(z,U=>re(S,I=>p(pa,null,{default:()=>this.loading?p(ha,{key:"loading",clsPrefix:e,strokeWidth:20}):this.checked&&(U||x)?p("div",{class:`${e}-switch__button-icon`,key:U?"checked-icon":"icon"},U||x):!this.checked&&(I||x)?p("div",{class:`${e}-switch__button-icon`,key:I?"unchecked-icon":"icon"},I||x):null})))),re(P,x=>x&&p("div",{key:"checked",class:`${e}-switch__checked`},x)),re(b,x=>x&&p("div",{key:"unchecked",class:`${e}-switch__unchecked`},x)))))}}),te=e=>(wa("data-v-8208e4a6"),e=e(),xa(),e),en={class:"style-settings-wrap p-1.5 space-y-3 overflow-auto"},tn={class:"section-heading"},an={class:"preset-grid"},nn=["onClick"],on={class:"preset-card-top"},ln={class:"preset-card-title"},sn={class:"preset-card-meta"},rn={class:"preset-card-desc"},dn={class:"slider-grid mt-4"},cn={class:"control-row"},un={class:"control-label"},pn={class:"value-badge"},hn={class:"control-row"},fn={class:"control-label"},vn={class:"value-badge"},gn={class:"switch-grid mt-3"},mn={class:"switch-item"},bn={class:"switch-item"},wn={class:"section-heading"},xn={class:"px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium"},Cn={class:"flex items-center justify-between flex-wrap gap-2 mt-2.5"},yn={class:"flex items-center gap-2 text-xs"},_n={key:0,class:"mt-2"},kn={class:"slider-grid mt-3"},Sn={class:"control-row"},zn={class:"control-label"},Pn={class:"value-badge"},$n={class:"control-row"},Rn={class:"control-label"},Tn={class:"value-badge"},Bn={class:"min-h-[180px]"},Nn={class:"flex items-center justify-between mb-3"},In={key:0,class:"opacity-65 text-sm"},Dn=["onClick"],Un={class:"wall-pick-name"},Vn={class:"section-heading"},Fn={class:"grid grid-cols-1 sm:grid-cols-2 gap-3"},Mn={class:"field-caption"},En={class:"field-caption"},On=te(()=>n("div",{class:"field-caption"}," 品牌 / 标题文字 ",-1)),Hn={class:"flex items-end"},jn={key:0,class:"switch-item w-full"},An={key:1,class:"switch-item w-full"},Ln={class:"switch-grid mt-3.5"},Gn={class:"switch-item"},Wn=te(()=>n("span",null,"显示顶部标题与时钟",-1)),Kn={class:"switch-item"},Xn={class:"switch-item"},Yn={key:0,class:"switch-item"},qn={class:"switch-item"},Jn=te(()=>n("span",null,"显示顶部分组标签栏",-1)),Qn={class:"switch-item"},Zn={class:"switch-item"},eo=te(()=>n("span",null,"右侧滚动条",-1)),to={class:"space-y-3 pt-1"},ao={class:"flex items-center gap-3 flex-wrap"},no={class:"text-xs opacity-80"},oo={class:"slider-grid"},lo={class:"control-row"},so={class:"control-label"},io={class:"value-badge"},ro={class:"control-row"},co={class:"control-label"},uo={class:"value-badge"},po={class:"control-row"},ho={class:"control-label"},fo={class:"value-badge"},vo={class:"control-row"},go={class:"control-label"},mo=te(()=>n("span",null,"上内边距 (px)",-1)),bo={class:"value-badge"},wo={class:"control-row"},xo={class:"control-label"},Co=te(()=>n("span",null,"下内边距 (px)",-1)),yo={class:"value-badge"},_o={class:"control-row"},ko={class:"control-label"},So=te(()=>n("span",null,"搜索框下方间距",-1)),zo={class:"value-badge"},Po={class:"control-row"},$o={class:"control-label"},Ro=te(()=>n("span",null,"顶栏到首分组间距",-1)),To={class:"value-badge"},Bo={class:"control-row"},No={class:"control-label"},Io=te(()=>n("span",null,"分组间距",-1)),Do={class:"value-badge"},Uo={class:"control-row"},Vo={class:"control-label"},Fo=te(()=>n("span",null,"网页列表行间距",-1)),Mo={class:"value-badge"},Eo={class:"field-caption"},Oo={class:"flex items-center justify-end gap-2 pt-1 pb-2"},Ho=oe({__name:"index",setup(e){const c=fa(),a=va(),f=ga(),g=F(!1),u=F(!1),P=F(!1),b=F([]),_=N(()=>b.value.length),z=N(()=>[{key:"crystal",title:ee("apps.baseSettings.glassPresetCrystal"),desc:ee("apps.baseSettings.glassPresetCrystalDesc"),meta:`${ue.crystal.opacity}% · ${ue.crystal.blur}px`},{key:"frosted",title:ee("apps.baseSettings.glassPresetFrosted"),desc:ee("apps.baseSettings.glassPresetFrostedDesc"),meta:`${ue.frosted.opacity}% · ${ue.frosted.blur}px`},{key:"obsidian",title:ee("apps.baseSettings.glassPresetObsidian"),desc:ee("apps.baseSettings.glassPresetObsidianDesc"),meta:`${ue.obsidian.opacity}% · ${ue.obsidian.blur}px`}]),S=N({get:()=>a.panelConfig.webpageLayout==="double",set:d=>{a.panelConfig.webpageLayout=d?"double":"single"}});function k(d){const s=ue[d];a.panelConfig.glassPreset=s.key,a.panelConfig.glassOpacity=s.opacity,a.panelConfig.glassBlur=s.blur}async function x(){P.value=!0;try{const{data:d}=await Sa("wallpaper");b.value=d.list||[]}finally{P.value=!1}}function U(){u.value=!0,b.value.length===0&&x()}function I(d){a.panelConfig.backgroundImageSrc=d,lt({panel:a.panelConfig}),u.value=!1}const V=F(!1),B=[{label:ee("apps.baseSettings.detailIcon"),value:Ue.info},{label:ee("apps.baseSettings.smallIcon"),value:Ue.icon}],R=[{label:"px",value:"px"},{label:"%",value:"%"}];qe(a.panelConfig,()=>{V.value||(V.value=!0,setTimeout(()=>{a.recordState(),V.value=!1,W()},900))});function j({file:d,event:s}){const l=JSON.parse((s==null?void 0:s.target).response);return a.panelConfig.backgroundImageSrc=l.data.imageUrl,d}function W(){lt({panel:a.panelConfig}).then(d=>{d.code===0?f.success(ee("apps.baseSettings.configSaved")):f.error(ee("apps.baseSettings.configFailed",{message:d.msg}))})}function H(){a.resetPanelConfig(),W()}return(d,s)=>(J(),ne("div",en,[v(t(Ve),{size:"small"},{default:D(()=>[n("div",tn,m(d.$t("apps.baseSettings.glassAppearance")),1),n("div",an,[(J(!0),ne(st,null,it(t(z),l=>(J(),ne("button",{key:l.key,type:"button",class:ma(["preset-card",{"is-active":t(a).panelConfig.glassPreset===l.key}]),onClick:C=>k(l.key)},[n("div",on,[n("span",ln,m(l.title),1),n("span",sn,m(l.meta),1)]),n("div",rn,m(l.desc),1)],10,nn))),128))]),n("div",dn,[n("div",cn,[n("div",un,[n("span",null,m(d.$t("apps.baseSettings.glassOpacity")),1),n("span",pn,m(t(a).panelConfig.glassOpacity??8)+"%",1)]),v(t(A),{value:t(a).panelConfig.glassOpacity,"onUpdate:value":s[0]||(s[0]=l=>t(a).panelConfig.glassOpacity=l),min:0,max:95,step:1},null,8,["value"])]),n("div",hn,[n("div",fn,[n("span",null,m(d.$t("apps.baseSettings.glassBlur")),1),n("span",vn,m(t(a).panelConfig.glassBlur??0)+"px",1)]),v(t(A),{value:t(a).panelConfig.glassBlur,"onUpdate:value":s[1]||(s[1]=l=>t(a).panelConfig.glassBlur=l),min:0,max:32,step:1},null,8,["value"])])]),n("div",gn,[n("div",mn,[n("span",null,m(d.$t("apps.baseSettings.groupTrayShow")),1),v(t(Y),{value:t(a).panelConfig.groupTrayShow,"onUpdate:value":s[2]||(s[2]=l=>t(a).panelConfig.groupTrayShow=l)},null,8,["value"])]),n("div",bn,[n("span",null,m(d.$t("apps.baseSettings.webpageDoubleColumn")),1),v(t(Y),{value:t(S),"onUpdate:value":s[3]||(s[3]=l=>ba(S)?S.value=l:null)},null,8,["value"])])])]),_:1}),v(t(Ve),{size:"small"},{default:D(()=>[n("div",wn,m(d.$t("apps.baseSettings.wallpaper")),1),v(t(Ia),{action:"/api/file/uploadImg?fileType=wallpaper","show-file-list":!1,name:"imgfile",headers:{token:t(c).token},"directory-dnd":!0,onFinish:j},{default:D(()=>[v(t(Da),{style:{width:"100%",padding:"6px","border-radius":"14px"}},{default:D(()=>[n("div",{class:"h-[168px] w-full flex justify-center items-center cursor-pointer rounded-[12px] overflow-hidden",style:rt({background:`url(${t(a).panelConfig.backgroundImageSrc}) center / cover no-repeat`})},[n("div",xn,m(d.$t("apps.baseSettings.uploadOrDragText")),1)],4)]),_:1})]),_:1},8,["headers"]),n("div",Cn,[n("div",yn,[n("span",null,m(d.$t("apps.baseSettings.customImageAddress")),1),v(t(Y),{value:g.value,"onUpdate:value":s[4]||(s[4]=l=>g.value=l),size:"small"},null,8,["value"])]),v(t(me),{size:"small",secondary:"",type:"info",onClick:U},{default:D(()=>[_e(" 选择已上传壁纸（"+m(t(_))+"） ",1)]),_:1})]),g.value?(J(),ne("div",_n,[v(t(Me),{value:t(a).panelConfig.backgroundImageSrc,"onUpdate:value":s[5]||(s[5]=l=>t(a).panelConfig.backgroundImageSrc=l),type:"text",size:"small",clearable:""},null,8,["value"])])):Fe("",!0),n("div",kn,[n("div",Sn,[n("div",zn,[n("span",null,m(d.$t("apps.baseSettings.vague")),1),n("span",Pn,m(t(a).panelConfig.backgroundBlur??0)+"px",1)]),v(t(A),{value:t(a).panelConfig.backgroundBlur,"onUpdate:value":s[6]||(s[6]=l=>t(a).panelConfig.backgroundBlur=l),step:1,max:24},null,8,["value"])]),n("div",$n,[n("div",Rn,[n("span",null,m(d.$t("apps.baseSettings.mask")),1),n("span",Tn,m(Math.round((t(a).panelConfig.backgroundMaskNumber??0)*100))+"%",1)]),v(t(A),{value:t(a).panelConfig.backgroundMaskNumber,"onUpdate:value":s[7]||(s[7]=l=>t(a).panelConfig.backgroundMaskNumber=l),step:.05,max:.9},null,8,["value","step","max"])])]),v(t(Ca),{show:u.value,"onUpdate:show":s[8]||(s[8]=l=>u.value=l),style:{"max-width":"860px",width:"92vw"},size:"small",title:"选择已上传壁纸"},{default:D(()=>[n("div",Bn,[n("div",Nn,[v(t(Ba),{size:"small"},{default:D(()=>[v(t(me),{loading:P.value,onClick:x},{default:D(()=>[_e(" 刷新 ")]),_:1},8,["loading"])]),_:1})]),bt(v(t(ya),{size:"small"},null,512),[[wt,P.value]]),!P.value&&b.value.length===0?(J(),ne("div",In," 暂无已上传壁纸 ")):(J(),dt(t(_a),{key:1,cols:"2 500:3 800:4","x-gap":10,"y-gap":10},{default:D(()=>[(J(!0),ne(st,null,it(b.value,(l,C)=>(J(),dt(t(ka),{key:`wall-pick-${C}`},{default:D(()=>[n("div",{class:"wall-pick-card",onClick:K=>I(l.src)},[n("div",{class:"wall-pick-thumb",style:rt({background:`url(${l.src}) center / cover no-repeat`})},null,4),n("div",Un,m(l.fileName),1)],8,Dn)]),_:2},1024))),128))]),_:1}))])]),_:1},8,["show"])]),_:1}),v(t(Ve),{size:"small"},{default:D(()=>[n("div",Vn,m(d.$t("common.icon"))+" & 首页模块 ",1),n("div",Fn,[n("div",null,[n("div",Mn,m(d.$t("common.style")),1),v(t(ut),{value:t(a).panelConfig.iconStyle,"onUpdate:value":s[9]||(s[9]=l=>t(a).panelConfig.iconStyle=l),options:B,size:"small"},null,8,["value"])]),n("div",null,[n("div",En,m(d.$t("common.textColor")),1),v(t(Ua),{value:t(a).panelConfig.iconTextColor,"onUpdate:value":s[10]||(s[10]=l=>t(a).panelConfig.iconTextColor=l),"show-alpha":!1,size:"small",modes:["hex"],swatches:["#ffffff","#e2e8f0","#000000","#38bdf8","#a7f3d0"]},null,8,["value"])]),n("div",null,[On,v(t(Me),{value:t(a).panelConfig.logoText,"onUpdate:value":s[11]||(s[11]=l=>t(a).panelConfig.logoText=l),size:"small",type:"text","show-count":"",maxlength:20,placeholder:"Navio"},null,8,["value"])]),n("div",Hn,[t(a).panelConfig.iconStyle===t(Ue).info?(J(),ne("div",jn,[n("span",null,m(d.$t("apps.baseSettings.hideDescription")),1),v(t(Y),{value:t(a).panelConfig.iconTextInfoHideDescription,"onUpdate:value":s[12]||(s[12]=l=>t(a).panelConfig.iconTextInfoHideDescription=l),size:"small"},null,8,["value"])])):Fe("",!0),t(a).panelConfig.iconStyle===t(Ue).icon?(J(),ne("div",An,[n("span",null,m(d.$t("apps.baseSettings.hideTitle")),1),v(t(Y),{value:t(a).panelConfig.iconTextIconHideTitle,"onUpdate:value":s[13]||(s[13]=l=>t(a).panelConfig.iconTextIconHideTitle=l),size:"small"},null,8,["value"])])):Fe("",!0)])]),n("div",Ln,[n("div",Gn,[Wn,v(t(Y),{value:t(a).panelConfig.topHeaderShow,"onUpdate:value":s[14]||(s[14]=l=>t(a).panelConfig.topHeaderShow=l),size:"small"},null,8,["value"])]),n("div",Kn,[n("span",null,m(d.$t("apps.baseSettings.clockSecondShow")),1),v(t(Y),{value:t(a).panelConfig.clockShowSecond,"onUpdate:value":s[15]||(s[15]=l=>t(a).panelConfig.clockShowSecond=l),size:"small"},null,8,["value"])]),n("div",Xn,[n("span",null,m(d.$t("apps.baseSettings.searchBar")),1),v(t(Y),{value:t(a).panelConfig.searchBoxShow,"onUpdate:value":s[16]||(s[16]=l=>t(a).panelConfig.searchBoxShow=l),size:"small"},null,8,["value"])]),t(a).panelConfig.searchBoxShow?(J(),ne("div",Yn,[n("span",null,m(d.$t("apps.baseSettings.searchBarSearchItem")),1),v(t(Y),{value:t(a).panelConfig.searchBoxSearchIcon,"onUpdate:value":s[17]||(s[17]=l=>t(a).panelConfig.searchBoxSearchIcon=l),size:"small"},null,8,["value"])])):Fe("",!0),n("div",qn,[Jn,v(t(Y),{value:t(a).panelConfig.leftCatalogShow,"onUpdate:value":s[18]||(s[18]=l=>t(a).panelConfig.leftCatalogShow=l),size:"small"},null,8,["value"])]),n("div",Qn,[n("span",null,m(d.$t("apps.baseSettings.netModeChangeButtonShow")),1),v(t(Y),{value:t(a).panelConfig.netModeChangeButtonShow,"onUpdate:value":s[19]||(s[19]=l=>t(a).panelConfig.netModeChangeButtonShow=l),size:"small"},null,8,["value"])]),n("div",Zn,[eo,v(t(Y),{value:t(a).panelConfig.rightScrollBarShow,"onUpdate:value":s[20]||(s[20]=l=>t(a).panelConfig.rightScrollBarShow=l),size:"small"},null,8,["value"])])])]),_:1}),v(t(Ve),{size:"small"},{default:D(()=>[v(t(Ha),null,{default:D(()=>[v(t(La),{title:d.$t("apps.baseSettings.advancedLayout"),name:"advanced"},{default:D(()=>[n("div",to,[n("div",ao,[n("span",no,m(d.$t("apps.baseSettings.maxWidth")),1),v(t(Va),{style:{width:"180px"}},{default:D(()=>[v(t(Me),{value:t(a).panelConfig.maxWidth,"onUpdate:value":s[21]||(s[21]=l=>t(a).panelConfig.maxWidth=l),size:"small",type:"number",maxlength:10,placeholder:"1200"},null,8,["value"]),v(t(ut),{value:t(a).panelConfig.maxWidthUnit,"onUpdate:value":s[22]||(s[22]=l=>t(a).panelConfig.maxWidthUnit=l),style:{width:"72px"},options:R,size:"small"},null,8,["value"])]),_:1})]),n("div",oo,[n("div",lo,[n("div",so,[n("span",null,m(d.$t("apps.baseSettings.leftRightMargin")),1),n("span",io,m(t(a).panelConfig.marginX??5)+"px",1)]),v(t(A),{value:t(a).panelConfig.marginX,"onUpdate:value":s[23]||(s[23]=l=>t(a).panelConfig.marginX=l),step:1,max:100},null,8,["value"])]),n("div",ro,[n("div",co,[n("span",null,m(d.$t("apps.baseSettings.topMargin"))+" (%)",1),n("span",uo,m(t(a).panelConfig.marginTop??10)+"%",1)]),v(t(A),{value:t(a).panelConfig.marginTop,"onUpdate:value":s[24]||(s[24]=l=>t(a).panelConfig.marginTop=l),step:1,max:50},null,8,["value"])]),n("div",po,[n("div",ho,[n("span",null,m(d.$t("apps.baseSettings.bottomMargin"))+" (%)",1),n("span",fo,m(t(a).panelConfig.marginBottom??10)+"%",1)]),v(t(A),{value:t(a).panelConfig.marginBottom,"onUpdate:value":s[25]||(s[25]=l=>t(a).panelConfig.marginBottom=l),step:1,max:50},null,8,["value"])]),n("div",vo,[n("div",go,[mo,n("span",bo,m(t(a).panelConfig.paddingTop??0)+"px",1)]),v(t(A),{value:t(a).panelConfig.paddingTop,"onUpdate:value":s[26]||(s[26]=l=>t(a).panelConfig.paddingTop=l),step:2,max:200},null,8,["value"])]),n("div",wo,[n("div",xo,[Co,n("span",yo,m(t(a).panelConfig.paddingBottom??0)+"px",1)]),v(t(A),{value:t(a).panelConfig.paddingBottom,"onUpdate:value":s[27]||(s[27]=l=>t(a).panelConfig.paddingBottom=l),step:2,max:200},null,8,["value"])]),n("div",_o,[n("div",ko,[So,n("span",zo,m(t(a).panelConfig.searchToBelowGapPx??26)+"px",1)]),v(t(A),{value:t(a).panelConfig.searchToBelowGapPx,"onUpdate:value":s[28]||(s[28]=l=>t(a).panelConfig.searchToBelowGapPx=l),step:1,max:100},null,8,["value"])]),n("div",Po,[n("div",$o,[Ro,n("span",To,m(t(a).panelConfig.tabsToFirstGroupGapPx??28)+"px",1)]),v(t(A),{value:t(a).panelConfig.tabsToFirstGroupGapPx,"onUpdate:value":s[29]||(s[29]=l=>t(a).panelConfig.tabsToFirstGroupGapPx=l),step:1,max:120},null,8,["value"])]),n("div",Bo,[n("div",No,[Io,n("span",Do,m(t(a).panelConfig.groupToGroupGapPx??24)+"px",1)]),v(t(A),{value:t(a).panelConfig.groupToGroupGapPx,"onUpdate:value":s[30]||(s[30]=l=>t(a).panelConfig.groupToGroupGapPx=l),step:1,max:120},null,8,["value"])]),n("div",Uo,[n("div",Vo,[Fo,n("span",Mo,m(t(a).panelConfig.webpageListGapPx??8)+"px",1)]),v(t(A),{value:t(a).panelConfig.webpageListGapPx,"onUpdate:value":s[31]||(s[31]=l=>t(a).panelConfig.webpageListGapPx=l),step:1,max:30},null,8,["value"])])]),n("div",null,[n("div",Eo,m(d.$t("apps.baseSettings.customFooter")),1),v(t(Me),{value:t(a).panelConfig.footerHtml,"onUpdate:value":s[32]||(s[32]=l=>t(a).panelConfig.footerHtml=l),type:"textarea",autosize:{minRows:2,maxRows:4},clearable:""},null,8,["value"])])])]),_:1},8,["title"])]),_:1})]),_:1}),n("div",Oo,[v(t(Xa),{onPositiveClick:H},{trigger:D(()=>[v(t(me),{size:"small",secondary:"",type:"error"},{default:D(()=>[_e(m(d.$t("common.reset")),1)]),_:1})]),default:D(()=>[_e(" "+m(d.$t("apps.baseSettings.resetWarnText")),1)]),_:1}),v(t(me),{size:"small",type:"primary",onClick:W},{default:D(()=>[_e(m(d.$t("common.save")),1)]),_:1})])]))}});const Yo=Fa(Ho,[["__scopeId","data-v-8208e4a6"]]);export{Yo as default};
