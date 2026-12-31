import{f as le,g as p,k as v,H as z,m as w,l as X,aE as Kt,u as we,r as F,t as $,v as ce,cM as Xt,a3 as mt,ac as bt,y as ze,p as wt,a8 as q,cN as qt,I as $e,a5 as xt,b5 as Ct,aD as Yt,ad as Qt,ab as Jt,E as yt,aC as Zt,bH as at,P as St,cO as ea,C as Ye,a9 as be,D as de,aw as ta,bN as aa,cP as na,ap as oa,cI as la,cQ as sa,G as nt,q as ia,s as ra,cR as da,a2 as _t,w as Qe,O as We,b as ca,K as ua,T as pa,e as De,c as Ve,aa as ot,ag as lt,cS as ha,x as ue,az as Ke,bw as oe,cA as Xe,ae as va,bC as fa,b4 as ga,bm as ma,bb as ba,bc as W,br as pe,bn as st,be as Fe,bq as it,aH as Q,aI as te,aR as h,aN as U,aQ as n,aP as f,al as rt,b6 as dt,aL as e,bf as wa,b1 as ct,cL as Me,aK as ut,aO as Se,aS as _e,aM as pt,b8 as xa,b9 as Ca}from"./index-1c241638.js";import{_ as ya,h as Sa,k as _a,j as ka,l as Pa}from"./index-f10e4219.js";import{u as Ze,a as ht,N as za,p as $a,b as Je,V as Ra,c as Ta,d as Na}from"./index-6311ca10.js";import{N as Ba}from"./ButtonGroup-e77da86c.js";import{C as Ia,a as Ua,N as Da,k as Va,l as Fa}from"./index-2b645584.js";import{N as ke,a as qe}from"./logo-bf65e135.js";import{_ as Ma}from"./_plugin-vue_export-helper-c27b6911.js";const Ea=le({name:"ChevronLeft",render(){return p("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},p("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),Oa=v("collapse","width: 100%;",[v("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[z("disabled",[w("header","cursor: not-allowed;",[w("header-main",`
 color: var(--n-title-text-color-disabled);
 `),v("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),v("collapse-item","margin-left: 32px;"),X("&:first-child","margin-top: 0;"),X("&:first-child >",[w("header","padding-top: 0;")]),z("left-arrow-placement",[w("header",[v("collapse-item-arrow","margin-right: 4px;")])]),z("right-arrow-placement",[w("header",[v("collapse-item-arrow","margin-left: 4px;")])]),w("content-wrapper",[w("content-inner","padding-top: 16px;"),Kt({duration:"0.15s"})]),z("active",[w("header",[z("active",[v("collapse-item-arrow","transform: rotate(90deg);")])])]),X("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),w("header",`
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
 `),v("collapse-item-arrow",`
 display: flex;
 transition:
 transform .15s var(--n-bezier),
 color .3s var(--n-bezier);
 font-size: 18px;
 color: var(--n-arrow-color);
 `)])])]),Aa=Object.assign(Object.assign({},ce.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),kt=wt("n-collapse"),ja=le({name:"Collapse",props:Aa,setup(t,{slots:c}){const{mergedClsPrefixRef:a,inlineThemeDisabled:g,mergedRtlRef:m}=we(t),u=F(t.defaultExpandedNames),P=$(()=>t.expandedNames),b=Ze(P,u),y=ce("Collapse","-collapse",Oa,Xt,t,a);function k(E){const{"onUpdate:expandedNames":N,onUpdateExpandedNames:R,onExpandedNamesChange:O}=t;R&&q(R,E),N&&q(N,E),O&&q(O,E),u.value=E}function _(E){const{onItemHeaderClick:N}=t;N&&q(N,E)}function S(E,N,R){const{accordion:O}=t,{value:Z}=b;if(O)E?(k([N]),_({name:N,expanded:!0,event:R})):(k([]),_({name:N,expanded:!1,event:R}));else if(!Array.isArray(Z))k([N]),_({name:N,expanded:!0,event:R});else{const H=Z.slice(),I=H.findIndex(G=>N===G);~I?(H.splice(I,1),k(H),_({name:N,expanded:!1,event:R})):(H.push(N),k(H),_({name:N,expanded:!0,event:R}))}}mt(kt,{props:t,mergedClsPrefixRef:a,expandedNamesRef:b,slots:c,toggleItem:S});const x=bt("Collapse",m,a),D=$(()=>{const{common:{cubicBezierEaseInOut:E},self:{titleFontWeight:N,dividerColor:R,titlePadding:O,titleTextColor:Z,titleTextColorDisabled:H,textColor:I,arrowColor:G,fontSize:V,titleFontSize:i,arrowColorDisabled:l,itemMargin:o}}=y.value;return{"--n-font-size":V,"--n-bezier":E,"--n-text-color":I,"--n-divider-color":R,"--n-title-padding":O,"--n-title-font-size":i,"--n-title-text-color":Z,"--n-title-text-color-disabled":H,"--n-title-font-weight":N,"--n-arrow-color":G,"--n-arrow-color-disabled":l,"--n-item-margin":o}}),B=g?ze("collapse",void 0,D,t):void 0;return{rtlEnabled:x,mergedTheme:y,mergedClsPrefix:a,cssVars:g?void 0:D,themeClass:B==null?void 0:B.themeClass,onRender:B==null?void 0:B.onRender}},render(){var t;return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),Ha=le({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(t){return{onceTrue:qt($e(t,"show"))}},render(){return p(Yt,null,{default:()=>{const{show:t,displayDirective:c,onceTrue:a,clsPrefix:g}=this,m=c==="show"&&a,u=p("div",{class:`${g}-collapse-item__content-wrapper`},p("div",{class:`${g}-collapse-item__content-inner`},this.$slots));return m?xt(u,[[Ct,t]]):t?u:null}})}}),La={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},Ga=le({name:"CollapseItem",props:La,setup(t){const{mergedRtlRef:c}=we(t),a=Qt(),g=Jt(()=>{var S;return(S=t.name)!==null&&S!==void 0?S:a}),m=yt(kt);m||Zt("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:u,props:P,mergedClsPrefixRef:b,slots:y}=m,k=$(()=>{const{value:S}=u;if(Array.isArray(S)){const{value:x}=g;return!~S.findIndex(D=>D===x)}else if(S){const{value:x}=g;return x!==S}return!0});return{rtlEnabled:bt("Collapse",c,b),collapseSlots:y,randomName:a,mergedClsPrefix:b,collapsed:k,mergedDisplayDirective:$(()=>{const{displayDirective:S}=t;return S||P.displayDirective}),arrowPlacement:$(()=>P.arrowPlacement),handleClick(S){m&&!t.disabled&&m.toggleItem(k.value,g.value,S)}}},render(){const{collapseSlots:t,$slots:c,arrowPlacement:a,collapsed:g,mergedDisplayDirective:m,mergedClsPrefix:u,disabled:P}=this,b=at(c.header,{collapsed:g},()=>[this.title]),y=c["header-extra"]||t["header-extra"],k=c.arrow||t.arrow;return p("div",{class:[`${u}-collapse-item`,`${u}-collapse-item--${a}-arrow-placement`,P&&`${u}-collapse-item--disabled`,!g&&`${u}-collapse-item--active`]},p("div",{class:[`${u}-collapse-item__header`,!g&&`${u}-collapse-item__header--active`]},p("div",{class:`${u}-collapse-item__header-main`,onClick:this.handleClick},a==="right"&&b,p("div",{class:`${u}-collapse-item-arrow`,key:this.rtlEnabled?0:1},at(k,{collapsed:g},()=>{var _;return[p(St,{clsPrefix:u},{default:(_=t.expandIcon)!==null&&_!==void 0?_:()=>this.rtlEnabled?p(Ea,null):p(Ia,null)})]})),a==="left"&&b),ea(y,{collapsed:g},_=>p("div",{class:`${u}-collapse-item__header-extra`,onClick:this.handleClick},_))),p(Ha,{clsPrefix:u,displayDirective:m,show:!g},c))}}),Pt=wt("n-popconfirm"),zt={positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},onPositiveClick:{type:Function,required:!0},onNegativeClick:{type:Function,required:!0}},vt=aa(zt),Wa=le({name:"NPopconfirmPanel",props:zt,setup(t){const{localeRef:c}=ht("Popconfirm"),{inlineThemeDisabled:a}=we(),{mergedClsPrefixRef:g,mergedThemeRef:m,props:u}=yt(Pt),P=$(()=>{const{common:{cubicBezierEaseInOut:y},self:{fontSize:k,iconSize:_,iconColor:S}}=m.value;return{"--n-bezier":y,"--n-font-size":k,"--n-icon-size":_,"--n-icon-color":S}}),b=a?ze("popconfirm-panel",void 0,P,u):void 0;return Object.assign(Object.assign({},ht("Popconfirm")),{mergedClsPrefix:g,cssVars:a?void 0:P,localizedPositiveText:$(()=>t.positiveText||c.value.positiveText),localizedNegativeText:$(()=>t.negativeText||c.value.negativeText),positiveButtonProps:$e(u,"positiveButtonProps"),negativeButtonProps:$e(u,"negativeButtonProps"),handlePositiveClick(y){t.onPositiveClick(y)},handleNegativeClick(y){t.onNegativeClick(y)},themeClass:b==null?void 0:b.themeClass,onRender:b==null?void 0:b.onRender})},render(){var t;const{mergedClsPrefix:c,showIcon:a,$slots:g}=this,m=Ye(g.action,()=>this.negativeText===null&&this.positiveText===null?[]:[this.negativeText!==null&&p(be,Object.assign({size:"small",onClick:this.handleNegativeClick},this.negativeButtonProps),{default:()=>this.localizedNegativeText}),this.positiveText!==null&&p(be,Object.assign({size:"small",type:"primary",onClick:this.handlePositiveClick},this.positiveButtonProps),{default:()=>this.localizedPositiveText})]);return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${c}-popconfirm__panel`,this.themeClass],style:this.cssVars},de(g.default,u=>a||u?p("div",{class:`${c}-popconfirm__body`},a?p("div",{class:`${c}-popconfirm__icon`},Ye(g.icon,()=>[p(St,{clsPrefix:c},{default:()=>p(ta,null)})])):null,u):null),m?p("div",{class:[`${c}-popconfirm__action`]},m):null)}}),Ka=v("popconfirm",[w("body",`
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
 `,[X("&:not(:first-child)","margin-top: 8px"),v("button",[X("&:not(:last-child)","margin-right: 8px;")])])]),Xa=Object.assign(Object.assign(Object.assign({},ce.props),$a),{positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},trigger:{type:String,default:"click"},positiveButtonProps:Object,negativeButtonProps:Object,onPositiveClick:Function,onNegativeClick:Function}),qa=le({name:"Popconfirm",props:Xa,__popover__:!0,setup(t){const{mergedClsPrefixRef:c}=we(),a=ce("Popconfirm","-popconfirm",Ka,na,t,c),g=F(null);function m(b){var y;if(!(!((y=g.value)===null||y===void 0)&&y.getMergedShow()))return;const{onPositiveClick:k,"onUpdate:show":_}=t;Promise.resolve(k?k(b):!0).then(S=>{var x;S!==!1&&((x=g.value)===null||x===void 0||x.setShow(!1),_&&q(_,!1))})}function u(b){var y;if(!(!((y=g.value)===null||y===void 0)&&y.getMergedShow()))return;const{onNegativeClick:k,"onUpdate:show":_}=t;Promise.resolve(k?k(b):!0).then(S=>{var x;S!==!1&&((x=g.value)===null||x===void 0||x.setShow(!1),_&&q(_,!1))})}return mt(Pt,{mergedThemeRef:a,mergedClsPrefixRef:c,props:t}),{setShow(b){var y;(y=g.value)===null||y===void 0||y.setShow(b)},syncPosition(){var b;(b=g.value)===null||b===void 0||b.syncPosition()},mergedTheme:a,popoverInstRef:g,handlePositiveClick:m,handleNegativeClick:u}},render(){const{$slots:t,$props:c,mergedTheme:a}=this;return p(za,la(c,vt,{theme:a.peers.Popover,themeOverrides:a.peerOverrides.Popover,internalExtraClass:["popconfirm"],ref:"popoverInstRef"}),{trigger:t.activator||t.trigger,default:()=>{const g=oa(c,vt);return p(Wa,Object.assign(Object.assign({},g),{onPositiveClick:this.handlePositiveClick,onNegativeClick:this.handleNegativeClick}),t)}})}});function ft(t){return window.TouchEvent&&t instanceof window.TouchEvent}function gt(){const t=new Map,c=a=>g=>{t.set(a,g)};return sa(()=>{t.clear()}),[t,c]}const Ya=X([v("slider",`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[z("reverse",[v("slider-handles",[v("slider-handle-wrapper",`
 transform: translate(50%, -50%);
 `)]),v("slider-dots",[v("slider-dot",`
 transform: translateX(50%, -50%);
 `)]),z("vertical",[v("slider-handles",[v("slider-handle-wrapper",`
 transform: translate(-50%, -50%);
 `)]),v("slider-marks",[v("slider-mark",`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),v("slider-dots",[v("slider-dot",`
 transform: translateX(-50%) translateY(0);
 `)])])]),z("vertical",`
 padding: 0 calc((var(--n-handle-size) - var(--n-rail-height)) / 2);
 width: var(--n-rail-width-vertical);
 height: 100%;
 `,[v("slider-handles",`
 top: calc(var(--n-handle-size) / 2);
 right: 0;
 bottom: calc(var(--n-handle-size) / 2);
 left: 0;
 `,[v("slider-handle-wrapper",`
 top: unset;
 left: 50%;
 transform: translate(-50%, 50%);
 `)]),v("slider-rail",`
 height: 100%;
 `,[w("fill",`
 top: unset;
 right: 0;
 bottom: unset;
 left: 0;
 `)]),z("with-mark",`
 width: var(--n-rail-width-vertical);
 margin: 0 32px 0 8px;
 `),v("slider-marks",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 22px;
 font-size: var(--n-mark-font-size);
 `,[v("slider-mark",`
 transform: translateY(50%);
 white-space: nowrap;
 `)]),v("slider-dots",`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 50%;
 `,[v("slider-dot",`
 transform: translateX(-50%) translateY(50%);
 `)])]),z("disabled",`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[v("slider-handle",`
 cursor: not-allowed;
 `)]),z("with-mark",`
 width: 100%;
 margin: 8px 0 32px 0;
 `),X("&:hover",[v("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),v("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),z("active",[v("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),v("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),v("slider-marks",`
 position: absolute;
 top: 18px;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[v("slider-mark",`
 position: absolute;
 transform: translateX(-50%);
 white-space: nowrap;
 `)]),v("slider-rail",`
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
 `)]),v("slider-handles",`
 position: absolute;
 top: 0;
 right: calc(var(--n-handle-size) / 2);
 bottom: 0;
 left: calc(var(--n-handle-size) / 2);
 `,[v("slider-handle-wrapper",`
 outline: none;
 position: absolute;
 top: 50%;
 transform: translate(-50%, -50%);
 cursor: pointer;
 display: flex;
 `,[v("slider-handle",`
 height: var(--n-handle-size);
 width: var(--n-handle-size);
 border-radius: 50%;
 overflow: hidden;
 transition: box-shadow .2s var(--n-bezier), background-color .3s var(--n-bezier);
 background-color: var(--n-handle-color);
 box-shadow: var(--n-handle-box-shadow);
 `,[X("&:hover",`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),X("&:focus",[v("slider-handle",`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[X("&:hover",`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),v("slider-dots",`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[z("transition-disabled",[v("slider-dot","transition: none;")]),v("slider-dot",`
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
 `,[z("active","border: var(--n-dot-border-active);")])])]),v("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[nt()]),v("slider-handle-indicator",`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[z("top",`
 margin-bottom: 12px;
 `),z("right",`
 margin-left: 12px;
 `),z("bottom",`
 margin-top: 12px;
 `),z("left",`
 margin-right: 12px;
 `),nt()]),ia(v("slider",[v("slider-dot","background-color: var(--n-dot-color-modal);")])),ra(v("slider",[v("slider-dot","background-color: var(--n-dot-color-popover);")]))]),Qa=0,Ja=Object.assign(Object.assign({},ce.props),{to:Je.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]}),L=le({name:"Slider",props:Ja,setup(t){const{mergedClsPrefixRef:c,namespaceRef:a,inlineThemeDisabled:g}=we(t),m=ce("Slider","-slider",Ya,da,t,c),u=F(null),[P,b]=gt(),[y,k]=gt(),_=F(new Set),S=_t(t),{mergedDisabledRef:x}=S,D=$(()=>{const{step:s}=t;if(Number(s)<=0||s==="mark")return 0;const r=s.toString();let d=0;return r.includes(".")&&(d=r.length-r.indexOf(".")-1),d}),B=F(t.defaultValue),E=$e(t,"value"),N=Ze(E,B),R=$(()=>{const{value:s}=N;return(t.range?s:[s]).map(se)}),O=$(()=>R.value.length>2),Z=$(()=>t.placement===void 0?t.vertical?"right":"top":t.placement),H=$(()=>{const{marks:s}=t;return s?Object.keys(s).map(parseFloat):null}),I=F(-1),G=F(-1),V=F(-1),i=F(!1),l=F(!1),o=$(()=>{const{vertical:s,reverse:r}=t;return s?r?"top":"bottom":r?"right":"left"}),ne=$(()=>{if(O.value)return;const s=R.value,r=ve(t.range?Math.min(...s):t.min),d=ve(t.range?Math.max(...s):s[0]),{value:C}=o;return t.vertical?{[C]:`${r}%`,height:`${d-r}%`}:{[C]:`${r}%`,width:`${d-r}%`}}),he=$(()=>{const s=[],{marks:r}=t;if(r){const d=R.value.slice();d.sort((A,j)=>A-j);const{value:C}=o,{value:T}=O,{range:M}=t,ee=T?()=>!1:A=>M?A>=d[0]&&A<=d[d.length-1]:A<=d[0];for(const A of Object.keys(r)){const j=Number(A);s.push({active:ee(j),label:r[A],style:{[C]:`${ve(j)}%`}})}}return s});function xe(s,r){const d=ve(s),{value:C}=o;return{[C]:`${d}%`,zIndex:r===I.value?1:0}}function Re(s){return t.showTooltip||V.value===s||I.value===s&&i.value}function Ee(s){return i.value?!(I.value===s&&G.value===s):!0}function Oe(s){var r;~s&&(I.value=s,(r=P.get(s))===null||r===void 0||r.focus())}function Ae(){y.forEach((s,r)=>{Re(r)&&s.syncPosition()})}function J(s){const{"onUpdate:value":r,onUpdateValue:d}=t,{nTriggerFormInput:C,nTriggerFormChange:T}=S;d&&q(d,s),r&&q(r,s),B.value=s,C(),T()}function Te(s){const{range:r}=t;if(r){if(Array.isArray(s)){const{value:d}=R;s.join()!==d.join()&&J(s)}}else Array.isArray(s)||R.value[0]!==s&&J(s)}function Ce(s,r){if(t.range){const d=R.value.slice();d.splice(r,1,s),Te(d)}else Te(s)}function Y(s,r,d){const C=d!==void 0;d||(d=s-r>0?1:-1);const T=H.value||[],{step:M}=t;if(M==="mark"){const j=ie(s,T.concat(r),C?d:void 0);return j?j.value:r}if(M<=0)return r;const{value:ee}=D;let A;if(C){const j=Number((r/M).toFixed(ee)),re=Math.floor(j),Le=j>re?re:re-1,Ge=j<re?re:re+1;A=ie(r,[Number((Le*M).toFixed(ee)),Number((Ge*M).toFixed(ee)),...T],d)}else{const j=He(s);A=ie(s,[...T,j])}return A?se(A.value):r}function se(s){return Math.min(t.max,Math.max(t.min,s))}function ve(s){const{max:r,min:d}=t;return(s-d)/(r-d)*100}function je(s){const{max:r,min:d}=t;return d+(r-d)*s}function He(s){const{step:r,min:d}=t;if(Number(r)<=0||r==="mark")return s;const C=Math.round((s-d)/r)*r+d;return Number(C.toFixed(D.value))}function ie(s,r=H.value,d){if(!(r!=null&&r.length))return null;let C=null,T=-1;for(;++T<r.length;){const M=r[T]-s,ee=Math.abs(M);(d===void 0||M*d>0)&&(C===null||ee<C.distance)&&(C={index:T,distance:ee,value:r[T]})}return C}function fe(s){const r=u.value;if(!r)return;const d=ft(s)?s.touches[0]:s,C=r.getBoundingClientRect();let T;return t.vertical?T=(C.bottom-d.clientY)/C.height:T=(d.clientX-C.left)/C.width,t.reverse&&(T=1-T),je(T)}function ye(s){if(x.value||!t.keyboard)return;const{vertical:r,reverse:d}=t;switch(s.key){case"ArrowUp":s.preventDefault(),Ne(r&&d?-1:1);break;case"ArrowRight":s.preventDefault(),Ne(!r&&d?-1:1);break;case"ArrowDown":s.preventDefault(),Ne(r&&d?1:-1);break;case"ArrowLeft":s.preventDefault(),Ne(!r&&d?1:-1);break}}function Ne(s){const r=I.value;if(r===-1)return;const{step:d}=t,C=R.value[r],T=Number(d)<=0||d==="mark"?C:C+d*s;Ce(Y(T,C,s>0?1:-1),r)}function $t(s){var r,d;if(x.value||!ft(s)&&s.button!==Qa)return;const C=fe(s);if(C===void 0)return;const T=R.value.slice(),M=t.range?(d=(r=ie(C,T))===null||r===void 0?void 0:r.index)!==null&&d!==void 0?d:-1:0;M!==-1&&(s.preventDefault(),Oe(M),Rt(),Ce(Y(C,R.value[M]),M))}function Rt(){i.value||(i.value=!0,t.onDragstart&&q(t.onDragstart),De("touchend",document,Ue),De("mouseup",document,Ue),De("touchmove",document,Ie),De("mousemove",document,Ie))}function Be(){i.value&&(i.value=!1,t.onDragend&&q(t.onDragend),Ve("touchend",document,Ue),Ve("mouseup",document,Ue),Ve("touchmove",document,Ie),Ve("mousemove",document,Ie))}function Ie(s){const{value:r}=I;if(!i.value||r===-1){Be();return}const d=fe(s);d!==void 0&&Ce(Y(d,R.value[r]),r)}function Ue(){Be()}function Tt(s){I.value=s,x.value||(V.value=s)}function Nt(s){I.value===s&&(I.value=-1,Be()),V.value===s&&(V.value=-1)}function Bt(s){V.value=s}function It(s){V.value===s&&(V.value=-1)}Qe(I,(s,r)=>void We(()=>G.value=r)),Qe(N,()=>{if(t.marks){if(l.value)return;l.value=!0,We(()=>{l.value=!1})}We(Ae)}),ca(()=>{Be()});const et=$(()=>{const{self:{markFontSize:s,railColor:r,railColorHover:d,fillColor:C,fillColorHover:T,handleColor:M,opacityDisabled:ee,dotColor:A,dotColorModal:j,handleBoxShadow:re,handleBoxShadowHover:Le,handleBoxShadowActive:Ge,handleBoxShadowFocus:Ut,dotBorder:Dt,dotBoxShadow:Vt,railHeight:Ft,railWidthVertical:Mt,handleSize:Et,dotHeight:Ot,dotWidth:At,dotBorderRadius:jt,fontSize:Ht,dotBorderActive:Lt,dotColorPopover:Gt},common:{cubicBezierEaseInOut:Wt}}=m.value;return{"--n-bezier":Wt,"--n-dot-border":Dt,"--n-dot-border-active":Lt,"--n-dot-border-radius":jt,"--n-dot-box-shadow":Vt,"--n-dot-color":A,"--n-dot-color-modal":j,"--n-dot-color-popover":Gt,"--n-dot-height":Ot,"--n-dot-width":At,"--n-fill-color":C,"--n-fill-color-hover":T,"--n-font-size":Ht,"--n-handle-box-shadow":re,"--n-handle-box-shadow-active":Ge,"--n-handle-box-shadow-focus":Ut,"--n-handle-box-shadow-hover":Le,"--n-handle-color":M,"--n-handle-size":Et,"--n-opacity-disabled":ee,"--n-rail-color":r,"--n-rail-color-hover":d,"--n-rail-height":Ft,"--n-rail-width-vertical":Mt,"--n-mark-font-size":s}}),ge=g?ze("slider",void 0,et,t):void 0,tt=$(()=>{const{self:{fontSize:s,indicatorColor:r,indicatorBoxShadow:d,indicatorTextColor:C,indicatorBorderRadius:T}}=m.value;return{"--n-font-size":s,"--n-indicator-border-radius":T,"--n-indicator-box-shadow":d,"--n-indicator-color":r,"--n-indicator-text-color":C}}),me=g?ze("slider-indicator",void 0,tt,t):void 0;return{mergedClsPrefix:c,namespace:a,uncontrolledValue:B,mergedValue:N,mergedDisabled:x,mergedPlacement:Z,isMounted:ua(),adjustedTo:Je(t),dotTransitionDisabled:l,markInfos:he,isShowTooltip:Re,shouldKeepTooltipTransition:Ee,handleRailRef:u,setHandleRefs:b,setFollowerRefs:k,fillStyle:ne,getHandleStyle:xe,activeIndex:I,arrifiedValues:R,followerEnabledIndexSet:_,handleRailMouseDown:$t,handleHandleFocus:Tt,handleHandleBlur:Nt,handleHandleMouseEnter:Bt,handleHandleMouseLeave:It,handleRailKeyDown:ye,indicatorCssVars:g?void 0:tt,indicatorThemeClass:me==null?void 0:me.themeClass,indicatorOnRender:me==null?void 0:me.onRender,cssVars:g?void 0:et,themeClass:ge==null?void 0:ge.themeClass,onRender:ge==null?void 0:ge.onRender}},render(){var t;const{mergedClsPrefix:c,themeClass:a,formatTooltip:g}=this;return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${c}-slider`,a,{[`${c}-slider--disabled`]:this.mergedDisabled,[`${c}-slider--active`]:this.activeIndex!==-1,[`${c}-slider--with-mark`]:this.marks,[`${c}-slider--vertical`]:this.vertical,[`${c}-slider--reverse`]:this.reverse}],style:this.cssVars,onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},p("div",{class:`${c}-slider-rail`},p("div",{class:`${c}-slider-rail__fill`,style:this.fillStyle}),this.marks?p("div",{class:[`${c}-slider-dots`,this.dotTransitionDisabled&&`${c}-slider-dots--transition-disabled`]},this.markInfos.map(m=>p("div",{key:m.label,class:[`${c}-slider-dot`,{[`${c}-slider-dot--active`]:m.active}],style:m.style}))):null,p("div",{ref:"handleRailRef",class:`${c}-slider-handles`},this.arrifiedValues.map((m,u)=>{const P=this.isShowTooltip(u);return p(Ra,null,{default:()=>[p(Ta,null,{default:()=>p("div",{ref:this.setHandleRefs(u),class:`${c}-slider-handle-wrapper`,tabindex:this.mergedDisabled?-1:0,style:this.getHandleStyle(m,u),onFocus:()=>{this.handleHandleFocus(u)},onBlur:()=>{this.handleHandleBlur(u)},onMouseenter:()=>{this.handleHandleMouseEnter(u)},onMouseleave:()=>{this.handleHandleMouseLeave(u)}},Ye(this.$slots.thumb,()=>[p("div",{class:`${c}-slider-handle`})]))}),this.tooltip&&p(Na,{ref:this.setFollowerRefs(u),show:P,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(u),teleportDisabled:this.adjustedTo===Je.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>p(pa,{name:"fade-in-scale-up-transition",appear:this.isMounted,css:this.shouldKeepTooltipTransition(u),onEnter:()=>{this.followerEnabledIndexSet.add(u)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(u)}},{default:()=>{var b;return P?((b=this.indicatorOnRender)===null||b===void 0||b.call(this),p("div",{class:[`${c}-slider-handle-indicator`,this.indicatorThemeClass,`${c}-slider-handle-indicator--${this.mergedPlacement}`],style:this.indicatorCssVars},typeof g=="function"?g(m):m)):null}})})]})})),this.marks?p("div",{class:`${c}-slider-marks`},this.markInfos.map(m=>p("div",{key:m.label,class:`${c}-slider-mark`,style:m.style},m.label))):null))}}),Za=v("switch",`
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
 `),v("base-loading",`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 font-size: calc(var(--n-button-width) - 4px);
 color: var(--n-loading-color);
 transition: color .3s var(--n-bezier);
 `,[ot({left:"50%",top:"50%",originalTransform:"translateX(-50%) translateY(-50%)"})]),w("checked, unchecked",`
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
 `),X("&:focus",[w("rail",`
 box-shadow: var(--n-box-shadow-focus);
 `)]),z("round",[w("rail","border-radius: calc(var(--n-rail-height) / 2);",[w("button","border-radius: calc(var(--n-button-height) / 2);")])]),lt("disabled",[lt("icon",[z("rubber-band",[z("pressed",[w("rail",[w("button","max-width: var(--n-button-width-pressed);")])]),w("rail",[X("&:active",[w("button","max-width: var(--n-button-width-pressed);")])]),z("active",[z("pressed",[w("rail",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])]),w("rail",[X("&:active",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])])])])])]),z("active",[w("rail",[w("button","left: calc(100% - var(--n-button-width) - var(--n-offset))")])]),w("rail",`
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
 `,[ot()]),w("button",`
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
 `)]),z("active",[w("rail","background-color: var(--n-rail-color-active);")]),z("loading",[w("rail",`
 cursor: wait;
 `)]),z("disabled",[w("rail",`
 cursor: not-allowed;
 opacity: .5;
 `)])]),en=Object.assign(Object.assign({},ce.props),{size:{type:String,default:"medium"},value:{type:[String,Number,Boolean],default:void 0},loading:Boolean,defaultValue:{type:[String,Number,Boolean],default:!1},disabled:{type:Boolean,default:void 0},round:{type:Boolean,default:!0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],checkedValue:{type:[String,Number,Boolean],default:!0},uncheckedValue:{type:[String,Number,Boolean],default:!1},railStyle:Function,rubberBand:{type:Boolean,default:!0},onChange:[Function,Array]});let Pe;const K=le({name:"Switch",props:en,setup(t){Pe===void 0&&(typeof CSS<"u"?typeof CSS.supports<"u"?Pe=CSS.supports("width","max(1px)"):Pe=!1:Pe=!0);const{mergedClsPrefixRef:c,inlineThemeDisabled:a}=we(t),g=ce("Switch","-switch",Za,ha,t,c),m=_t(t),{mergedSizeRef:u,mergedDisabledRef:P}=m,b=F(t.defaultValue),y=$e(t,"value"),k=Ze(y,b),_=$(()=>k.value===t.checkedValue),S=F(!1),x=F(!1),D=$(()=>{const{railStyle:i}=t;if(i)return i({focused:x.value,checked:_.value})});function B(i){const{"onUpdate:value":l,onChange:o,onUpdateValue:ne}=t,{nTriggerFormInput:he,nTriggerFormChange:xe}=m;l&&q(l,i),ne&&q(ne,i),o&&q(o,i),b.value=i,he(),xe()}function E(){const{nTriggerFormFocus:i}=m;i()}function N(){const{nTriggerFormBlur:i}=m;i()}function R(){t.loading||P.value||(k.value!==t.checkedValue?B(t.checkedValue):B(t.uncheckedValue))}function O(){x.value=!0,E()}function Z(){x.value=!1,N(),S.value=!1}function H(i){t.loading||P.value||i.key===" "&&(k.value!==t.checkedValue?B(t.checkedValue):B(t.uncheckedValue),S.value=!1)}function I(i){t.loading||P.value||i.key===" "&&(i.preventDefault(),S.value=!0)}const G=$(()=>{const{value:i}=u,{self:{opacityDisabled:l,railColor:o,railColorActive:ne,buttonBoxShadow:he,buttonColor:xe,boxShadowFocus:Re,loadingColor:Ee,textColor:Oe,iconColor:Ae,[ue("buttonHeight",i)]:J,[ue("buttonWidth",i)]:Te,[ue("buttonWidthPressed",i)]:Ce,[ue("railHeight",i)]:Y,[ue("railWidth",i)]:se,[ue("railBorderRadius",i)]:ve,[ue("buttonBorderRadius",i)]:je},common:{cubicBezierEaseInOut:He}}=g.value;let ie,fe,ye;return Pe?(ie=`calc((${Y} - ${J}) / 2)`,fe=`max(${Y}, ${J})`,ye=`max(${se}, calc(${se} + ${J} - ${Y}))`):(ie=Ke((oe(Y)-oe(J))/2),fe=Ke(Math.max(oe(Y),oe(J))),ye=oe(Y)>oe(J)?se:Ke(oe(se)+oe(J)-oe(Y))),{"--n-bezier":He,"--n-button-border-radius":je,"--n-button-box-shadow":he,"--n-button-color":xe,"--n-button-width":Te,"--n-button-width-pressed":Ce,"--n-button-height":J,"--n-height":fe,"--n-offset":ie,"--n-opacity-disabled":l,"--n-rail-border-radius":ve,"--n-rail-color":o,"--n-rail-color-active":ne,"--n-rail-height":Y,"--n-rail-width":se,"--n-width":ye,"--n-box-shadow-focus":Re,"--n-loading-color":Ee,"--n-text-color":Oe,"--n-icon-color":Ae}}),V=a?ze("switch",$(()=>u.value[0]),G,t):void 0;return{handleClick:R,handleBlur:Z,handleFocus:O,handleKeyup:H,handleKeydown:I,mergedRailStyle:D,pressed:S,mergedClsPrefix:c,mergedValue:k,checked:_,mergedDisabled:P,cssVars:a?void 0:G,themeClass:V==null?void 0:V.themeClass,onRender:V==null?void 0:V.onRender}},render(){const{mergedClsPrefix:t,mergedDisabled:c,checked:a,mergedRailStyle:g,onRender:m,$slots:u}=this;m==null||m();const{checked:P,unchecked:b,icon:y,"checked-icon":k,"unchecked-icon":_}=u,S=!(Xe(y)&&Xe(k)&&Xe(_));return p("div",{role:"switch","aria-checked":a,class:[`${t}-switch`,this.themeClass,S&&`${t}-switch--icon`,a&&`${t}-switch--active`,c&&`${t}-switch--disabled`,this.round&&`${t}-switch--round`,this.loading&&`${t}-switch--loading`,this.pressed&&`${t}-switch--pressed`,this.rubberBand&&`${t}-switch--rubber-band`],tabindex:this.mergedDisabled?void 0:0,style:this.cssVars,onClick:this.handleClick,onFocus:this.handleFocus,onBlur:this.handleBlur,onKeyup:this.handleKeyup,onKeydown:this.handleKeydown},p("div",{class:`${t}-switch__rail`,"aria-hidden":"true",style:g},de(P,x=>de(b,D=>x||D?p("div",{"aria-hidden":!0,class:`${t}-switch__children-placeholder`},p("div",{class:`${t}-switch__rail-placeholder`},p("div",{class:`${t}-switch__button-placeholder`}),x),p("div",{class:`${t}-switch__rail-placeholder`},p("div",{class:`${t}-switch__button-placeholder`}),D)):null)),p("div",{class:`${t}-switch__button`},de(y,x=>de(k,D=>de(_,B=>p(va,null,{default:()=>this.loading?p(fa,{key:"loading",clsPrefix:t,strokeWidth:20}):this.checked&&(D||x)?p("div",{class:`${t}-switch__button-icon`,key:D?"checked-icon":"icon"},D||x):!this.checked&&(B||x)?p("div",{class:`${t}-switch__button-icon`,key:B?"unchecked-icon":"icon"},B||x):null})))),de(P,x=>x&&p("div",{key:"checked",class:`${t}-switch__checked`},x)),de(b,x=>x&&p("div",{key:"unchecked",class:`${t}-switch__unchecked`},x)))))}}),ae=t=>(xa("data-v-2a938c81"),t=t(),Ca(),t),tn={class:"style-settings-wrap p-1.5 space-y-3 overflow-auto"},an={class:"section-heading"},nn={class:"preset-grid"},on=["onClick"],ln={class:"preset-card-top"},sn={class:"preset-card-title"},rn={class:"preset-card-meta"},dn={class:"preset-card-desc"},cn={class:"slider-grid mt-4"},un={class:"control-row"},pn={class:"control-label"},hn={class:"value-badge"},vn={class:"control-row"},fn={class:"control-label"},gn={class:"value-badge"},mn={class:"switch-grid mt-3"},bn={class:"switch-item"},wn={class:"switch-item"},xn={class:"section-heading"},Cn={class:"px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium"},yn={class:"flex items-center justify-between flex-wrap gap-2 mt-2.5"},Sn={class:"flex items-center gap-2 text-xs"},_n={key:0,class:"mt-2"},kn={class:"slider-grid mt-3"},Pn={class:"control-row"},zn={class:"control-label"},$n={class:"value-badge"},Rn={class:"control-row"},Tn={class:"control-label"},Nn={class:"value-badge"},Bn={class:"min-h-[180px]"},In={class:"flex items-center justify-between mb-3"},Un={key:0,class:"opacity-65 text-sm"},Dn=["onClick"],Vn={class:"wall-pick-name"},Fn={class:"section-heading"},Mn={class:"grid grid-cols-1 sm:grid-cols-2 gap-3"},En={class:"field-caption"},On={class:"field-caption"},An={class:"field-caption"},jn=ae(()=>n("div",{class:"field-caption"}," 品牌 / 标题文字 ",-1)),Hn={class:"sm:col-span-2 flex items-end"},Ln={key:0,class:"switch-item w-full"},Gn={key:1,class:"switch-item w-full"},Wn={class:"mt-3.5 space-y-2.5 pt-3 border-t border-white/10"},Kn={class:"switch-item"},Xn={key:0},qn={class:"field-caption"},Yn={class:"control-row"},Qn={class:"control-label"},Jn={class:"value-badge"},Zn={class:"switch-grid mt-3.5"},eo={class:"switch-item"},to=ae(()=>n("span",null,"显示顶部标题与时钟",-1)),ao={class:"switch-item"},no={class:"switch-item"},oo={key:0,class:"switch-item"},lo={class:"switch-item"},so=ae(()=>n("span",null,"显示顶部分组标签栏",-1)),io={class:"switch-item"},ro={class:"switch-item"},co=ae(()=>n("span",null,"右侧滚动条",-1)),uo={class:"space-y-3 pt-1"},po={class:"flex items-center gap-3 flex-wrap"},ho={class:"text-xs opacity-80"},vo={class:"slider-grid"},fo={class:"control-row"},go={class:"control-label"},mo={class:"value-badge"},bo={class:"control-row"},wo={class:"control-label"},xo={class:"value-badge"},Co={class:"control-row"},yo={class:"control-label"},So={class:"value-badge"},_o={class:"control-row"},ko={class:"control-label"},Po=ae(()=>n("span",null,"上内边距 (px)",-1)),zo={class:"value-badge"},$o={class:"control-row"},Ro={class:"control-label"},To=ae(()=>n("span",null,"下内边距 (px)",-1)),No={class:"value-badge"},Bo={class:"control-row"},Io={class:"control-label"},Uo=ae(()=>n("span",null,"搜索框下方间距",-1)),Do={class:"value-badge"},Vo={class:"control-row"},Fo={class:"control-label"},Mo=ae(()=>n("span",null,"顶栏到首分组间距",-1)),Eo={class:"value-badge"},Oo={class:"control-row"},Ao={class:"control-label"},jo=ae(()=>n("span",null,"分组间距",-1)),Ho={class:"value-badge"},Lo={class:"control-row"},Go={class:"control-label"},Wo=ae(()=>n("span",null,"网页列表行间距",-1)),Ko={class:"value-badge"},Xo={class:"field-caption"},qo={class:"flex items-center justify-end gap-2 pt-1 pb-2"},Yo=le({__name:"index",setup(t){const c=ga(),a=ma(),g=ba(),m=F(!1),u=F(!1),P=F(!1),b=F([]),y=$(()=>b.value.length),k=$(()=>[{key:"crystal",title:W("apps.baseSettings.glassPresetCrystal"),desc:W("apps.baseSettings.glassPresetCrystalDesc"),meta:`${pe.crystal.opacity}% · ${pe.crystal.blur}px`},{key:"frosted",title:W("apps.baseSettings.glassPresetFrosted"),desc:W("apps.baseSettings.glassPresetFrostedDesc"),meta:`${pe.frosted.opacity}% · ${pe.frosted.blur}px`},{key:"obsidian",title:W("apps.baseSettings.glassPresetObsidian"),desc:W("apps.baseSettings.glassPresetObsidianDesc"),meta:`${pe.obsidian.opacity}% · ${pe.obsidian.blur}px`}]),_=$({get:()=>a.panelConfig.webpageLayout==="double",set:i=>{a.panelConfig.webpageLayout=i?"double":"single"}}),S=$(()=>[{label:W("apps.baseSettings.iconShapeCircle"),value:"circle"},{label:W("apps.baseSettings.iconShapeCrystal"),value:"crystal"},{label:W("apps.baseSettings.iconShapeSquircle"),value:"squircle"}]),x=$({get:()=>{const i=a.panelConfig.primaryGroupNames;return Array.isArray(i)&&i.length>0?i.join(", "):st.join(", ")},set:i=>{const l=i.split(/[,，、\n]+/).map(o=>o.trim()).filter(Boolean);a.panelConfig.primaryGroupNames=l.length>0?l:[...st]}});function D(i){const l=pe[i];a.panelConfig.glassPreset=l.key,a.panelConfig.glassOpacity=l.opacity,a.panelConfig.glassBlur=l.blur}async function B(){P.value=!0;try{const{data:i}=await Pa("wallpaper");b.value=i.list||[]}finally{P.value=!1}}function E(){u.value=!0,b.value.length===0&&B()}function N(i){return String(i||"").replace(/\.(webp|png|jpe?g|gif)$/i,"")}function R(i){a.panelConfig.backgroundImageSrc=i,it({panel:a.panelConfig}),u.value=!1}const O=F(!1),Z=[{label:W("apps.baseSettings.detailIcon"),value:Fe.info},{label:W("apps.baseSettings.smallIcon"),value:Fe.icon}],H=[{label:"px",value:"px"},{label:"%",value:"%"}];Qe(a.panelConfig,()=>{O.value||(O.value=!0,setTimeout(()=>{a.recordState(),O.value=!1,G()},900))});function I({file:i,event:l}){const o=JSON.parse((l==null?void 0:l.target).response);return a.panelConfig.backgroundImageSrc=o.data.imageUrl,i}function G(){it({panel:a.panelConfig}).then(i=>{i.code===0?g.success(W("apps.baseSettings.configSaved")):g.error(W("apps.baseSettings.configFailed",{message:i.msg}))})}function V(){a.resetPanelConfig(),G()}return(i,l)=>(Q(),te("div",tn,[h(e(Me),{size:"small"},{default:U(()=>[n("div",an,f(i.$t("apps.baseSettings.glassAppearance")),1),n("div",nn,[(Q(!0),te(rt,null,dt(e(k),o=>(Q(),te("button",{key:o.key,type:"button",class:wa(["preset-card",{"is-active":e(a).panelConfig.glassPreset===o.key}]),onClick:ne=>D(o.key)},[n("div",ln,[n("span",sn,f(o.title),1),n("span",rn,f(o.meta),1)]),n("div",dn,f(o.desc),1)],10,on))),128))]),n("div",cn,[n("div",un,[n("div",pn,[n("span",null,f(i.$t("apps.baseSettings.glassOpacity")),1),n("span",hn,f(e(a).panelConfig.glassOpacity??8)+"%",1)]),h(e(L),{value:e(a).panelConfig.glassOpacity,"onUpdate:value":l[0]||(l[0]=o=>e(a).panelConfig.glassOpacity=o),min:0,max:95,step:1},null,8,["value"])]),n("div",vn,[n("div",fn,[n("span",null,f(i.$t("apps.baseSettings.glassBlur")),1),n("span",gn,f(e(a).panelConfig.glassBlur??0)+"px",1)]),h(e(L),{value:e(a).panelConfig.glassBlur,"onUpdate:value":l[1]||(l[1]=o=>e(a).panelConfig.glassBlur=o),min:0,max:32,step:1},null,8,["value"])])]),n("div",mn,[n("div",bn,[n("span",null,f(i.$t("apps.baseSettings.groupTrayShow")),1),h(e(K),{value:e(a).panelConfig.groupTrayShow,"onUpdate:value":l[2]||(l[2]=o=>e(a).panelConfig.groupTrayShow=o)},null,8,["value"])]),n("div",wn,[n("span",null,f(i.$t("apps.baseSettings.webpageDoubleColumn")),1),h(e(K),{value:e(_),"onUpdate:value":l[3]||(l[3]=o=>ct(_)?_.value=o:null)},null,8,["value"])])])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[n("div",xn,f(i.$t("apps.baseSettings.wallpaper")),1),h(e(Ua),{action:"/api/file/uploadImg?fileType=wallpaper","show-file-list":!1,name:"imgfile",headers:{token:e(c).token},"directory-dnd":!0,onFinish:I},{default:U(()=>[h(e(Da),{style:{width:"100%",padding:"6px","border-radius":"14px"}},{default:U(()=>[n("div",{class:"h-[168px] w-full flex justify-center items-center cursor-pointer rounded-[12px] overflow-hidden",style:ut({background:`url(${e(a).panelConfig.backgroundImageSrc}) center / cover no-repeat`})},[n("div",Cn,f(i.$t("apps.baseSettings.uploadOrDragText")),1)],4)]),_:1})]),_:1},8,["headers"]),n("div",yn,[n("div",Sn,[n("span",null,f(i.$t("apps.baseSettings.customImageAddress")),1),h(e(K),{value:m.value,"onUpdate:value":l[4]||(l[4]=o=>m.value=o),size:"small"},null,8,["value"])]),h(e(be),{size:"small",secondary:"",type:"info",onClick:E},{default:U(()=>[Se(" 选择已上传壁纸（"+f(e(y))+"） ",1)]),_:1})]),m.value?(Q(),te("div",_n,[h(e(ke),{value:e(a).panelConfig.backgroundImageSrc,"onUpdate:value":l[5]||(l[5]=o=>e(a).panelConfig.backgroundImageSrc=o),type:"text",size:"small",clearable:""},null,8,["value"])])):_e("",!0),n("div",kn,[n("div",Pn,[n("div",zn,[n("span",null,f(i.$t("apps.baseSettings.vague")),1),n("span",$n,f(e(a).panelConfig.backgroundBlur??0)+"px",1)]),h(e(L),{value:e(a).panelConfig.backgroundBlur,"onUpdate:value":l[6]||(l[6]=o=>e(a).panelConfig.backgroundBlur=o),step:1,max:24},null,8,["value"])]),n("div",Rn,[n("div",Tn,[n("span",null,f(i.$t("apps.baseSettings.mask")),1),n("span",Nn,f(Math.round((e(a).panelConfig.backgroundMaskNumber??0)*100))+"%",1)]),h(e(L),{value:e(a).panelConfig.backgroundMaskNumber,"onUpdate:value":l[7]||(l[7]=o=>e(a).panelConfig.backgroundMaskNumber=o),step:.05,max:.9},null,8,["value","step","max"])])]),h(e(ya),{show:u.value,"onUpdate:show":l[8]||(l[8]=o=>u.value=o),style:{"max-width":"860px",width:"92vw"},size:"small",title:"选择已上传壁纸"},{default:U(()=>[n("div",Bn,[n("div",In,[h(e(Ba),{size:"small"},{default:U(()=>[h(e(be),{loading:P.value,onClick:B},{default:U(()=>[Se(" 刷新 ")]),_:1},8,["loading"])]),_:1})]),xt(h(e(Sa),{size:"small"},null,512),[[Ct,P.value]]),!P.value&&b.value.length===0?(Q(),te("div",Un," 暂无已上传壁纸 ")):(Q(),pt(e(_a),{key:1,cols:"2 500:3 800:4","x-gap":10,"y-gap":10},{default:U(()=>[(Q(!0),te(rt,null,dt(b.value,(o,ne)=>(Q(),pt(e(ka),{key:`wall-pick-${ne}`},{default:U(()=>[n("div",{class:"wall-pick-card",onClick:he=>R(o.src)},[n("div",{class:"wall-pick-thumb",style:ut({background:`url(${o.src}) center / cover no-repeat`})},null,4),n("div",Vn,f(N(o.fileName)),1)],8,Dn)]),_:2},1024))),128))]),_:1}))])]),_:1},8,["show"])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[n("div",Fn,f(i.$t("common.icon"))+" & 首页模块 ",1),n("div",Mn,[n("div",null,[n("div",En,f(i.$t("apps.baseSettings.iconShape")),1),h(e(qe),{value:e(a).panelConfig.iconShape,"onUpdate:value":l[9]||(l[9]=o=>e(a).panelConfig.iconShape=o),options:e(S),size:"small"},null,8,["value","options"])]),n("div",null,[n("div",On,f(i.$t("common.style")),1),h(e(qe),{value:e(a).panelConfig.iconStyle,"onUpdate:value":l[10]||(l[10]=o=>e(a).panelConfig.iconStyle=o),options:Z,size:"small"},null,8,["value"])]),n("div",null,[n("div",An,f(i.$t("common.textColor")),1),h(e(Va),{value:e(a).panelConfig.iconTextColor,"onUpdate:value":l[11]||(l[11]=o=>e(a).panelConfig.iconTextColor=o),"show-alpha":!1,size:"small",modes:["hex"],swatches:["#ffffff","#e2e8f0","#000000","#38bdf8","#a7f3d0"]},null,8,["value"])]),n("div",null,[jn,h(e(ke),{value:e(a).panelConfig.logoText,"onUpdate:value":l[12]||(l[12]=o=>e(a).panelConfig.logoText=o),size:"small",type:"text","show-count":"",maxlength:20,placeholder:"Navio"},null,8,["value"])]),n("div",Hn,[e(a).panelConfig.iconStyle===e(Fe).info?(Q(),te("div",Ln,[n("span",null,f(i.$t("apps.baseSettings.hideDescription")),1),h(e(K),{value:e(a).panelConfig.iconTextInfoHideDescription,"onUpdate:value":l[13]||(l[13]=o=>e(a).panelConfig.iconTextInfoHideDescription=o),size:"small"},null,8,["value"])])):_e("",!0),e(a).panelConfig.iconStyle===e(Fe).icon?(Q(),te("div",Gn,[n("span",null,f(i.$t("apps.baseSettings.hideTitle")),1),h(e(K),{value:e(a).panelConfig.iconTextIconHideTitle,"onUpdate:value":l[14]||(l[14]=o=>e(a).panelConfig.iconTextIconHideTitle=o),size:"small"},null,8,["value"])])):_e("",!0)])]),n("div",Wn,[n("div",Kn,[n("span",null,f(i.$t("apps.baseSettings.collapseSecondaryGroups")),1),h(e(K),{value:e(a).panelConfig.collapseSecondaryGroups,"onUpdate:value":l[15]||(l[15]=o=>e(a).panelConfig.collapseSecondaryGroups=o),size:"small"},null,8,["value"])]),e(a).panelConfig.collapseSecondaryGroups!==!1?(Q(),te("div",Xn,[n("div",qn,f(i.$t("apps.baseSettings.primaryGroupNames")),1),h(e(ke),{value:e(x),"onUpdate:value":l[16]||(l[16]=o=>ct(x)?x.value=o:null),size:"small",type:"text",placeholder:"AI渠道, PT, 其他工具"},null,8,["value"])])):_e("",!0),n("div",Yn,[n("div",Qn,[n("span",null,f(i.$t("apps.baseSettings.groupPreviewLimit")),1),n("span",Jn,f((e(a).panelConfig.groupPreviewLimit??12)===0?"全部展开":`${e(a).panelConfig.groupPreviewLimit??12} 项`),1)]),h(e(L),{value:e(a).panelConfig.groupPreviewLimit,"onUpdate:value":l[17]||(l[17]=o=>e(a).panelConfig.groupPreviewLimit=o),min:0,max:36,step:2},null,8,["value"])])]),n("div",Zn,[n("div",eo,[to,h(e(K),{value:e(a).panelConfig.topHeaderShow,"onUpdate:value":l[18]||(l[18]=o=>e(a).panelConfig.topHeaderShow=o),size:"small"},null,8,["value"])]),n("div",ao,[n("span",null,f(i.$t("apps.baseSettings.clockSecondShow")),1),h(e(K),{value:e(a).panelConfig.clockShowSecond,"onUpdate:value":l[19]||(l[19]=o=>e(a).panelConfig.clockShowSecond=o),size:"small"},null,8,["value"])]),n("div",no,[n("span",null,f(i.$t("apps.baseSettings.searchBar")),1),h(e(K),{value:e(a).panelConfig.searchBoxShow,"onUpdate:value":l[20]||(l[20]=o=>e(a).panelConfig.searchBoxShow=o),size:"small"},null,8,["value"])]),e(a).panelConfig.searchBoxShow?(Q(),te("div",oo,[n("span",null,f(i.$t("apps.baseSettings.searchBarSearchItem")),1),h(e(K),{value:e(a).panelConfig.searchBoxSearchIcon,"onUpdate:value":l[21]||(l[21]=o=>e(a).panelConfig.searchBoxSearchIcon=o),size:"small"},null,8,["value"])])):_e("",!0),n("div",lo,[so,h(e(K),{value:e(a).panelConfig.leftCatalogShow,"onUpdate:value":l[22]||(l[22]=o=>e(a).panelConfig.leftCatalogShow=o),size:"small"},null,8,["value"])]),n("div",io,[n("span",null,f(i.$t("apps.baseSettings.netModeChangeButtonShow")),1),h(e(K),{value:e(a).panelConfig.netModeChangeButtonShow,"onUpdate:value":l[23]||(l[23]=o=>e(a).panelConfig.netModeChangeButtonShow=o),size:"small"},null,8,["value"])]),n("div",ro,[co,h(e(K),{value:e(a).panelConfig.rightScrollBarShow,"onUpdate:value":l[24]||(l[24]=o=>e(a).panelConfig.rightScrollBarShow=o),size:"small"},null,8,["value"])])])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[h(e(ja),null,{default:U(()=>[h(e(Ga),{title:i.$t("apps.baseSettings.advancedLayout"),name:"advanced"},{default:U(()=>[n("div",uo,[n("div",po,[n("span",ho,f(i.$t("apps.baseSettings.maxWidth")),1),h(e(Fa),{style:{width:"180px"}},{default:U(()=>[h(e(ke),{value:e(a).panelConfig.maxWidth,"onUpdate:value":l[25]||(l[25]=o=>e(a).panelConfig.maxWidth=o),size:"small",type:"number",maxlength:10,placeholder:"1200"},null,8,["value"]),h(e(qe),{value:e(a).panelConfig.maxWidthUnit,"onUpdate:value":l[26]||(l[26]=o=>e(a).panelConfig.maxWidthUnit=o),style:{width:"72px"},options:H,size:"small"},null,8,["value"])]),_:1})]),n("div",vo,[n("div",fo,[n("div",go,[n("span",null,f(i.$t("apps.baseSettings.leftRightMargin")),1),n("span",mo,f(e(a).panelConfig.marginX??5)+"px",1)]),h(e(L),{value:e(a).panelConfig.marginX,"onUpdate:value":l[27]||(l[27]=o=>e(a).panelConfig.marginX=o),step:1,max:100},null,8,["value"])]),n("div",bo,[n("div",wo,[n("span",null,f(i.$t("apps.baseSettings.topMargin"))+" (%)",1),n("span",xo,f(e(a).panelConfig.marginTop??10)+"%",1)]),h(e(L),{value:e(a).panelConfig.marginTop,"onUpdate:value":l[28]||(l[28]=o=>e(a).panelConfig.marginTop=o),step:1,max:50},null,8,["value"])]),n("div",Co,[n("div",yo,[n("span",null,f(i.$t("apps.baseSettings.bottomMargin"))+" (%)",1),n("span",So,f(e(a).panelConfig.marginBottom??10)+"%",1)]),h(e(L),{value:e(a).panelConfig.marginBottom,"onUpdate:value":l[29]||(l[29]=o=>e(a).panelConfig.marginBottom=o),step:1,max:50},null,8,["value"])]),n("div",_o,[n("div",ko,[Po,n("span",zo,f(e(a).panelConfig.paddingTop??0)+"px",1)]),h(e(L),{value:e(a).panelConfig.paddingTop,"onUpdate:value":l[30]||(l[30]=o=>e(a).panelConfig.paddingTop=o),step:2,max:200},null,8,["value"])]),n("div",$o,[n("div",Ro,[To,n("span",No,f(e(a).panelConfig.paddingBottom??0)+"px",1)]),h(e(L),{value:e(a).panelConfig.paddingBottom,"onUpdate:value":l[31]||(l[31]=o=>e(a).panelConfig.paddingBottom=o),step:2,max:200},null,8,["value"])]),n("div",Bo,[n("div",Io,[Uo,n("span",Do,f(e(a).panelConfig.searchToBelowGapPx??26)+"px",1)]),h(e(L),{value:e(a).panelConfig.searchToBelowGapPx,"onUpdate:value":l[32]||(l[32]=o=>e(a).panelConfig.searchToBelowGapPx=o),step:1,max:100},null,8,["value"])]),n("div",Vo,[n("div",Fo,[Mo,n("span",Eo,f(e(a).panelConfig.tabsToFirstGroupGapPx??28)+"px",1)]),h(e(L),{value:e(a).panelConfig.tabsToFirstGroupGapPx,"onUpdate:value":l[33]||(l[33]=o=>e(a).panelConfig.tabsToFirstGroupGapPx=o),step:1,max:120},null,8,["value"])]),n("div",Oo,[n("div",Ao,[jo,n("span",Ho,f(e(a).panelConfig.groupToGroupGapPx??24)+"px",1)]),h(e(L),{value:e(a).panelConfig.groupToGroupGapPx,"onUpdate:value":l[34]||(l[34]=o=>e(a).panelConfig.groupToGroupGapPx=o),step:1,max:120},null,8,["value"])]),n("div",Lo,[n("div",Go,[Wo,n("span",Ko,f(e(a).panelConfig.webpageListGapPx??8)+"px",1)]),h(e(L),{value:e(a).panelConfig.webpageListGapPx,"onUpdate:value":l[35]||(l[35]=o=>e(a).panelConfig.webpageListGapPx=o),step:1,max:30},null,8,["value"])])]),n("div",null,[n("div",Xo,f(i.$t("apps.baseSettings.customFooter")),1),h(e(ke),{value:e(a).panelConfig.footerHtml,"onUpdate:value":l[36]||(l[36]=o=>e(a).panelConfig.footerHtml=o),type:"textarea",autosize:{minRows:2,maxRows:4},clearable:""},null,8,["value"])])])]),_:1},8,["title"])]),_:1})]),_:1}),n("div",qo,[h(e(qa),{onPositiveClick:V},{trigger:U(()=>[h(e(be),{size:"small",secondary:"",type:"error"},{default:U(()=>[Se(f(i.$t("common.reset")),1)]),_:1})]),default:U(()=>[Se(" "+f(i.$t("apps.baseSettings.resetWarnText")),1)]),_:1}),h(e(be),{size:"small",type:"primary",onClick:G},{default:U(()=>[Se(f(i.$t("common.save")),1)]),_:1})])]))}});const ol=Ma(Yo,[["__scopeId","data-v-2a938c81"]]);export{ol as default};
