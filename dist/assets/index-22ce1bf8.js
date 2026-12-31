import{f as oe,g as p,k as v,H as $,m as w,l as K,aE as Kt,u as be,r as V,t as R,v as de,cL as Xt,a3 as mt,ac as bt,y as ze,p as wt,a8 as X,cM as qt,I as $e,a5 as xt,b5 as Ct,aD as Yt,ad as Qt,ab as Jt,E as yt,aC as Zt,bG as at,P as St,cN as ea,C as Ye,a9 as me,D as re,aw as ta,bM as aa,cO as na,ap as oa,cH as la,cP as sa,G as nt,q as ia,s as ra,cQ as da,a2 as _t,w as Qe,O as We,b as ca,K as ua,T as pa,e as De,c as Ve,aa as ot,ag as lt,cR as ha,x as ue,az as Ke,bv as ne,cz as Xe,ae as va,bB as fa,b4 as ga,bl as ma,ba,bb as G,bq as pe,bm as st,bd as Fe,bp as it,aH as Y,aI as te,aR as h,aN as U,aQ as o,aP as f,al as rt,b6 as dt,aL as e,be as wa,b1 as ct,cK as Me,aK as ut,aO as Se,aS as _e,aM as pt,b8 as xa,b9 as Ca}from"./index-424ec7a4.js";import{_ as ya,h as Sa,k as _a,j as ka,l as Pa}from"./index-4640b67f.js";import{u as Ze,a as ht,N as za,p as $a,b as Je,V as Ra,c as Ta,d as Ba}from"./index-d6d9c66d.js";import{N as Na}from"./ButtonGroup-ab8761dd.js";import{N as ke,a as qe}from"./FormItem-65d09eee.js";import{C as Ia,a as Ua,N as Da,k as Va,l as Fa}from"./index-153f48e2.js";import{_ as Ma}from"./_plugin-vue_export-helper-c27b6911.js";const Ea=oe({name:"ChevronLeft",render(){return p("svg",{viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg"},p("path",{d:"M10.3536 3.14645C10.5488 3.34171 10.5488 3.65829 10.3536 3.85355L6.20711 8L10.3536 12.1464C10.5488 12.3417 10.5488 12.6583 10.3536 12.8536C10.1583 13.0488 9.84171 13.0488 9.64645 12.8536L5.14645 8.35355C4.95118 8.15829 4.95118 7.84171 5.14645 7.64645L9.64645 3.14645C9.84171 2.95118 10.1583 2.95118 10.3536 3.14645Z",fill:"currentColor"}))}}),Oa=v("collapse","width: 100%;",[v("collapse-item",`
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `,[$("disabled",[w("header","cursor: not-allowed;",[w("header-main",`
 color: var(--n-title-text-color-disabled);
 `),v("collapse-item-arrow",`
 color: var(--n-arrow-color-disabled);
 `)])]),v("collapse-item","margin-left: 32px;"),K("&:first-child","margin-top: 0;"),K("&:first-child >",[w("header","padding-top: 0;")]),$("left-arrow-placement",[w("header",[v("collapse-item-arrow","margin-right: 4px;")])]),$("right-arrow-placement",[w("header",[v("collapse-item-arrow","margin-left: 4px;")])]),w("content-wrapper",[w("content-inner","padding-top: 16px;"),Kt({duration:"0.15s"})]),$("active",[w("header",[$("active",[v("collapse-item-arrow","transform: rotate(90deg);")])])]),K("&:not(:first-child)","border-top: 1px solid var(--n-divider-color);"),w("header",`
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
 `)])])]),Aa=Object.assign(Object.assign({},de.props),{defaultExpandedNames:{type:[Array,String],default:null},expandedNames:[Array,String],arrowPlacement:{type:String,default:"left"},accordion:{type:Boolean,default:!1},displayDirective:{type:String,default:"if"},onItemHeaderClick:[Function,Array],"onUpdate:expandedNames":[Function,Array],onUpdateExpandedNames:[Function,Array],onExpandedNamesChange:{type:[Function,Array],validator:()=>!0,default:void 0}}),kt=wt("n-collapse"),Ha=oe({name:"Collapse",props:Aa,setup(t,{slots:c}){const{mergedClsPrefixRef:a,inlineThemeDisabled:g,mergedRtlRef:m}=be(t),u=V(t.defaultExpandedNames),P=R(()=>t.expandedNames),b=Ze(P,u),y=de("Collapse","-collapse",Oa,Xt,t,a);function k(M){const{"onUpdate:expandedNames":B,onUpdateExpandedNames:z,onExpandedNamesChange:j}=t;z&&X(z,M),B&&X(B,M),j&&X(j,M),u.value=M}function _(M){const{onItemHeaderClick:B}=t;B&&X(B,M)}function S(M,B,z){const{accordion:j}=t,{value:Z}=b;if(j)M?(k([B]),_({name:B,expanded:!0,event:z})):(k([]),_({name:B,expanded:!1,event:z}));else if(!Array.isArray(Z))k([B]),_({name:B,expanded:!0,event:z});else{const A=Z.slice(),I=A.findIndex(Q=>B===Q);~I?(A.splice(I,1),k(A),_({name:B,expanded:!1,event:z})):(A.push(B),k(A),_({name:B,expanded:!0,event:z}))}}mt(kt,{props:t,mergedClsPrefixRef:a,expandedNamesRef:b,slots:c,toggleItem:S});const x=bt("Collapse",m,a),D=R(()=>{const{common:{cubicBezierEaseInOut:M},self:{titleFontWeight:B,dividerColor:z,titlePadding:j,titleTextColor:Z,titleTextColorDisabled:A,textColor:I,arrowColor:Q,fontSize:r,titleFontSize:n,arrowColorDisabled:l,itemMargin:L}}=y.value;return{"--n-font-size":r,"--n-bezier":M,"--n-text-color":I,"--n-divider-color":z,"--n-title-padding":j,"--n-title-font-size":n,"--n-title-text-color":Z,"--n-title-text-color-disabled":A,"--n-title-font-weight":B,"--n-arrow-color":Q,"--n-arrow-color-disabled":l,"--n-item-margin":L}}),N=g?ze("collapse",void 0,D,t):void 0;return{rtlEnabled:x,mergedTheme:y,mergedClsPrefix:a,cssVars:g?void 0:D,themeClass:N==null?void 0:N.themeClass,onRender:N==null?void 0:N.onRender}},render(){var t;return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${this.mergedClsPrefix}-collapse`,this.rtlEnabled&&`${this.mergedClsPrefix}-collapse--rtl`,this.themeClass],style:this.cssVars},this.$slots)}}),ja=oe({name:"CollapseItemContent",props:{displayDirective:{type:String,required:!0},show:Boolean,clsPrefix:{type:String,required:!0}},setup(t){return{onceTrue:qt($e(t,"show"))}},render(){return p(Yt,null,{default:()=>{const{show:t,displayDirective:c,onceTrue:a,clsPrefix:g}=this,m=c==="show"&&a,u=p("div",{class:`${g}-collapse-item__content-wrapper`},p("div",{class:`${g}-collapse-item__content-inner`},this.$slots));return m?xt(u,[[Ct,t]]):t?u:null}})}}),La={title:String,name:[String,Number],disabled:Boolean,displayDirective:String},Ga=oe({name:"CollapseItem",props:La,setup(t){const{mergedRtlRef:c}=be(t),a=Qt(),g=Jt(()=>{var S;return(S=t.name)!==null&&S!==void 0?S:a}),m=yt(kt);m||Zt("collapse-item","`n-collapse-item` must be placed inside `n-collapse`.");const{expandedNamesRef:u,props:P,mergedClsPrefixRef:b,slots:y}=m,k=R(()=>{const{value:S}=u;if(Array.isArray(S)){const{value:x}=g;return!~S.findIndex(D=>D===x)}else if(S){const{value:x}=g;return x!==S}return!0});return{rtlEnabled:bt("Collapse",c,b),collapseSlots:y,randomName:a,mergedClsPrefix:b,collapsed:k,mergedDisplayDirective:R(()=>{const{displayDirective:S}=t;return S||P.displayDirective}),arrowPlacement:R(()=>P.arrowPlacement),handleClick(S){m&&!t.disabled&&m.toggleItem(k.value,g.value,S)}}},render(){const{collapseSlots:t,$slots:c,arrowPlacement:a,collapsed:g,mergedDisplayDirective:m,mergedClsPrefix:u,disabled:P}=this,b=at(c.header,{collapsed:g},()=>[this.title]),y=c["header-extra"]||t["header-extra"],k=c.arrow||t.arrow;return p("div",{class:[`${u}-collapse-item`,`${u}-collapse-item--${a}-arrow-placement`,P&&`${u}-collapse-item--disabled`,!g&&`${u}-collapse-item--active`]},p("div",{class:[`${u}-collapse-item__header`,!g&&`${u}-collapse-item__header--active`]},p("div",{class:`${u}-collapse-item__header-main`,onClick:this.handleClick},a==="right"&&b,p("div",{class:`${u}-collapse-item-arrow`,key:this.rtlEnabled?0:1},at(k,{collapsed:g},()=>{var _;return[p(St,{clsPrefix:u},{default:(_=t.expandIcon)!==null&&_!==void 0?_:()=>this.rtlEnabled?p(Ea,null):p(Ia,null)})]})),a==="left"&&b),ea(y,{collapsed:g},_=>p("div",{class:`${u}-collapse-item__header-extra`,onClick:this.handleClick},_))),p(ja,{clsPrefix:u,displayDirective:m,show:!g},c))}}),Pt=wt("n-popconfirm"),zt={positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},onPositiveClick:{type:Function,required:!0},onNegativeClick:{type:Function,required:!0}},vt=aa(zt),Wa=oe({name:"NPopconfirmPanel",props:zt,setup(t){const{localeRef:c}=ht("Popconfirm"),{inlineThemeDisabled:a}=be(),{mergedClsPrefixRef:g,mergedThemeRef:m,props:u}=yt(Pt),P=R(()=>{const{common:{cubicBezierEaseInOut:y},self:{fontSize:k,iconSize:_,iconColor:S}}=m.value;return{"--n-bezier":y,"--n-font-size":k,"--n-icon-size":_,"--n-icon-color":S}}),b=a?ze("popconfirm-panel",void 0,P,u):void 0;return Object.assign(Object.assign({},ht("Popconfirm")),{mergedClsPrefix:g,cssVars:a?void 0:P,localizedPositiveText:R(()=>t.positiveText||c.value.positiveText),localizedNegativeText:R(()=>t.negativeText||c.value.negativeText),positiveButtonProps:$e(u,"positiveButtonProps"),negativeButtonProps:$e(u,"negativeButtonProps"),handlePositiveClick(y){t.onPositiveClick(y)},handleNegativeClick(y){t.onNegativeClick(y)},themeClass:b==null?void 0:b.themeClass,onRender:b==null?void 0:b.onRender})},render(){var t;const{mergedClsPrefix:c,showIcon:a,$slots:g}=this,m=Ye(g.action,()=>this.negativeText===null&&this.positiveText===null?[]:[this.negativeText!==null&&p(me,Object.assign({size:"small",onClick:this.handleNegativeClick},this.negativeButtonProps),{default:()=>this.localizedNegativeText}),this.positiveText!==null&&p(me,Object.assign({size:"small",type:"primary",onClick:this.handlePositiveClick},this.positiveButtonProps),{default:()=>this.localizedPositiveText})]);return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${c}-popconfirm__panel`,this.themeClass],style:this.cssVars},re(g.default,u=>a||u?p("div",{class:`${c}-popconfirm__body`},a?p("div",{class:`${c}-popconfirm__icon`},Ye(g.icon,()=>[p(St,{clsPrefix:c},{default:()=>p(ta,null)})])):null,u):null),m?p("div",{class:[`${c}-popconfirm__action`]},m):null)}}),Ka=v("popconfirm",[w("body",`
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
 `,[K("&:not(:first-child)","margin-top: 8px"),v("button",[K("&:not(:last-child)","margin-right: 8px;")])])]),Xa=Object.assign(Object.assign(Object.assign({},de.props),$a),{positiveText:String,negativeText:String,showIcon:{type:Boolean,default:!0},trigger:{type:String,default:"click"},positiveButtonProps:Object,negativeButtonProps:Object,onPositiveClick:Function,onNegativeClick:Function}),qa=oe({name:"Popconfirm",props:Xa,__popover__:!0,setup(t){const{mergedClsPrefixRef:c}=be(),a=de("Popconfirm","-popconfirm",Ka,na,t,c),g=V(null);function m(b){var y;if(!(!((y=g.value)===null||y===void 0)&&y.getMergedShow()))return;const{onPositiveClick:k,"onUpdate:show":_}=t;Promise.resolve(k?k(b):!0).then(S=>{var x;S!==!1&&((x=g.value)===null||x===void 0||x.setShow(!1),_&&X(_,!1))})}function u(b){var y;if(!(!((y=g.value)===null||y===void 0)&&y.getMergedShow()))return;const{onNegativeClick:k,"onUpdate:show":_}=t;Promise.resolve(k?k(b):!0).then(S=>{var x;S!==!1&&((x=g.value)===null||x===void 0||x.setShow(!1),_&&X(_,!1))})}return mt(Pt,{mergedThemeRef:a,mergedClsPrefixRef:c,props:t}),{setShow(b){var y;(y=g.value)===null||y===void 0||y.setShow(b)},syncPosition(){var b;(b=g.value)===null||b===void 0||b.syncPosition()},mergedTheme:a,popoverInstRef:g,handlePositiveClick:m,handleNegativeClick:u}},render(){const{$slots:t,$props:c,mergedTheme:a}=this;return p(za,la(c,vt,{theme:a.peers.Popover,themeOverrides:a.peerOverrides.Popover,internalExtraClass:["popconfirm"],ref:"popoverInstRef"}),{trigger:t.activator||t.trigger,default:()=>{const g=oa(c,vt);return p(Wa,Object.assign(Object.assign({},g),{onPositiveClick:this.handlePositiveClick,onNegativeClick:this.handleNegativeClick}),t)}})}});function ft(t){return window.TouchEvent&&t instanceof window.TouchEvent}function gt(){const t=new Map,c=a=>g=>{t.set(a,g)};return sa(()=>{t.clear()}),[t,c]}const Ya=K([v("slider",`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[$("reverse",[v("slider-handles",[v("slider-handle-wrapper",`
 transform: translate(50%, -50%);
 `)]),v("slider-dots",[v("slider-dot",`
 transform: translateX(50%, -50%);
 `)]),$("vertical",[v("slider-handles",[v("slider-handle-wrapper",`
 transform: translate(-50%, -50%);
 `)]),v("slider-marks",[v("slider-mark",`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),v("slider-dots",[v("slider-dot",`
 transform: translateX(-50%) translateY(0);
 `)])])]),$("vertical",`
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
 `)]),$("with-mark",`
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
 `)])]),$("disabled",`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[v("slider-handle",`
 cursor: not-allowed;
 `)]),$("with-mark",`
 width: 100%;
 margin: 8px 0 32px 0;
 `),K("&:hover",[v("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),v("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),$("active",[v("slider-rail",{backgroundColor:"var(--n-rail-color-hover)"},[w("fill",{backgroundColor:"var(--n-fill-color-hover)"})]),v("slider-handle",{boxShadow:"var(--n-handle-box-shadow-hover)"})]),v("slider-marks",`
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
 `,[K("&:hover",`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),K("&:focus",[v("slider-handle",`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[K("&:hover",`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),v("slider-dots",`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[$("transition-disabled",[v("slider-dot","transition: none;")]),v("slider-dot",`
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
 `,[$("active","border: var(--n-dot-border-active);")])])]),v("slider-handle-indicator",`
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
 `,[$("top",`
 margin-bottom: 12px;
 `),$("right",`
 margin-left: 12px;
 `),$("bottom",`
 margin-top: 12px;
 `),$("left",`
 margin-right: 12px;
 `),nt()]),ia(v("slider",[v("slider-dot","background-color: var(--n-dot-color-modal);")])),ra(v("slider",[v("slider-dot","background-color: var(--n-dot-color-popover);")]))]),Qa=0,Ja=Object.assign(Object.assign({},de.props),{to:Je.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]}),H=oe({name:"Slider",props:Ja,setup(t){const{mergedClsPrefixRef:c,namespaceRef:a,inlineThemeDisabled:g}=be(t),m=de("Slider","-slider",Ya,da,t,c),u=V(null),[P,b]=gt(),[y,k]=gt(),_=V(new Set),S=_t(t),{mergedDisabledRef:x}=S,D=R(()=>{const{step:s}=t;if(Number(s)<=0||s==="mark")return 0;const i=s.toString();let d=0;return i.includes(".")&&(d=i.length-i.indexOf(".")-1),d}),N=V(t.defaultValue),M=$e(t,"value"),B=Ze(M,N),z=R(()=>{const{value:s}=B;return(t.range?s:[s]).map(le)}),j=R(()=>z.value.length>2),Z=R(()=>t.placement===void 0?t.vertical?"right":"top":t.placement),A=R(()=>{const{marks:s}=t;return s?Object.keys(s).map(parseFloat):null}),I=V(-1),Q=V(-1),r=V(-1),n=V(!1),l=V(!1),L=R(()=>{const{vertical:s,reverse:i}=t;return s?i?"top":"bottom":i?"right":"left"}),ce=R(()=>{if(j.value)return;const s=z.value,i=he(t.range?Math.min(...s):t.min),d=he(t.range?Math.max(...s):s[0]),{value:C}=L;return t.vertical?{[C]:`${i}%`,height:`${d-i}%`}:{[C]:`${i}%`,width:`${d-i}%`}}),we=R(()=>{const s=[],{marks:i}=t;if(i){const d=z.value.slice();d.sort((E,O)=>E-O);const{value:C}=L,{value:T}=j,{range:F}=t,ee=T?()=>!1:E=>F?E>=d[0]&&E<=d[d.length-1]:E<=d[0];for(const E of Object.keys(i)){const O=Number(E);s.push({active:ee(O),label:i[E],style:{[C]:`${he(O)}%`}})}}return s});function xe(s,i){const d=he(s),{value:C}=L;return{[C]:`${d}%`,zIndex:i===I.value?1:0}}function Re(s){return t.showTooltip||r.value===s||I.value===s&&n.value}function Ee(s){return n.value?!(I.value===s&&Q.value===s):!0}function Oe(s){var i;~s&&(I.value=s,(i=P.get(s))===null||i===void 0||i.focus())}function Ae(){y.forEach((s,i)=>{Re(i)&&s.syncPosition()})}function J(s){const{"onUpdate:value":i,onUpdateValue:d}=t,{nTriggerFormInput:C,nTriggerFormChange:T}=S;d&&X(d,s),i&&X(i,s),N.value=s,C(),T()}function Te(s){const{range:i}=t;if(i){if(Array.isArray(s)){const{value:d}=z;s.join()!==d.join()&&J(s)}}else Array.isArray(s)||z.value[0]!==s&&J(s)}function Ce(s,i){if(t.range){const d=z.value.slice();d.splice(i,1,s),Te(d)}else Te(s)}function q(s,i,d){const C=d!==void 0;d||(d=s-i>0?1:-1);const T=A.value||[],{step:F}=t;if(F==="mark"){const O=se(s,T.concat(i),C?d:void 0);return O?O.value:i}if(F<=0)return i;const{value:ee}=D;let E;if(C){const O=Number((i/F).toFixed(ee)),ie=Math.floor(O),Le=O>ie?ie:ie-1,Ge=O<ie?ie:ie+1;E=se(i,[Number((Le*F).toFixed(ee)),Number((Ge*F).toFixed(ee)),...T],d)}else{const O=je(s);E=se(s,[...T,O])}return E?le(E.value):i}function le(s){return Math.min(t.max,Math.max(t.min,s))}function he(s){const{max:i,min:d}=t;return(s-d)/(i-d)*100}function He(s){const{max:i,min:d}=t;return d+(i-d)*s}function je(s){const{step:i,min:d}=t;if(Number(i)<=0||i==="mark")return s;const C=Math.round((s-d)/i)*i+d;return Number(C.toFixed(D.value))}function se(s,i=A.value,d){if(!(i!=null&&i.length))return null;let C=null,T=-1;for(;++T<i.length;){const F=i[T]-s,ee=Math.abs(F);(d===void 0||F*d>0)&&(C===null||ee<C.distance)&&(C={index:T,distance:ee,value:i[T]})}return C}function ve(s){const i=u.value;if(!i)return;const d=ft(s)?s.touches[0]:s,C=i.getBoundingClientRect();let T;return t.vertical?T=(C.bottom-d.clientY)/C.height:T=(d.clientX-C.left)/C.width,t.reverse&&(T=1-T),He(T)}function ye(s){if(x.value||!t.keyboard)return;const{vertical:i,reverse:d}=t;switch(s.key){case"ArrowUp":s.preventDefault(),Be(i&&d?-1:1);break;case"ArrowRight":s.preventDefault(),Be(!i&&d?-1:1);break;case"ArrowDown":s.preventDefault(),Be(i&&d?1:-1);break;case"ArrowLeft":s.preventDefault(),Be(!i&&d?1:-1);break}}function Be(s){const i=I.value;if(i===-1)return;const{step:d}=t,C=z.value[i],T=Number(d)<=0||d==="mark"?C:C+d*s;Ce(q(T,C,s>0?1:-1),i)}function $t(s){var i,d;if(x.value||!ft(s)&&s.button!==Qa)return;const C=ve(s);if(C===void 0)return;const T=z.value.slice(),F=t.range?(d=(i=se(C,T))===null||i===void 0?void 0:i.index)!==null&&d!==void 0?d:-1:0;F!==-1&&(s.preventDefault(),Oe(F),Rt(),Ce(q(C,z.value[F]),F))}function Rt(){n.value||(n.value=!0,t.onDragstart&&X(t.onDragstart),De("touchend",document,Ue),De("mouseup",document,Ue),De("touchmove",document,Ie),De("mousemove",document,Ie))}function Ne(){n.value&&(n.value=!1,t.onDragend&&X(t.onDragend),Ve("touchend",document,Ue),Ve("mouseup",document,Ue),Ve("touchmove",document,Ie),Ve("mousemove",document,Ie))}function Ie(s){const{value:i}=I;if(!n.value||i===-1){Ne();return}const d=ve(s);d!==void 0&&Ce(q(d,z.value[i]),i)}function Ue(){Ne()}function Tt(s){I.value=s,x.value||(r.value=s)}function Bt(s){I.value===s&&(I.value=-1,Ne()),r.value===s&&(r.value=-1)}function Nt(s){r.value=s}function It(s){r.value===s&&(r.value=-1)}Qe(I,(s,i)=>void We(()=>Q.value=i)),Qe(B,()=>{if(t.marks){if(l.value)return;l.value=!0,We(()=>{l.value=!1})}We(Ae)}),ca(()=>{Ne()});const et=R(()=>{const{self:{markFontSize:s,railColor:i,railColorHover:d,fillColor:C,fillColorHover:T,handleColor:F,opacityDisabled:ee,dotColor:E,dotColorModal:O,handleBoxShadow:ie,handleBoxShadowHover:Le,handleBoxShadowActive:Ge,handleBoxShadowFocus:Ut,dotBorder:Dt,dotBoxShadow:Vt,railHeight:Ft,railWidthVertical:Mt,handleSize:Et,dotHeight:Ot,dotWidth:At,dotBorderRadius:Ht,fontSize:jt,dotBorderActive:Lt,dotColorPopover:Gt},common:{cubicBezierEaseInOut:Wt}}=m.value;return{"--n-bezier":Wt,"--n-dot-border":Dt,"--n-dot-border-active":Lt,"--n-dot-border-radius":Ht,"--n-dot-box-shadow":Vt,"--n-dot-color":E,"--n-dot-color-modal":O,"--n-dot-color-popover":Gt,"--n-dot-height":Ot,"--n-dot-width":At,"--n-fill-color":C,"--n-fill-color-hover":T,"--n-font-size":jt,"--n-handle-box-shadow":ie,"--n-handle-box-shadow-active":Ge,"--n-handle-box-shadow-focus":Ut,"--n-handle-box-shadow-hover":Le,"--n-handle-color":F,"--n-handle-size":Et,"--n-opacity-disabled":ee,"--n-rail-color":i,"--n-rail-color-hover":d,"--n-rail-height":Ft,"--n-rail-width-vertical":Mt,"--n-mark-font-size":s}}),fe=g?ze("slider",void 0,et,t):void 0,tt=R(()=>{const{self:{fontSize:s,indicatorColor:i,indicatorBoxShadow:d,indicatorTextColor:C,indicatorBorderRadius:T}}=m.value;return{"--n-font-size":s,"--n-indicator-border-radius":T,"--n-indicator-box-shadow":d,"--n-indicator-color":i,"--n-indicator-text-color":C}}),ge=g?ze("slider-indicator",void 0,tt,t):void 0;return{mergedClsPrefix:c,namespace:a,uncontrolledValue:N,mergedValue:B,mergedDisabled:x,mergedPlacement:Z,isMounted:ua(),adjustedTo:Je(t),dotTransitionDisabled:l,markInfos:we,isShowTooltip:Re,shouldKeepTooltipTransition:Ee,handleRailRef:u,setHandleRefs:b,setFollowerRefs:k,fillStyle:ce,getHandleStyle:xe,activeIndex:I,arrifiedValues:z,followerEnabledIndexSet:_,handleRailMouseDown:$t,handleHandleFocus:Tt,handleHandleBlur:Bt,handleHandleMouseEnter:Nt,handleHandleMouseLeave:It,handleRailKeyDown:ye,indicatorCssVars:g?void 0:tt,indicatorThemeClass:ge==null?void 0:ge.themeClass,indicatorOnRender:ge==null?void 0:ge.onRender,cssVars:g?void 0:et,themeClass:fe==null?void 0:fe.themeClass,onRender:fe==null?void 0:fe.onRender}},render(){var t;const{mergedClsPrefix:c,themeClass:a,formatTooltip:g}=this;return(t=this.onRender)===null||t===void 0||t.call(this),p("div",{class:[`${c}-slider`,a,{[`${c}-slider--disabled`]:this.mergedDisabled,[`${c}-slider--active`]:this.activeIndex!==-1,[`${c}-slider--with-mark`]:this.marks,[`${c}-slider--vertical`]:this.vertical,[`${c}-slider--reverse`]:this.reverse}],style:this.cssVars,onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},p("div",{class:`${c}-slider-rail`},p("div",{class:`${c}-slider-rail__fill`,style:this.fillStyle}),this.marks?p("div",{class:[`${c}-slider-dots`,this.dotTransitionDisabled&&`${c}-slider-dots--transition-disabled`]},this.markInfos.map(m=>p("div",{key:m.label,class:[`${c}-slider-dot`,{[`${c}-slider-dot--active`]:m.active}],style:m.style}))):null,p("div",{ref:"handleRailRef",class:`${c}-slider-handles`},this.arrifiedValues.map((m,u)=>{const P=this.isShowTooltip(u);return p(Ra,null,{default:()=>[p(Ta,null,{default:()=>p("div",{ref:this.setHandleRefs(u),class:`${c}-slider-handle-wrapper`,tabindex:this.mergedDisabled?-1:0,style:this.getHandleStyle(m,u),onFocus:()=>{this.handleHandleFocus(u)},onBlur:()=>{this.handleHandleBlur(u)},onMouseenter:()=>{this.handleHandleMouseEnter(u)},onMouseleave:()=>{this.handleHandleMouseLeave(u)}},Ye(this.$slots.thumb,()=>[p("div",{class:`${c}-slider-handle`})]))}),this.tooltip&&p(Ba,{ref:this.setFollowerRefs(u),show:P,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(u),teleportDisabled:this.adjustedTo===Je.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>p(pa,{name:"fade-in-scale-up-transition",appear:this.isMounted,css:this.shouldKeepTooltipTransition(u),onEnter:()=>{this.followerEnabledIndexSet.add(u)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(u)}},{default:()=>{var b;return P?((b=this.indicatorOnRender)===null||b===void 0||b.call(this),p("div",{class:[`${c}-slider-handle-indicator`,this.indicatorThemeClass,`${c}-slider-handle-indicator--${this.mergedPlacement}`],style:this.indicatorCssVars},typeof g=="function"?g(m):m)):null}})})]})})),this.marks?p("div",{class:`${c}-slider-marks`},this.markInfos.map(m=>p("div",{key:m.label,class:`${c}-slider-mark`,style:m.style},m.label))):null))}}),Za=v("switch",`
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
 `),K("&:focus",[w("rail",`
 box-shadow: var(--n-box-shadow-focus);
 `)]),$("round",[w("rail","border-radius: calc(var(--n-rail-height) / 2);",[w("button","border-radius: calc(var(--n-button-height) / 2);")])]),lt("disabled",[lt("icon",[$("rubber-band",[$("pressed",[w("rail",[w("button","max-width: var(--n-button-width-pressed);")])]),w("rail",[K("&:active",[w("button","max-width: var(--n-button-width-pressed);")])]),$("active",[$("pressed",[w("rail",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])]),w("rail",[K("&:active",[w("button","left: calc(100% - var(--n-offset) - var(--n-button-width-pressed));")])])])])])]),$("active",[w("rail",[w("button","left: calc(100% - var(--n-button-width) - var(--n-offset))")])]),w("rail",`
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
 `)]),$("active",[w("rail","background-color: var(--n-rail-color-active);")]),$("loading",[w("rail",`
 cursor: wait;
 `)]),$("disabled",[w("rail",`
 cursor: not-allowed;
 opacity: .5;
 `)])]),en=Object.assign(Object.assign({},de.props),{size:{type:String,default:"medium"},value:{type:[String,Number,Boolean],default:void 0},loading:Boolean,defaultValue:{type:[String,Number,Boolean],default:!1},disabled:{type:Boolean,default:void 0},round:{type:Boolean,default:!0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],checkedValue:{type:[String,Number,Boolean],default:!0},uncheckedValue:{type:[String,Number,Boolean],default:!1},railStyle:Function,rubberBand:{type:Boolean,default:!0},onChange:[Function,Array]});let Pe;const W=oe({name:"Switch",props:en,setup(t){Pe===void 0&&(typeof CSS<"u"?typeof CSS.supports<"u"?Pe=CSS.supports("width","max(1px)"):Pe=!1:Pe=!0);const{mergedClsPrefixRef:c,inlineThemeDisabled:a}=be(t),g=de("Switch","-switch",Za,ha,t,c),m=_t(t),{mergedSizeRef:u,mergedDisabledRef:P}=m,b=V(t.defaultValue),y=$e(t,"value"),k=Ze(y,b),_=R(()=>k.value===t.checkedValue),S=V(!1),x=V(!1),D=R(()=>{const{railStyle:n}=t;if(n)return n({focused:x.value,checked:_.value})});function N(n){const{"onUpdate:value":l,onChange:L,onUpdateValue:ce}=t,{nTriggerFormInput:we,nTriggerFormChange:xe}=m;l&&X(l,n),ce&&X(ce,n),L&&X(L,n),b.value=n,we(),xe()}function M(){const{nTriggerFormFocus:n}=m;n()}function B(){const{nTriggerFormBlur:n}=m;n()}function z(){t.loading||P.value||(k.value!==t.checkedValue?N(t.checkedValue):N(t.uncheckedValue))}function j(){x.value=!0,M()}function Z(){x.value=!1,B(),S.value=!1}function A(n){t.loading||P.value||n.key===" "&&(k.value!==t.checkedValue?N(t.checkedValue):N(t.uncheckedValue),S.value=!1)}function I(n){t.loading||P.value||n.key===" "&&(n.preventDefault(),S.value=!0)}const Q=R(()=>{const{value:n}=u,{self:{opacityDisabled:l,railColor:L,railColorActive:ce,buttonBoxShadow:we,buttonColor:xe,boxShadowFocus:Re,loadingColor:Ee,textColor:Oe,iconColor:Ae,[ue("buttonHeight",n)]:J,[ue("buttonWidth",n)]:Te,[ue("buttonWidthPressed",n)]:Ce,[ue("railHeight",n)]:q,[ue("railWidth",n)]:le,[ue("railBorderRadius",n)]:he,[ue("buttonBorderRadius",n)]:He},common:{cubicBezierEaseInOut:je}}=g.value;let se,ve,ye;return Pe?(se=`calc((${q} - ${J}) / 2)`,ve=`max(${q}, ${J})`,ye=`max(${le}, calc(${le} + ${J} - ${q}))`):(se=Ke((ne(q)-ne(J))/2),ve=Ke(Math.max(ne(q),ne(J))),ye=ne(q)>ne(J)?le:Ke(ne(le)+ne(J)-ne(q))),{"--n-bezier":je,"--n-button-border-radius":He,"--n-button-box-shadow":we,"--n-button-color":xe,"--n-button-width":Te,"--n-button-width-pressed":Ce,"--n-button-height":J,"--n-height":ve,"--n-offset":se,"--n-opacity-disabled":l,"--n-rail-border-radius":he,"--n-rail-color":L,"--n-rail-color-active":ce,"--n-rail-height":q,"--n-rail-width":le,"--n-width":ye,"--n-box-shadow-focus":Re,"--n-loading-color":Ee,"--n-text-color":Oe,"--n-icon-color":Ae}}),r=a?ze("switch",R(()=>u.value[0]),Q,t):void 0;return{handleClick:z,handleBlur:Z,handleFocus:j,handleKeyup:A,handleKeydown:I,mergedRailStyle:D,pressed:S,mergedClsPrefix:c,mergedValue:k,checked:_,mergedDisabled:P,cssVars:a?void 0:Q,themeClass:r==null?void 0:r.themeClass,onRender:r==null?void 0:r.onRender}},render(){const{mergedClsPrefix:t,mergedDisabled:c,checked:a,mergedRailStyle:g,onRender:m,$slots:u}=this;m==null||m();const{checked:P,unchecked:b,icon:y,"checked-icon":k,"unchecked-icon":_}=u,S=!(Xe(y)&&Xe(k)&&Xe(_));return p("div",{role:"switch","aria-checked":a,class:[`${t}-switch`,this.themeClass,S&&`${t}-switch--icon`,a&&`${t}-switch--active`,c&&`${t}-switch--disabled`,this.round&&`${t}-switch--round`,this.loading&&`${t}-switch--loading`,this.pressed&&`${t}-switch--pressed`,this.rubberBand&&`${t}-switch--rubber-band`],tabindex:this.mergedDisabled?void 0:0,style:this.cssVars,onClick:this.handleClick,onFocus:this.handleFocus,onBlur:this.handleBlur,onKeyup:this.handleKeyup,onKeydown:this.handleKeydown},p("div",{class:`${t}-switch__rail`,"aria-hidden":"true",style:g},re(P,x=>re(b,D=>x||D?p("div",{"aria-hidden":!0,class:`${t}-switch__children-placeholder`},p("div",{class:`${t}-switch__rail-placeholder`},p("div",{class:`${t}-switch__button-placeholder`}),x),p("div",{class:`${t}-switch__rail-placeholder`},p("div",{class:`${t}-switch__button-placeholder`}),D)):null)),p("div",{class:`${t}-switch__button`},re(y,x=>re(k,D=>re(_,N=>p(va,null,{default:()=>this.loading?p(fa,{key:"loading",clsPrefix:t,strokeWidth:20}):this.checked&&(D||x)?p("div",{class:`${t}-switch__button-icon`,key:D?"checked-icon":"icon"},D||x):!this.checked&&(N||x)?p("div",{class:`${t}-switch__button-icon`,key:N?"unchecked-icon":"icon"},N||x):null})))),re(P,x=>x&&p("div",{key:"checked",class:`${t}-switch__checked`},x)),re(b,x=>x&&p("div",{key:"unchecked",class:`${t}-switch__unchecked`},x)))))}}),ae=t=>(xa("data-v-18e0cdcd"),t=t(),Ca(),t),tn={class:"style-settings-wrap p-1.5 space-y-3 overflow-auto"},an={class:"section-heading"},nn={class:"preset-grid"},on=["onClick"],ln={class:"preset-card-top"},sn={class:"preset-card-title"},rn={class:"preset-card-meta"},dn={class:"preset-card-desc"},cn={class:"slider-grid mt-4"},un={class:"control-row"},pn={class:"control-label"},hn={class:"value-badge"},vn={class:"control-row"},fn={class:"control-label"},gn={class:"value-badge"},mn={class:"switch-grid mt-3"},bn={class:"switch-item"},wn={class:"switch-item"},xn={class:"section-heading"},Cn={class:"px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium"},yn={class:"flex items-center justify-between flex-wrap gap-2 mt-2.5"},Sn={class:"flex items-center gap-2 text-xs"},_n={key:0,class:"mt-2"},kn={class:"slider-grid mt-3"},Pn={class:"control-row"},zn={class:"control-label"},$n={class:"value-badge"},Rn={class:"control-row"},Tn={class:"control-label"},Bn={class:"value-badge"},Nn={class:"min-h-[180px]"},In={class:"flex items-center justify-between mb-3"},Un={key:0,class:"opacity-65 text-sm"},Dn=["onClick"],Vn={class:"wall-pick-name"},Fn={class:"section-heading"},Mn={class:"grid grid-cols-1 sm:grid-cols-2 gap-3"},En={class:"field-caption"},On={class:"field-caption"},An={class:"field-caption"},Hn=ae(()=>o("div",{class:"field-caption"}," 品牌 / 标题文字 ",-1)),jn={class:"sm:col-span-2 flex items-end"},Ln={key:0,class:"switch-item w-full"},Gn={key:1,class:"switch-item w-full"},Wn={class:"mt-3.5 space-y-2.5 pt-3 border-t border-white/10"},Kn={class:"switch-item"},Xn={key:0},qn={class:"field-caption"},Yn={class:"control-row"},Qn={class:"control-label"},Jn={class:"value-badge"},Zn={class:"switch-grid mt-3.5"},eo={class:"switch-item"},to=ae(()=>o("span",null,"显示顶部标题与时钟",-1)),ao={class:"switch-item"},no={class:"switch-item"},oo={key:0,class:"switch-item"},lo={class:"switch-item"},so=ae(()=>o("span",null,"显示顶部分组标签栏",-1)),io={class:"switch-item"},ro={class:"switch-item"},co=ae(()=>o("span",null,"右侧滚动条",-1)),uo={class:"space-y-3 pt-1"},po={class:"flex items-center gap-3 flex-wrap"},ho={class:"text-xs opacity-80"},vo={class:"slider-grid"},fo={class:"control-row"},go={class:"control-label"},mo={class:"value-badge"},bo={class:"control-row"},wo={class:"control-label"},xo={class:"value-badge"},Co={class:"control-row"},yo={class:"control-label"},So={class:"value-badge"},_o={class:"control-row"},ko={class:"control-label"},Po=ae(()=>o("span",null,"上内边距 (px)",-1)),zo={class:"value-badge"},$o={class:"control-row"},Ro={class:"control-label"},To=ae(()=>o("span",null,"下内边距 (px)",-1)),Bo={class:"value-badge"},No={class:"control-row"},Io={class:"control-label"},Uo=ae(()=>o("span",null,"搜索框下方间距",-1)),Do={class:"value-badge"},Vo={class:"control-row"},Fo={class:"control-label"},Mo=ae(()=>o("span",null,"顶栏到首分组间距",-1)),Eo={class:"value-badge"},Oo={class:"control-row"},Ao={class:"control-label"},Ho=ae(()=>o("span",null,"分组间距",-1)),jo={class:"value-badge"},Lo={class:"control-row"},Go={class:"control-label"},Wo=ae(()=>o("span",null,"网页列表行间距",-1)),Ko={class:"value-badge"},Xo={class:"field-caption"},qo={class:"flex items-center justify-end gap-2 pt-1 pb-2"},Yo=oe({__name:"index",setup(t){const c=ga(),a=ma(),g=ba(),m=V(!1),u=V(!1),P=V(!1),b=V([]),y=R(()=>b.value.length),k=R(()=>[{key:"crystal",title:G("apps.baseSettings.glassPresetCrystal"),desc:G("apps.baseSettings.glassPresetCrystalDesc"),meta:`${pe.crystal.opacity}% · ${pe.crystal.blur}px`},{key:"frosted",title:G("apps.baseSettings.glassPresetFrosted"),desc:G("apps.baseSettings.glassPresetFrostedDesc"),meta:`${pe.frosted.opacity}% · ${pe.frosted.blur}px`},{key:"obsidian",title:G("apps.baseSettings.glassPresetObsidian"),desc:G("apps.baseSettings.glassPresetObsidianDesc"),meta:`${pe.obsidian.opacity}% · ${pe.obsidian.blur}px`}]),_=R({get:()=>a.panelConfig.webpageLayout==="double",set:r=>{a.panelConfig.webpageLayout=r?"double":"single"}}),S=R(()=>[{label:G("apps.baseSettings.iconShapeCircle"),value:"circle"},{label:G("apps.baseSettings.iconShapeCrystal"),value:"crystal"},{label:G("apps.baseSettings.iconShapeSquircle"),value:"squircle"}]),x=R({get:()=>{const r=a.panelConfig.primaryGroupNames;return Array.isArray(r)&&r.length>0?r.join(", "):st.join(", ")},set:r=>{const n=r.split(/[,，、\n]+/).map(l=>l.trim()).filter(Boolean);a.panelConfig.primaryGroupNames=n.length>0?n:[...st]}});function D(r){const n=pe[r];a.panelConfig.glassPreset=n.key,a.panelConfig.glassOpacity=n.opacity,a.panelConfig.glassBlur=n.blur}async function N(){P.value=!0;try{const{data:r}=await Pa("wallpaper");b.value=r.list||[]}finally{P.value=!1}}function M(){u.value=!0,b.value.length===0&&N()}function B(r){a.panelConfig.backgroundImageSrc=r,it({panel:a.panelConfig}),u.value=!1}const z=V(!1),j=[{label:G("apps.baseSettings.detailIcon"),value:Fe.info},{label:G("apps.baseSettings.smallIcon"),value:Fe.icon}],Z=[{label:"px",value:"px"},{label:"%",value:"%"}];Qe(a.panelConfig,()=>{z.value||(z.value=!0,setTimeout(()=>{a.recordState(),z.value=!1,I()},900))});function A({file:r,event:n}){const l=JSON.parse((n==null?void 0:n.target).response);return a.panelConfig.backgroundImageSrc=l.data.imageUrl,r}function I(){it({panel:a.panelConfig}).then(r=>{r.code===0?g.success(G("apps.baseSettings.configSaved")):g.error(G("apps.baseSettings.configFailed",{message:r.msg}))})}function Q(){a.resetPanelConfig(),I()}return(r,n)=>(Y(),te("div",tn,[h(e(Me),{size:"small"},{default:U(()=>[o("div",an,f(r.$t("apps.baseSettings.glassAppearance")),1),o("div",nn,[(Y(!0),te(rt,null,dt(e(k),l=>(Y(),te("button",{key:l.key,type:"button",class:wa(["preset-card",{"is-active":e(a).panelConfig.glassPreset===l.key}]),onClick:L=>D(l.key)},[o("div",ln,[o("span",sn,f(l.title),1),o("span",rn,f(l.meta),1)]),o("div",dn,f(l.desc),1)],10,on))),128))]),o("div",cn,[o("div",un,[o("div",pn,[o("span",null,f(r.$t("apps.baseSettings.glassOpacity")),1),o("span",hn,f(e(a).panelConfig.glassOpacity??8)+"%",1)]),h(e(H),{value:e(a).panelConfig.glassOpacity,"onUpdate:value":n[0]||(n[0]=l=>e(a).panelConfig.glassOpacity=l),min:0,max:95,step:1},null,8,["value"])]),o("div",vn,[o("div",fn,[o("span",null,f(r.$t("apps.baseSettings.glassBlur")),1),o("span",gn,f(e(a).panelConfig.glassBlur??0)+"px",1)]),h(e(H),{value:e(a).panelConfig.glassBlur,"onUpdate:value":n[1]||(n[1]=l=>e(a).panelConfig.glassBlur=l),min:0,max:32,step:1},null,8,["value"])])]),o("div",mn,[o("div",bn,[o("span",null,f(r.$t("apps.baseSettings.groupTrayShow")),1),h(e(W),{value:e(a).panelConfig.groupTrayShow,"onUpdate:value":n[2]||(n[2]=l=>e(a).panelConfig.groupTrayShow=l)},null,8,["value"])]),o("div",wn,[o("span",null,f(r.$t("apps.baseSettings.webpageDoubleColumn")),1),h(e(W),{value:e(_),"onUpdate:value":n[3]||(n[3]=l=>ct(_)?_.value=l:null)},null,8,["value"])])])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[o("div",xn,f(r.$t("apps.baseSettings.wallpaper")),1),h(e(Ua),{action:"/api/file/uploadImg?fileType=wallpaper","show-file-list":!1,name:"imgfile",headers:{token:e(c).token},"directory-dnd":!0,onFinish:A},{default:U(()=>[h(e(Da),{style:{width:"100%",padding:"6px","border-radius":"14px"}},{default:U(()=>[o("div",{class:"h-[168px] w-full flex justify-center items-center cursor-pointer rounded-[12px] overflow-hidden",style:ut({background:`url(${e(a).panelConfig.backgroundImageSrc}) center / cover no-repeat`})},[o("div",Cn,f(r.$t("apps.baseSettings.uploadOrDragText")),1)],4)]),_:1})]),_:1},8,["headers"]),o("div",yn,[o("div",Sn,[o("span",null,f(r.$t("apps.baseSettings.customImageAddress")),1),h(e(W),{value:m.value,"onUpdate:value":n[4]||(n[4]=l=>m.value=l),size:"small"},null,8,["value"])]),h(e(me),{size:"small",secondary:"",type:"info",onClick:M},{default:U(()=>[Se(" 选择已上传壁纸（"+f(e(y))+"） ",1)]),_:1})]),m.value?(Y(),te("div",_n,[h(e(ke),{value:e(a).panelConfig.backgroundImageSrc,"onUpdate:value":n[5]||(n[5]=l=>e(a).panelConfig.backgroundImageSrc=l),type:"text",size:"small",clearable:""},null,8,["value"])])):_e("",!0),o("div",kn,[o("div",Pn,[o("div",zn,[o("span",null,f(r.$t("apps.baseSettings.vague")),1),o("span",$n,f(e(a).panelConfig.backgroundBlur??0)+"px",1)]),h(e(H),{value:e(a).panelConfig.backgroundBlur,"onUpdate:value":n[6]||(n[6]=l=>e(a).panelConfig.backgroundBlur=l),step:1,max:24},null,8,["value"])]),o("div",Rn,[o("div",Tn,[o("span",null,f(r.$t("apps.baseSettings.mask")),1),o("span",Bn,f(Math.round((e(a).panelConfig.backgroundMaskNumber??0)*100))+"%",1)]),h(e(H),{value:e(a).panelConfig.backgroundMaskNumber,"onUpdate:value":n[7]||(n[7]=l=>e(a).panelConfig.backgroundMaskNumber=l),step:.05,max:.9},null,8,["value","step","max"])])]),h(e(ya),{show:u.value,"onUpdate:show":n[8]||(n[8]=l=>u.value=l),style:{"max-width":"860px",width:"92vw"},size:"small",title:"选择已上传壁纸"},{default:U(()=>[o("div",Nn,[o("div",In,[h(e(Na),{size:"small"},{default:U(()=>[h(e(me),{loading:P.value,onClick:N},{default:U(()=>[Se(" 刷新 ")]),_:1},8,["loading"])]),_:1})]),xt(h(e(Sa),{size:"small"},null,512),[[Ct,P.value]]),!P.value&&b.value.length===0?(Y(),te("div",Un," 暂无已上传壁纸 ")):(Y(),pt(e(_a),{key:1,cols:"2 500:3 800:4","x-gap":10,"y-gap":10},{default:U(()=>[(Y(!0),te(rt,null,dt(b.value,(l,L)=>(Y(),pt(e(ka),{key:`wall-pick-${L}`},{default:U(()=>[o("div",{class:"wall-pick-card",onClick:ce=>B(l.src)},[o("div",{class:"wall-pick-thumb",style:ut({background:`url(${l.src}) center / cover no-repeat`})},null,4),o("div",Vn,f(l.fileName),1)],8,Dn)]),_:2},1024))),128))]),_:1}))])]),_:1},8,["show"])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[o("div",Fn,f(r.$t("common.icon"))+" & 首页模块 ",1),o("div",Mn,[o("div",null,[o("div",En,f(r.$t("apps.baseSettings.iconShape")),1),h(e(qe),{value:e(a).panelConfig.iconShape,"onUpdate:value":n[9]||(n[9]=l=>e(a).panelConfig.iconShape=l),options:e(S),size:"small"},null,8,["value","options"])]),o("div",null,[o("div",On,f(r.$t("common.style")),1),h(e(qe),{value:e(a).panelConfig.iconStyle,"onUpdate:value":n[10]||(n[10]=l=>e(a).panelConfig.iconStyle=l),options:j,size:"small"},null,8,["value"])]),o("div",null,[o("div",An,f(r.$t("common.textColor")),1),h(e(Va),{value:e(a).panelConfig.iconTextColor,"onUpdate:value":n[11]||(n[11]=l=>e(a).panelConfig.iconTextColor=l),"show-alpha":!1,size:"small",modes:["hex"],swatches:["#ffffff","#e2e8f0","#000000","#38bdf8","#a7f3d0"]},null,8,["value"])]),o("div",null,[Hn,h(e(ke),{value:e(a).panelConfig.logoText,"onUpdate:value":n[12]||(n[12]=l=>e(a).panelConfig.logoText=l),size:"small",type:"text","show-count":"",maxlength:20,placeholder:"Navio"},null,8,["value"])]),o("div",jn,[e(a).panelConfig.iconStyle===e(Fe).info?(Y(),te("div",Ln,[o("span",null,f(r.$t("apps.baseSettings.hideDescription")),1),h(e(W),{value:e(a).panelConfig.iconTextInfoHideDescription,"onUpdate:value":n[13]||(n[13]=l=>e(a).panelConfig.iconTextInfoHideDescription=l),size:"small"},null,8,["value"])])):_e("",!0),e(a).panelConfig.iconStyle===e(Fe).icon?(Y(),te("div",Gn,[o("span",null,f(r.$t("apps.baseSettings.hideTitle")),1),h(e(W),{value:e(a).panelConfig.iconTextIconHideTitle,"onUpdate:value":n[14]||(n[14]=l=>e(a).panelConfig.iconTextIconHideTitle=l),size:"small"},null,8,["value"])])):_e("",!0)])]),o("div",Wn,[o("div",Kn,[o("span",null,f(r.$t("apps.baseSettings.collapseSecondaryGroups")),1),h(e(W),{value:e(a).panelConfig.collapseSecondaryGroups,"onUpdate:value":n[15]||(n[15]=l=>e(a).panelConfig.collapseSecondaryGroups=l),size:"small"},null,8,["value"])]),e(a).panelConfig.collapseSecondaryGroups!==!1?(Y(),te("div",Xn,[o("div",qn,f(r.$t("apps.baseSettings.primaryGroupNames")),1),h(e(ke),{value:e(x),"onUpdate:value":n[16]||(n[16]=l=>ct(x)?x.value=l:null),size:"small",type:"text",placeholder:"APP, AI, PT, 其他工具"},null,8,["value"])])):_e("",!0),o("div",Yn,[o("div",Qn,[o("span",null,f(r.$t("apps.baseSettings.groupPreviewLimit")),1),o("span",Jn,f((e(a).panelConfig.groupPreviewLimit??12)===0?"全部展开":`${e(a).panelConfig.groupPreviewLimit??12} 项`),1)]),h(e(H),{value:e(a).panelConfig.groupPreviewLimit,"onUpdate:value":n[17]||(n[17]=l=>e(a).panelConfig.groupPreviewLimit=l),min:0,max:36,step:2},null,8,["value"])])]),o("div",Zn,[o("div",eo,[to,h(e(W),{value:e(a).panelConfig.topHeaderShow,"onUpdate:value":n[18]||(n[18]=l=>e(a).panelConfig.topHeaderShow=l),size:"small"},null,8,["value"])]),o("div",ao,[o("span",null,f(r.$t("apps.baseSettings.clockSecondShow")),1),h(e(W),{value:e(a).panelConfig.clockShowSecond,"onUpdate:value":n[19]||(n[19]=l=>e(a).panelConfig.clockShowSecond=l),size:"small"},null,8,["value"])]),o("div",no,[o("span",null,f(r.$t("apps.baseSettings.searchBar")),1),h(e(W),{value:e(a).panelConfig.searchBoxShow,"onUpdate:value":n[20]||(n[20]=l=>e(a).panelConfig.searchBoxShow=l),size:"small"},null,8,["value"])]),e(a).panelConfig.searchBoxShow?(Y(),te("div",oo,[o("span",null,f(r.$t("apps.baseSettings.searchBarSearchItem")),1),h(e(W),{value:e(a).panelConfig.searchBoxSearchIcon,"onUpdate:value":n[21]||(n[21]=l=>e(a).panelConfig.searchBoxSearchIcon=l),size:"small"},null,8,["value"])])):_e("",!0),o("div",lo,[so,h(e(W),{value:e(a).panelConfig.leftCatalogShow,"onUpdate:value":n[22]||(n[22]=l=>e(a).panelConfig.leftCatalogShow=l),size:"small"},null,8,["value"])]),o("div",io,[o("span",null,f(r.$t("apps.baseSettings.netModeChangeButtonShow")),1),h(e(W),{value:e(a).panelConfig.netModeChangeButtonShow,"onUpdate:value":n[23]||(n[23]=l=>e(a).panelConfig.netModeChangeButtonShow=l),size:"small"},null,8,["value"])]),o("div",ro,[co,h(e(W),{value:e(a).panelConfig.rightScrollBarShow,"onUpdate:value":n[24]||(n[24]=l=>e(a).panelConfig.rightScrollBarShow=l),size:"small"},null,8,["value"])])])]),_:1}),h(e(Me),{size:"small"},{default:U(()=>[h(e(Ha),null,{default:U(()=>[h(e(Ga),{title:r.$t("apps.baseSettings.advancedLayout"),name:"advanced"},{default:U(()=>[o("div",uo,[o("div",po,[o("span",ho,f(r.$t("apps.baseSettings.maxWidth")),1),h(e(Fa),{style:{width:"180px"}},{default:U(()=>[h(e(ke),{value:e(a).panelConfig.maxWidth,"onUpdate:value":n[25]||(n[25]=l=>e(a).panelConfig.maxWidth=l),size:"small",type:"number",maxlength:10,placeholder:"1200"},null,8,["value"]),h(e(qe),{value:e(a).panelConfig.maxWidthUnit,"onUpdate:value":n[26]||(n[26]=l=>e(a).panelConfig.maxWidthUnit=l),style:{width:"72px"},options:Z,size:"small"},null,8,["value"])]),_:1})]),o("div",vo,[o("div",fo,[o("div",go,[o("span",null,f(r.$t("apps.baseSettings.leftRightMargin")),1),o("span",mo,f(e(a).panelConfig.marginX??5)+"px",1)]),h(e(H),{value:e(a).panelConfig.marginX,"onUpdate:value":n[27]||(n[27]=l=>e(a).panelConfig.marginX=l),step:1,max:100},null,8,["value"])]),o("div",bo,[o("div",wo,[o("span",null,f(r.$t("apps.baseSettings.topMargin"))+" (%)",1),o("span",xo,f(e(a).panelConfig.marginTop??10)+"%",1)]),h(e(H),{value:e(a).panelConfig.marginTop,"onUpdate:value":n[28]||(n[28]=l=>e(a).panelConfig.marginTop=l),step:1,max:50},null,8,["value"])]),o("div",Co,[o("div",yo,[o("span",null,f(r.$t("apps.baseSettings.bottomMargin"))+" (%)",1),o("span",So,f(e(a).panelConfig.marginBottom??10)+"%",1)]),h(e(H),{value:e(a).panelConfig.marginBottom,"onUpdate:value":n[29]||(n[29]=l=>e(a).panelConfig.marginBottom=l),step:1,max:50},null,8,["value"])]),o("div",_o,[o("div",ko,[Po,o("span",zo,f(e(a).panelConfig.paddingTop??0)+"px",1)]),h(e(H),{value:e(a).panelConfig.paddingTop,"onUpdate:value":n[30]||(n[30]=l=>e(a).panelConfig.paddingTop=l),step:2,max:200},null,8,["value"])]),o("div",$o,[o("div",Ro,[To,o("span",Bo,f(e(a).panelConfig.paddingBottom??0)+"px",1)]),h(e(H),{value:e(a).panelConfig.paddingBottom,"onUpdate:value":n[31]||(n[31]=l=>e(a).panelConfig.paddingBottom=l),step:2,max:200},null,8,["value"])]),o("div",No,[o("div",Io,[Uo,o("span",Do,f(e(a).panelConfig.searchToBelowGapPx??26)+"px",1)]),h(e(H),{value:e(a).panelConfig.searchToBelowGapPx,"onUpdate:value":n[32]||(n[32]=l=>e(a).panelConfig.searchToBelowGapPx=l),step:1,max:100},null,8,["value"])]),o("div",Vo,[o("div",Fo,[Mo,o("span",Eo,f(e(a).panelConfig.tabsToFirstGroupGapPx??28)+"px",1)]),h(e(H),{value:e(a).panelConfig.tabsToFirstGroupGapPx,"onUpdate:value":n[33]||(n[33]=l=>e(a).panelConfig.tabsToFirstGroupGapPx=l),step:1,max:120},null,8,["value"])]),o("div",Oo,[o("div",Ao,[Ho,o("span",jo,f(e(a).panelConfig.groupToGroupGapPx??24)+"px",1)]),h(e(H),{value:e(a).panelConfig.groupToGroupGapPx,"onUpdate:value":n[34]||(n[34]=l=>e(a).panelConfig.groupToGroupGapPx=l),step:1,max:120},null,8,["value"])]),o("div",Lo,[o("div",Go,[Wo,o("span",Ko,f(e(a).panelConfig.webpageListGapPx??8)+"px",1)]),h(e(H),{value:e(a).panelConfig.webpageListGapPx,"onUpdate:value":n[35]||(n[35]=l=>e(a).panelConfig.webpageListGapPx=l),step:1,max:30},null,8,["value"])])]),o("div",null,[o("div",Xo,f(r.$t("apps.baseSettings.customFooter")),1),h(e(ke),{value:e(a).panelConfig.footerHtml,"onUpdate:value":n[36]||(n[36]=l=>e(a).panelConfig.footerHtml=l),type:"textarea",autosize:{minRows:2,maxRows:4},clearable:""},null,8,["value"])])])]),_:1},8,["title"])]),_:1})]),_:1}),o("div",qo,[h(e(qa),{onPositiveClick:Q},{trigger:U(()=>[h(e(me),{size:"small",secondary:"",type:"error"},{default:U(()=>[Se(f(r.$t("common.reset")),1)]),_:1})]),default:U(()=>[Se(" "+f(r.$t("apps.baseSettings.resetWarnText")),1)]),_:1}),h(e(me),{size:"small",type:"primary",onClick:I},{default:U(()=>[Se(f(r.$t("common.save")),1)]),_:1})])]))}});const ol=Ma(Yo,[["__scopeId","data-v-18e0cdcd"]]);export{ol as default};
