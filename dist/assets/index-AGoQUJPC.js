const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/utils-4BoB5Wgx.js","assets/three-Q5HY2Qqy.js","assets/vendor-DJG_os-6.js","assets/mui-BljFdffY.js"])))=>i.map(i=>d[i]);
import{p as Nf,b as Mf,T as Cc,S as Cu,L as Of,d as Lf,e as Uf,r as G,j as f,u as pn,M as oo,G as Ff,B as Pc,V as xc,f as Ir,C as Hi,g as kc,h as Dc,i as Vc,k as Nc,l as jf,A as Bf,m as zf,O as qf,n as $f,P as Wf,o as Hf,q as Gf,s as Kf,a as Qf}from"./three-Q5HY2Qqy.js";import{c as Pu,e as se,S as Yf}from"./utils-4BoB5Wgx.js";import{D as Xf,a as Jf,B as O,S as Zf,T as K,C as Oe,b as ue,c as ep,d as je,e as Ge,A as tp,f as Ue,g as Le,h as No,F as Vn,i as Nn,j as Mc,k as Oc,l as Lc,m as Uc,E as Fc,n as jc,L as Bc,o as zc,p as qc,q as Nt,I as jr,s as np,t as sp,V as rp,P as on,u as ip,v as Ss,w as op,x as ao,y as ap,z as cp,G as lp,H as up,M as hp,J as dp,K as fp,N as $c,O as xu,Q as pp,R as mp,U as gp,W as _p,X as yp,Y as vp,Z as Ip,_ as Ep,$ as wp}from"./mui-BljFdffY.js";import"./vendor-DJG_os-6.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();class Tp{constructor(){this.data=this.loadDatabase()}loadDatabase(){try{const e=localStorage.getItem("app_database");if(e)return JSON.parse(e)}catch(e){console.error("Error loading database from localStorage:",e)}return this.getDefaultDatabase()}getDefaultDatabase(){const e=new Date().toISOString();return{models:[{id:"screen-1",name:"Screen Display",value:"screen",modelPath:"/Screen.glb",requiredDimensions:{width:1920,height:1080},category:"Display",description:"High-resolution screen display model",visibleToUsers:!0,allowCameraControls:!0,createdAt:e,updatedAt:e},{id:"table-stand-1",name:"Table Stand",value:"table-stand",modelPath:"/Table-stand.glb",requiredDimensions:{width:1200,height:1200},category:"Stand",description:"Elegant table stand for presentations",visibleToUsers:!0,allowCameraControls:!0,createdAt:e,updatedAt:e},{id:"banner-1",name:"Banner",value:"banner",modelPath:"/Banner1.glb",requiredDimensions:{width:1200,height:900},category:"Banner",description:"Promotional banner display",visibleToUsers:!0,allowCameraControls:!0,createdAt:e,updatedAt:e},{id:"main-panel-feet-1",name:"Main Panel - Feet Version",value:"main-panel-feet",modelPath:"/Main Panel- Feet Version 2.glb",requiredDimensions:{width:1920,height:1080},category:"Panel",description:"Main panel with feet support",visibleToUsers:!0,allowCameraControls:!0,createdAt:e,updatedAt:e},{id:"main-panel-1",name:"Main Panel",value:"main-panel",modelPath:"/Main Panel- Version 2.glb",requiredDimensions:{width:1920,height:1080},category:"Panel",description:"Main panel display",visibleToUsers:!0,allowCameraControls:!0,createdAt:e,updatedAt:e}],settings:{allowUserCameraControls:!0,enableImageValidation:!0,enableUndoRedo:!0,maxFileSize:10485760,allowedFormats:["image/jpeg","image/png","image/webp"],defaultLightingPreset:"studio",defaultExportFormat:"png",defaultExportQuality:.9,adminPassword:"admin123",sessionTimeout:36e5,showValidationChipsForUsers:!0,updatedAt:e},users:[],sessions:[],metadata:{version:"1.0.0",lastUpdated:e,createdAt:e}}}saveDatabase(){try{this.data.metadata.lastUpdated=new Date().toISOString(),localStorage.setItem("app_database",JSON.stringify(this.data))}catch(e){console.error("Error saving database to localStorage:",e)}}getModels(){return this.data.models}getModelById(e){return this.data.models.find(t=>t.id===e)}addModel(e){const t=new Date().toISOString(),s={...e,visibleToUsers:e.visibleToUsers??!0,id:`model-${Date.now()}-${Math.random().toString(36).substr(2,9)}`,createdAt:t,updatedAt:t};return this.data.models.push(s),this.saveDatabase(),s}updateModel(e,t){const s=this.data.models.findIndex(r=>r.id===e);return s===-1?null:(this.data.models[s]={...this.data.models[s],...t,updatedAt:new Date().toISOString()},this.saveDatabase(),this.data.models[s])}deleteModel(e){const t=this.data.models.findIndex(s=>s.id===e);return t===-1?!1:(this.data.models.splice(t,1),this.saveDatabase(),!0)}getSettings(){return this.data.settings}updateSettings(e){return this.data.settings={...this.data.settings,...e,updatedAt:new Date().toISOString()},this.saveDatabase(),this.data.settings}createUser(e){const t=new Date().toISOString(),s={id:`user-${Date.now()}-${Math.random().toString(36).substr(2,9)}`,sessionId:"",lastActivity:t,preferences:e};return this.data.users.push(s),this.saveDatabase(),s}updateUser(e,t){const s=this.data.users.findIndex(r=>r.id===e);return s===-1?null:(this.data.users[s]={...this.data.users[s],...t,lastActivity:new Date().toISOString()},this.saveDatabase(),this.data.users[s])}createSession(e,t=!1){const s=new Date().toISOString(),r=new Date(Date.now()+this.data.settings.sessionTimeout).toISOString(),i={id:`session-${Date.now()}-${Math.random().toString(36).substr(2,9)}`,userId:e,isAdmin:t,createdAt:s,lastActivity:s,expiresAt:r};return this.data.sessions.push(i),this.saveDatabase(),i}validateSession(e){const t=this.data.sessions.find(r=>r.id===e);if(!t)return null;const s=new Date;return new Date(t.expiresAt)<s?(this.deleteSession(e),null):(t.lastActivity=s.toISOString(),this.saveDatabase(),t)}deleteSession(e){const t=this.data.sessions.findIndex(s=>s.id===e);return t===-1?!1:(this.data.sessions.splice(t,1),this.saveDatabase(),!0)}cleanupExpiredSessions(){const e=new Date,t=this.data.sessions.filter(s=>new Date(s.expiresAt)>=e);t.length!==this.data.sessions.length&&(this.data.sessions=t,this.saveDatabase())}saveModels(e){console.log("Saving models to database:",e.map(t=>({id:t.id,name:t.name,visibleToUsers:t.visibleToUsers}))),this.data.models=e,this.saveDatabase(),console.log("Models saved successfully. Visible count:",e.filter(t=>t.visibleToUsers).length)}}const we=new Tp,He=Pu()(Nf((n,e)=>({isAdminAuthenticated:!1,isUserAuthenticated:!1,currentUser:null,currentSession:null,models:[],settings:null,activeTab:"models",previewAsUser:!1,isLoading:!1,isAdminPanelOpen:!1,isFirebaseConnected:!1,firebaseError:null,login:async t=>{n({isLoading:!0});try{const s=we.getSettings();if(!(t===s.adminPassword))return n({isLoading:!1}),!1;const i=we.createSession(void 0,!0);return n({isAdminAuthenticated:!0,isUserAuthenticated:!1,currentUser:null,currentSession:i,isLoading:!1}),!0}catch(s){return console.error("Admin login error:",s),n({isLoading:!1}),!1}},createGuestUser:()=>{const t=we.createSession(void 0,!1);return n({isUserAuthenticated:!0,isAdminAuthenticated:!1,currentUser:null,currentSession:t}),!0},logout:async()=>{try{const{currentSession:t}=e();t&&we.deleteSession(t.id)}catch(t){console.error("Logout error:",t)}n({isAdminAuthenticated:!1,isUserAuthenticated:!1,currentUser:null,currentSession:null,previewAsUser:!1,isAdminPanelOpen:!1})},logoutUser:async()=>{try{const{currentSession:t}=e();t&&we.deleteSession(t.id)}catch(t){console.error("User logout error:",t)}n({isUserAuthenticated:!1,currentUser:null,currentSession:null})},setActiveTab:t=>n({activeTab:t}),setPreviewAsUser:t=>n({previewAsUser:t}),openAdminPanel:()=>n({isAdminPanelOpen:!0}),closeAdminPanel:()=>n({isAdminPanelOpen:!1}),addModel:async t=>{try{we.addModel(t),await e().refreshData()}catch(s){throw console.error("Error adding model:",s),s}},updateModel:async(t,s)=>{try{we.updateModel(t,s),await e().refreshData()}catch(r){throw console.error("Error updating model:",r),r}},deleteModel:async t=>{try{we.deleteModel(t),await e().refreshData()}catch(s){throw console.error("Error deleting model:",s),s}},toggleModelActive:async t=>{},reorderModels:(t,s)=>{const r=[...e().models],[i]=r.splice(t,1);r.splice(s,0,i),n({models:r})},updateSettings:async t=>{try{we.updateSettings(t),await e().refreshData()}catch(s){throw console.error("Error updating settings:",s),s}},setModelVisibility:async(t,s)=>{try{we.updateModel(t,{visibleToUsers:s}),await e().refreshData()}catch(r){throw console.error("Error updating model visibility:",r),r}},resetSettings:async()=>{try{const t=we.getDefaultDatabase?.();t?.settings&&we.updateSettings(t.settings),await e().refreshData()}catch(t){throw console.error("Error resetting settings:",t),t}},syncData:async()=>{},refreshData:async()=>{try{const t=we.getModels(),s=we.getSettings();n({models:t,settings:s,isFirebaseConnected:!0,firebaseError:null})}catch(t){throw console.error("Error refreshing data:",t),n({isFirebaseConnected:!1,firebaseError:t instanceof Error?t.message:"Unknown error"}),t}},validateSession:()=>{const{currentSession:t}=e();if(!t)return!1;const s=we.validateSession(t.id);return s||e().logout(),!!s},extendSession:async()=>{const{currentSession:t}=e();if(!t)return;const s=we.validateSession(t.id);s&&n({currentSession:s})},exportJSON:()=>{const{models:t,settings:s}=e();return JSON.stringify({models:t,settings:s},null,2)},importJSON:t=>{try{const s=JSON.parse(t);return Array.isArray(s.models)&&we.saveModels(s.models),s.settings&&we.updateSettings(s.settings),!0}catch(s){return console.error("Import error:",s),!1}},setFirebaseConnectionStatus:(t,s)=>{n({isFirebaseConnected:t,firebaseError:s||null})}}),{name:"admin-storage",storage:Mf(()=>sessionStorage),partialize:n=>({isAdminAuthenticated:n.isAdminAuthenticated,isUserAuthenticated:n.isUserAuthenticated,currentUser:n.currentUser,currentSession:n.currentSession})})),di=class di{static async analyzeImage(e){return new Promise(t=>{const s=document.createElement("canvas"),r=s.getContext("2d"),i=new Image;i.onload=()=>{s.width=i.width,s.height=i.height,r.drawImage(i,0,0);const a=r.getImageData(0,0,i.width,i.height),c=this.performAnalysis(e,i,a);t(c)},i.src=URL.createObjectURL(e)})}static performAnalysis(e,t,s){const r=t.width,i=t.height,a=r/i,c=e.size,u=e.type,d=this.calculateBrightness(s),p=this.calculateContrast(s),_=this.calculateSharpness(s),I=this.calculateColorDepth(s),S=this.calculateCompression(c,r*i),C=this.determineQuality(r,i,c,u),k=this.generateRecommendations(r,i,c,u,C);return{width:r,height:i,aspectRatio:a,fileSize:c,format:u,quality:C,brightness:d,contrast:p,sharpness:_,colorDepth:I,compression:S,isOptimized:this.isOptimized(c,r,i,u),recommendations:k}}static calculateBrightness(e){let t=0;const s=e.data;for(let r=0;r<s.length;r+=4){const i=s[r],a=s[r+1],c=s[r+2];t+=(i+a+c)/3}return t/(s.length/4)/255}static calculateContrast(e){const t=e.data,s=t.length/4;let r=0,i=0;for(let u=0;u<t.length;u+=4){const d=(t[u]+t[u+1]+t[u+2])/3;r+=d,i+=d*d}const a=r/s,c=i/s-a*a;return Math.sqrt(c)/255}static calculateSharpness(e){const t=e.data,s=e.width,r=e.height;let i=0;for(let a=1;a<r-1;a++)for(let c=1;c<s-1;c++){const u=(a*s+c)*4,d=(t[u]+t[u+1]+t[u+2])/3,p=(t[u+4]+t[u+5]+t[u+6])/3,_=(t[u+s*4]+t[u+s*4+1]+t[u+s*4+2])/3,I=Math.abs(d-p),S=Math.abs(d-_);i+=Math.sqrt(I*I+S*S)}return Math.min(i/(s*r)/255,1)}static calculateColorDepth(e){const t=e.data,s=new Set;for(let r=0;r<t.length;r+=4){const i=`${t[r]},${t[r+1]},${t[r+2]}`;s.add(i)}return Math.log2(s.size)}static calculateCompression(e,t){const s=t*3;return Math.max(0,1-e/s)}static determineQuality(e,t,s,r){const i=this.FORMAT_WEIGHTS[r]||.5,a=e*t*i,c=s<=this.QUALITY_THRESHOLDS.excellent.maxFileSize?1:s<=this.QUALITY_THRESHOLDS.good.maxFileSize?.7:s<=this.QUALITY_THRESHOLDS.fair.maxFileSize?.4:.1,u=a*c;return u>=2e6?"excellent":u>=1e6?"good":u>=5e5?"fair":"poor"}static isOptimized(e,t,s,r){const a=t*s*3;return e/a<.8}static generateRecommendations(e,t,s,r,i){const a=[];return i==="poor"&&(a.push("Consider using a higher resolution image for better quality"),a.push("Image may appear pixelated on 3D models")),s>10*1024*1024&&(a.push("Large file size may affect loading performance"),a.push("Consider compressing the image")),r==="image/jpeg"&&i==="excellent"&&a.push("Consider using PNG format for better quality"),(e<800||t<600)&&a.push("Low resolution may affect render quality"),(e>4e3||t>3e3)&&(a.push("Very high resolution may impact performance"),a.push("Consider resizing for optimal performance")),a}static async optimizeForRendering(e,t,s){return new Promise(r=>{const i=document.createElement("canvas"),a=i.getContext("2d"),c=new Image;c.onload=()=>{const u=e.size,d=t||Math.min(c.width,1920),p=s||Math.min(c.height,1080),_=c.width/c.height,I=Math.min(d,p*_),S=Math.min(p,d/_);i.width=I,i.height=S,a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(c,0,0,I,S),i.toBlob(C=>{if(C){const k=C.size,D=k/u,M=Math.max(0,1-D);r({originalSize:u,optimizedSize:k,compressionRatio:D,qualityScore:M,optimizationApplied:k<u})}},"image/webp",.9)},c.src=URL.createObjectURL(e)})}static async autoCrop(e,t){return new Promise(s=>{const r=document.createElement("canvas"),i=r.getContext("2d"),a=new Image;a.onload=()=>{const c=a.width/a.height;let u,d,p,_;c>t?(d=a.height,u=a.height*t,p=(a.width-u)/2,_=0):(u=a.width,d=a.width/t,p=0,_=(a.height-d)/2),r.width=u,r.height=d,i.drawImage(a,p,_,u,d,0,0,u,d),r.toBlob(I=>{I&&s(I)},"image/webp",.9)},a.src=URL.createObjectURL(e)})}};di.QUALITY_THRESHOLDS={excellent:{minWidth:1920,minHeight:1080,maxFileSize:5*1024*1024},good:{minWidth:1280,minHeight:720,maxFileSize:10*1024*1024},fair:{minWidth:800,minHeight:600,maxFileSize:15*1024*1024},poor:{minWidth:0,minHeight:0,maxFileSize:1/0}},di.FORMAT_WEIGHTS={"image/png":1,"image/jpeg":.9,"image/webp":.95,"application/pdf":.8};let Br=di;const Vs=class Vs{static getPresets(){return this.CAMERA_PRESETS}static getCurrentState(){return{...this.currentState}}static getPreset(e){return this.CAMERA_PRESETS.find(t=>t.id===e)}static async switchToPreset(e){const t=this.getPreset(e);if(!t)throw new Error(`Camera preset '${e}' not found`);return this.currentState.isTransitioning=!0,this.currentState.currentPreset=e,this.notifyListeners(),new Promise(s=>{const r=Date.now(),i=t.transitionDuration,a=[...this.currentState.position],c=[...this.currentState.target],u=this.currentState.fov,d=()=>{const p=Date.now()-r,_=Math.min(p/i,1),I=this.applyEasing(_,t.easing);this.currentState.position=this.interpolateVector(a,t.position,I),this.currentState.target=this.interpolateVector(c,t.target,I),this.currentState.fov=this.interpolate(u,t.fov,I),this.notifyListeners(),_<1?requestAnimationFrame(d):(this.currentState.isTransitioning=!1,this.notifyListeners(),s())};requestAnimationFrame(d)})}static autoFrame(e){const t=[(e.min[0]+e.max[0])/2,(e.min[1]+e.max[1])/2,(e.min[2]+e.max[2])/2],s=[e.max[0]-e.min[0],e.max[1]-e.min[1],e.max[2]-e.min[2]],i=Math.max(...s)*2;this.currentState.position=[t[0],t[1]+i*.3,t[2]+i],this.currentState.target=t,this.currentState.fov=45,this.notifyListeners()}static async animatePath(e){for(const t of e)await this.animateToPoint(t.position,t.target,t.duration)}static async animateToPoint(e,t,s=1e3){this.currentState.isTransitioning=!0,this.currentState.currentPreset="custom";const r=[...this.currentState.position],i=[...this.currentState.target];return new Promise(a=>{const c=Date.now(),u=()=>{const d=Date.now()-c,p=Math.min(d/s,1),_=this.applyEasing(p,"easeInOut");this.currentState.position=this.interpolateVector(r,e,_),this.currentState.target=this.interpolateVector(i,t,_),this.notifyListeners(),p<1?requestAnimationFrame(u):(this.currentState.isTransitioning=!1,this.notifyListeners(),a())};requestAnimationFrame(u)})}static subscribe(e){return this.transitionCallbacks.push(e),()=>{const t=this.transitionCallbacks.indexOf(e);t>-1&&this.transitionCallbacks.splice(t,1)}}static notifyListeners(){this.transitionCallbacks.forEach(e=>e(this.getCurrentState()))}static applyEasing(e,t){switch(t){case"linear":return e;case"easeIn":return e*e;case"easeOut":return 1-(1-e)*(1-e);case"easeInOut":return e<.5?2*e*e:1-2*(1-e)*(1-e);default:return e}}static interpolate(e,t,s){return e+(t-e)*s}static interpolateVector(e,t,s){return[this.interpolate(e[0],t[0],s),this.interpolate(e[1],t[1],s),this.interpolate(e[2],t[2],s)]}static reset(){this.currentState={position:[0,1.5,5],target:[0,0,0],fov:45,isTransitioning:!1,currentPreset:"head-height"},this.notifyListeners()}static getConstraints(e){return e?{minDistance:1,maxDistance:20,enableDamping:!0,dampingFactor:.05}:{minDistance:1.5,maxDistance:6,enableDamping:!1,dampingFactor:.05}}};Vs.CAMERA_PRESETS=[{id:"front",name:"Front View",description:"Direct front view of the model",position:[0,1.5,5],target:[0,0,0],fov:45,transitionDuration:1e3,easing:"easeInOut"},{id:"side",name:"Side View",description:"Side perspective of the model",position:[5,1.5,0],target:[0,0,0],fov:45,transitionDuration:1e3,easing:"easeInOut"},{id:"top",name:"Top View",description:"Overhead view of the model",position:[0,8,0],target:[0,0,0],fov:45,transitionDuration:1e3,easing:"easeInOut"},{id:"isometric",name:"Isometric",description:"Classic isometric perspective",position:[4,2.5,4],target:[0,0,0],fov:45,transitionDuration:1e3,easing:"easeInOut"},{id:"close-up",name:"Close-up",description:"Detailed close-up view",position:[0,.8,2],target:[0,0,0],fov:60,transitionDuration:800,easing:"easeOut"},{id:"wide",name:"Wide Shot",description:"Wide angle view for context",position:[0,3,12],target:[0,0,0],fov:35,transitionDuration:1200,easing:"easeInOut"},{id:"dramatic",name:"Dramatic",description:"Low angle dramatic view",position:[4,.5,6],target:[0,1,0],fov:50,transitionDuration:1500,easing:"easeInOut"},{id:"head-height",name:"Head Height",description:"Natural head-height perspective",position:[0,1.5,4],target:[0,0,0],fov:45,transitionDuration:1e3,easing:"easeInOut"}],Vs.currentState={position:[0,1.5,5],target:[0,0,0],fov:45,isTransitioning:!1,currentPreset:"head-height"},Vs.transitionCallbacks=[];let zr=Vs;const Ns=class Ns{static async validateFile(e){const t=[],s=[],r=[];let i=0,a=0;for(const d of this.VALIDATION_RULES)try{const p=await d.validate(e);a+=d.weight,p.passed?i+=d.weight:t.push(`${d.name}: ${p.message}`)}catch{t.push(`${d.name}: Validation failed`)}const c=a>0?i/a:0,u=await this.generateMetadata(e);return this.generateSuggestions(u,t,s,r),{isValid:t.length===0,score:c,errors:t,warnings:s,suggestions:r,metadata:u}}static async generateMetadata(e){const t=e.type,s=e.size;let r=0,i=0,a="poor";if(t.startsWith("image/")){const c=await this.getImageDimensions(e);r=c.width,i=c.height,a=this.determineQuality(r,i,s,t)}else t==="application/pdf"&&(r=800,i=600,a="good");return{fileSize:s,format:t,dimensions:{width:r,height:i},quality:a}}static getImageDimensions(e){return new Promise(t=>{const s=new Image;s.onload=()=>{t({width:s.width,height:s.height})},s.onerror=()=>{t({width:0,height:0})},s.src=URL.createObjectURL(e)})}static determineQuality(e,t,s,r){const c=e*t*(r==="image/png"?1:r==="image/webp"?.95:.9),u=s<=5*1024*1024?1:s<=10*1024*1024?.7:s<=15*1024*1024?.4:.1,d=c*u;return d>=2e6?"excellent":d>=1e6?"good":d>=5e5?"fair":"poor"}static generateSuggestions(e,t,s,r){e.fileSize>10*1024*1024&&r.push("Consider compressing the image to improve loading speed"),e.format==="image/jpeg"&&e.quality==="excellent"&&r.push("Consider using PNG format for better quality"),(e.dimensions.width<800||e.dimensions.height<600)&&r.push("Low resolution may affect render quality"),(e.dimensions.width>4e3||e.dimensions.height>3e3)&&r.push("Very high resolution may impact performance"),e.quality==="poor"&&r.push("Consider using a higher quality image for better results"),t.length===0&&s.length===0&&r.push("File is well-optimized for 3D rendering")}static calculateBrightness(e){let t=0;const s=e.data;for(let r=0;r<s.length;r+=4){const i=s[r],a=s[r+1],c=s[r+2];t+=(i+a+c)/3}return t/(s.length/4)/255}static calculateContrast(e){const t=e.data,s=t.length/4;let r=0,i=0;for(let u=0;u<t.length;u+=4){const d=(t[u]+t[u+1]+t[u+2])/3;r+=d,i+=d*d}const a=r/s,c=i/s-a*a;return Math.sqrt(c)/255}static async validateForModel(e,t){const s=await this.validateFile(e);if(e.type.startsWith("image/")){const r=await this.getImageDimensions(e),i=r.width/r.height,a=t.width/t.height;Math.abs(i-a)>.1&&(s.warnings.push(`Aspect ratio (${i.toFixed(2)}) differs from model requirement (${a.toFixed(2)})`),s.suggestions.push("Consider cropping the image to match the model aspect ratio")),(r.width<t.width||r.height<t.height)&&(s.warnings.push(`Image resolution (${r.width}x${r.height}) is lower than recommended (${t.width}x${t.height})`),s.suggestions.push("Consider using a higher resolution image for better quality"))}return s}static getValidationRules(){return this.VALIDATION_RULES}static addValidationRule(e){this.VALIDATION_RULES.push(e)}};Ns.VALIDATION_RULES=[{id:"file-size",name:"File Size Check",description:"Validates file size is within acceptable limits",validate:async e=>{const s=e.size<=20971520;return{passed:s,message:s?void 0:`File size (${(e.size/1024/1024).toFixed(1)}MB) exceeds maximum (20MB)`}},weight:.2},{id:"format-support",name:"Format Support",description:"Checks if file format is supported",validate:async e=>{const s=["image/jpeg","image/png","image/webp","application/pdf"].includes(e.type);return{passed:s,message:s?void 0:`Unsupported format: ${e.type}`}},weight:.3},{id:"dimensions",name:"Image Dimensions",description:"Validates image dimensions are appropriate",validate:async e=>e.type==="application/pdf"?{passed:!0}:new Promise(t=>{const s=new Image;s.onload=()=>{const u=s.width>=200&&s.height>=200&&s.width<=8e3&&s.height<=8e3;t({passed:u,message:u?void 0:`Dimensions (${s.width}x${s.height}) must be between 200x200 and 8000x8000`})},s.onerror=()=>{t({passed:!1,message:"Unable to read image dimensions"})},s.src=URL.createObjectURL(e)}),weight:.25},{id:"aspect-ratio",name:"Aspect Ratio",description:"Checks if aspect ratio is reasonable",validate:async e=>e.type==="application/pdf"?{passed:!0}:new Promise(t=>{const s=new Image;s.onload=()=>{const r=s.width/s.height,i=.1,a=10,c=r>=i&&r<=a;t({passed:c,message:c?void 0:`Aspect ratio (${r.toFixed(2)}) is outside acceptable range (${i}-${a})`})},s.onerror=()=>{t({passed:!1,message:"Unable to calculate aspect ratio"})},s.src=URL.createObjectURL(e)}),weight:.15},{id:"image-quality",name:"Image Quality",description:"Analyzes image quality for 3D rendering",validate:async e=>e.type==="application/pdf"?{passed:!0}:new Promise(t=>{const s=document.createElement("canvas"),r=s.getContext("2d"),i=new Image;i.onload=()=>{s.width=i.width,s.height=i.height,r.drawImage(i,0,0);const a=r.getImageData(0,0,i.width,i.height),c=Ns.calculateBrightness(a),u=Ns.calculateContrast(a),d=.1,p=.9,_=.05,I=c>=d&&c<=p,S=u>=_,C=I&&S;t({passed:C,message:C?void 0:`Image quality issues: ${I?"":"Brightness outside range"}${!I&&!S?", ":""}${S?"":"Low contrast"}`})},i.onerror=()=>{t({passed:!1,message:"Unable to analyze image quality"})},i.src=URL.createObjectURL(e)}),weight:.1}];let co=Ns;const Wc=[{label:"Studio",value:"studio"},{label:"Sunset",value:"sunset"},{label:"Night",value:"night"},{label:"Dramatic",value:"dramatic"}],Hc=[{label:"PNG",value:"png"},{label:"JPEG",value:"jpeg"},{label:"WebP",value:"webp"}],ot=Pu((n,e)=>{const t=()=>{const a=[...He.getState().models];return console.log("getModels called:",{modelsCount:a.length}),a},s=t();return{uploadedImage:null,selectedModel:s.length>0?s[0]:null,texture:null,isLoading:!1,dragActive:!1,isDark:!1,imageAnalysis:null,validationResult:null,cameraPresets:zr.getPresets(),currentCameraPreset:"head-height",isImageOptimizing:!1,optimizationResult:null,imageRotation:0,imageScale:1,brightness:1,contrast:1,saturation:1,selfIllumination:.3,cameraPosition:[0,1,5],lightingPreset:Wc[0],showControls:!0,exportFormat:Hc[0],exportQuality:.9,modelSize:null,highlightedMesh:null,hiddenMeshes:[],history:[],historyIndex:-1,setUploadedImage:i=>{console.log("setUploadedImage called with:",i?"image data":"null"),n({uploadedImage:i}),i?(n({isLoading:!0}),new Cc().load(i,c=>{console.log("Texture loaded successfully:",c);try{c.colorSpace=Cu,c.anisotropy=Math.min(8,(typeof window<"u"&&window.devicePixelRatio||1)*4),c.generateMipmaps=!0,c.minFilter=Of,c.magFilter=Lf,c.premultiplyAlpha=!1,c.format=Uf,c.needsUpdate=!0}catch{}n({texture:c,isLoading:!1}),e().saveToHistory({image:i}),se("Texture loaded successfully!",{variant:"success"})},void 0,()=>{console.error("Failed to load texture"),n({isLoading:!1}),se("Failed to load texture.",{variant:"error"})})):(console.log("Clearing texture"),n({texture:null}))},setSelectedModel:i=>{const c=t().find(u=>u.value===i);c&&n({selectedModel:c})},setTexture:i=>n({texture:i}),setIsLoading:i=>n({isLoading:i}),setDragActive:i=>n({dragActive:i}),toggleTheme:()=>n(i=>({isDark:!i.isDark})),setImageRotation:i=>{n({imageRotation:i}),e().saveToHistory({rotation:i})},setImageScale:i=>{n({imageScale:i}),e().saveToHistory({scale:i})},setBrightness:i=>{n({brightness:i}),e().saveToHistory({brightness:i})},setContrast:i=>{n({contrast:i}),e().saveToHistory({contrast:i})},setSaturation:i=>{n({saturation:i}),e().saveToHistory({saturation:i})},setSelfIllumination:i=>{n({selfIllumination:i})},setLightingPreset:i=>{const a=Wc.find(c=>c.value===i);a&&n({lightingPreset:a})},setShowControls:i=>n({showControls:i}),setExportFormat:i=>{const a=Hc.find(c=>c.value===i);a&&n({exportFormat:a})},setExportQuality:i=>n({exportQuality:i}),setModelSize:i=>n({modelSize:i}),setHighlightedMesh:i=>n({highlightedMesh:i}),setHiddenMeshes:i=>n({hiddenMeshes:i}),toggleMeshVisibility:i=>n(a=>({hiddenMeshes:a.hiddenMeshes.includes(i)?a.hiddenMeshes.filter(c=>c!==i):[...a.hiddenMeshes,i]})),saveToHistory:i=>{const{uploadedImage:a,imageRotation:c,imageScale:u,brightness:d,contrast:p,saturation:_,history:I,historyIndex:S}=e(),C={image:a,rotation:c,scale:u,brightness:d,contrast:p,saturation:_,...i};n(k=>{const D=k.history.slice(0,k.historyIndex+1);D.push(C);const M=D.slice(-20);return{history:M,historyIndex:M.length-1}})},applyHistoryState:i=>{n({uploadedImage:i.image,imageRotation:i.rotation,imageScale:i.scale,brightness:i.brightness,contrast:i.contrast,saturation:i.saturation}),i.image?(n({isLoading:!0}),new Cc().load(i.image,c=>n({texture:c,isLoading:!1}),void 0,()=>n({isLoading:!1}))):n({texture:null})},handleUndo:()=>{const{history:i,historyIndex:a}=e();if(a>0){const c=a-1,u=i[c];e().applyHistoryState(u),n({historyIndex:c})}},handleRedo:()=>{const{history:i,historyIndex:a}=e();if(a<i.length-1){const c=a+1,u=i[c];e().applyHistoryState(u),n({historyIndex:c})}},canUndo:()=>e().historyIndex>0,canRedo:()=>e().historyIndex<e().history.length-1,handleImageUpload:async i=>{if(console.log("handleImageUpload called with file:",i),i)if(i.type.startsWith("image/")){console.log("Processing image file:",i.type);const a=new FileReader;a.onload=c=>{console.log("FileReader onload triggered");const u=c.target?.result,d=new Image;d.onload=()=>{const p=e().selectedModel;if(p?.requiredDimensions){const _=p.requiredDimensions.width,I=p.requiredDimensions.height,S=d.width,C=d.height,k=_/I,D=S/C;if(S!==_||C!==I){se(`Image must be exactly ${_}×${I}px to fit this model.`,{variant:"error",autoHideDuration:5e3});return}if(Math.abs(D-k)>.001){se(`Invalid aspect ratio. Expected ${k.toFixed(2)}.`,{variant:"error"});return}}e().setUploadedImage(u)},d.onerror=()=>{se("Failed to load image for validation.",{variant:"error"}),e().setUploadedImage(u)},d.src=u},a.onerror=c=>{console.error("FileReader error:",c)},a.readAsDataURL(i)}else console.log("Unsupported file type:",i.type),se("Please upload an image file.",{variant:"error"})},handleDrop:i=>{if(i.preventDefault(),i.stopPropagation(),n({dragActive:!1}),i.dataTransfer.files&&i.dataTransfer.files[0]){const a=i.dataTransfer.files[0];a.type.startsWith("image/")?e().handleImageUpload(a):se("Please drop an image file.",{variant:"error"})}},handleDownload:i=>{if(i){const{exportFormat:a,exportQuality:c}=e(),u=document.createElement("a");u.download=`screen-render.${a.value}`,u.href=i.toDataURL(`image/${a.value}`,c),u.click(),se("Render downloaded!",{variant:"success"})}else se("Could not find canvas to download.",{variant:"error"})},handleClearTexture:()=>{n({uploadedImage:null,texture:null,imageRotation:0,imageScale:1,brightness:1,contrast:1,saturation:1,imageAnalysis:null,validationResult:null,optimizationResult:null}),e().saveToHistory({image:null,rotation:0,scale:1,brightness:1,contrast:1,saturation:1}),se("Image cleared.",{variant:"info"})},analyzeImage:async i=>{try{n({isLoading:!0});const a=await Br.analyzeImage(i);n({imageAnalysis:a}),se("Image analysis completed!",{variant:"success"})}catch{se("Image analysis failed.",{variant:"error"})}finally{n({isLoading:!1})}},validateImage:async i=>{try{n({isLoading:!0});const a=await co.validateFile(i);n({validationResult:a}),a.isValid?se("Image validation passed!",{variant:"success"}):se(`Validation failed: ${a.errors[0]}`,{variant:"error"})}catch{se("Image validation failed.",{variant:"error"})}finally{n({isLoading:!1})}},optimizeImage:async i=>{try{n({isImageOptimizing:!0});const a=await Br.optimizeForRendering(i);n({optimizationResult:a}),a.optimizationApplied?se(`Image optimized! Size reduced by ${((1-a.compressionRatio)*100).toFixed(1)}%`,{variant:"success"}):se("Image is already optimized.",{variant:"info"})}catch{se("Image optimization failed.",{variant:"error"})}finally{n({isImageOptimizing:!1})}},switchCameraPreset:async i=>{try{await zr.switchToPreset(i),n({currentCameraPreset:i}),se("Camera preset switched!",{variant:"success"})}catch{se("Failed to switch camera preset.",{variant:"error"})}},autoOptimizeImage:async i=>{try{n({isImageOptimizing:!0}),await e().analyzeImage(i),await e().validateImage(i),await e().optimizeImage(i),se("Auto-optimization completed!",{variant:"success"})}catch{se("Auto-optimization failed.",{variant:"error"})}finally{n({isImageOptimizing:!1})}},getActiveModels:t,getSettings:()=>He.getState().settings,getAllowCameraControls:i=>{const a=He.getState(),c=a.models.find(d=>d.value===i);if(!c)return!1;if(a.isAdminAuthenticated)return!0;const u=a.settings;return!!c.allowCameraControls&&!!u?.allowUserCameraControls}}}),Ap=n=>{const e=[];return n.traverse(t=>{t instanceof oo&&e.push(t.name||"Unnamed Mesh")}),e},bp=({modelPath:n,onMeshesExtracted:e})=>{const t=pn(n);return G.useEffect(()=>{if(t&&t.scene){const s=Ap(t.scene);e(s)}},[t,e]),null},Sp=()=>{const{models:n,settings:e,isAdminPanelOpen:t,closeAdminPanel:s,addModel:r,updateModel:i,deleteModel:a,toggleModelActive:c,updateSettings:u,setModelVisibility:d}=He(),{selectedModel:p}=ot(),[_,I]=G.useState([]),[S,C]=G.useState(!1),[k,D]=G.useState(!1),[M,F]=G.useState(""),[B,Q]=G.useState([]),[de,ee]=G.useState(!1),E=N=>{I(N),C(!1)};G.useEffect(()=>{p&&p.modelPath?(C(!0),I([])):(I([]),C(!1))},[p]);const[g,v]=G.useState({name:"",value:"",modelPath:"",requiredDimensions:{width:1024,height:1024},visibleToUsers:!0,description:"",category:"",allowCameraControls:!0}),[T,A]=G.useState(!1),[w,y]=G.useState(null),[ze,ie]=G.useState(!1),Ye=async N=>{const _e=N.target.files?.[0];if(_e){if(!_e.name.toLowerCase().endsWith(".glb")&&!_e.name.toLowerCase().endsWith(".gltf")){se("Select a .glb or .gltf file",{variant:"error"});return}se("Place the file in /public and set the path below.",{variant:"info"})}},Xe=async()=>{const N=[];for(const _e of n)(!_e.modelPath||!_e.modelPath.startsWith("/"))&&N.push(_e.name);N.length?se(`Models with invalid path: ${N.join(", ")}`,{variant:"warning"}):se("All model paths look valid.",{variant:"success"})},Y=()=>{if(g.name&&g.value&&g.modelPath){const N={name:g.name,value:g.value,modelPath:g.modelPath,requiredDimensions:g.requiredDimensions||{width:1024,height:1024},visibleToUsers:g.visibleToUsers??!0,description:g.description||"",category:g.category||"",allowCameraControls:g.allowCameraControls??!0};r(N).then(()=>{He.getState().refreshData()}),v({name:"",value:"",modelPath:"",requiredDimensions:{width:1024,height:1024},visibleToUsers:!0,description:"",category:"",allowCameraControls:!0}),A(!1),F(""),se("Model added successfully!",{variant:"success"})}},qe=(N,_e)=>{window.confirm(`Are you sure you want to delete "${_e}"?`)&&(a(N),se("Model deleted successfully!",{variant:"success"}))},yt=N=>{y(N),ie(!0)},Jt=()=>{w&&w.name&&w.value&&w.modelPath&&(i(w.id,w),y(null),ie(!1),se("Model updated successfully!",{variant:"success"}))},Je=()=>{y(null),ie(!1)},me=n;return f.jsxs(Xf,{open:t,onClose:s,maxWidth:"lg",fullWidth:!0,children:[f.jsx(Jf,{sx:{p:0},children:f.jsxs(O,{display:"flex",alignItems:"center",justifyContent:"space-between",sx:{p:2,background:N=>N.palette.grey[100],borderBottom:N=>`1px solid ${N.palette.divider}`},children:[f.jsxs(O,{display:"flex",alignItems:"center",gap:1,children:[f.jsx(Zf,{}),f.jsx(K,{variant:"h6",children:"Admin Panel"}),f.jsx(Oe,{label:`${me.length} Models`,color:"primary",size:"small"})]}),f.jsxs(O,{display:"flex",gap:1,children:[f.jsx(ue,{size:"small",variant:"outlined",onClick:Xe,children:"Check Models"}),f.jsx(ue,{size:"small",variant:"contained",color:"error",onClick:s,children:"Close"})]})]})}),f.jsxs(ep,{children:[f.jsx(O,{display:"flex",gap:3,children:f.jsx(O,{flex:1,children:f.jsx(je,{variant:"outlined",children:f.jsxs(Ge,{children:[f.jsxs(O,{display:"flex",justifyContent:"space-between",alignItems:"center",mb:2,children:[f.jsx(K,{variant:"h6",children:"Models Management"}),f.jsx(ue,{startIcon:f.jsx(tp,{}),variant:"contained",onClick:()=>A(!T),size:"small",children:T?"Cancel":"Add Model"})]}),T&&f.jsxs(je,{sx:{mb:3,p:2,bgcolor:"grey.50",border:N=>`1px dashed ${N.palette.divider}`},children:[f.jsx(K,{variant:"subtitle1",gutterBottom:!0,children:"Add New Model"}),f.jsxs(O,{display:"flex",flexDirection:"column",gap:2,children:[f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Model Name",value:g.name,onChange:N=>v({...g,name:N.target.value}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Model Value",value:g.value,onChange:N=>v({...g,value:N.target.value}),size:"small"})})]}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Category",value:g.category,onChange:N=>v({...g,category:N.target.value}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Description",value:g.description,onChange:N=>v({...g,description:N.target.value}),size:"small"})})]}),f.jsxs(O,{children:[f.jsx(K,{variant:"subtitle2",gutterBottom:!0,children:"GLB/GLTF Model Path"}),f.jsx(Le,{severity:"info",sx:{mb:2},children:"Place your .glb/.gltf file in the public folder and enter its path (e.g. /MyModel.glb)."}),f.jsxs(O,{display:"flex",gap:2,alignItems:"center",children:[f.jsxs(ue,{component:"label",variant:"outlined",startIcon:f.jsx(No,{}),disabled:k,sx:{minWidth:200},children:[k?"Uploading...":"Choose GLB File",f.jsx("input",{type:"file",hidden:!0,accept:".glb,.gltf",onChange:Ye})]}),M&&f.jsx(Oe,{label:"Uploaded ✓",color:"success",size:"small"})]})]}),f.jsx(Ue,{fullWidth:!0,label:"Model Path (Auto-filled from upload)",value:g.modelPath,onChange:N=>v({...g,modelPath:N.target.value}),size:"small",placeholder:"Will be auto-filled when you upload a GLB file",disabled:!!M}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Required Width",type:"number",value:g.requiredDimensions?.width||1920,onChange:N=>v({...g,requiredDimensions:{...g.requiredDimensions,width:parseInt(N.target.value)||1920,height:g.requiredDimensions?.height||1080}}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Required Height",type:"number",value:g.requiredDimensions?.height||1080,onChange:N=>v({...g,requiredDimensions:{...g.requiredDimensions,width:g.requiredDimensions?.width||1920,height:parseInt(N.target.value)||1080}}),size:"small"})})]}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(Vn,{control:f.jsx(Nn,{checked:g.visibleToUsers??!0,onChange:N=>v({...g,visibleToUsers:N.target.checked})}),label:"Visible to Users"}),f.jsx(Vn,{control:f.jsx(Nn,{checked:g.allowCameraControls??!0,onChange:N=>v({...g,allowCameraControls:N.target.checked})}),label:"Allow Camera Controls"})]}),f.jsxs(O,{display:"flex",gap:1,children:[f.jsx(ue,{startIcon:f.jsx(Mc,{}),variant:"contained",onClick:Y,disabled:!g.name||!g.value||!g.modelPath,size:"small",children:"Save Model"}),f.jsx(ue,{startIcon:f.jsx(Oc,{}),variant:"outlined",onClick:()=>A(!1),size:"small",children:"Cancel"})]})]})]}),ze&&w&&f.jsxs(je,{sx:{mb:3,p:2,bgcolor:"blue.50"},children:[f.jsxs(K,{variant:"subtitle1",gutterBottom:!0,children:["Edit Model: ",w.name]}),f.jsxs(O,{display:"flex",flexDirection:"column",gap:2,children:[f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Model Name",value:w.name,onChange:N=>y({...w,name:N.target.value}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Model Value",value:w.value,onChange:N=>y({...w,value:N.target.value}),size:"small"})})]}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Category",value:w.category||"",onChange:N=>y({...w,category:N.target.value}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Description",value:w.description||"",onChange:N=>y({...w,description:N.target.value}),size:"small"})})]}),f.jsx(Ue,{fullWidth:!0,label:"Model Path",value:w.modelPath,onChange:N=>y({...w,modelPath:N.target.value}),size:"small"}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Required Width",type:"number",value:w.requiredDimensions?.width||1920,onChange:N=>y({...w,requiredDimensions:{...w.requiredDimensions,width:parseInt(N.target.value)||1920,height:w.requiredDimensions?.height||1080}}),size:"small"})}),f.jsx(O,{flex:1,children:f.jsx(Ue,{fullWidth:!0,label:"Required Height",type:"number",value:w.requiredDimensions?.height||1080,onChange:N=>y({...w,requiredDimensions:{...w.requiredDimensions,width:w.requiredDimensions?.width||1920,height:parseInt(N.target.value)||1080}}),size:"small"})})]}),f.jsxs(O,{display:"flex",gap:2,children:[f.jsx(Vn,{control:f.jsx(Nn,{checked:w.visibleToUsers??!0,onChange:N=>y({...w,visibleToUsers:N.target.checked})}),label:"Visible to Users"}),f.jsx(Vn,{control:f.jsx(Nn,{checked:w.allowCameraControls??!0,onChange:N=>y({...w,allowCameraControls:N.target.checked})}),label:"Allow Camera Controls"})]}),f.jsxs(O,{display:"flex",gap:1,children:[f.jsx(ue,{startIcon:f.jsx(Mc,{}),variant:"contained",onClick:Jt,disabled:!w.name||!w.value||!w.modelPath,size:"small",children:"Save Changes"}),f.jsx(ue,{startIcon:f.jsx(Oc,{}),variant:"outlined",onClick:Je,size:"small",children:"Cancel"})]})]})]}),f.jsxs(Lc,{defaultExpanded:!0,sx:{mb:2},children:[f.jsx(Uc,{expandIcon:f.jsx(Fc,{}),children:f.jsx(K,{variant:"subtitle1",fontWeight:"bold",children:"File Guidance"})}),f.jsx(jc,{children:f.jsx(Le,{severity:"info",children:"Place your .glb/.gltf file under the app's public directory and set the path (e.g. /MyModel.glb). This app is static and does not upload files to a server."})})]}),f.jsxs(Lc,{defaultExpanded:!0,sx:{mb:2},children:[f.jsx(Uc,{expandIcon:f.jsx(Fc,{}),children:f.jsxs(K,{variant:"subtitle1",fontWeight:"bold",children:["Models (",me.length,")"]})}),f.jsx(jc,{children:f.jsx(Bc,{dense:!0,sx:{maxHeight:360,overflow:"auto"},children:me.map(N=>f.jsx(zc,{sx:{border:"1px solid",borderColor:"divider",borderRadius:1,mb:1},secondaryAction:f.jsxs(O,{display:"flex",gap:1,alignItems:"center",children:[f.jsx(Vn,{control:f.jsx(Nn,{size:"small",checked:N.visibleToUsers,onChange:_e=>d(N.id,_e.target.checked)}),label:N.visibleToUsers?"Shown":"Hidden"}),f.jsx(Nt,{title:"Edit Model",children:f.jsx(jr,{onClick:()=>yt(N),color:"primary",size:"small",children:f.jsx(np,{})})}),f.jsx(Nt,{title:"Delete Model",children:f.jsx(jr,{onClick:()=>qe(N.id,N.name),color:"error",size:"small",children:f.jsx(sp,{})})})]}),children:f.jsx(qc,{primary:f.jsxs(O,{display:"flex",alignItems:"center",gap:1,flexWrap:"wrap",children:[f.jsx(K,{variant:"subtitle2",children:N.name}),N.category&&f.jsx(Oe,{label:N.category,size:"small",variant:"outlined"}),!N.visibleToUsers&&f.jsx(Oe,{label:"Hidden",size:"small",color:"warning",variant:"outlined"})]}),secondary:f.jsxs(O,{children:[f.jsxs(K,{variant:"caption",display:"block",children:["Path: ",N.modelPath]}),f.jsxs(K,{variant:"caption",display:"block",children:["Size: ",N.requiredDimensions.width,"×",N.requiredDimensions.height,"px"]}),N.description&&f.jsx(K,{variant:"caption",display:"block",children:N.description})]})})},N.id))})})]})]})})})}),f.jsx(O,{mt:3,children:f.jsx(je,{children:f.jsxs(Ge,{children:[f.jsxs(O,{display:"flex",alignItems:"center",gap:1,mb:2,children:[f.jsx(rp,{}),f.jsx(K,{variant:"h6",children:"Selected Model Mesh Names"}),p&&f.jsx(Oe,{label:p.name,color:"primary",size:"small"})]}),p?S?f.jsx(O,{display:"flex",alignItems:"center",gap:1,children:f.jsx(K,{variant:"body2",color:"text.secondary",children:"Loading mesh names..."})}):_.length===0?f.jsx(Le,{severity:"warning",children:"No meshes found in the selected model. This might indicate an issue with the model file or structure."}):f.jsxs(on,{variant:"outlined",sx:{p:2,maxHeight:300,overflow:"auto"},children:[f.jsxs(K,{variant:"subtitle2",gutterBottom:!0,children:["Found ",_.length," mesh(es):"]}),f.jsx(Bc,{dense:!0,children:_.map((N,_e)=>f.jsx(zc,{sx:{py:.5},children:f.jsx(qc,{primary:f.jsx(K,{variant:"body2",fontFamily:"monospace",children:N})})},_e))})]}):f.jsx(Le,{severity:"info",children:"No model is currently selected. Select a model to view its mesh names."}),p&&p.modelPath&&f.jsx(bp,{modelPath:p.modelPath,onMeshesExtracted:E})]})})})]}),f.jsx(ip,{children:f.jsx(ue,{onClick:s,children:"Close"})})]})},Rp=({onFileUpload:n,onExport:e,onClearImage:t,onAdminLogin:s,onUserLogin:r,onUserRegister:i,onLogout:a,onGuestLogin:c,selectedModel:u,texture:d,isUploading:p})=>{const{isAdminAuthenticated:_,isUserAuthenticated:I}=He();return f.jsxs(f.Fragment,{children:[f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Upload Image"}),f.jsx(ue,{fullWidth:!0,variant:"contained",size:"medium",startIcon:f.jsx(No,{}),onClick:n,disabled:p,sx:{mb:1},children:d?"Change Image":"Upload Image"}),d&&f.jsx(Le,{severity:"success",sx:{mt:1},children:"File loaded successfully"}),d&&f.jsx(ue,{fullWidth:!0,variant:"outlined",size:"small",startIcon:f.jsx(Ss,{}),onClick:t,sx:{mt:1},children:"Clear File"})]})}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(ue,{fullWidth:!0,variant:"contained",size:"large",color:"success",startIcon:f.jsx(Ss,{}),onClick:e,disabled:!u||!d||p,sx:{py:1.5,fontSize:"1rem",fontWeight:"bold"},children:"Generate Render"}),!u&&f.jsx(Le,{severity:"info",sx:{mt:1},children:"Please select a model first"}),!d&&u&&f.jsx(Le,{severity:"info",sx:{mt:1},children:"Please upload an image"})]})})]})},Cp=(n,e)=>n?{type:"admin",permissions:{canUploadImages:!0,canUseCameraControls:!0,canAccessAdminPanel:!0,canManageModels:!0,canManageSettings:!0,canExportRenders:!0,canUseAdvancedFeatures:!0}}:{type:"user",permissions:{canUploadImages:!0,canUseCameraControls:!1,canAccessAdminPanel:!1,canManageModels:!1,canManageSettings:!1,canExportRenders:!0,canUseAdvancedFeatures:!1}},Pp=(n,e)=>n?"Administrator":"User",xp=(n,e)=>n,kp=(n,e)=>n,Dp=(n,e)=>n?360:320,ku=(n,e)=>n?2:0,Du=(n,e)=>n?"background.paper":"transparent",Vu=(n,e)=>n?3:0,Vp=(n,e)=>n?{minDistance:1,maxDistance:20,enableDamping:!0,dampingFactor:.05}:{minDistance:3,maxDistance:3,enableDamping:!1,dampingFactor:.05},Np=()=>[0,0,1.9],Mp=()=>[0,1,5],Op=({onFileUpload:n,onExport:e,onClearImage:t,onOpenAdminPanel:s,onLogout:r,selectedModel:i,texture:a,isUploading:c,showControls:u,onToggleControls:d})=>{const{isAdminAuthenticated:p,isUserAuthenticated:_}=He(),I=Cp(p),S=Pp(p);return f.jsxs(f.Fragment,{children:[f.jsx(je,{sx:{mb:2},children:f.jsx(Ge,{sx:{pb:1},children:f.jsxs(O,{display:"flex",alignItems:"center",gap:1,mb:2,children:[f.jsx(op,{sx:{bgcolor:"error.main"},children:f.jsx(ao,{})}),f.jsxs(O,{flexGrow:1,children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",children:S}),f.jsx(Oe,{label:I.type,size:"small",color:"error"})]}),f.jsx(ue,{variant:"outlined",size:"small",startIcon:f.jsx(ap,{}),onClick:r,color:"error",children:"Logout"})]})})}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Select Model"}),f.jsx(Le,{severity:"info",sx:{mb:1},children:"Admin can manage models in the Admin Panel"})]})}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Upload Image"}),f.jsx(ue,{fullWidth:!0,variant:"contained",size:"medium",startIcon:f.jsx(No,{}),onClick:n,disabled:c,sx:{mb:1},children:a?"Change Image":"Upload Image"}),a&&f.jsx(Le,{severity:"success",sx:{mt:1},children:"File loaded successfully"}),a&&f.jsx(ue,{fullWidth:!0,variant:"outlined",size:"small",startIcon:f.jsx(Ss,{}),onClick:t,sx:{mt:1},children:"Clear File"})]})}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Admin Controls"}),f.jsxs(O,{display:"flex",flexDirection:"column",gap:2,children:[f.jsx(Vn,{control:f.jsx(Nn,{checked:u,onChange:C=>d(C.target.checked),size:"small"}),label:"Camera Controls",sx:{"& .MuiFormControlLabel-label":{fontSize:"0.75rem"}}}),f.jsx(ue,{fullWidth:!0,variant:"outlined",size:"small",startIcon:f.jsx(Ss,{}),onClick:e,disabled:!i||!a,children:"Export Render"})]})]})}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(ue,{fullWidth:!0,variant:"contained",size:"large",color:"success",startIcon:f.jsx(Ss,{}),onClick:e,disabled:!i||!a||c,sx:{py:1.5,fontSize:"1rem",fontWeight:"bold"},children:"Generate Render"}),!i&&f.jsx(Le,{severity:"info",sx:{mt:1},children:"Please select a model first"}),!a&&i&&f.jsx(Le,{severity:"info",sx:{mt:1},children:"Please upload an image"})]})}),f.jsx(je,{children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Admin Panel"}),f.jsx(K,{variant:"caption",color:"text.secondary",sx:{mb:2,display:"block"},children:"Manage models, settings, and user data"}),f.jsx(ue,{fullWidth:!0,variant:"contained",startIcon:f.jsx(ao,{}),onClick:s,color:"error",children:"Open Admin Panel"})]})})]})},Lp=()=>{const{selectedModel:n,setSelectedModel:e,texture:t,setTexture:s,uploadedImage:r,setUploadedImage:i,imageRotation:a,setImageRotation:c,imageScale:u,setImageScale:d,brightness:p,setBrightness:_,contrast:I,setContrast:S,saturation:C,setSaturation:k,selfIllumination:D,setSelfIllumination:M,lightingPreset:F,setLightingPreset:B,showControls:Q,setShowControls:de,exportFormat:ee,setExportFormat:E,exportQuality:g,setExportQuality:v,saveToHistory:T,handleUndo:A,handleRedo:w,canUndo:y,canRedo:ze,handleDownload:ie,handleImageUpload:Ye,isLoading:Xe}=ot(),{models:Y,settings:qe,isAdminPanelOpen:yt,closeAdminPanel:Jt,addModel:Je,updateModel:me,deleteModel:N,toggleModelActive:_e,updateSettings:xa,isAdminAuthenticated:$e,isUserAuthenticated:ka,currentUser:Da,openAdminPanel:Zt,logout:wn,logoutUser:rs,createGuestUser:is,isFirebaseConnected:tr,firebaseError:nr}=He(),Pt=$e?Y:Y.filter(H=>H.visibleToUsers);G.useEffect(()=>{Pt.length>0&&(!n||!Pt.find(H=>H.value===n.value))&&e(Pt[0].value)},[Pt,n,e]);const sr=G.useRef(null),[Tn,An]=G.useState(null),os=H=>{const ae=H.target.files?.[0];console.log("File upload triggered:",ae),ae&&(console.log("File details:",{name:ae.name,type:ae.type,size:ae.size}),ae.type.startsWith("image/")?Ye(ae):se("Please upload an image file.",{variant:"error"}))};G.useEffect(()=>{if(!r||!n){An(null);return}const H=new Image;H.onload=()=>{const ae=n.requiredDimensions,Sn=H.width===ae.width&&H.height===ae.height;An({valid:Sn,actual:{w:H.width,h:H.height}})},H.onerror=()=>An(null),H.src=r},[r,n]);const as=()=>{const H=document.querySelector("canvas");H&&ie(H)},rr=()=>{i(null),s(null)},cs=()=>{is(),se("Logged in as guest!",{variant:"success"})},bn=()=>{$e?wn():rs()},ls=()=>{sr.current?.click()};return f.jsxs(f.Fragment,{children:[f.jsxs(on,{elevation:Vu($e),sx:{width:320,height:"100vh",overflow:"auto",backgroundColor:Du($e),p:ku($e)},children:[f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"3D Texturing"}),f.jsx(K,{variant:"caption",color:"text.secondary",children:"Choose a model, upload an image (exact size), then generate."})]})}),f.jsx("input",{ref:sr,type:"file",accept:"image/*",onChange:os,style:{display:"none"}}),f.jsx(je,{sx:{mb:2},children:f.jsxs(Ge,{sx:{pb:1},children:[f.jsx(K,{variant:"subtitle2",fontWeight:"bold",gutterBottom:!0,children:"Model Selection"}),f.jsxs(cp,{fullWidth:!0,size:"small",children:[f.jsx(lp,{children:"Model"}),f.jsx(up,{value:n?.value||"",onChange:H=>e(H.target.value),label:"Model",children:Pt.map(H=>f.jsx(hp,{value:H.value,children:f.jsx(Nt,{title:`Requires ${H.requiredDimensions.width}×${H.requiredDimensions.height}px`,placement:"right",arrow:!0,children:f.jsxs(O,{display:"flex",alignItems:"center",gap:1,children:[f.jsx(K,{variant:"body2",children:H.name}),H.category&&f.jsx(Oe,{label:H.category,size:"small",variant:"outlined"})]})})},H.id))})]}),n&&f.jsxs(O,{mt:1,display:"flex",alignItems:"center",gap:1,flexWrap:"wrap",children:[f.jsx(Nt,{title:"Required image size",placement:"top",arrow:!0,children:f.jsx(Oe,{size:"small",label:`${n.requiredDimensions.width}×${n.requiredDimensions.height}px`})}),!$e&&f.jsx(Nt,{title:"Users have a fixed camera angle",placement:"top",arrow:!0,children:f.jsx(Oe,{size:"small",label:"Fixed camera",variant:"outlined"})}),$e&&f.jsx(Nt,{title:"Admin camera controls enabled",placement:"top",arrow:!0,children:f.jsx(Oe,{size:"small",label:"Controls on",color:"success",variant:"outlined"})}),qe?.showValidationChipsForUsers!==!1&&Tn&&(Tn.valid?f.jsx(Nt,{title:"Image matches required size",placement:"top",arrow:!0,children:f.jsx(Oe,{size:"small",label:"Image OK",color:"success"})}):f.jsx(Nt,{title:`Current: ${Tn.actual?.w}×${Tn.actual?.h}px`,placement:"top",arrow:!0,children:f.jsx(Oe,{size:"small",label:"Wrong size",color:"warning"})}))]})]})}),$e?f.jsx(Op,{onFileUpload:ls,onExport:as,onClearImage:rr,onOpenAdminPanel:Zt,onLogout:bn,selectedModel:n,texture:t,isUploading:Xe,showControls:Q,onToggleControls:de}):f.jsx(Rp,{onFileUpload:ls,onExport:as,onClearImage:rr,onAdminLogin:()=>Zt(),onUserLogin:()=>{},onUserRegister:()=>{},onLogout:bn,onGuestLogin:cs,selectedModel:n,texture:t,isUploading:Xe})]}),yt&&f.jsx(Sp,{})]})},Up=({onToggleTheme:n,isDark:e})=>{const{isAdminAuthenticated:t,isUserAuthenticated:s}=He(),i=(typeof window>"u"?!1:new URLSearchParams(window.location.search).get("admin")==="1")||t,a=s&&!t;return f.jsx(dp,{position:"static",elevation:i?4:1,sx:{bgcolor:i?"error.main":"primary.main",borderBottom:i?"2px solid":"none",borderColor:"error.dark"},children:f.jsxs(fp,{children:[f.jsx(O,{sx:{display:"flex",alignItems:"center",flex:1},children:f.jsxs(K,{variant:"h6",component:"div",sx:{fontWeight:"bold"},children:["3D Model Renderer",i&&f.jsx(Oe,{label:"ADMIN",size:"small",color:"warning",sx:{ml:2,fontSize:"0.6rem",fontWeight:"bold"}})]})}),f.jsxs(O,{sx:{display:"flex",alignItems:"center",gap:1},children:[i&&f.jsxs(f.Fragment,{children:[f.jsx(Oe,{icon:f.jsx(ao,{}),label:"ADMIN MODE",color:"warning",size:"small",sx:{fontWeight:"bold"}}),f.jsx($c,{orientation:"vertical",flexItem:!0,sx:{mx:1}})]}),a&&f.jsxs(f.Fragment,{children:[f.jsx(Oe,{icon:f.jsx(xu,{}),label:"USER MODE",color:"info",size:"small",sx:{fontWeight:"bold"}}),f.jsx($c,{orientation:"vertical",flexItem:!0,sx:{mx:1}})]}),f.jsx(jr,{onClick:n,color:"inherit",sx:{bgcolor:"rgba(255,255,255,0.1)","&:hover":{bgcolor:"rgba(255,255,255,0.2)"}},children:e?f.jsx(pp,{}):f.jsx(mp,{})})]})]})})};function Fp({url:n}){const e=pn(n),{texture:t,imageRotation:s,imageScale:r,highlightedMesh:i,hiddenMeshes:a}=ot(),c=Array.isArray(e)?e[0]?.scene:e?.scene,u=G.useMemo(()=>{if(!c)return null;const d=new Ff,p=c.clone(),_=new Pc().setFromObject(p),I=_.getCenter(new xc),S=_.min.clone();p.position.set(-I.x,-S.y,-I.z);let C=0;if(p.traverse(M=>{if(M instanceof oo&&M.material){const F=a.includes(M.name);M.visible=!F;const B=i===M.name,Q=M.name.toLowerCase(),de=Q.includes("cylinder")||Q.includes("plane"),ee=(E,g)=>{E instanceof Ir&&(E.emissive=new Hi(g?16776960:0),E.emissiveIntensity=g?.8:0,E.needsUpdate=!0)};if(Array.isArray(M.material)?M.material.forEach(E=>ee(E,B)):ee(M.material,B),t&&!de){const E=g=>{(g instanceof Ir||g instanceof kc||g instanceof Dc||g instanceof Vc)&&(g.map=t,g.map.rotation=s*(Math.PI/180),g.map.flipY=!1,g.map.wrapS=Nc,g.map.wrapT=Nc,g.map.repeat.set(1,1),g.map.offset.set(0,0),g.map.center.set(.5,.5),g.map.needsUpdate=!0,"color"in g&&(g.color=new Hi(16777215)),"transparent"in g&&(g.transparent=!1),"opacity"in g&&(g.opacity=1),g instanceof Ir&&(g.metalness=.02,g.roughness=.5,g.emissive=new Hi(0),g.emissiveIntensity=0,g.envMapIntensity=.3),g.needsUpdate=!0,C+=1)};Array.isArray(M.material)?M.material.forEach(E):E(M.material)}}}),t&&C===0){let M=!1;p.traverse(F=>{if(!M&&F instanceof oo&&F.material){const B=F.name.toLowerCase();if(B.includes("cylinder")||B.includes("plane"))return;const de=ee=>{(ee instanceof Ir||ee instanceof kc||ee instanceof Dc||ee instanceof Vc)&&(ee.map=t,ee.map.flipY=!1,ee.map.needsUpdate=!0,M=!0)};Array.isArray(F.material)?F.material.forEach(de):de(F.material)}})}d.add(p),d.scale.setScalar(r);const D=new Pc().setFromObject(d).getSize(new xc);return setTimeout(()=>ot.getState().setModelSize(D),0),d},[c,t,s,r,i,a]);return c?u?f.jsx("primitive",{object:u}):f.jsxs("mesh",{children:[f.jsx("boxGeometry",{args:[1,1,1]}),f.jsx("meshStandardMaterial",{color:"orange"})]}):f.jsxs("mesh",{children:[f.jsx("boxGeometry",{args:[1,1,1]}),f.jsx("meshStandardMaterial",{color:"orange"})]})}function jp(){const{selectedModel:n,texture:e,imageRotation:t,imageScale:s,highlightedMesh:r,hiddenMeshes:i}=ot();console.log("ScreenModel render:",{selectedModel:n?.name,hasTexture:!!e,textureUrl:e?.image?.src,imageRotation:t,imageScale:s});const[a,c]=G.useState(!0),[u,d]=G.useState(null),[p,_]=G.useState(0),[I,S]=G.useState(!1),[C,k]=G.useState(null);if(G.useEffect(()=>{n&&(c(!0),d(null),_(F=>F+1),S(!1),k(null))},[n]),G.useEffect(()=>{n?.modelPath&&k(null)},[n]),G.useEffect(()=>()=>{e&&e.dispose()},[e]),!n)return f.jsxs("mesh",{children:[f.jsx("boxGeometry",{args:[1,1,1]}),f.jsx("meshStandardMaterial",{color:"purple"})]});if(e&&!n)return f.jsxs("mesh",{children:[f.jsx("boxGeometry",{args:[1,1,1]}),f.jsx("meshStandardMaterial",{map:e})]});const{modelPath:D}=n,M=C||D;return M?f.jsx(Fp,{url:M}):f.jsxs("mesh",{children:[f.jsx("boxGeometry",{args:[1,1,1]}),f.jsx("meshStandardMaterial",{color:"yellow"})]})}pn.preload("/Screen.glb");pn.preload("/Table-stand.glb");pn.preload("/Banner1.glb");pn.preload("/Main Panel- Feet Version 2.glb");pn.preload("/Main Panel- Version 2.glb");const Bp=()=>{};var Gc={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nu=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},zp=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=n[t++],a=n[t++],c=n[t++],u=((r&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=n[t++],a=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Mu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const i=n[r],a=r+1<n.length,c=a?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,p=i>>2,_=(i&3)<<4|c>>4;let I=(c&15)<<2|d>>6,S=d&63;u||(S=64,a||(I=64)),s.push(t[p],t[_],t[I],t[S])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Nu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):zp(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const _=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||d==null||_==null)throw new qp;const I=i<<2|c>>4;if(s.push(I),d!==64){const S=c<<4&240|d>>2;if(s.push(S),_!==64){const C=d<<6&192|_;s.push(C)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class qp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const $p=function(n){const e=Nu(n);return Mu.encodeByteArray(e,!0)},qr=function(n){return $p(n).replace(/\./g,"")},Ou=function(n){try{return Mu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hp=()=>Wp().__FIREBASE_DEFAULTS__,Gp=()=>{if(typeof process>"u"||typeof Gc>"u")return;const n=Gc.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Kp=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Ou(n[1]);return e&&JSON.parse(e)},fi=()=>{try{return Bp()||Hp()||Gp()||Kp()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Lu=n=>fi()?.emulatorHosts?.[n],Uu=n=>{const e=Lu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Fu=()=>fi()?.config,ju=n=>fi()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Mo(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bu(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a={iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...n};return[qr(JSON.stringify(t)),qr(JSON.stringify(a)),""].join(".")}const Rs={};function Yp(){const n={prod:[],emulator:[]};for(const e of Object.keys(Rs))Rs[e]?n.emulator.push(e):n.prod.push(e);return n}function Xp(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Kc=!1;function Oo(n,e){if(typeof window>"u"||typeof document>"u"||!mn(window.location.host)||Rs[n]===e||Rs[n]||Kc)return;Rs[n]=e;function t(I){return`__firebase__banner__${I}`}const s="__firebase__banner",i=Yp().prod.length>0;function a(){const I=document.getElementById(s);I&&I.remove()}function c(I){I.style.display="flex",I.style.background="#7faaf0",I.style.position="fixed",I.style.bottom="5px",I.style.left="5px",I.style.padding=".5em",I.style.borderRadius="5px",I.style.alignItems="center"}function u(I,S){I.setAttribute("width","24"),I.setAttribute("id",S),I.setAttribute("height","24"),I.setAttribute("viewBox","0 0 24 24"),I.setAttribute("fill","none"),I.style.marginLeft="-6px"}function d(){const I=document.createElement("span");return I.style.cursor="pointer",I.style.marginLeft="16px",I.style.fontSize="24px",I.innerHTML=" &times;",I.onclick=()=>{Kc=!0,a()},I}function p(I,S){I.setAttribute("id",S),I.innerText="Learn more",I.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",I.setAttribute("target","__blank"),I.style.paddingLeft="5px",I.style.textDecoration="underline"}function _(){const I=Xp(s),S=t("text"),C=document.getElementById(S)||document.createElement("span"),k=t("learnmore"),D=document.getElementById(k)||document.createElement("a"),M=t("preprendIcon"),F=document.getElementById(M)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(I.created){const B=I.element;c(B),p(D,k);const Q=d();u(F,M),B.append(F,C,D,Q),document.body.appendChild(B)}i?(C.innerText="Preview backend disconnected.",F.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(F.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ne(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Jp(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ne())}function Zp(){const n=fi()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function em(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function tm(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function nm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function sm(){const n=Ne();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function rm(){return!Zp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function im(){try{return typeof indexedDB=="object"}catch{return!1}}function om(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{e(r.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const am="FirebaseError";class gt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=am,Object.setPrototypeOf(this,gt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,$s.prototype.create)}}class $s{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?cm(i,s):"Error",c=`${this.serviceName}: ${a} (${r}).`;return new gt(r,c,s)}}function cm(n,e){return n.replace(lm,(t,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const lm=/\{\$([^}]+)}/g;function um(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function ln(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const i=n[r],a=e[r];if(Qc(i)&&Qc(a)){if(!ln(i,a))return!1}else if(i!==a)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function Qc(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ws(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function hm(n,e){const t=new dm(n,e);return t.subscribe.bind(t)}class dm{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");fm(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Gi),r.error===void 0&&(r.error=Gi),r.complete===void 0&&(r.complete=Gi);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function fm(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Gi(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Be(n){return n&&n._delegate?n._delegate:n}class Wt{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pm{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Qp;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),s=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(r){if(s)return null;throw r}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gm(e))try{this.getOrInitializeService({instanceIdentifier:rn})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=rn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=rn){return this.instances.has(e)}getOptions(e=rn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);s===c&&a.resolve(r)}return r}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),r=this.onInitCallbacks.get(s)??new Set;r.add(e),this.onInitCallbacks.set(s,r);const i=this.instances.get(s);return i&&e(i,s),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:mm(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=rn){return this.component?this.component.multipleInstances?e:rn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function mm(n){return n===rn?void 0:n}function gm(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _m{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new pm(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var X;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(X||(X={}));const ym={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},vm=X.INFO,Im={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},Em=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=Im[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Lo{constructor(e){this.name=e,this._logLevel=vm,this._logHandler=Em,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ym[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}}const wm=(n,e)=>e.some(t=>n instanceof t);let Yc,Xc;function Tm(){return Yc||(Yc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Am(){return Xc||(Xc=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const zu=new WeakMap,lo=new WeakMap,qu=new WeakMap,Ki=new WeakMap,Uo=new WeakMap;function bm(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(jt(n.result)),r()},a=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&zu.set(t,n)}).catch(()=>{}),Uo.set(e,n),e}function Sm(n){if(lo.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),r()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});lo.set(n,e)}let uo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return lo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||qu.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return jt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Rm(n){uo=n(uo)}function Cm(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Qi(this),e,...t);return qu.set(s,e.sort?e.sort():[e]),jt(s)}:Am().includes(n)?function(...e){return n.apply(Qi(this),e),jt(zu.get(this))}:function(...e){return jt(n.apply(Qi(this),e))}}function Pm(n){return typeof n=="function"?Cm(n):(n instanceof IDBTransaction&&Sm(n),wm(n,Tm())?new Proxy(n,uo):n)}function jt(n){if(n instanceof IDBRequest)return bm(n);if(Ki.has(n))return Ki.get(n);const e=Pm(n);return e!==n&&(Ki.set(n,e),Uo.set(e,n)),e}const Qi=n=>Uo.get(n);function xm(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){const a=indexedDB.open(n,e),c=jt(a);return s&&a.addEventListener("upgradeneeded",u=>{s(jt(a.result),u.oldVersion,u.newVersion,jt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const km=["get","getKey","getAll","getAllKeys","count"],Dm=["put","add","delete","clear"],Yi=new Map;function Jc(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Yi.get(e))return Yi.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=Dm.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||km.includes(t)))return;const i=async function(a,...c){const u=this.transaction(a,r?"readwrite":"readonly");let d=u.store;return s&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),r&&u.done]))[0]};return Yi.set(e,i),i}Rm(n=>({...n,get:(e,t,s)=>Jc(e,t)||n.get(e,t,s),has:(e,t)=>!!Jc(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vm{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Nm(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Nm(n){return n.getComponent()?.type==="VERSION"}const ho="@firebase/app",Zc="0.14.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const At=new Lo("@firebase/app"),Mm="@firebase/app-compat",Om="@firebase/analytics-compat",Lm="@firebase/analytics",Um="@firebase/app-check-compat",Fm="@firebase/app-check",jm="@firebase/auth",Bm="@firebase/auth-compat",zm="@firebase/database",qm="@firebase/data-connect",$m="@firebase/database-compat",Wm="@firebase/functions",Hm="@firebase/functions-compat",Gm="@firebase/installations",Km="@firebase/installations-compat",Qm="@firebase/messaging",Ym="@firebase/messaging-compat",Xm="@firebase/performance",Jm="@firebase/performance-compat",Zm="@firebase/remote-config",eg="@firebase/remote-config-compat",tg="@firebase/storage",ng="@firebase/storage-compat",sg="@firebase/firestore",rg="@firebase/ai",ig="@firebase/firestore-compat",og="firebase",ag="12.0.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fo="[DEFAULT]",cg={[ho]:"fire-core",[Mm]:"fire-core-compat",[Lm]:"fire-analytics",[Om]:"fire-analytics-compat",[Fm]:"fire-app-check",[Um]:"fire-app-check-compat",[jm]:"fire-auth",[Bm]:"fire-auth-compat",[zm]:"fire-rtdb",[qm]:"fire-data-connect",[$m]:"fire-rtdb-compat",[Wm]:"fire-fn",[Hm]:"fire-fn-compat",[Gm]:"fire-iid",[Km]:"fire-iid-compat",[Qm]:"fire-fcm",[Ym]:"fire-fcm-compat",[Xm]:"fire-perf",[Jm]:"fire-perf-compat",[Zm]:"fire-rc",[eg]:"fire-rc-compat",[tg]:"fire-gcs",[ng]:"fire-gcs-compat",[sg]:"fire-fst",[ig]:"fire-fst-compat",[rg]:"fire-vertex","fire-js":"fire-js",[og]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $r=new Map,lg=new Map,po=new Map;function el(n,e){try{n.container.addComponent(e)}catch(t){At.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function un(n){const e=n.name;if(po.has(e))return At.debug(`There were multiple attempts to register component ${e}.`),!1;po.set(e,n);for(const t of $r.values())el(t,n);for(const t of lg.values())el(t,n);return!0}function pi(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function et(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ug={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Bt=new $s("app","Firebase",ug);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hg{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Wt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Bt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gn=ag;function $u(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s={name:fo,automaticDataCollectionEnabled:!0,...e},r=s.name;if(typeof r!="string"||!r)throw Bt.create("bad-app-name",{appName:String(r)});if(t||(t=Fu()),!t)throw Bt.create("no-options");const i=$r.get(r);if(i){if(ln(t,i.options)&&ln(s,i.config))return i;throw Bt.create("duplicate-app",{appName:r})}const a=new _m(r);for(const u of po.values())a.addComponent(u);const c=new hg(t,s,a);return $r.set(r,c),c}function Fo(n=fo){const e=$r.get(n);if(!e&&n===fo&&Fu())return $u();if(!e)throw Bt.create("no-app",{appName:n});return e}function at(n,e,t){let s=cg[n]??n;t&&(s+=`-${t}`);const r=s.match(/\s|\//),i=e.match(/\s|\//);if(r||i){const a=[`Unable to register library "${s}" with version "${e}":`];r&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),r&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),At.warn(a.join(" "));return}un(new Wt(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dg="firebase-heartbeat-database",fg=1,Ms="firebase-heartbeat-store";let Xi=null;function Wu(){return Xi||(Xi=xm(dg,fg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ms)}catch(t){console.warn(t)}}}}).catch(n=>{throw Bt.create("idb-open",{originalErrorMessage:n.message})})),Xi}async function pg(n){try{const t=(await Wu()).transaction(Ms),s=await t.objectStore(Ms).get(Hu(n));return await t.done,s}catch(e){if(e instanceof gt)At.warn(e.message);else{const t=Bt.create("idb-get",{originalErrorMessage:e?.message});At.warn(t.message)}}}async function tl(n,e){try{const s=(await Wu()).transaction(Ms,"readwrite");await s.objectStore(Ms).put(e,Hu(n)),await s.done}catch(t){if(t instanceof gt)At.warn(t.message);else{const s=Bt.create("idb-set",{originalErrorMessage:t?.message});At.warn(s.message)}}}function Hu(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mg=1024,gg=30;class _g{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new vg(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=nl();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(r=>r.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:t}),this._heartbeatsCache.heartbeats.length>gg){const r=Ig(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(r,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){At.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=nl(),{heartbeatsToSend:t,unsentEntries:s}=yg(this._heartbeatsCache.heartbeats),r=qr(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return At.warn(e),""}}}function nl(){return new Date().toISOString().substring(0,10)}function yg(n,e=mg){const t=[];let s=n.slice();for(const r of n){const i=t.find(a=>a.agent===r.agent);if(i){if(i.dates.push(r.date),sl(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),sl(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class vg{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return im()?om().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await pg(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tl(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return tl(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function sl(n){return qr(JSON.stringify({version:2,heartbeats:n})).length}function Ig(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eg(n){un(new Wt("platform-logger",e=>new Vm(e),"PRIVATE")),un(new Wt("heartbeat",e=>new _g(e),"PRIVATE")),at(ho,Zc,n),at(ho,Zc,"esm2020"),at("fire-js","")}Eg("");function Gu(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const wg=Gu,Ku=new $s("auth","Firebase",Gu());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wr=new Lo("@firebase/auth");function Tg(n,...e){Wr.logLevel<=X.WARN&&Wr.warn(`Auth (${gn}): ${n}`,...e)}function xr(n,...e){Wr.logLevel<=X.ERROR&&Wr.error(`Auth (${gn}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bt(n,...e){throw jo(n,...e)}function ct(n,...e){return jo(n,...e)}function Qu(n,e,t){const s={...wg(),[e]:t};return new $s("auth","Firebase",s).create(e,{appName:n.name})}function cn(n){return Qu(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function jo(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Ku.create(n,...e)}function q(n,e,...t){if(!n)throw jo(e,...t)}function Et(n){const e="INTERNAL ASSERTION FAILED: "+n;throw xr(e),new Error(e)}function St(n,e){n||Et(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mo(){return typeof self<"u"&&self.location?.href||""}function Ag(){return rl()==="http:"||rl()==="https:"}function rl(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Ag()||tm()||"connection"in navigator)?navigator.onLine:!0}function Sg(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hs{constructor(e,t){this.shortDelay=e,this.longDelay=t,St(t>e,"Short delay should be less than long delay!"),this.isMobile=Jp()||nm()}get(){return bg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bo(n,e){St(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yu{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Et("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Et("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Et("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Pg=new Hs(3e4,6e4);function zo(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function Zn(n,e,t,s,r={}){return Xu(n,r,async()=>{let i={},a={};s&&(e==="GET"?a=s:i={body:JSON.stringify(s)});const c=Ws({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const d={method:e,headers:u,...i};return em()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&mn(n.emulatorConfig.host)&&(d.credentials="include"),Yu.fetch()(await Ju(n,n.config.apiHost,t,c),d)})}async function Xu(n,e,t){n._canInitEmulator=!1;const s={...Rg,...e};try{const r=new kg(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw Er(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Er(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Er(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Er(n,"user-disabled",a);const p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Qu(n,p,d);bt(n,p)}}catch(r){if(r instanceof gt)throw r;bt(n,"network-request-failed",{message:String(r)})}}async function xg(n,e,t,s,r={}){const i=await Zn(n,e,t,s,r);return"mfaPendingCredential"in i&&bt(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Ju(n,e,t,s){const r=`${e}${t}?${s}`,i=n,a=i.config.emulator?Bo(n.config,r):`${n.config.apiScheme}://${r}`;return Cg.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}class kg{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(ct(this.auth,"network-request-failed")),Pg.get())})}}function Er(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=ct(n,e,s);return r.customData._tokenResponse=t,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dg(n,e){return Zn(n,"POST","/v1/accounts:delete",e)}async function Hr(n,e){return Zn(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cs(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Vg(n,e=!1){const t=Be(n),s=await t.getIdToken(e),r=qo(s);q(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,a=i?.sign_in_provider;return{claims:r,token:s,authTime:Cs(Ji(r.auth_time)),issuedAtTime:Cs(Ji(r.iat)),expirationTime:Cs(Ji(r.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Ji(n){return Number(n)*1e3}function qo(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return xr("JWT malformed, contained fewer than 3 sections"),null;try{const r=Ou(t);return r?JSON.parse(r):(xr("Failed to decode base64 JWT payload"),null)}catch(r){return xr("Caught error parsing JWT payload as JSON",r?.toString()),null}}function il(n){const e=qo(n);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Os(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof gt&&Ng(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Ng({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mg{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class go{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Cs(this.lastLoginAt),this.creationTime=Cs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gr(n){const e=n.auth,t=await n.getIdToken(),s=await Os(n,Hr(e,{idToken:t}));q(s?.users.length,e,"internal-error");const r=s.users[0];n._notifyReloadListener(r);const i=r.providerUserInfo?.length?Zu(r.providerUserInfo):[],a=Lg(n.providerData,i),c=n.isAnonymous,u=!(n.email&&r.passwordHash)&&!a?.length,d=c?u:!1,p={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:a,metadata:new go(r.createdAt,r.lastLoginAt),isAnonymous:d};Object.assign(n,p)}async function Og(n){const e=Be(n);await Gr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Lg(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Zu(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ug(n,e){const t=await Xu(n,{},async()=>{const s=Ws({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,a=await Ju(n,r,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:c,body:s};return n.emulatorConfig&&mn(n.emulatorConfig.host)&&(u.credentials="include"),Yu.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Fg(n,e){return Zn(n,"POST","/v2/accounts:revokeToken",zo(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):il(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");const t=il(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:i}=await Ug(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:i}=t,a=new jn;return s&&(q(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),r&&(q(typeof r=="string","internal-error",{appName:e}),a.accessToken=r),i&&(q(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new jn,this.toJSON())}_performRefresh(){return Et("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vt(n,e){q(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class tt{constructor({uid:e,auth:t,stsTokenManager:s,...r}){this.providerId="firebase",this.proactiveRefresh=new Mg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new go(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await Os(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Vg(this,e)}reload(){return Og(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new tt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Gr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(et(this.auth.app))return Promise.reject(cn(this.auth));const e=await this.getIdToken();return await Os(this,Dg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const s=t.displayName??void 0,r=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,d=t.createdAt??void 0,p=t.lastLoginAt??void 0,{uid:_,emailVerified:I,isAnonymous:S,providerData:C,stsTokenManager:k}=t;q(_&&k,e,"internal-error");const D=jn.fromJSON(this.name,k);q(typeof _=="string",e,"internal-error"),Vt(s,e.name),Vt(r,e.name),q(typeof I=="boolean",e,"internal-error"),q(typeof S=="boolean",e,"internal-error"),Vt(i,e.name),Vt(a,e.name),Vt(c,e.name),Vt(u,e.name),Vt(d,e.name),Vt(p,e.name);const M=new tt({uid:_,auth:e,email:r,emailVerified:I,displayName:s,isAnonymous:S,photoURL:a,phoneNumber:i,tenantId:c,stsTokenManager:D,createdAt:d,lastLoginAt:p});return C&&Array.isArray(C)&&(M.providerData=C.map(F=>({...F}))),u&&(M._redirectEventId=u),M}static async _fromIdTokenResponse(e,t,s=!1){const r=new jn;r.updateFromServerResponse(t);const i=new tt({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await Gr(i),i}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];q(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?Zu(r.providerUserInfo):[],a=!(r.email&&r.passwordHash)&&!i?.length,c=new jn;c.updateFromIdToken(s);const u=new tt({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new go(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ol=new Map;function wt(n){St(n instanceof Function,"Expected a class definition");let e=ol.get(n);return e?(St(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,ol.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}eh.type="NONE";const al=eh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kr(n,e,t){return`firebase:${n}:${e}:${t}`}class Bn{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=kr(this.userKey,r.apiKey,i),this.fullPersistenceKey=kr("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Hr(this.auth,{idToken:e}).catch(()=>{});return t?tt._fromGetAccountInfoResponse(this.auth,t,e):null}return tt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new Bn(wt(al),e,s);const r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=r[0]||wt(al);const a=kr(s,e.config.apiKey,e.name);let c=null;for(const d of t)try{const p=await d._get(a);if(p){let _;if(typeof p=="string"){const I=await Hr(e,{idToken:p}).catch(()=>{});if(!I)break;_=await tt._fromGetAccountInfoResponse(e,I,p)}else _=tt._fromJSON(e,p);d!==i&&(c=_),i=d;break}}catch{}const u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new Bn(i,e,s):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new Bn(i,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cl(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(rh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(th(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(oh(e))return"Blackberry";if(ah(e))return"Webos";if(nh(e))return"Safari";if((e.includes("chrome/")||sh(e))&&!e.includes("edge/"))return"Chrome";if(ih(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function th(n=Ne()){return/firefox\//i.test(n)}function nh(n=Ne()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function sh(n=Ne()){return/crios\//i.test(n)}function rh(n=Ne()){return/iemobile/i.test(n)}function ih(n=Ne()){return/android/i.test(n)}function oh(n=Ne()){return/blackberry/i.test(n)}function ah(n=Ne()){return/webos/i.test(n)}function $o(n=Ne()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function jg(n=Ne()){return $o(n)&&!!window.navigator?.standalone}function Bg(){return sm()&&document.documentMode===10}function ch(n=Ne()){return $o(n)||ih(n)||ah(n)||oh(n)||/windows phone/i.test(n)||rh(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lh(n,e=[]){let t;switch(n){case"Browser":t=cl(Ne());break;case"Worker":t=`${cl(Ne())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${gn}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zg{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=i=>new Promise((a,c)=>{try{const u=e(i);a(u)}catch(u){c(u)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qg(n,e={}){return Zn(n,"GET","/v2/passwordPolicy",zo(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $g=6;class Wg{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??$g,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hg{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ll(this),this.idTokenSubscription=new ll(this),this.beforeStateQueue=new zg(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Ku,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=wt(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Bn.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Hr(this,{idToken:e}),s=await tt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(et(this.app)){const i=this.app.settings.authIdToken;return i?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(a,a))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let s=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const i=this.redirectUser?._redirectEventId,a=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!i||i===a)&&c?.user&&(s=c.user,r=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(s)}catch(i){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Gr(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Sg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(et(this.app))return Promise.reject(cn(this));const t=e?Be(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return et(this.app)?Promise.reject(cn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return et(this.app)?Promise.reject(cn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(wt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await qg(this),t=new Wg(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new $s("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Fg(this,s)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&wt(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await Bn.create(this,[wt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,r);return()=>{a=!0,u()}}else{const u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=lh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){if(et(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Tg(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Wo(n){return Be(n)}class ll{constructor(e){this.auth=e,this.observer=null,this.addObserver=hm(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ho={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Gg(n){Ho=n}function Kg(n){return Ho.loadJS(n)}function Qg(){return Ho.gapiScript}function Yg(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xg(n,e){const t=pi(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(ln(i,e??{}))return r;bt(r,"already-initialized")}return t.initialize({options:e})}function Jg(n,e){const t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(wt);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function Zg(n,e,t){const s=Wo(n);q(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=uh(e),{host:a,port:c}=e_(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},p=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){q(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),q(ln(d,s.config.emulator)&&ln(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,mn(a)?(Mo(`${i}//${a}${u}`),Oo("Auth",!0)):t_()}function uh(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function e_(n){const e=uh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:ul(s.substr(i.length+1))}}else{const[i,a]=s.split(":");return{host:i,port:ul(a)}}}function ul(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function t_(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hh{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Et("not implemented")}_getIdTokenResponse(e){return Et("not implemented")}_linkToIdToken(e,t){return Et("not implemented")}_getReauthenticationResolver(e){return Et("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zn(n,e){return xg(n,"POST","/v1/accounts:signInWithIdp",zo(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const n_="http://localhost";class hn extends hh{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new hn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):bt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r,...i}=t;if(!s||!r)return null;const a=new hn(s,r);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return zn(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,zn(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,zn(e,t)}buildRequest(){const e={requestUri:n_,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ws(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dh{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs extends dh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mt extends Gs{constructor(){super("facebook.com")}static credential(e){return hn._fromParams({providerId:Mt.PROVIDER_ID,signInMethod:Mt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Mt.credentialFromTaggedObject(e)}static credentialFromError(e){return Mt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Mt.credential(e.oauthAccessToken)}catch{return null}}}Mt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Mt.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot extends Gs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return hn._fromParams({providerId:Ot.PROVIDER_ID,signInMethod:Ot.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Ot.credentialFromTaggedObject(e)}static credentialFromError(e){return Ot.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return Ot.credential(t,s)}catch{return null}}}Ot.GOOGLE_SIGN_IN_METHOD="google.com";Ot.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lt extends Gs{constructor(){super("github.com")}static credential(e){return hn._fromParams({providerId:Lt.PROVIDER_ID,signInMethod:Lt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Lt.credentialFromTaggedObject(e)}static credentialFromError(e){return Lt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Lt.credential(e.oauthAccessToken)}catch{return null}}}Lt.GITHUB_SIGN_IN_METHOD="github.com";Lt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut extends Gs{constructor(){super("twitter.com")}static credential(e,t){return hn._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ut.credentialFromTaggedObject(e)}static credentialFromError(e){return Ut.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Ut.credential(t,s)}catch{return null}}}Ut.TWITTER_SIGN_IN_METHOD="twitter.com";Ut.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const i=await tt._fromIdTokenResponse(e,s,r),a=hl(s);return new Hn({user:i,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=hl(s);return new Hn({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function hl(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr extends gt{constructor(e,t,s,r){super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,Kr.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new Kr(e,t,s,r)}}function fh(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Kr._fromErrorAndOperation(n,i,e,s):i})}async function s_(n,e,t=!1){const s=await Os(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Hn._forOperation(n,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function r_(n,e,t=!1){const{auth:s}=n;if(et(s.app))return Promise.reject(cn(s));const r="reauthenticate";try{const i=await Os(n,fh(s,r,e,n),t);q(i.idToken,s,"internal-error");const a=qo(i.idToken);q(a,s,"internal-error");const{sub:c}=a;return q(n.uid===c,s,"user-mismatch"),Hn._forOperation(n,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&bt(s,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function i_(n,e,t=!1){if(et(n.app))return Promise.reject(cn(n));const s="signIn",r=await fh(n,s,e),i=await Hn._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}function o_(n,e,t,s){return Be(n).onIdTokenChanged(e,t,s)}function a_(n,e,t){return Be(n).beforeAuthStateChanged(e,t)}function c_(n,e,t,s){return Be(n).onAuthStateChanged(e,t,s)}const Qr="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ph{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Qr,"1"),this.storage.removeItem(Qr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l_=1e3,u_=10;class mh extends ph{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ch(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},i=this.storage.getItem(s);Bg()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,u_):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},l_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}mh.type="LOCAL";const h_=mh;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gh extends ph{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}gh.type="SESSION";const _h=gh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function d_(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mi{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new mi(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:i}=t.data,a=this.handlersMap[r];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const c=Array.from(a).map(async d=>d(t.origin,i)),u=await d_(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}mi.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Go(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f_{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{const d=Go("",20);r.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},s);a={messageChannel:r,onMessage(_){const I=_;if(I.data.eventId===d)switch(I.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(I.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),r.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lt(){return window}function p_(n){lt().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yh(){return typeof lt().WorkerGlobalScope<"u"&&typeof lt().importScripts=="function"}async function m_(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function g_(){return navigator?.serviceWorker?.controller||null}function __(){return yh()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vh="firebaseLocalStorageDb",y_=1,Yr="firebaseLocalStorage",Ih="fbase_key";class Ks{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function gi(n,e){return n.transaction([Yr],e?"readwrite":"readonly").objectStore(Yr)}function v_(){const n=indexedDB.deleteDatabase(vh);return new Ks(n).toPromise()}function _o(){const n=indexedDB.open(vh,y_);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(Yr,{keyPath:Ih})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(Yr)?e(s):(s.close(),await v_(),e(await _o()))})})}async function dl(n,e,t){const s=gi(n,!0).put({[Ih]:e,value:t});return new Ks(s).toPromise()}async function I_(n,e){const t=gi(n,!1).get(e),s=await new Ks(t).toPromise();return s===void 0?null:s.value}function fl(n,e){const t=gi(n,!0).delete(e);return new Ks(t).toPromise()}const E_=800,w_=3;class Eh{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await _o(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>w_)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return yh()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=mi._getInstance(__()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await m_(),!this.activeServiceWorker)return;this.sender=new f_(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||g_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await _o();return await dl(e,Qr,"1"),await fl(e,Qr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>dl(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>I_(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>fl(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=gi(r,!1).getAll();return new Ks(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),E_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Eh.type="LOCAL";const T_=Eh;new Hs(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A_(n,e){return e?wt(e):(q(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ko extends hh{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return zn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return zn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return zn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function b_(n){return i_(n.auth,new Ko(n),n.bypassAuthState)}function S_(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),r_(t,new Ko(n),n.bypassAuthState)}async function R_(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),s_(t,new Ko(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wh{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return b_;case"linkViaPopup":case"linkViaRedirect":return R_;case"reauthViaPopup":case"reauthViaRedirect":return S_;default:bt(this.auth,"internal-error")}}resolve(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C_=new Hs(2e3,1e4);class Fn extends wh{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,Fn.currentPopupAction&&Fn.currentPopupAction.cancel(),Fn.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){St(this.filter.length===1,"Popup operations only handle one event");const e=Go();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ct(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(ct(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Fn.currentPopupAction=null}pollUserCancellation(){const e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ct(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,C_.get())};e()}}Fn.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P_="pendingRedirect",Dr=new Map;class x_ extends wh{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=Dr.get(this.auth._key());if(!e){try{const s=await k_(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}Dr.set(this.auth._key(),e)}return this.bypassAuthState||Dr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function k_(n,e){const t=N_(e),s=V_(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function D_(n,e){Dr.set(n._key(),e)}function V_(n){return wt(n._redirectPersistence)}function N_(n){return kr(P_,n.config.apiKey,n.name)}async function M_(n,e,t=!1){if(et(n.app))return Promise.reject(cn(n));const s=Wo(n),r=A_(s,e),a=await new x_(s,r,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O_=600*1e3;class L_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!U_(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Th(e)){const s=e.error.code?.split("auth/")[1]||"internal-error";t.onError(ct(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=O_&&this.cachedEventUids.clear(),this.cachedEventUids.has(pl(e))}saveEventToCache(e){this.cachedEventUids.add(pl(e)),this.lastProcessedEventTime=Date.now()}}function pl(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Th({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function U_(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Th(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function F_(n,e={}){return Zn(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const j_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,B_=/^https?/;async function z_(n){if(n.config.emulator)return;const{authorizedDomains:e}=await F_(n);for(const t of e)try{if(q_(t))return}catch{}bt(n,"unauthorized-domain")}function q_(n){const e=mo(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!B_.test(t))return!1;if(j_.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $_=new Hs(3e4,6e4);function ml(){const n=lt().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function W_(n){return new Promise((e,t)=>{function s(){ml(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ml(),t(ct(n,"network-request-failed"))},timeout:$_.get()})}if(lt().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(lt().gapi?.load)s();else{const r=Yg("iframefcb");return lt()[r]=()=>{gapi.load?s():t(ct(n,"network-request-failed"))},Kg(`${Qg()}?onload=${r}`).catch(i=>t(i))}}).catch(e=>{throw Vr=null,e})}let Vr=null;function H_(n){return Vr=Vr||W_(n),Vr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G_=new Hs(5e3,15e3),K_="__/auth/iframe",Q_="emulator/auth/iframe",Y_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},X_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function J_(n){const e=n.config;q(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Bo(e,Q_):`https://${n.config.authDomain}/${K_}`,s={apiKey:e.apiKey,appName:n.name,v:gn},r=X_.get(n.config.apiHost);r&&(s.eid=r);const i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${Ws(s).slice(1)}`}async function Z_(n){const e=await H_(n),t=lt().gapi;return q(t,n,"internal-error"),e.open({where:document.body,url:J_(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Y_,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const a=ct(n,"network-request-failed"),c=lt().setTimeout(()=>{i(a)},G_.get());function u(){lt().clearTimeout(c),r(s)}s.ping(u).then(u,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ey={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ty=500,ny=600,sy="_blank",ry="http://localhost";class gl{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function iy(n,e,t,s=ty,r=ny){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString();let c="";const u={...ey,width:s.toString(),height:r.toString(),top:i,left:a},d=Ne().toLowerCase();t&&(c=sh(d)?sy:t),th(d)&&(e=e||ry,u.scrollbars="yes");const p=Object.entries(u).reduce((I,[S,C])=>`${I}${S}=${C},`,"");if(jg(d)&&c!=="_self")return oy(e||"",c),new gl(null);const _=window.open(e||"",c,p);q(_,n,"popup-blocked");try{_.focus()}catch{}return new gl(_)}function oy(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ay="__/auth/handler",cy="emulator/auth/handler",ly=encodeURIComponent("fac");async function _l(n,e,t,s,r,i){q(n.config.authDomain,n,"auth-domain-config-required"),q(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:gn,eventId:r};if(e instanceof dh){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",um(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,_]of Object.entries({}))a[p]=_}if(e instanceof Gs){const p=e.getScopes().filter(_=>_!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const u=await n._getAppCheckToken(),d=u?`#${ly}=${encodeURIComponent(u)}`:"";return`${uy(n)}?${Ws(c).slice(1)}${d}`}function uy({config:n}){return n.emulator?Bo(n,cy):`https://${n.authDomain}/${ay}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zi="webStorageSupport";class hy{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=_h,this._completeRedirectFn=M_,this._overrideRedirectResult=D_}async _openPopup(e,t,s,r){St(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const i=await _l(e,t,s,mo(),r);return iy(e,i,Go())}async _openRedirect(e,t,s,r){await this._originValidation(e);const i=await _l(e,t,s,mo(),r);return p_(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(St(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await Z_(e),s=new L_(e);return t.register("authEvent",r=>(q(r?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Zi,{type:Zi},r=>{const i=r?.[0]?.[Zi];i!==void 0&&t(!!i),bt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=z_(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return ch()||nh()||$o()}}const dy=hy;var yl="@firebase/auth",vl="1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fy{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function py(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function my(n){un(new Wt("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;q(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:lh(n)},d=new Hg(s,r,i,u);return Jg(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),un(new Wt("auth-internal",e=>{const t=Wo(e.getProvider("auth").getImmediate());return(s=>new fy(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),at(yl,vl,py(n)),at(yl,vl,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gy=300,_y=ju("authIdTokenMaxAge")||gy;let Il=null;const yy=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>_y)return;const r=t?.token;Il!==r&&(Il=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function vy(n=Fo()){const e=pi(n,"auth");if(e.isInitialized())return e.getImmediate();const t=Xg(n,{popupRedirectResolver:dy,persistence:[T_,h_,_h]}),s=ju("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const a=yy(i.toString());a_(t,a,()=>a(t.currentUser)),o_(t,c=>a(c))}}const r=Lu("auth");return r&&Zg(t,`http://${r}`),t}function Iy(){return document.getElementsByTagName("head")?.[0]??document}Gg({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const i=ct("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",Iy().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});my("Browser");var El=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var zt,Ah;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,g){function v(){}v.prototype=g.prototype,E.D=g.prototype,E.prototype=new v,E.prototype.constructor=E,E.C=function(T,A,w){for(var y=Array(arguments.length-2),ze=2;ze<arguments.length;ze++)y[ze-2]=arguments[ze];return g.prototype[A].apply(T,y)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(E,g,v){v||(v=0);var T=Array(16);if(typeof g=="string")for(var A=0;16>A;++A)T[A]=g.charCodeAt(v++)|g.charCodeAt(v++)<<8|g.charCodeAt(v++)<<16|g.charCodeAt(v++)<<24;else for(A=0;16>A;++A)T[A]=g[v++]|g[v++]<<8|g[v++]<<16|g[v++]<<24;g=E.g[0],v=E.g[1],A=E.g[2];var w=E.g[3],y=g+(w^v&(A^w))+T[0]+3614090360&4294967295;g=v+(y<<7&4294967295|y>>>25),y=w+(A^g&(v^A))+T[1]+3905402710&4294967295,w=g+(y<<12&4294967295|y>>>20),y=A+(v^w&(g^v))+T[2]+606105819&4294967295,A=w+(y<<17&4294967295|y>>>15),y=v+(g^A&(w^g))+T[3]+3250441966&4294967295,v=A+(y<<22&4294967295|y>>>10),y=g+(w^v&(A^w))+T[4]+4118548399&4294967295,g=v+(y<<7&4294967295|y>>>25),y=w+(A^g&(v^A))+T[5]+1200080426&4294967295,w=g+(y<<12&4294967295|y>>>20),y=A+(v^w&(g^v))+T[6]+2821735955&4294967295,A=w+(y<<17&4294967295|y>>>15),y=v+(g^A&(w^g))+T[7]+4249261313&4294967295,v=A+(y<<22&4294967295|y>>>10),y=g+(w^v&(A^w))+T[8]+1770035416&4294967295,g=v+(y<<7&4294967295|y>>>25),y=w+(A^g&(v^A))+T[9]+2336552879&4294967295,w=g+(y<<12&4294967295|y>>>20),y=A+(v^w&(g^v))+T[10]+4294925233&4294967295,A=w+(y<<17&4294967295|y>>>15),y=v+(g^A&(w^g))+T[11]+2304563134&4294967295,v=A+(y<<22&4294967295|y>>>10),y=g+(w^v&(A^w))+T[12]+1804603682&4294967295,g=v+(y<<7&4294967295|y>>>25),y=w+(A^g&(v^A))+T[13]+4254626195&4294967295,w=g+(y<<12&4294967295|y>>>20),y=A+(v^w&(g^v))+T[14]+2792965006&4294967295,A=w+(y<<17&4294967295|y>>>15),y=v+(g^A&(w^g))+T[15]+1236535329&4294967295,v=A+(y<<22&4294967295|y>>>10),y=g+(A^w&(v^A))+T[1]+4129170786&4294967295,g=v+(y<<5&4294967295|y>>>27),y=w+(v^A&(g^v))+T[6]+3225465664&4294967295,w=g+(y<<9&4294967295|y>>>23),y=A+(g^v&(w^g))+T[11]+643717713&4294967295,A=w+(y<<14&4294967295|y>>>18),y=v+(w^g&(A^w))+T[0]+3921069994&4294967295,v=A+(y<<20&4294967295|y>>>12),y=g+(A^w&(v^A))+T[5]+3593408605&4294967295,g=v+(y<<5&4294967295|y>>>27),y=w+(v^A&(g^v))+T[10]+38016083&4294967295,w=g+(y<<9&4294967295|y>>>23),y=A+(g^v&(w^g))+T[15]+3634488961&4294967295,A=w+(y<<14&4294967295|y>>>18),y=v+(w^g&(A^w))+T[4]+3889429448&4294967295,v=A+(y<<20&4294967295|y>>>12),y=g+(A^w&(v^A))+T[9]+568446438&4294967295,g=v+(y<<5&4294967295|y>>>27),y=w+(v^A&(g^v))+T[14]+3275163606&4294967295,w=g+(y<<9&4294967295|y>>>23),y=A+(g^v&(w^g))+T[3]+4107603335&4294967295,A=w+(y<<14&4294967295|y>>>18),y=v+(w^g&(A^w))+T[8]+1163531501&4294967295,v=A+(y<<20&4294967295|y>>>12),y=g+(A^w&(v^A))+T[13]+2850285829&4294967295,g=v+(y<<5&4294967295|y>>>27),y=w+(v^A&(g^v))+T[2]+4243563512&4294967295,w=g+(y<<9&4294967295|y>>>23),y=A+(g^v&(w^g))+T[7]+1735328473&4294967295,A=w+(y<<14&4294967295|y>>>18),y=v+(w^g&(A^w))+T[12]+2368359562&4294967295,v=A+(y<<20&4294967295|y>>>12),y=g+(v^A^w)+T[5]+4294588738&4294967295,g=v+(y<<4&4294967295|y>>>28),y=w+(g^v^A)+T[8]+2272392833&4294967295,w=g+(y<<11&4294967295|y>>>21),y=A+(w^g^v)+T[11]+1839030562&4294967295,A=w+(y<<16&4294967295|y>>>16),y=v+(A^w^g)+T[14]+4259657740&4294967295,v=A+(y<<23&4294967295|y>>>9),y=g+(v^A^w)+T[1]+2763975236&4294967295,g=v+(y<<4&4294967295|y>>>28),y=w+(g^v^A)+T[4]+1272893353&4294967295,w=g+(y<<11&4294967295|y>>>21),y=A+(w^g^v)+T[7]+4139469664&4294967295,A=w+(y<<16&4294967295|y>>>16),y=v+(A^w^g)+T[10]+3200236656&4294967295,v=A+(y<<23&4294967295|y>>>9),y=g+(v^A^w)+T[13]+681279174&4294967295,g=v+(y<<4&4294967295|y>>>28),y=w+(g^v^A)+T[0]+3936430074&4294967295,w=g+(y<<11&4294967295|y>>>21),y=A+(w^g^v)+T[3]+3572445317&4294967295,A=w+(y<<16&4294967295|y>>>16),y=v+(A^w^g)+T[6]+76029189&4294967295,v=A+(y<<23&4294967295|y>>>9),y=g+(v^A^w)+T[9]+3654602809&4294967295,g=v+(y<<4&4294967295|y>>>28),y=w+(g^v^A)+T[12]+3873151461&4294967295,w=g+(y<<11&4294967295|y>>>21),y=A+(w^g^v)+T[15]+530742520&4294967295,A=w+(y<<16&4294967295|y>>>16),y=v+(A^w^g)+T[2]+3299628645&4294967295,v=A+(y<<23&4294967295|y>>>9),y=g+(A^(v|~w))+T[0]+4096336452&4294967295,g=v+(y<<6&4294967295|y>>>26),y=w+(v^(g|~A))+T[7]+1126891415&4294967295,w=g+(y<<10&4294967295|y>>>22),y=A+(g^(w|~v))+T[14]+2878612391&4294967295,A=w+(y<<15&4294967295|y>>>17),y=v+(w^(A|~g))+T[5]+4237533241&4294967295,v=A+(y<<21&4294967295|y>>>11),y=g+(A^(v|~w))+T[12]+1700485571&4294967295,g=v+(y<<6&4294967295|y>>>26),y=w+(v^(g|~A))+T[3]+2399980690&4294967295,w=g+(y<<10&4294967295|y>>>22),y=A+(g^(w|~v))+T[10]+4293915773&4294967295,A=w+(y<<15&4294967295|y>>>17),y=v+(w^(A|~g))+T[1]+2240044497&4294967295,v=A+(y<<21&4294967295|y>>>11),y=g+(A^(v|~w))+T[8]+1873313359&4294967295,g=v+(y<<6&4294967295|y>>>26),y=w+(v^(g|~A))+T[15]+4264355552&4294967295,w=g+(y<<10&4294967295|y>>>22),y=A+(g^(w|~v))+T[6]+2734768916&4294967295,A=w+(y<<15&4294967295|y>>>17),y=v+(w^(A|~g))+T[13]+1309151649&4294967295,v=A+(y<<21&4294967295|y>>>11),y=g+(A^(v|~w))+T[4]+4149444226&4294967295,g=v+(y<<6&4294967295|y>>>26),y=w+(v^(g|~A))+T[11]+3174756917&4294967295,w=g+(y<<10&4294967295|y>>>22),y=A+(g^(w|~v))+T[2]+718787259&4294967295,A=w+(y<<15&4294967295|y>>>17),y=v+(w^(A|~g))+T[9]+3951481745&4294967295,E.g[0]=E.g[0]+g&4294967295,E.g[1]=E.g[1]+(A+(y<<21&4294967295|y>>>11))&4294967295,E.g[2]=E.g[2]+A&4294967295,E.g[3]=E.g[3]+w&4294967295}s.prototype.u=function(E,g){g===void 0&&(g=E.length);for(var v=g-this.blockSize,T=this.B,A=this.h,w=0;w<g;){if(A==0)for(;w<=v;)r(this,E,w),w+=this.blockSize;if(typeof E=="string"){for(;w<g;)if(T[A++]=E.charCodeAt(w++),A==this.blockSize){r(this,T),A=0;break}}else for(;w<g;)if(T[A++]=E[w++],A==this.blockSize){r(this,T),A=0;break}}this.h=A,this.o+=g},s.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var g=1;g<E.length-8;++g)E[g]=0;var v=8*this.o;for(g=E.length-8;g<E.length;++g)E[g]=v&255,v/=256;for(this.u(E),E=Array(16),g=v=0;4>g;++g)for(var T=0;32>T;T+=8)E[v++]=this.g[g]>>>T&255;return E};function i(E,g){var v=c;return Object.prototype.hasOwnProperty.call(v,E)?v[E]:v[E]=g(E)}function a(E,g){this.h=g;for(var v=[],T=!0,A=E.length-1;0<=A;A--){var w=E[A]|0;T&&w==g||(v[A]=w,T=!1)}this.g=v}var c={};function u(E){return-128<=E&&128>E?i(E,function(g){return new a([g|0],0>g?-1:0)}):new a([E|0],0>E?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return _;if(0>E)return D(d(-E));for(var g=[],v=1,T=0;E>=v;T++)g[T]=E/v|0,v*=4294967296;return new a(g,0)}function p(E,g){if(E.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(E.charAt(0)=="-")return D(p(E.substring(1),g));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var v=d(Math.pow(g,8)),T=_,A=0;A<E.length;A+=8){var w=Math.min(8,E.length-A),y=parseInt(E.substring(A,A+w),g);8>w?(w=d(Math.pow(g,w)),T=T.j(w).add(d(y))):(T=T.j(v),T=T.add(d(y)))}return T}var _=u(0),I=u(1),S=u(16777216);n=a.prototype,n.m=function(){if(k(this))return-D(this).m();for(var E=0,g=1,v=0;v<this.g.length;v++){var T=this.i(v);E+=(0<=T?T:4294967296+T)*g,g*=4294967296}return E},n.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(C(this))return"0";if(k(this))return"-"+D(this).toString(E);for(var g=d(Math.pow(E,6)),v=this,T="";;){var A=Q(v,g).g;v=M(v,A.j(g));var w=((0<v.g.length?v.g[0]:v.h)>>>0).toString(E);if(v=A,C(v))return w+T;for(;6>w.length;)w="0"+w;T=w+T}},n.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function C(E){if(E.h!=0)return!1;for(var g=0;g<E.g.length;g++)if(E.g[g]!=0)return!1;return!0}function k(E){return E.h==-1}n.l=function(E){return E=M(this,E),k(E)?-1:C(E)?0:1};function D(E){for(var g=E.g.length,v=[],T=0;T<g;T++)v[T]=~E.g[T];return new a(v,~E.h).add(I)}n.abs=function(){return k(this)?D(this):this},n.add=function(E){for(var g=Math.max(this.g.length,E.g.length),v=[],T=0,A=0;A<=g;A++){var w=T+(this.i(A)&65535)+(E.i(A)&65535),y=(w>>>16)+(this.i(A)>>>16)+(E.i(A)>>>16);T=y>>>16,w&=65535,y&=65535,v[A]=y<<16|w}return new a(v,v[v.length-1]&-2147483648?-1:0)};function M(E,g){return E.add(D(g))}n.j=function(E){if(C(this)||C(E))return _;if(k(this))return k(E)?D(this).j(D(E)):D(D(this).j(E));if(k(E))return D(this.j(D(E)));if(0>this.l(S)&&0>E.l(S))return d(this.m()*E.m());for(var g=this.g.length+E.g.length,v=[],T=0;T<2*g;T++)v[T]=0;for(T=0;T<this.g.length;T++)for(var A=0;A<E.g.length;A++){var w=this.i(T)>>>16,y=this.i(T)&65535,ze=E.i(A)>>>16,ie=E.i(A)&65535;v[2*T+2*A]+=y*ie,F(v,2*T+2*A),v[2*T+2*A+1]+=w*ie,F(v,2*T+2*A+1),v[2*T+2*A+1]+=y*ze,F(v,2*T+2*A+1),v[2*T+2*A+2]+=w*ze,F(v,2*T+2*A+2)}for(T=0;T<g;T++)v[T]=v[2*T+1]<<16|v[2*T];for(T=g;T<2*g;T++)v[T]=0;return new a(v,0)};function F(E,g){for(;(E[g]&65535)!=E[g];)E[g+1]+=E[g]>>>16,E[g]&=65535,g++}function B(E,g){this.g=E,this.h=g}function Q(E,g){if(C(g))throw Error("division by zero");if(C(E))return new B(_,_);if(k(E))return g=Q(D(E),g),new B(D(g.g),D(g.h));if(k(g))return g=Q(E,D(g)),new B(D(g.g),g.h);if(30<E.g.length){if(k(E)||k(g))throw Error("slowDivide_ only works with positive integers.");for(var v=I,T=g;0>=T.l(E);)v=de(v),T=de(T);var A=ee(v,1),w=ee(T,1);for(T=ee(T,2),v=ee(v,2);!C(T);){var y=w.add(T);0>=y.l(E)&&(A=A.add(v),w=y),T=ee(T,1),v=ee(v,1)}return g=M(E,A.j(g)),new B(A,g)}for(A=_;0<=E.l(g);){for(v=Math.max(1,Math.floor(E.m()/g.m())),T=Math.ceil(Math.log(v)/Math.LN2),T=48>=T?1:Math.pow(2,T-48),w=d(v),y=w.j(g);k(y)||0<y.l(E);)v-=T,w=d(v),y=w.j(g);C(w)&&(w=I),A=A.add(w),E=M(E,y)}return new B(A,E)}n.A=function(E){return Q(this,E).h},n.and=function(E){for(var g=Math.max(this.g.length,E.g.length),v=[],T=0;T<g;T++)v[T]=this.i(T)&E.i(T);return new a(v,this.h&E.h)},n.or=function(E){for(var g=Math.max(this.g.length,E.g.length),v=[],T=0;T<g;T++)v[T]=this.i(T)|E.i(T);return new a(v,this.h|E.h)},n.xor=function(E){for(var g=Math.max(this.g.length,E.g.length),v=[],T=0;T<g;T++)v[T]=this.i(T)^E.i(T);return new a(v,this.h^E.h)};function de(E){for(var g=E.g.length+1,v=[],T=0;T<g;T++)v[T]=E.i(T)<<1|E.i(T-1)>>>31;return new a(v,E.h)}function ee(E,g){var v=g>>5;g%=32;for(var T=E.g.length-v,A=[],w=0;w<T;w++)A[w]=0<g?E.i(w+v)>>>g|E.i(w+v+1)<<32-g:E.i(w+v);return new a(A,E.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,Ah=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=p,zt=a}).apply(typeof El<"u"?El:typeof self<"u"?self:typeof window<"u"?window:{});var wr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var bh,Ts,Sh,Nr,yo,Rh,Ch,Ph;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,l,h){return o==Array.prototype||o==Object.prototype||(o[l]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof wr=="object"&&wr];for(var l=0;l<o.length;++l){var h=o[l];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(o,l){if(l)e:{var h=s;o=o.split(".");for(var m=0;m<o.length-1;m++){var b=o[m];if(!(b in h))break e;h=h[b]}o=o[o.length-1],m=h[o],l=l(m),l!=m&&l!=null&&e(h,o,{configurable:!0,writable:!0,value:l})}}function i(o,l){o instanceof String&&(o+="");var h=0,m=!1,b={next:function(){if(!m&&h<o.length){var R=h++;return{value:l(R,o[R]),done:!1}}return m=!0,{done:!0,value:void 0}}};return b[Symbol.iterator]=function(){return b},b}r("Array.prototype.values",function(o){return o||function(){return i(this,function(l,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function u(o){var l=typeof o;return l=l!="object"?l:o?Array.isArray(o)?"array":l:"null",l=="array"||l=="object"&&typeof o.length=="number"}function d(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function p(o,l,h){return o.call.apply(o.bind,arguments)}function _(o,l,h){if(!o)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var b=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(b,m),o.apply(l,b)}}return function(){return o.apply(l,arguments)}}function I(o,l,h){return I=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:_,I.apply(null,arguments)}function S(o,l){var h=Array.prototype.slice.call(arguments,1);return function(){var m=h.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function C(o,l){function h(){}h.prototype=l.prototype,o.aa=l.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(m,b,R){for(var V=Array(arguments.length-2),oe=2;oe<arguments.length;oe++)V[oe-2]=arguments[oe];return l.prototype[b].apply(m,V)}}function k(o){const l=o.length;if(0<l){const h=Array(l);for(let m=0;m<l;m++)h[m]=o[m];return h}return[]}function D(o,l){for(let h=1;h<arguments.length;h++){const m=arguments[h];if(u(m)){const b=o.length||0,R=m.length||0;o.length=b+R;for(let V=0;V<R;V++)o[b+V]=m[V]}else o.push(m)}}class M{constructor(l,h){this.i=l,this.j=h,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function F(o){return/^[\s\xa0]*$/.test(o)}function B(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function Q(o){return Q[" "](o),o}Q[" "]=function(){};var de=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function ee(o,l,h){for(const m in o)l.call(h,o[m],m,o)}function E(o,l){for(const h in o)l.call(void 0,o[h],h,o)}function g(o){const l={};for(const h in o)l[h]=o[h];return l}const v="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function T(o,l){let h,m;for(let b=1;b<arguments.length;b++){m=arguments[b];for(h in m)o[h]=m[h];for(let R=0;R<v.length;R++)h=v[R],Object.prototype.hasOwnProperty.call(m,h)&&(o[h]=m[h])}}function A(o){var l=1;o=o.split(":");const h=[];for(;0<l&&o.length;)h.push(o.shift()),l--;return o.length&&h.push(o.join(":")),h}function w(o){c.setTimeout(()=>{throw o},0)}function y(){var o=qe;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class ze{constructor(){this.h=this.g=null}add(l,h){const m=ie.get();m.set(l,h),this.h?this.h.next=m:this.g=m,this.h=m}}var ie=new M(()=>new Ye,o=>o.reset());class Ye{constructor(){this.next=this.g=this.h=null}set(l,h){this.h=l,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Xe,Y=!1,qe=new ze,yt=()=>{const o=c.Promise.resolve(void 0);Xe=()=>{o.then(Jt)}};var Jt=()=>{for(var o;o=y();){try{o.h.call(o.g)}catch(h){w(h)}var l=ie;l.j(o),100>l.h&&(l.h++,o.next=l.g,l.g=o)}Y=!1};function Je(){this.s=this.s,this.C=this.C}Je.prototype.s=!1,Je.prototype.ma=function(){this.s||(this.s=!0,this.N())},Je.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function me(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}me.prototype.h=function(){this.defaultPrevented=!0};var N=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const h=()=>{};c.addEventListener("test",h,l),c.removeEventListener("test",h,l)}catch{}return o}();function _e(o,l){if(me.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget){if(de){e:{try{Q(l.nodeName);var b=!0;break e}catch{}b=!1}b||(l=null)}}else h=="mouseover"?l=o.fromElement:h=="mouseout"&&(l=o.toElement);this.relatedTarget=l,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:xa[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&_e.aa.h.call(this)}}C(_e,me);var xa={2:"touch",3:"pen",4:"mouse"};_e.prototype.h=function(){_e.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var $e="closure_listenable_"+(1e6*Math.random()|0),ka=0;function Da(o,l,h,m,b){this.listener=o,this.proxy=null,this.src=l,this.type=h,this.capture=!!m,this.ha=b,this.key=++ka,this.da=this.fa=!1}function Zt(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function wn(o){this.src=o,this.g={},this.h=0}wn.prototype.add=function(o,l,h,m,b){var R=o.toString();o=this.g[R],o||(o=this.g[R]=[],this.h++);var V=is(o,l,m,b);return-1<V?(l=o[V],h||(l.fa=!1)):(l=new Da(l,this.src,R,!!m,b),l.fa=h,o.push(l)),l};function rs(o,l){var h=l.type;if(h in o.g){var m=o.g[h],b=Array.prototype.indexOf.call(m,l,void 0),R;(R=0<=b)&&Array.prototype.splice.call(m,b,1),R&&(Zt(l),o.g[h].length==0&&(delete o.g[h],o.h--))}}function is(o,l,h,m){for(var b=0;b<o.length;++b){var R=o[b];if(!R.da&&R.listener==l&&R.capture==!!h&&R.ha==m)return b}return-1}var tr="closure_lm_"+(1e6*Math.random()|0),nr={};function Pt(o,l,h,m,b){if(Array.isArray(l)){for(var R=0;R<l.length;R++)Pt(o,l[R],h,m,b);return null}return h=ls(h),o&&o[$e]?o.K(l,h,d(m)?!!m.capture:!1,b):sr(o,l,h,!1,m,b)}function sr(o,l,h,m,b,R){if(!l)throw Error("Invalid event type");var V=d(b)?!!b.capture:!!b,oe=cs(o);if(oe||(o[tr]=oe=new wn(o)),h=oe.add(l,h,m,V,R),h.proxy)return h;if(m=Tn(),h.proxy=m,m.src=o,m.listener=h,o.addEventListener)N||(b=V),b===void 0&&(b=!1),o.addEventListener(l.toString(),m,b);else if(o.attachEvent)o.attachEvent(as(l.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Tn(){function o(h){return l.call(o.src,o.listener,h)}const l=rr;return o}function An(o,l,h,m,b){if(Array.isArray(l))for(var R=0;R<l.length;R++)An(o,l[R],h,m,b);else m=d(m)?!!m.capture:!!m,h=ls(h),o&&o[$e]?(o=o.i,l=String(l).toString(),l in o.g&&(R=o.g[l],h=is(R,h,m,b),-1<h&&(Zt(R[h]),Array.prototype.splice.call(R,h,1),R.length==0&&(delete o.g[l],o.h--)))):o&&(o=cs(o))&&(l=o.g[l.toString()],o=-1,l&&(o=is(l,h,m,b)),(h=-1<o?l[o]:null)&&os(h))}function os(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[$e])rs(l.i,o);else{var h=o.type,m=o.proxy;l.removeEventListener?l.removeEventListener(h,m,o.capture):l.detachEvent?l.detachEvent(as(h),m):l.addListener&&l.removeListener&&l.removeListener(m),(h=cs(l))?(rs(h,o),h.h==0&&(h.src=null,l[tr]=null)):Zt(o)}}}function as(o){return o in nr?nr[o]:nr[o]="on"+o}function rr(o,l){if(o.da)o=!0;else{l=new _e(l,this);var h=o.listener,m=o.ha||o.src;o.fa&&os(o),o=h.call(m,l)}return o}function cs(o){return o=o[tr],o instanceof wn?o:null}var bn="__closure_events_fn_"+(1e9*Math.random()>>>0);function ls(o){return typeof o=="function"?o:(o[bn]||(o[bn]=function(l){return o.handleEvent(l)}),o[bn])}function H(){Je.call(this),this.i=new wn(this),this.M=this,this.F=null}C(H,Je),H.prototype[$e]=!0,H.prototype.removeEventListener=function(o,l,h,m){An(this,o,l,h,m)};function ae(o,l){var h,m=o.F;if(m)for(h=[];m;m=m.F)h.push(m);if(o=o.M,m=l.type||l,typeof l=="string")l=new me(l,o);else if(l instanceof me)l.target=l.target||o;else{var b=l;l=new me(m,o),T(l,b)}if(b=!0,h)for(var R=h.length-1;0<=R;R--){var V=l.g=h[R];b=Sn(V,m,!0,l)&&b}if(V=l.g=o,b=Sn(V,m,!0,l)&&b,b=Sn(V,m,!1,l)&&b,h)for(R=0;R<h.length;R++)V=l.g=h[R],b=Sn(V,m,!1,l)&&b}H.prototype.N=function(){if(H.aa.N.call(this),this.i){var o=this.i,l;for(l in o.g){for(var h=o.g[l],m=0;m<h.length;m++)Zt(h[m]);delete o.g[l],o.h--}}this.F=null},H.prototype.K=function(o,l,h,m){return this.i.add(String(o),l,!1,h,m)},H.prototype.L=function(o,l,h,m){return this.i.add(String(o),l,!0,h,m)};function Sn(o,l,h,m){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();for(var b=!0,R=0;R<l.length;++R){var V=l[R];if(V&&!V.da&&V.capture==h){var oe=V.listener,be=V.ha||V.src;V.fa&&rs(o.i,V),b=oe.call(be,m)!==!1&&b}}return b&&!m.defaultPrevented}function Va(o,l,h){if(typeof o=="function")h&&(o=I(o,h));else if(o&&typeof o.handleEvent=="function")o=I(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(o,l||0)}function Na(o){o.g=Va(()=>{o.g=null,o.i&&(o.i=!1,Na(o))},o.l);const l=o.h;o.h=null,o.m.apply(null,l)}class cf extends Je{constructor(l,h){super(),this.m=l,this.l=h,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Na(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function us(o){Je.call(this),this.h=o,this.g={}}C(us,Je);var Ma=[];function Oa(o){ee(o.g,function(l,h){this.g.hasOwnProperty(h)&&os(l)},o),o.g={}}us.prototype.N=function(){us.aa.N.call(this),Oa(this)},us.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var xi=c.JSON.stringify,lf=c.JSON.parse,uf=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function ki(){}ki.prototype.h=null;function La(o){return o.h||(o.h=o.i())}function Ua(){}var hs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Di(){me.call(this,"d")}C(Di,me);function Vi(){me.call(this,"c")}C(Vi,me);var en={},Fa=null;function ir(){return Fa=Fa||new H}en.La="serverreachability";function ja(o){me.call(this,en.La,o)}C(ja,me);function ds(o){const l=ir();ae(l,new ja(l))}en.STAT_EVENT="statevent";function Ba(o,l){me.call(this,en.STAT_EVENT,o),this.stat=l}C(Ba,me);function Me(o){const l=ir();ae(l,new Ba(l,o))}en.Ma="timingevent";function za(o,l){me.call(this,en.Ma,o),this.size=l}C(za,me);function fs(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},l)}function ps(){this.g=!0}ps.prototype.xa=function(){this.g=!1};function hf(o,l,h,m,b,R){o.info(function(){if(o.g)if(R)for(var V="",oe=R.split("&"),be=0;be<oe.length;be++){var ne=oe[be].split("=");if(1<ne.length){var Pe=ne[0];ne=ne[1];var xe=Pe.split("_");V=2<=xe.length&&xe[1]=="type"?V+(Pe+"="+ne+"&"):V+(Pe+"=redacted&")}}else V=null;else V=R;return"XMLHTTP REQ ("+m+") [attempt "+b+"]: "+l+`
`+h+`
`+V})}function df(o,l,h,m,b,R,V){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+b+"]: "+l+`
`+h+`
`+R+" "+V})}function Rn(o,l,h,m){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+pf(o,h)+(m?" "+m:"")})}function ff(o,l){o.info(function(){return"TIMEOUT: "+l})}ps.prototype.info=function(){};function pf(o,l){if(!o.g)return l;if(!l)return null;try{var h=JSON.parse(l);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var m=h[o];if(!(2>m.length)){var b=m[1];if(Array.isArray(b)&&!(1>b.length)){var R=b[0];if(R!="noop"&&R!="stop"&&R!="close")for(var V=1;V<b.length;V++)b[V]=""}}}}return xi(h)}catch{return l}}var or={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},qa={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ni;function ar(){}C(ar,ki),ar.prototype.g=function(){return new XMLHttpRequest},ar.prototype.i=function(){return{}},Ni=new ar;function xt(o,l,h,m){this.j=o,this.i=l,this.l=h,this.R=m||1,this.U=new us(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new $a}function $a(){this.i=null,this.g="",this.h=!1}var Wa={},Mi={};function Oi(o,l,h){o.L=1,o.v=hr(vt(l)),o.m=h,o.P=!0,Ha(o,null)}function Ha(o,l){o.F=Date.now(),cr(o),o.A=vt(o.v);var h=o.A,m=o.R;Array.isArray(m)||(m=[String(m)]),oc(h.i,"t",m),o.C=0,h=o.j.J,o.h=new $a,o.g=Ac(o.j,h?l:null,!o.m),0<o.O&&(o.M=new cf(I(o.Y,o,o.g),o.O)),l=o.U,h=o.g,m=o.ca;var b="readystatechange";Array.isArray(b)||(b&&(Ma[0]=b.toString()),b=Ma);for(var R=0;R<b.length;R++){var V=Pt(h,b[R],m||l.handleEvent,!1,l.h||l);if(!V)break;l.g[V.key]=V}l=o.H?g(o.H):{},o.m?(o.u||(o.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,l)):(o.u="GET",o.g.ea(o.A,o.u,null,l)),ds(),hf(o.i,o.u,o.A,o.l,o.R,o.m)}xt.prototype.ca=function(o){o=o.target;const l=this.M;l&&It(o)==3?l.j():this.Y(o)},xt.prototype.Y=function(o){try{if(o==this.g)e:{const xe=It(this.g);var l=this.g.Ba();const xn=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||fc(this.g)))){this.J||xe!=4||l==7||(l==8||0>=xn?ds(3):ds(2)),Li(this);var h=this.g.Z();this.X=h;t:if(Ga(this)){var m=fc(this.g);o="";var b=m.length,R=It(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){tn(this),ms(this);var V="";break t}this.h.i=new c.TextDecoder}for(l=0;l<b;l++)this.h.h=!0,o+=this.h.i.decode(m[l],{stream:!(R&&l==b-1)});m.length=0,this.h.g+=o,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,df(this.i,this.u,this.A,this.l,this.R,xe,h),this.o){if(this.T&&!this.K){t:{if(this.g){var oe,be=this.g;if((oe=be.g?be.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!F(oe)){var ne=oe;break t}}ne=null}if(h=ne)Rn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ui(this,h);else{this.o=!1,this.s=3,Me(12),tn(this),ms(this);break e}}if(this.P){h=!0;let Ze;for(;!this.J&&this.C<V.length;)if(Ze=mf(this,V),Ze==Mi){xe==4&&(this.s=4,Me(14),h=!1),Rn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ze==Wa){this.s=4,Me(15),Rn(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else Rn(this.i,this.l,Ze,null),Ui(this,Ze);if(Ga(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||V.length!=0||this.h.h||(this.s=1,Me(16),h=!1),this.o=this.o&&h,!h)Rn(this.i,this.l,V,"[Invalid Chunked Response]"),tn(this),ms(this);else if(0<V.length&&!this.W){this.W=!0;var Pe=this.j;Pe.g==this&&Pe.ba&&!Pe.M&&(Pe.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),$i(Pe),Pe.M=!0,Me(11))}}else Rn(this.i,this.l,V,null),Ui(this,V);xe==4&&tn(this),this.o&&!this.J&&(xe==4?Ic(this.j,this):(this.o=!1,cr(this)))}else Df(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,Me(12)):(this.s=0,Me(13)),tn(this),ms(this)}}}catch{}finally{}};function Ga(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function mf(o,l){var h=o.C,m=l.indexOf(`
`,h);return m==-1?Mi:(h=Number(l.substring(h,m)),isNaN(h)?Wa:(m+=1,m+h>l.length?Mi:(l=l.slice(m,m+h),o.C=m+h,l)))}xt.prototype.cancel=function(){this.J=!0,tn(this)};function cr(o){o.S=Date.now()+o.I,Ka(o,o.I)}function Ka(o,l){if(o.B!=null)throw Error("WatchDog timer not null");o.B=fs(I(o.ba,o),l)}function Li(o){o.B&&(c.clearTimeout(o.B),o.B=null)}xt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(ff(this.i,this.A),this.L!=2&&(ds(),Me(17)),tn(this),this.s=2,ms(this)):Ka(this,this.S-o)};function ms(o){o.j.G==0||o.J||Ic(o.j,o)}function tn(o){Li(o);var l=o.M;l&&typeof l.ma=="function"&&l.ma(),o.M=null,Oa(o.U),o.g&&(l=o.g,o.g=null,l.abort(),l.ma())}function Ui(o,l){try{var h=o.j;if(h.G!=0&&(h.g==o||Fi(h.h,o))){if(!o.K&&Fi(h.h,o)&&h.G==3){try{var m=h.Da.g.parse(l)}catch{m=null}if(Array.isArray(m)&&m.length==3){var b=m;if(b[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)_r(h),mr(h);else break e;qi(h),Me(18)}}else h.za=b[1],0<h.za-h.T&&37500>b[2]&&h.F&&h.v==0&&!h.C&&(h.C=fs(I(h.Za,h),6e3));if(1>=Xa(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else sn(h,11)}else if((o.K||h.g==o)&&_r(h),!F(l))for(b=h.Da.g.parse(l),l=0;l<b.length;l++){let ne=b[l];if(h.T=ne[0],ne=ne[1],h.G==2)if(ne[0]=="c"){h.K=ne[1],h.ia=ne[2];const Pe=ne[3];Pe!=null&&(h.la=Pe,h.j.info("VER="+h.la));const xe=ne[4];xe!=null&&(h.Aa=xe,h.j.info("SVER="+h.Aa));const xn=ne[5];xn!=null&&typeof xn=="number"&&0<xn&&(m=1.5*xn,h.L=m,h.j.info("backChannelRequestTimeoutMs_="+m)),m=h;const Ze=o.g;if(Ze){const vr=Ze.g?Ze.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(vr){var R=m.h;R.g||vr.indexOf("spdy")==-1&&vr.indexOf("quic")==-1&&vr.indexOf("h2")==-1||(R.j=R.l,R.g=new Set,R.h&&(ji(R,R.h),R.h=null))}if(m.D){const Wi=Ze.g?Ze.g.getResponseHeader("X-HTTP-Session-Id"):null;Wi&&(m.ya=Wi,le(m.I,m.D,Wi))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),m=h;var V=o;if(m.qa=Tc(m,m.J?m.ia:null,m.W),V.K){Ja(m.h,V);var oe=V,be=m.L;be&&(oe.I=be),oe.B&&(Li(oe),cr(oe)),m.g=V}else yc(m);0<h.i.length&&gr(h)}else ne[0]!="stop"&&ne[0]!="close"||sn(h,7);else h.G==3&&(ne[0]=="stop"||ne[0]=="close"?ne[0]=="stop"?sn(h,7):zi(h):ne[0]!="noop"&&h.l&&h.l.ta(ne),h.v=0)}}ds(4)}catch{}}var gf=class{constructor(o,l){this.g=o,this.map=l}};function Qa(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ya(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Xa(o){return o.h?1:o.g?o.g.size:0}function Fi(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function ji(o,l){o.g?o.g.add(l):o.h=l}function Ja(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}Qa.prototype.cancel=function(){if(this.i=Za(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function Za(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let l=o.i;for(const h of o.g.values())l=l.concat(h.D);return l}return k(o.i)}function _f(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var l=[],h=o.length,m=0;m<h;m++)l.push(o[m]);return l}l=[],h=0;for(m in o)l[h++]=o[m];return l}function yf(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var l=[];o=o.length;for(var h=0;h<o;h++)l.push(h);return l}l=[],h=0;for(const m in o)l[h++]=m;return l}}}function ec(o,l){if(o.forEach&&typeof o.forEach=="function")o.forEach(l,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,l,void 0);else for(var h=yf(o),m=_f(o),b=m.length,R=0;R<b;R++)l.call(void 0,m[R],h&&h[R],o)}var tc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function vf(o,l){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var m=o[h].indexOf("="),b=null;if(0<=m){var R=o[h].substring(0,m);b=o[h].substring(m+1)}else R=o[h];l(R,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function nn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof nn){this.h=o.h,lr(this,o.j),this.o=o.o,this.g=o.g,ur(this,o.s),this.l=o.l;var l=o.i,h=new ys;h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),nc(this,h),this.m=o.m}else o&&(l=String(o).match(tc))?(this.h=!1,lr(this,l[1]||"",!0),this.o=gs(l[2]||""),this.g=gs(l[3]||"",!0),ur(this,l[4]),this.l=gs(l[5]||"",!0),nc(this,l[6]||"",!0),this.m=gs(l[7]||"")):(this.h=!1,this.i=new ys(null,this.h))}nn.prototype.toString=function(){var o=[],l=this.j;l&&o.push(_s(l,sc,!0),":");var h=this.g;return(h||l=="file")&&(o.push("//"),(l=this.o)&&o.push(_s(l,sc,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(_s(h,h.charAt(0)=="/"?wf:Ef,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",_s(h,Af)),o.join("")};function vt(o){return new nn(o)}function lr(o,l,h){o.j=h?gs(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function ur(o,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);o.s=l}else o.s=null}function nc(o,l,h){l instanceof ys?(o.i=l,bf(o.i,o.h)):(h||(l=_s(l,Tf)),o.i=new ys(l,o.h))}function le(o,l,h){o.i.set(l,h)}function hr(o){return le(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function gs(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function _s(o,l,h){return typeof o=="string"?(o=encodeURI(o).replace(l,If),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function If(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var sc=/[#\/\?@]/g,Ef=/[#\?:]/g,wf=/[#\?]/g,Tf=/[#\?@]/g,Af=/#/g;function ys(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function kt(o){o.g||(o.g=new Map,o.h=0,o.i&&vf(o.i,function(l,h){o.add(decodeURIComponent(l.replace(/\+/g," ")),h)}))}n=ys.prototype,n.add=function(o,l){kt(this),this.i=null,o=Cn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(l),this.h+=1,this};function rc(o,l){kt(o),l=Cn(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function ic(o,l){return kt(o),l=Cn(o,l),o.g.has(l)}n.forEach=function(o,l){kt(this),this.g.forEach(function(h,m){h.forEach(function(b){o.call(l,b,m,this)},this)},this)},n.na=function(){kt(this);const o=Array.from(this.g.values()),l=Array.from(this.g.keys()),h=[];for(let m=0;m<l.length;m++){const b=o[m];for(let R=0;R<b.length;R++)h.push(l[m])}return h},n.V=function(o){kt(this);let l=[];if(typeof o=="string")ic(this,o)&&(l=l.concat(this.g.get(Cn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)l=l.concat(o[h])}return l},n.set=function(o,l){return kt(this),this.i=null,o=Cn(this,o),ic(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=this.V(o),0<o.length?String(o[0]):l):l};function oc(o,l,h){rc(o,l),0<h.length&&(o.i=null,o.g.set(Cn(o,l),k(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],l=Array.from(this.g.keys());for(var h=0;h<l.length;h++){var m=l[h];const R=encodeURIComponent(String(m)),V=this.V(m);for(m=0;m<V.length;m++){var b=R;V[m]!==""&&(b+="="+encodeURIComponent(String(V[m]))),o.push(b)}}return this.i=o.join("&")};function Cn(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function bf(o,l){l&&!o.j&&(kt(o),o.i=null,o.g.forEach(function(h,m){var b=m.toLowerCase();m!=b&&(rc(this,m),oc(this,b,h))},o)),o.j=l}function Sf(o,l){const h=new ps;if(c.Image){const m=new Image;m.onload=S(Dt,h,"TestLoadImage: loaded",!0,l,m),m.onerror=S(Dt,h,"TestLoadImage: error",!1,l,m),m.onabort=S(Dt,h,"TestLoadImage: abort",!1,l,m),m.ontimeout=S(Dt,h,"TestLoadImage: timeout",!1,l,m),c.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else l(!1)}function Rf(o,l){const h=new ps,m=new AbortController,b=setTimeout(()=>{m.abort(),Dt(h,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:m.signal}).then(R=>{clearTimeout(b),R.ok?Dt(h,"TestPingServer: ok",!0,l):Dt(h,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(b),Dt(h,"TestPingServer: error",!1,l)})}function Dt(o,l,h,m,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),m(h)}catch{}}function Cf(){this.g=new uf}function Pf(o,l,h){const m=h||"";try{ec(o,function(b,R){let V=b;d(b)&&(V=xi(b)),l.push(m+R+"="+encodeURIComponent(V))})}catch(b){throw l.push(m+"type="+encodeURIComponent("_badmap")),b}}function dr(o){this.l=o.Ub||null,this.j=o.eb||!1}C(dr,ki),dr.prototype.g=function(){return new fr(this.l,this.j)},dr.prototype.i=function(o){return function(){return o}}({});function fr(o,l){H.call(this),this.D=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(fr,H),n=fr.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=l,this.readyState=1,Is(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(l.body=o),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,vs(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Is(this)),this.g&&(this.readyState=3,Is(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;ac(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function ac(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?vs(this):Is(this),this.readyState==3&&ac(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,vs(this))},n.Qa=function(o){this.g&&(this.response=o,vs(this))},n.ga=function(){this.g&&vs(this)};function vs(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Is(o)}n.setRequestHeader=function(o,l){this.u.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],l=this.h.entries();for(var h=l.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=l.next();return o.join(`\r
`)};function Is(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(fr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function cc(o){let l="";return ee(o,function(h,m){l+=m,l+=":",l+=h,l+=`\r
`}),l}function Bi(o,l,h){e:{for(m in h){var m=!1;break e}m=!0}m||(h=cc(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):le(o,l,h))}function pe(o){H.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(pe,H);var xf=/^https?$/i,kf=["POST","PUT"];n=pe.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,l,h,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ni.g(),this.v=this.o?La(this.o):La(Ni),this.g.onreadystatechange=I(this.Ea,this);try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(R){lc(this,R);return}if(o=h||"",h=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var b in m)h.set(b,m[b]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(const R of m.keys())h.set(R,m.get(R));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(h.keys()).find(R=>R.toLowerCase()=="content-type"),b=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(kf,l,void 0))||m||b||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[R,V]of h)this.g.setRequestHeader(R,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{dc(this),this.u=!0,this.g.send(o),this.u=!1}catch(R){lc(this,R)}};function lc(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.m=5,uc(o),pr(o)}function uc(o){o.A||(o.A=!0,ae(o,"complete"),ae(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,ae(this,"complete"),ae(this,"abort"),pr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),pr(this,!0)),pe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?hc(this):this.bb())},n.bb=function(){hc(this)};function hc(o){if(o.h&&typeof a<"u"&&(!o.v[1]||It(o)!=4||o.Z()!=2)){if(o.u&&It(o)==4)Va(o.Ea,0,o);else if(ae(o,"readystatechange"),It(o)==4){o.h=!1;try{const V=o.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var h;if(!(h=l)){var m;if(m=V===0){var b=String(o.D).match(tc)[1]||null;!b&&c.self&&c.self.location&&(b=c.self.location.protocol.slice(0,-1)),m=!xf.test(b?b.toLowerCase():"")}h=m}if(h)ae(o,"complete"),ae(o,"success");else{o.m=6;try{var R=2<It(o)?o.g.statusText:""}catch{R=""}o.l=R+" ["+o.Z()+"]",uc(o)}}finally{pr(o)}}}}function pr(o,l){if(o.g){dc(o);const h=o.g,m=o.v[0]?()=>{}:null;o.g=null,o.v=null,l||ae(o,"ready");try{h.onreadystatechange=m}catch{}}}function dc(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function It(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<It(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),lf(l)}};function fc(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Df(o){const l={};o=(o.g&&2<=It(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if(F(o[m]))continue;var h=A(o[m]);const b=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const R=l[b]||[];l[b]=R,R.push(h)}E(l,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Es(o,l,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||l}function pc(o){this.Aa=0,this.i=[],this.j=new ps,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Es("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Es("baseRetryDelayMs",5e3,o),this.cb=Es("retryDelaySeedMs",1e4,o),this.Wa=Es("forwardChannelMaxRetries",2,o),this.wa=Es("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Qa(o&&o.concurrentRequestLimit),this.Da=new Cf,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=pc.prototype,n.la=8,n.G=1,n.connect=function(o,l,h,m){Me(0),this.W=o,this.H=l||{},h&&m!==void 0&&(this.H.OSID=h,this.H.OAID=m),this.F=this.X,this.I=Tc(this,null,this.W),gr(this)};function zi(o){if(mc(o),o.G==3){var l=o.U++,h=vt(o.I);if(le(h,"SID",o.K),le(h,"RID",l),le(h,"TYPE","terminate"),ws(o,h),l=new xt(o,o.j,l),l.L=2,l.v=hr(vt(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=l.v,h=!0),h||(l.g=Ac(l.j,null),l.g.ea(l.v)),l.F=Date.now(),cr(l)}wc(o)}function mr(o){o.g&&($i(o),o.g.cancel(),o.g=null)}function mc(o){mr(o),o.u&&(c.clearTimeout(o.u),o.u=null),_r(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function gr(o){if(!Ya(o.h)&&!o.s){o.s=!0;var l=o.Ga;Xe||yt(),Y||(Xe(),Y=!0),qe.add(l,o),o.B=0}}function Vf(o,l){return Xa(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=l.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=fs(I(o.Ga,o,l),Ec(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const b=new xt(this,this.j,o);let R=this.o;if(this.S&&(R?(R=g(R),T(R,this.S)):R=this.S),this.m!==null||this.O||(b.H=R,R=null),this.P)e:{for(var l=0,h=0;h<this.i.length;h++){t:{var m=this.i[h];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(l+=m,4096<l){l=h;break e}if(l===4096||h===this.i.length-1){l=h+1;break e}}l=1e3}else l=1e3;l=_c(this,b,l),h=vt(this.I),le(h,"RID",o),le(h,"CVER",22),this.D&&le(h,"X-HTTP-Session-Id",this.D),ws(this,h),R&&(this.O?l="headers="+encodeURIComponent(String(cc(R)))+"&"+l:this.m&&Bi(h,this.m,R)),ji(this.h,b),this.Ua&&le(h,"TYPE","init"),this.P?(le(h,"$req",l),le(h,"SID","null"),b.T=!0,Oi(b,h,null)):Oi(b,h,l),this.G=2}}else this.G==3&&(o?gc(this,o):this.i.length==0||Ya(this.h)||gc(this))};function gc(o,l){var h;l?h=l.l:h=o.U++;const m=vt(o.I);le(m,"SID",o.K),le(m,"RID",h),le(m,"AID",o.T),ws(o,m),o.m&&o.o&&Bi(m,o.m,o.o),h=new xt(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),l&&(o.i=l.D.concat(o.i)),l=_c(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),ji(o.h,h),Oi(h,m,l)}function ws(o,l){o.H&&ee(o.H,function(h,m){le(l,m,h)}),o.l&&ec({},function(h,m){le(l,m,h)})}function _c(o,l,h){h=Math.min(o.i.length,h);var m=o.l?I(o.l.Na,o.l,o):null;e:{var b=o.i;let R=-1;for(;;){const V=["count="+h];R==-1?0<h?(R=b[0].g,V.push("ofs="+R)):R=0:V.push("ofs="+R);let oe=!0;for(let be=0;be<h;be++){let ne=b[be].g;const Pe=b[be].map;if(ne-=R,0>ne)R=Math.max(0,b[be].g-100),oe=!1;else try{Pf(Pe,V,"req"+ne+"_")}catch{m&&m(Pe)}}if(oe){m=V.join("&");break e}}}return o=o.i.splice(0,h),l.D=o,m}function yc(o){if(!o.g&&!o.u){o.Y=1;var l=o.Fa;Xe||yt(),Y||(Xe(),Y=!0),qe.add(l,o),o.v=0}}function qi(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=fs(I(o.Fa,o),Ec(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,vc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=fs(I(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Me(10),mr(this),vc(this))};function $i(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function vc(o){o.g=new xt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var l=vt(o.qa);le(l,"RID","rpc"),le(l,"SID",o.K),le(l,"AID",o.T),le(l,"CI",o.F?"0":"1"),!o.F&&o.ja&&le(l,"TO",o.ja),le(l,"TYPE","xmlhttp"),ws(o,l),o.m&&o.o&&Bi(l,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=hr(vt(l)),h.m=null,h.P=!0,Ha(h,o)}n.Za=function(){this.C!=null&&(this.C=null,mr(this),qi(this),Me(19))};function _r(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Ic(o,l){var h=null;if(o.g==l){_r(o),$i(o),o.g=null;var m=2}else if(Fi(o.h,l))h=l.D,Ja(o.h,l),m=1;else return;if(o.G!=0){if(l.o)if(m==1){h=l.m?l.m.length:0,l=Date.now()-l.F;var b=o.B;m=ir(),ae(m,new za(m,h)),gr(o)}else yc(o);else if(b=l.s,b==3||b==0&&0<l.X||!(m==1&&Vf(o,l)||m==2&&qi(o)))switch(h&&0<h.length&&(l=o.h,l.i=l.i.concat(h)),b){case 1:sn(o,5);break;case 4:sn(o,10);break;case 3:sn(o,6);break;default:sn(o,2)}}}function Ec(o,l){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*l}function sn(o,l){if(o.j.info("Error code "+l),l==2){var h=I(o.fb,o),m=o.Xa;const b=!m;m=new nn(m||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||lr(m,"https"),hr(m),b?Sf(m.toString(),h):Rf(m.toString(),h)}else Me(2);o.G=0,o.l&&o.l.sa(l),wc(o),mc(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Me(2)):(this.j.info("Failed to ping google.com"),Me(1))};function wc(o){if(o.G=0,o.ka=[],o.l){const l=Za(o.h);(l.length!=0||o.i.length!=0)&&(D(o.ka,l),D(o.ka,o.i),o.h.i.length=0,k(o.i),o.i.length=0),o.l.ra()}}function Tc(o,l,h){var m=h instanceof nn?vt(h):new nn(h);if(m.g!="")l&&(m.g=l+"."+m.g),ur(m,m.s);else{var b=c.location;m=b.protocol,l=l?l+"."+b.hostname:b.hostname,b=+b.port;var R=new nn(null);m&&lr(R,m),l&&(R.g=l),b&&ur(R,b),h&&(R.l=h),m=R}return h=o.D,l=o.ya,h&&l&&le(m,h,l),le(m,"VER",o.la),ws(o,m),m}function Ac(o,l,h){if(l&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Ca&&!o.pa?new pe(new dr({eb:h})):new pe(o.pa),l.Ha(o.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function bc(){}n=bc.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function yr(){}yr.prototype.g=function(o,l){return new We(o,l)};function We(o,l){H.call(this),this.g=new pc(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(o?o["X-WebChannel-Client-Profile"]=l.va:o={"X-WebChannel-Client-Profile":l.va}),this.g.S=o,(o=l&&l.Sb)&&!F(o)&&(this.g.m=o),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!F(l)&&(this.g.D=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new Pn(this)}C(We,H),We.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},We.prototype.close=function(){zi(this.g)},We.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=xi(o),o=h);l.i.push(new gf(l.Ya++,o)),l.G==3&&gr(l)},We.prototype.N=function(){this.g.l=null,delete this.j,zi(this.g),delete this.g,We.aa.N.call(this)};function Sc(o){Di.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(const h in l){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}C(Sc,Di);function Rc(){Vi.call(this),this.status=1}C(Rc,Vi);function Pn(o){this.g=o}C(Pn,bc),Pn.prototype.ua=function(){ae(this.g,"a")},Pn.prototype.ta=function(o){ae(this.g,new Sc(o))},Pn.prototype.sa=function(o){ae(this.g,new Rc)},Pn.prototype.ra=function(){ae(this.g,"b")},yr.prototype.createWebChannel=yr.prototype.g,We.prototype.send=We.prototype.o,We.prototype.open=We.prototype.m,We.prototype.close=We.prototype.close,Ph=function(){return new yr},Ch=function(){return ir()},Rh=en,yo={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},or.NO_ERROR=0,or.TIMEOUT=8,or.HTTP_ERROR=6,Nr=or,qa.COMPLETE="complete",Sh=qa,Ua.EventType=hs,hs.OPEN="a",hs.CLOSE="b",hs.ERROR="c",hs.MESSAGE="d",H.prototype.listen=H.prototype.K,Ts=Ua,pe.prototype.listenOnce=pe.prototype.L,pe.prototype.getLastError=pe.prototype.Ka,pe.prototype.getLastErrorCode=pe.prototype.Ba,pe.prototype.getStatus=pe.prototype.Z,pe.prototype.getResponseJson=pe.prototype.Oa,pe.prototype.getResponseText=pe.prototype.oa,pe.prototype.send=pe.prototype.ea,pe.prototype.setWithCredentials=pe.prototype.Ha,bh=pe}).apply(typeof wr<"u"?wr:typeof self<"u"?self:typeof window<"u"?window:{});const wl="@firebase/firestore",Tl="4.9.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}De.UNAUTHENTICATED=new De(null),De.GOOGLE_CREDENTIALS=new De("google-credentials-uid"),De.FIRST_PARTY=new De("first-party-uid"),De.MOCK_USER=new De("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let es="12.0.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=new Lo("@firebase/firestore");function Mn(){return dn.logLevel}function L(n,...e){if(dn.logLevel<=X.DEBUG){const t=e.map(Qo);dn.debug(`Firestore (${es}): ${n}`,...t)}}function Rt(n,...e){if(dn.logLevel<=X.ERROR){const t=e.map(Qo);dn.error(`Firestore (${es}): ${n}`,...t)}}function Gn(n,...e){if(dn.logLevel<=X.WARN){const t=e.map(Qo);dn.warn(`Firestore (${es}): ${n}`,...t)}}function Qo(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(t){return JSON.stringify(t)}(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,xh(n,s,t)}function xh(n,e,t){let s=`FIRESTORE (${es}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Rt(s),new Error(s)}function re(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||xh(e,r,s)}function W(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class U extends gt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qt{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Ey{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(De.UNAUTHENTICATED))}shutdown(){}}class wy{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class Ty{constructor(e){this.t=e,this.currentUser=De.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let i=new qt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new qt,e.enqueueRetryable(()=>r(this.currentUser))};const a=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await r(this.currentUser)})},c=u=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?c(u):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new qt)}},0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(s=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(re(typeof s.accessToken=="string",31837,{l:s}),new kh(s.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new De(e)}}class Ay{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=De.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class by{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Ay(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(De.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Al{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Sy{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,et(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);const s=i=>{i.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.m;return this.m=i.token,L("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>s(i))};const r=i=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>r(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Al(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Al(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ry(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yo{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=Ry(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}}function J(n,e){return n<e?-1:n>e?1:0}function vo(n,e){const t=Math.min(n.length,e.length);for(let s=0;s<t;s++){const r=n.charAt(s),i=e.charAt(s);if(r!==i)return eo(r)===eo(i)?J(r,i):eo(r)?1:-1}return J(n.length,e.length)}const Cy=55296,Py=57343;function eo(n){const e=n.charCodeAt(0);return e>=Cy&&e<=Py}function Kn(n,e,t){return n.length===e.length&&n.every((s,r)=>t(s,e[r]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bl="__name__";class it{constructor(e,t,s){t===void 0?t=0:t>e.length&&z(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&z(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return it.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof it?e.forEach(s=>{t.push(s)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let r=0;r<s;r++){const i=it.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return J(e.length,t.length)}static compareSegments(e,t){const s=it.isNumericId(e),r=it.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?it.extractNumericId(e).compare(it.extractNumericId(t)):vo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return zt.fromString(e.substring(4,e.length-2))}}class ce extends it{construct(e,t,s){return new ce(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new U(P.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter(r=>r.length>0))}return new ce(t)}static emptyPath(){return new ce([])}}const xy=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Re extends it{construct(e,t,s){return new Re(e,t,s)}static isValidIdentifier(e){return xy.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Re.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===bl}static keyField(){return new Re([bl])}static fromServerFormat(e){const t=[];let s="",r=0;const i=()=>{if(s.length===0)throw new U(P.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let a=!1;for(;r<e.length;){const c=e[r];if(c==="\\"){if(r+1===e.length)throw new U(P.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new U(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else c==="`"?(a=!a,r++):c!=="."||a?(s+=c,r++):(i(),r++)}if(i(),a)throw new U(P.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Re(t)}static emptyPath(){return new Re([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(e){this.path=e}static fromPath(e){return new j(ce.fromString(e))}static fromName(e){return new j(ce.fromString(e).popFirst(5))}static empty(){return new j(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new j(new ce(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dh(n,e,t){if(!t)throw new U(P.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function ky(n,e,t,s){if(e===!0&&s===!0)throw new U(P.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Sl(n){if(!j.isDocumentKey(n))throw new U(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Rl(n){if(j.isDocumentKey(n))throw new U(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Vh(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function _i(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(s){return s.constructor?s.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":z(12329,{type:typeof n})}function Xr(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=_i(n);throw new U(P.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ie(n,e){const t={typeString:n};return e&&(t.value=e),t}function Qs(n,e){if(!Vh(n))throw new U(P.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const a=n[s];if(r&&typeof a!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new U(P.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl=-62135596800,Pl=1e6;class he{static now(){return he.fromMillis(Date.now())}static fromDate(e){return he.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Pl);return new he(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Cl)throw new U(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Pl}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:he._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Qs(e,he._jsonSchema))return new he(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Cl;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}he._jsonSchemaVersion="firestore/timestamp/1.0",he._jsonSchema={type:Ie("string",he._jsonSchemaVersion),seconds:Ie("number"),nanoseconds:Ie("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${static fromTimestamp(e){return new $(e)}static min(){return new $(new he(0,0))}static max(){return new $(new he(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ls=-1;function Dy(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=$.fromTimestamp(s===1e9?new he(t+1,0):new he(t,s));return new Ht(r,j.empty(),e)}function Vy(n){return new Ht(n.readTime,n.key,Ls)}class Ht{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Ht($.min(),j.empty(),Ls)}static max(){return new Ht($.max(),j.empty(),Ls)}}function Ny(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:J(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const My="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Oy{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ts(n){if(n.code!==P.FAILED_PRECONDITION||n.message!==My)throw n;L("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new x((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof x?t:x.resolve(t)}catch(t){return x.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):x.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):x.reject(t)}static resolve(e){return new x((t,s)=>{t(e)})}static reject(e){return new x((t,s)=>{s(e)})}static waitFor(e){return new x((t,s)=>{let r=0,i=0,a=!1;e.forEach(c=>{++r,c.next(()=>{++i,a&&i===r&&t()},u=>s(u))}),a=!0,i===r&&t()})}static or(e){let t=x.resolve(!1);for(const s of e)t=t.next(r=>r?x.resolve(r):s());return t}static forEach(e,t){const s=[];return e.forEach((r,i)=>{s.push(t.call(this,r,i))}),this.waitFor(s)}static mapArray(e,t){return new x((s,r)=>{const i=e.length,a=new Array(i);let c=0;for(let u=0;u<i;u++){const d=u;t(e[d]).next(p=>{a[d]=p,++c,c===i&&s(a)},p=>r(p))}})}static doWhile(e,t){return new x((s,r)=>{const i=()=>{e()===!0?t().next(()=>{i()},r):s()};i()})}}function Ly(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ns(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yi{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this.ae(s),this.ue=s=>t.writeSequenceNumber(s))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}yi.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xo=-1;function vi(n){return n==null}function Jr(n){return n===0&&1/n==-1/0}function Uy(n){return typeof n=="number"&&Number.isInteger(n)&&!Jr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nh="";function Fy(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=xl(e)),e=jy(n.get(t),e);return xl(e)}function jy(n,e){let t=e;const s=n.length;for(let r=0;r<s;r++){const i=n.charAt(r);switch(i){case"\0":t+="";break;case Nh:t+="";break;default:t+=i}}return t}function xl(n){return n+Nh+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kl(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function _n(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Mh(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fe{constructor(e,t){this.comparator=e,this.root=t||Se.EMPTY}insert(e,t){return new fe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Se.BLACK,null,null))}remove(e){return new fe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Se.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,s)=>(e(t,s),!1))}toString(){const e=[];return this.inorderTraversal((t,s)=>(e.push(`${t}:${s}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Tr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Tr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Tr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Tr(this.root,e,this.comparator,!0)}}class Tr{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Se{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??Se.RED,this.left=r??Se.EMPTY,this.right=i??Se.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new Se(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Se.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return Se.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Se.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Se.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw z(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw z(27949);return e+(this.isRed()?0:1)}}Se.EMPTY=null,Se.RED=!0,Se.BLACK=!1;Se.EMPTY=new class{constructor(){this.size=0}get key(){throw z(57766)}get value(){throw z(16141)}get color(){throw z(16727)}get left(){throw z(29726)}get right(){throw z(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new Se(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{constructor(e){this.comparator=e,this.data=new fe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,s)=>(e(t),!1))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Dl(this.data.getIterator())}getIteratorFrom(e){return new Dl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(s=>{t=t.add(s)}),t}isEqual(e){if(!(e instanceof Ee)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Ee(this.comparator);return t.data=e,t}}class Dl{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e){this.fields=e,e.sort(Re.comparator)}static empty(){return new nt([])}unionWith(e){let t=new Ee(Re.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new nt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Kn(this.fields,e.fields,(t,s)=>t.isEqual(s))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ce{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Oh("Invalid base64 string: "+i):i}}(e);return new Ce(t)}static fromUint8Array(e){const t=function(r){let i="";for(let a=0;a<r.length;++a)i+=String.fromCharCode(r[a]);return i}(e);return new Ce(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ce.EMPTY_BYTE_STRING=new Ce("");const By=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Gt(n){if(re(!!n,39018),typeof n=="string"){let e=0;const t=By.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ge(n.seconds),nanos:ge(n.nanos)}}function ge(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Kt(n){return typeof n=="string"?Ce.fromBase64String(n):Ce.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lh="server_timestamp",Uh="__type__",Fh="__previous_value__",jh="__local_write_time__";function Jo(n){return(n?.mapValue?.fields||{})[Uh]?.stringValue===Lh}function Ii(n){const e=n.mapValue.fields[Fh];return Jo(e)?Ii(e):e}function Us(n){const e=Gt(n.mapValue.fields[jh].timestampValue);return new he(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zy{constructor(e,t,s,r,i,a,c,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p}}const Zr="(default)";class Fs{constructor(e,t){this.projectId=e,this.database=t||Zr}static empty(){return new Fs("","")}get isDefaultDatabase(){return this.database===Zr}isEqual(e){return e instanceof Fs&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bh="__type__",qy="__max__",Ar={mapValue:{}},zh="__vector__",ei="value";function Qt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Jo(n)?4:Wy(n)?9007199254740991:$y(n)?10:11:z(28295,{value:n})}function pt(n,e){if(n===e)return!0;const t=Qt(n);if(t!==Qt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Us(n).isEqual(Us(e));case 3:return function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const a=Gt(r.timestampValue),c=Gt(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(r,i){return Kt(r.bytesValue).isEqual(Kt(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(r,i){return ge(r.geoPointValue.latitude)===ge(i.geoPointValue.latitude)&&ge(r.geoPointValue.longitude)===ge(i.geoPointValue.longitude)}(n,e);case 2:return function(r,i){if("integerValue"in r&&"integerValue"in i)return ge(r.integerValue)===ge(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const a=ge(r.doubleValue),c=ge(i.doubleValue);return a===c?Jr(a)===Jr(c):isNaN(a)&&isNaN(c)}return!1}(n,e);case 9:return Kn(n.arrayValue.values||[],e.arrayValue.values||[],pt);case 10:case 11:return function(r,i){const a=r.mapValue.fields||{},c=i.mapValue.fields||{};if(kl(a)!==kl(c))return!1;for(const u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!pt(a[u],c[u])))return!1;return!0}(n,e);default:return z(52216,{left:n})}}function js(n,e){return(n.values||[]).find(t=>pt(t,e))!==void 0}function Qn(n,e){if(n===e)return 0;const t=Qt(n),s=Qt(e);if(t!==s)return J(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(n.booleanValue,e.booleanValue);case 2:return function(i,a){const c=ge(i.integerValue||i.doubleValue),u=ge(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(n,e);case 3:return Vl(n.timestampValue,e.timestampValue);case 4:return Vl(Us(n),Us(e));case 5:return vo(n.stringValue,e.stringValue);case 6:return function(i,a){const c=Kt(i),u=Kt(a);return c.compareTo(u)}(n.bytesValue,e.bytesValue);case 7:return function(i,a){const c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){const p=J(c[d],u[d]);if(p!==0)return p}return J(c.length,u.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,a){const c=J(ge(i.latitude),ge(a.latitude));return c!==0?c:J(ge(i.longitude),ge(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Nl(n.arrayValue,e.arrayValue);case 10:return function(i,a){const c=i.fields||{},u=a.fields||{},d=c[ei]?.arrayValue,p=u[ei]?.arrayValue,_=J(d?.values?.length||0,p?.values?.length||0);return _!==0?_:Nl(d,p)}(n.mapValue,e.mapValue);case 11:return function(i,a){if(i===Ar.mapValue&&a===Ar.mapValue)return 0;if(i===Ar.mapValue)return 1;if(a===Ar.mapValue)return-1;const c=i.fields||{},u=Object.keys(c),d=a.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let _=0;_<u.length&&_<p.length;++_){const I=vo(u[_],p[_]);if(I!==0)return I;const S=Qn(c[u[_]],d[p[_]]);if(S!==0)return S}return J(u.length,p.length)}(n.mapValue,e.mapValue);default:throw z(23264,{he:t})}}function Vl(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return J(n,e);const t=Gt(n),s=Gt(e),r=J(t.seconds,s.seconds);return r!==0?r:J(t.nanos,s.nanos)}function Nl(n,e){const t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){const i=Qn(t[r],s[r]);if(i)return i}return J(t.length,s.length)}function Yn(n){return Io(n)}function Io(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const s=Gt(t);return`time(${s.seconds},${s.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Kt(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return j.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let s="[",r=!0;for(const i of t.values||[])r?r=!1:s+=",",s+=Io(i);return s+"]"}(n.arrayValue):"mapValue"in n?function(t){const s=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const a of s)i?i=!1:r+=",",r+=`${a}:${Io(t.fields[a])}`;return r+"}"}(n.mapValue):z(61005,{value:n})}function Mr(n){switch(Qt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Ii(n);return e?16+Mr(e):16;case 5:return 2*n.stringValue.length;case 6:return Kt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(s){return(s.values||[]).reduce((r,i)=>r+Mr(i),0)}(n.arrayValue);case 10:case 11:return function(s){let r=0;return _n(s.fields,(i,a)=>{r+=i.length+Mr(a)}),r}(n.mapValue);default:throw z(13486,{value:n})}}function Ml(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Eo(n){return!!n&&"integerValue"in n}function Zo(n){return!!n&&"arrayValue"in n}function Ol(n){return!!n&&"nullValue"in n}function Ll(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Or(n){return!!n&&"mapValue"in n}function $y(n){return(n?.mapValue?.fields||{})[Bh]?.stringValue===zh}function Ps(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const e={mapValue:{fields:{}}};return _n(n.mapValue.fields,(t,s)=>e.mapValue.fields[t]=Ps(s)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ps(n.arrayValue.values[t]);return e}return{...n}}function Wy(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===qy}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e){this.value=e}static empty(){return new Ke({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Or(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ps(t)}setAll(e){let t=Re.emptyPath(),s={},r=[];e.forEach((a,c)=>{if(!t.isImmediateParentOf(c)){const u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=c.popLast()}a?s[c.lastSegment()]=Ps(a):r.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){const t=this.field(e.popLast());Or(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return pt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Or(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){_n(t,(r,i)=>e[r]=i);for(const r of s)delete e[r]}clone(){return new Ke(Ps(this.value))}}function qh(n){const e=[];return _n(n.fields,(t,s)=>{const r=new Re([t]);if(Or(s)){const i=qh(s.mapValue).fields;if(i.length===0)e.push(r);else for(const a of i)e.push(r.child(a))}else e.push(r)}),new nt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ve{constructor(e,t,s,r,i,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new Ve(e,0,$.min(),$.min(),$.min(),Ke.empty(),0)}static newFoundDocument(e,t,s,r){return new Ve(e,1,t,$.min(),s,r,0)}static newNoDocument(e,t){return new Ve(e,2,t,$.min(),$.min(),Ke.empty(),0)}static newUnknownDocument(e,t){return new Ve(e,3,t,$.min(),$.min(),Ke.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual($.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ke.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ke.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=$.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Ve&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Ve(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ti{constructor(e,t){this.position=e,this.inclusive=t}}function Ul(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){const i=e[r],a=n.position[r];if(i.field.isKeyField()?s=j.comparator(j.fromName(a.referenceValue),t.key):s=Qn(a,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Fl(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!pt(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ni{constructor(e,t="asc"){this.field=e,this.dir=t}}function Hy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $h{}class ve extends $h{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Ky(e,t,s):t==="array-contains"?new Xy(e,s):t==="in"?new Jy(e,s):t==="not-in"?new Zy(e,s):t==="array-contains-any"?new ev(e,s):new ve(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Qy(e,s):new Yy(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Qn(t,this.value)):t!==null&&Qt(this.value)===Qt(t)&&this.matchesComparison(Qn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class rt extends $h{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new rt(e,t)}matches(e){return Wh(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Wh(n){return n.op==="and"}function Hh(n){return Gy(n)&&Wh(n)}function Gy(n){for(const e of n.filters)if(e instanceof rt)return!1;return!0}function wo(n){if(n instanceof ve)return n.field.canonicalString()+n.op.toString()+Yn(n.value);if(Hh(n))return n.filters.map(e=>wo(e)).join(",");{const e=n.filters.map(t=>wo(t)).join(",");return`${n.op}(${e})`}}function Gh(n,e){return n instanceof ve?function(s,r){return r instanceof ve&&s.op===r.op&&s.field.isEqual(r.field)&&pt(s.value,r.value)}(n,e):n instanceof rt?function(s,r){return r instanceof rt&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce((i,a,c)=>i&&Gh(a,r.filters[c]),!0):!1}(n,e):void z(19439)}function Kh(n){return n instanceof ve?function(t){return`${t.field.canonicalString()} ${t.op} ${Yn(t.value)}`}(n):n instanceof rt?function(t){return t.op.toString()+" {"+t.getFilters().map(Kh).join(" ,")+"}"}(n):"Filter"}class Ky extends ve{constructor(e,t,s){super(e,t,s),this.key=j.fromName(s.referenceValue)}matches(e){const t=j.comparator(e.key,this.key);return this.matchesComparison(t)}}class Qy extends ve{constructor(e,t){super(e,"in",t),this.keys=Qh("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class Yy extends ve{constructor(e,t){super(e,"not-in",t),this.keys=Qh("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function Qh(n,e){return(e.arrayValue?.values||[]).map(t=>j.fromName(t.referenceValue))}class Xy extends ve{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Zo(t)&&js(t.arrayValue,this.value)}}class Jy extends ve{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&js(this.value.arrayValue,t)}}class Zy extends ve{constructor(e,t){super(e,"not-in",t)}matches(e){if(js(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!js(this.value.arrayValue,t)}}class ev extends ve{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Zo(t)||!t.arrayValue.values)&&t.arrayValue.values.some(s=>js(this.value.arrayValue,s))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tv{constructor(e,t=null,s=[],r=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=a,this.endAt=c,this.Te=null}}function jl(n,e=null,t=[],s=[],r=null,i=null,a=null){return new tv(n,e,t,s,r,i,a)}function ea(n){const e=W(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(s=>wo(s)).join(","),t+="|ob:",t+=e.orderBy.map(s=>function(i){return i.field.canonicalString()+i.dir}(s)).join(","),vi(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(s=>Yn(s)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(s=>Yn(s)).join(",")),e.Te=t}return e.Te}function ta(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Hy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Gh(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Fl(n.startAt,e.startAt)&&Fl(n.endAt,e.endAt)}function To(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys{constructor(e,t=null,s=[],r=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function nv(n,e,t,s,r,i,a,c){return new Ys(n,e,t,s,r,i,a,c)}function Yh(n){return new Ys(n)}function Bl(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Xh(n){return n.collectionGroup!==null}function xs(n){const e=W(n);if(e.Ie===null){e.Ie=[];const t=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),t.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ee(Re.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new ni(i,s))}),t.has(Re.keyField().canonicalString())||e.Ie.push(new ni(Re.keyField(),s))}return e.Ie}function ut(n){const e=W(n);return e.Ee||(e.Ee=sv(e,xs(n))),e.Ee}function sv(n,e){if(n.limitType==="F")return jl(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(r=>{const i=r.dir==="desc"?"asc":"desc";return new ni(r.field,i)});const t=n.endAt?new ti(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new ti(n.startAt.position,n.startAt.inclusive):null;return jl(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function Ao(n,e){const t=n.filters.concat([e]);return new Ys(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function si(n,e,t){return new Ys(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ei(n,e){return ta(ut(n),ut(e))&&n.limitType===e.limitType}function Jh(n){return`${ea(ut(n))}|lt:${n.limitType}`}function On(n){return`Query(target=${function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map(r=>Kh(r)).join(", ")}]`),vi(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map(r=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(r)).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map(r=>Yn(r)).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map(r=>Yn(r)).join(",")),`Target(${s})`}(ut(n))}; limitType=${n.limitType})`}function wi(n,e){return e.isFoundDocument()&&function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):j.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)}(n,e)&&function(s,r){for(const i of xs(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0}(n,e)&&function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0}(n,e)&&function(s,r){return!(s.startAt&&!function(a,c,u){const d=Ul(a,c,u);return a.inclusive?d<=0:d<0}(s.startAt,xs(s),r)||s.endAt&&!function(a,c,u){const d=Ul(a,c,u);return a.inclusive?d>=0:d>0}(s.endAt,xs(s),r))}(n,e)}function rv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Zh(n){return(e,t)=>{let s=!1;for(const r of xs(n)){const i=iv(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function iv(n,e,t){const s=n.field.isKeyField()?j.comparator(e.key,t.key):function(i,a,c){const u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Qn(u,d):z(42886)}(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return z(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){_n(this.inner,(t,s)=>{for(const[r,i]of s)e(r,i)})}isEmpty(){return Mh(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ov=new fe(j.comparator);function Ct(){return ov}const ed=new fe(j.comparator);function As(...n){let e=ed;for(const t of n)e=e.insert(t.key,t);return e}function td(n){let e=ed;return n.forEach((t,s)=>e=e.insert(t,s.overlayedDocument)),e}function an(){return ks()}function nd(){return ks()}function ks(){return new yn(n=>n.toString(),(n,e)=>n.isEqual(e))}const av=new fe(j.comparator),cv=new Ee(j.comparator);function Z(...n){let e=cv;for(const t of n)e=e.add(t);return e}const lv=new Ee(J);function uv(){return lv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function na(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Jr(e)?"-0":e}}function sd(n){return{integerValue:""+n}}function hv(n,e){return Uy(e)?sd(e):na(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ti{constructor(){this._=void 0}}function dv(n,e,t){return n instanceof Bs?function(r,i){const a={fields:{[Uh]:{stringValue:Lh},[jh]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Jo(i)&&(i=Ii(i)),i&&(a.fields[Fh]=i),{mapValue:a}}(t,e):n instanceof zs?id(n,e):n instanceof qs?od(n,e):function(r,i){const a=rd(r,i),c=zl(a)+zl(r.Ae);return Eo(a)&&Eo(r.Ae)?sd(c):na(r.serializer,c)}(n,e)}function fv(n,e,t){return n instanceof zs?id(n,e):n instanceof qs?od(n,e):t}function rd(n,e){return n instanceof ri?function(s){return Eo(s)||function(i){return!!i&&"doubleValue"in i}(s)}(e)?e:{integerValue:0}:null}class Bs extends Ti{}class zs extends Ti{constructor(e){super(),this.elements=e}}function id(n,e){const t=ad(e);for(const s of n.elements)t.some(r=>pt(r,s))||t.push(s);return{arrayValue:{values:t}}}class qs extends Ti{constructor(e){super(),this.elements=e}}function od(n,e){let t=ad(e);for(const s of n.elements)t=t.filter(r=>!pt(r,s));return{arrayValue:{values:t}}}class ri extends Ti{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function zl(n){return ge(n.integerValue||n.doubleValue)}function ad(n){return Zo(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pv{constructor(e,t){this.field=e,this.transform=t}}function mv(n,e){return n.field.isEqual(e.field)&&function(s,r){return s instanceof zs&&r instanceof zs||s instanceof qs&&r instanceof qs?Kn(s.elements,r.elements,pt):s instanceof ri&&r instanceof ri?pt(s.Ae,r.Ae):s instanceof Bs&&r instanceof Bs}(n.transform,e.transform)}class gv{constructor(e,t){this.version=e,this.transformResults=t}}class Tt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Tt}static exists(e){return new Tt(void 0,e)}static updateTime(e){return new Tt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Lr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ai{}function cd(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ud(n.key,Tt.none()):new Xs(n.key,n.data,Tt.none());{const t=n.data,s=Ke.empty();let r=new Ee(Re.comparator);for(let i of e.fields)if(!r.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?s.delete(i):s.set(i,a),r=r.add(i)}return new vn(n.key,s,new nt(r.toArray()),Tt.none())}}function _v(n,e,t){n instanceof Xs?function(r,i,a){const c=r.value.clone(),u=$l(r.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(n,e,t):n instanceof vn?function(r,i,a){if(!Lr(r.precondition,i))return void i.convertToUnknownDocument(a.version);const c=$l(r.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(ld(r)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(n,e,t):function(r,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function Ds(n,e,t,s){return n instanceof Xs?function(i,a,c,u){if(!Lr(i.precondition,a))return c;const d=i.value.clone(),p=Wl(i.fieldTransforms,u,a);return d.setAll(p),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null}(n,e,t,s):n instanceof vn?function(i,a,c,u){if(!Lr(i.precondition,a))return c;const d=Wl(i.fieldTransforms,u,a),p=a.data;return p.setAll(ld(i)),p.setAll(d),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(_=>_.field))}(n,e,t,s):function(i,a,c){return Lr(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c}(n,e,t)}function yv(n,e){let t=null;for(const s of n.fieldTransforms){const r=e.data.field(s.field),i=rd(s.transform,r||null);i!=null&&(t===null&&(t=Ke.empty()),t.set(s.field,i))}return t||null}function ql(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Kn(s,r,(i,a)=>mv(i,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Xs extends Ai{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class vn extends Ai{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function ld(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}}),e}function $l(n,e,t){const s=new Map;re(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let r=0;r<t.length;r++){const i=n[r],a=i.transform,c=e.data.field(i.field);s.set(i.field,fv(a,c,t[r]))}return s}function Wl(n,e,t){const s=new Map;for(const r of n){const i=r.transform,a=t.data.field(r.field);s.set(r.field,dv(i,a,e))}return s}class ud extends Ai{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class vv extends Ai{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iv{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&_v(i,e,s[r])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=Ds(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=Ds(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=nd();return this.mutations.forEach(r=>{const i=e.get(r.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=t.has(r.key)?null:c;const u=cd(a,c);u!==null&&s.set(r.key,u),a.isValidDocument()||a.convertToNoDocument($.min())}),s}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Z())}isEqual(e){return this.batchId===e.batchId&&Kn(this.mutations,e.mutations,(t,s)=>ql(t,s))&&Kn(this.baseMutations,e.baseMutations,(t,s)=>ql(t,s))}}class sa{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){re(e.mutations.length===s.length,58842,{me:e.mutations.length,fe:s.length});let r=function(){return av}();const i=e.mutations;for(let a=0;a<i.length;a++)r=r.insert(i[a].key,s[a].version);return new sa(e,t,s,r)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ev{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wv{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ye,te;function Tv(n){switch(n){case P.OK:return z(64938);case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0;default:return z(15467,{code:n})}}function hd(n){if(n===void 0)return Rt("GRPC error has no .code"),P.UNKNOWN;switch(n){case ye.OK:return P.OK;case ye.CANCELLED:return P.CANCELLED;case ye.UNKNOWN:return P.UNKNOWN;case ye.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case ye.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case ye.INTERNAL:return P.INTERNAL;case ye.UNAVAILABLE:return P.UNAVAILABLE;case ye.UNAUTHENTICATED:return P.UNAUTHENTICATED;case ye.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case ye.NOT_FOUND:return P.NOT_FOUND;case ye.ALREADY_EXISTS:return P.ALREADY_EXISTS;case ye.PERMISSION_DENIED:return P.PERMISSION_DENIED;case ye.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case ye.ABORTED:return P.ABORTED;case ye.OUT_OF_RANGE:return P.OUT_OF_RANGE;case ye.UNIMPLEMENTED:return P.UNIMPLEMENTED;case ye.DATA_LOSS:return P.DATA_LOSS;default:return z(39323,{code:n})}}(te=ye||(ye={}))[te.OK=0]="OK",te[te.CANCELLED=1]="CANCELLED",te[te.UNKNOWN=2]="UNKNOWN",te[te.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",te[te.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",te[te.NOT_FOUND=5]="NOT_FOUND",te[te.ALREADY_EXISTS=6]="ALREADY_EXISTS",te[te.PERMISSION_DENIED=7]="PERMISSION_DENIED",te[te.UNAUTHENTICATED=16]="UNAUTHENTICATED",te[te.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",te[te.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",te[te.ABORTED=10]="ABORTED",te[te.OUT_OF_RANGE=11]="OUT_OF_RANGE",te[te.UNIMPLEMENTED=12]="UNIMPLEMENTED",te[te.INTERNAL=13]="INTERNAL",te[te.UNAVAILABLE=14]="UNAVAILABLE",te[te.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Av(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bv=new zt([4294967295,4294967295],0);function Hl(n){const e=Av().encode(n),t=new Ah;return t.update(e),new Uint8Array(t.digest())}function Gl(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new zt([t,s],0),new zt([r,i],0)]}class ra{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new bs(`Invalid padding: ${t}`);if(s<0)throw new bs(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new bs(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new bs(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=zt.fromNumber(this.ge)}ye(e,t,s){let r=e.add(t.multiply(zt.fromNumber(s)));return r.compare(bv)===1&&(r=new zt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=Hl(e),[s,r]=Gl(t);for(let i=0;i<this.hashCount;i++){const a=this.ye(s,r,i);if(!this.we(a))return!1}return!0}static create(e,t,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new ra(i,r,t);return s.forEach(c=>a.insert(c)),a}insert(e){if(this.ge===0)return;const t=Hl(e),[s,r]=Gl(t);for(let i=0;i<this.hashCount;i++){const a=this.ye(s,r,i);this.Se(a)}}Se(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class bs extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bi{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const r=new Map;return r.set(e,Js.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new bi($.min(),r,new fe(J),Ct(),Z())}}class Js{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new Js(s,t,Z(),Z(),Z())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(e,t,s,r){this.be=e,this.removedTargetIds=t,this.key=s,this.De=r}}class dd{constructor(e,t){this.targetId=e,this.Ce=t}}class fd{constructor(e,t,s=Ce.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}}class Kl{constructor(){this.ve=0,this.Fe=Ql(),this.Me=Ce.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Z(),t=Z(),s=Z();return this.Fe.forEach((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:z(38017,{changeType:i})}}),new Js(this.Me,this.xe,e,t,s)}qe(){this.Oe=!1,this.Fe=Ql()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class Sv{constructor(e){this.Ge=e,this.ze=new Map,this.je=Ct(),this.Je=br(),this.He=br(),this.Ye=new fe(J)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,t=>{const s=this.nt(t);switch(e.state){case 0:this.rt(t)&&s.Le(e.resumeToken);break;case 1:s.Ke(),s.Ne||s.qe(),s.Le(e.resumeToken);break;case 2:s.Ke(),s.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(s.We(),s.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),s.Le(e.resumeToken));break;default:z(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach((s,r)=>{this.rt(r)&&t(r)})}st(e){const t=e.targetId,s=e.Ce.count,r=this.ot(t);if(r){const i=r.target;if(To(i))if(s===0){const a=new j(i.path);this.et(t,a,Ve.newNoDocument(a,$.min()))}else re(s===1,20013,{expectedCount:s});else{const a=this._t(t);if(a!==s){const c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,d)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t;let a,c;try{a=Kt(s).toUint8Array()}catch(u){if(u instanceof Oh)return Gn("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new ra(a,r,i)}catch(u){return Gn(u instanceof bs?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,s){return t.Ce.count===s-this.Pt(e,t.targetId)?0:2}Pt(e,t){const s=this.Ge.getRemoteKeysForTarget(t);let r=0;return s.forEach(i=>{const a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.et(t,i,null),r++)}),r}Tt(e){const t=new Map;this.ze.forEach((i,a)=>{const c=this.ot(a);if(c){if(i.current&&To(c.target)){const u=new j(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,Ve.newNoDocument(u,e))}i.Be&&(t.set(a,i.ke()),i.qe())}});let s=Z();this.He.forEach((i,a)=>{let c=!0;a.forEachWhile(u=>{const d=this.ot(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(s=s.add(i))}),this.je.forEach((i,a)=>a.setReadTime(e));const r=new bi(e,t,this.Ye,this.je,s);return this.je=Ct(),this.Je=br(),this.He=br(),this.Ye=new fe(J),r}Xe(e,t){if(!this.rt(e))return;const s=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,s),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,s){if(!this.rt(e))return;const r=this.nt(e);this.Et(e,t)?r.Qe(t,1):r.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),s&&(this.je=this.je.insert(t,s))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Kl,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Ee(J),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Ee(J),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Kl),this.Ge.getRemoteKeysForTarget(e).forEach(t=>{this.et(e,t,null)})}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function br(){return new fe(j.comparator)}function Ql(){return new fe(j.comparator)}const Rv={asc:"ASCENDING",desc:"DESCENDING"},Cv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Pv={and:"AND",or:"OR"};class xv{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function bo(n,e){return n.useProto3Json||vi(e)?e:{value:e}}function ii(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function pd(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function kv(n,e){return ii(n,e.toTimestamp())}function ht(n){return re(!!n,49232),$.fromTimestamp(function(t){const s=Gt(t);return new he(s.seconds,s.nanos)}(n))}function ia(n,e){return So(n,e).canonicalString()}function So(n,e){const t=function(r){return new ce(["projects",r.projectId,"databases",r.database])}(n).child("documents");return e===void 0?t:t.child(e)}function md(n){const e=ce.fromString(n);return re(Id(e),10190,{key:e.toString()}),e}function Ro(n,e){return ia(n.databaseId,e.path)}function to(n,e){const t=md(e);if(t.get(1)!==n.databaseId.projectId)throw new U(P.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(P.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(_d(t))}function gd(n,e){return ia(n.databaseId,e)}function Dv(n){const e=md(n);return e.length===4?ce.emptyPath():_d(e)}function Co(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function _d(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Yl(n,e,t){return{name:Ro(n,e),fields:t.value.mapValue.fields}}function Vv(n,e){let t;if("targetChange"in e){e.targetChange;const s=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:z(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=function(d,p){return d.useProto3Json?(re(p===void 0||typeof p=="string",58123),Ce.fromBase64String(p||"")):(re(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ce.fromUint8Array(p||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&function(d){const p=d.code===void 0?P.UNKNOWN:hd(d.code);return new U(p,d.message||"")}(a);t=new fd(s,r,i,c||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=to(n,s.document.name),i=ht(s.document.updateTime),a=s.document.createTime?ht(s.document.createTime):$.min(),c=new Ke({mapValue:{fields:s.document.fields}}),u=Ve.newFoundDocument(r,i,a,c),d=s.targetIds||[],p=s.removedTargetIds||[];t=new Ur(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=to(n,s.document),i=s.readTime?ht(s.readTime):$.min(),a=Ve.newNoDocument(r,i),c=s.removedTargetIds||[];t=new Ur([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=to(n,s.document),i=s.removedTargetIds||[];t=new Ur([],i,r,null)}else{if(!("filter"in e))return z(11601,{Rt:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,a=new wv(r,i),c=s.targetId;t=new dd(c,a)}}return t}function Nv(n,e){let t;if(e instanceof Xs)t={update:Yl(n,e.key,e.value)};else if(e instanceof ud)t={delete:Ro(n,e.key)};else if(e instanceof vn)t={update:Yl(n,e.key,e.data),updateMask:qv(e.fieldMask)};else{if(!(e instanceof vv))return z(16599,{Vt:e.type});t={verify:Ro(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(s=>function(i,a){const c=a.transform;if(c instanceof Bs)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof zs)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof qs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ri)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw z(20930,{transform:a.transform})}(0,s))),e.precondition.isNone||(t.currentDocument=function(r,i){return i.updateTime!==void 0?{updateTime:kv(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:z(27497)}(n,e.precondition)),t}function Mv(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map(t=>function(r,i){let a=r.updateTime?ht(r.updateTime):ht(i);return a.isEqual($.min())&&(a=ht(i)),new gv(a,r.transformResults||[])}(t,e))):[]}function Ov(n,e){return{documents:[gd(n,e.path)]}}function Lv(n,e){const t={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=gd(n,r);const i=function(d){if(d.length!==0)return vd(rt.create(d,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const a=function(d){if(d.length!==0)return d.map(p=>function(I){return{field:Ln(I.field),direction:jv(I.dir)}}(p))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=bo(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:t,parent:r}}function Uv(n){let e=Dv(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let r=null;if(s>0){re(s===1,65062);const p=t.from[0];p.allDescendants?r=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=function(_){const I=yd(_);return I instanceof rt&&Hh(I)?I.getFilters():[I]}(t.where));let a=[];t.orderBy&&(a=function(_){return _.map(I=>function(C){return new ni(Un(C.field),function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(I))}(t.orderBy));let c=null;t.limit&&(c=function(_){let I;return I=typeof _=="object"?_.value:_,vi(I)?null:I}(t.limit));let u=null;t.startAt&&(u=function(_){const I=!!_.before,S=_.values||[];return new ti(S,I)}(t.startAt));let d=null;return t.endAt&&(d=function(_){const I=!_.before,S=_.values||[];return new ti(S,I)}(t.endAt)),nv(e,r,a,i,c,"F",u,d)}function Fv(n,e){const t=function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return z(28987,{purpose:r})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function yd(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=Un(t.unaryFilter.field);return ve.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=Un(t.unaryFilter.field);return ve.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Un(t.unaryFilter.field);return ve.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Un(t.unaryFilter.field);return ve.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return z(61313);default:return z(60726)}}(n):n.fieldFilter!==void 0?function(t){return ve.create(Un(t.fieldFilter.field),function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return z(58110);default:return z(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return rt.create(t.compositeFilter.filters.map(s=>yd(s)),function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return z(1026)}}(t.compositeFilter.op))}(n):z(30097,{filter:n})}function jv(n){return Rv[n]}function Bv(n){return Cv[n]}function zv(n){return Pv[n]}function Ln(n){return{fieldPath:n.canonicalString()}}function Un(n){return Re.fromServerFormat(n.fieldPath)}function vd(n){return n instanceof ve?function(t){if(t.op==="=="){if(Ll(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NAN"}};if(Ol(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ll(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NOT_NAN"}};if(Ol(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ln(t.field),op:Bv(t.op),value:t.value}}}(n):n instanceof rt?function(t){const s=t.getFilters().map(r=>vd(r));return s.length===1?s[0]:{compositeFilter:{op:zv(t.op),filters:s}}}(n):z(54877,{filter:n})}function qv(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Id(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ft{constructor(e,t,s,r,i=$.min(),a=$.min(),c=Ce.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new Ft(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Ft(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Ft(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Ft(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $v{constructor(e){this.yt=e}}function Wv(n){const e=Uv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?si(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hv{constructor(){this.Cn=new Gv}addToCollectionParentIndex(e,t){return this.Cn.add(t),x.resolve()}getCollectionParents(e,t){return x.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return x.resolve()}deleteFieldIndex(e,t){return x.resolve()}deleteAllFieldIndexes(e){return x.resolve()}createTargetIndexes(e,t){return x.resolve()}getDocumentsMatchingTarget(e,t){return x.resolve(null)}getIndexType(e,t){return x.resolve(0)}getFieldIndexes(e,t){return x.resolve([])}getNextCollectionGroupToUpdate(e){return x.resolve(null)}getMinOffset(e,t){return x.resolve(Ht.min())}getMinOffsetFromCollectionGroup(e,t){return x.resolve(Ht.min())}updateCollectionGroup(e,t,s){return x.resolve()}updateIndexEntries(e,t){return x.resolve()}}class Gv{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new Ee(ce.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ee(ce.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xl={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Ed=41943040;class Fe{static withCacheSize(e){return new Fe(e,Fe.DEFAULT_COLLECTION_PERCENTILE,Fe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fe.DEFAULT_COLLECTION_PERCENTILE=10,Fe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Fe.DEFAULT=new Fe(Ed,Fe.DEFAULT_COLLECTION_PERCENTILE,Fe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Fe.DISABLED=new Fe(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xn{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Xn(0)}static cr(){return new Xn(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jl="LruGarbageCollector",Kv=1048576;function Zl([n,e],[t,s]){const r=J(n,t);return r===0?J(e,s):r}class Qv{constructor(e){this.Ir=e,this.buffer=new Ee(Zl),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();Zl(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Yv{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){L(Jl,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ns(t)?L(Jl,"Ignoring IndexedDB error during garbage collection: ",t):await ts(t)}await this.Vr(3e5)})}}class Xv{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next(s=>Math.floor(t/100*s))}nthSequenceNumber(e,t){if(t===0)return x.resolve(yi.ce);const s=new Qv(t);return this.mr.forEachTarget(e,r=>s.Ar(r.sequenceNumber)).next(()=>this.mr.pr(e,r=>s.Ar(r))).next(()=>s.maxValue)}removeTargets(e,t,s){return this.mr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),x.resolve(Xl)):this.getCacheSize(e).next(s=>s<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Xl):this.yr(e,t))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let s,r,i,a,c,u,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(_=>(_>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${_}`),r=this.params.maximumSequenceNumbersToCollect):r=_,a=Date.now(),this.nthSequenceNumber(e,r))).next(_=>(s=_,c=Date.now(),this.removeTargets(e,s,t))).next(_=>(i=_,u=Date.now(),this.removeOrphanedDocuments(e,s))).next(_=>(d=Date.now(),Mn()<=X.DEBUG&&L("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${r} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${_} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),x.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:_})))}}function Jv(n,e){return new Xv(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zv{constructor(){this.changes=new yn(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ve.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?x.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eI{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tI{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next(r=>(s=r,this.remoteDocumentCache.getEntry(e,t))).next(r=>(s!==null&&Ds(s.mutation,r,nt.empty(),he.now()),r))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(s=>this.getLocalViewOfDocuments(e,s,Z()).next(()=>s))}getLocalViewOfDocuments(e,t,s=Z()){const r=an();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,s).next(i=>{let a=As();return i.forEach((c,u)=>{a=a.insert(c,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){const s=an();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,Z()))}populateOverlays(e,t,s){const r=[];return s.forEach(i=>{t.has(i)||r.push(i)}),this.documentOverlayCache.getOverlays(e,r).next(i=>{i.forEach((a,c)=>{t.set(a,c)})})}computeViews(e,t,s,r){let i=Ct();const a=ks(),c=function(){return ks()}();return t.forEach((u,d)=>{const p=s.get(d.key);r.has(d.key)&&(p===void 0||p.mutation instanceof vn)?i=i.insert(d.key,d):p!==void 0?(a.set(d.key,p.mutation.getFieldMask()),Ds(p.mutation,d,p.mutation.getFieldMask(),he.now())):a.set(d.key,nt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((d,p)=>a.set(d,p)),t.forEach((d,p)=>c.set(d,new eI(p,a.get(d)??null))),c))}recalculateAndSaveOverlays(e,t){const s=ks();let r=new fe((a,c)=>a-c),i=Z();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(const c of a)c.keys().forEach(u=>{const d=t.get(u);if(d===null)return;let p=s.get(u)||nt.empty();p=c.applyToLocalView(d,p),s.set(u,p);const _=(r.get(c.batchId)||Z()).add(u);r=r.insert(c.batchId,_)})}).next(()=>{const a=[],c=r.getReverseIterator();for(;c.hasNext();){const u=c.getNext(),d=u.key,p=u.value,_=nd();p.forEach(I=>{if(!i.has(I)){const S=cd(t.get(I),s.get(I));S!==null&&_.set(I,S),i=i.add(I)}}),a.push(this.documentOverlayCache.saveOverlays(e,d,_))}return x.waitFor(a)}).next(()=>s)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(s=>this.recalculateAndSaveOverlays(e,s))}getDocumentsMatchingQuery(e,t,s,r){return function(a){return j.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Xh(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next(i=>{const a=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):x.resolve(an());let c=Ls,u=i;return a.next(d=>x.forEach(d,(p,_)=>(c<_.largestBatchId&&(c=_.largestBatchId),i.get(p)?x.resolve():this.remoteDocumentCache.getEntry(e,p).next(I=>{u=u.insert(p,I)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,u,d,Z())).next(p=>({batchId:c,changes:td(p)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next(s=>{let r=As();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r})}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){const i=t.collectionGroup;let a=As();return this.indexManager.getCollectionParents(e,i).next(c=>x.forEach(c,u=>{const d=function(_,I){return new Ys(I,null,_.explicitOrderBy.slice(),_.filters.slice(),_.limit,_.limitType,_.startAt,_.endAt)}(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next(p=>{p.forEach((_,I)=>{a=a.insert(_,I)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r))).next(a=>{i.forEach((u,d)=>{const p=d.getKey();a.get(p)===null&&(a=a.insert(p,Ve.newInvalidDocument(p)))});let c=As();return a.forEach((u,d)=>{const p=i.get(u);p!==void 0&&Ds(p.mutation,d,nt.empty(),he.now()),wi(t,d)&&(c=c.insert(u,d))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nI{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return x.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,function(r){return{id:r.id,version:r.version,createTime:ht(r.createTime)}}(t)),x.resolve()}getNamedQuery(e,t){return x.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,function(r){return{name:r.name,query:Wv(r.bundledQuery),readTime:ht(r.readTime)}}(t)),x.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sI{constructor(){this.overlays=new fe(j.comparator),this.qr=new Map}getOverlay(e,t){return x.resolve(this.overlays.get(t))}getOverlays(e,t){const s=an();return x.forEach(t,r=>this.getOverlay(e,r).next(i=>{i!==null&&s.set(r,i)})).next(()=>s)}saveOverlays(e,t,s){return s.forEach((r,i)=>{this.St(e,t,i)}),x.resolve()}removeOverlaysForBatchId(e,t,s){const r=this.qr.get(s);return r!==void 0&&(r.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(s)),x.resolve()}getOverlaysForCollection(e,t,s){const r=an(),i=t.length+1,a=new j(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const u=c.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return x.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new fe((d,p)=>d-p);const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let p=i.get(d.largestBatchId);p===null&&(p=an(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const c=an(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,p)=>c.set(d,p)),!(c.size()>=r)););return x.resolve(c)}St(e,t,s){const r=this.overlays.get(s.key);if(r!==null){const a=this.qr.get(r.largestBatchId).delete(s.key);this.qr.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new Ev(t,s));let i=this.qr.get(t);i===void 0&&(i=Z(),this.qr.set(t,i)),this.qr.set(t,i.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rI{constructor(){this.sessionToken=Ce.EMPTY_BYTE_STRING}getSessionToken(e){return x.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,x.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oa{constructor(){this.Qr=new Ee(Te.$r),this.Ur=new Ee(Te.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const s=new Te(e,t);this.Qr=this.Qr.add(s),this.Ur=this.Ur.add(s)}Wr(e,t){e.forEach(s=>this.addReference(s,t))}removeReference(e,t){this.Gr(new Te(e,t))}zr(e,t){e.forEach(s=>this.removeReference(s,t))}jr(e){const t=new j(new ce([])),s=new Te(t,e),r=new Te(t,e+1),i=[];return this.Ur.forEachInRange([s,r],a=>{this.Gr(a),i.push(a.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new j(new ce([])),s=new Te(t,e),r=new Te(t,e+1);let i=Z();return this.Ur.forEachInRange([s,r],a=>{i=i.add(a.key)}),i}containsKey(e){const t=new Te(e,0),s=this.Qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class Te{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return j.comparator(e.key,t.key)||J(e.Yr,t.Yr)}static Kr(e,t){return J(e.Yr,t.Yr)||j.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iI{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Ee(Te.$r)}checkEmpty(e){return x.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new Iv(i,t,s,r);this.mutationQueue.push(a);for(const c of r)this.Zr=this.Zr.add(new Te(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return x.resolve(a)}lookupMutationBatch(e,t){return x.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,r=this.ei(s),i=r<0?0:r;return x.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return x.resolve(this.mutationQueue.length===0?Xo:this.tr-1)}getAllMutationBatches(e){return x.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new Te(t,0),r=new Te(t,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([s,r],a=>{const c=this.Xr(a.Yr);i.push(c)}),x.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ee(J);return t.forEach(r=>{const i=new Te(r,0),a=new Te(r,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,a],c=>{s=s.add(c.Yr)})}),x.resolve(this.ti(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,r=s.length+1;let i=s;j.isDocumentKey(i)||(i=i.child(""));const a=new Te(new j(i),0);let c=new Ee(J);return this.Zr.forEachWhile(u=>{const d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(c=c.add(u.Yr)),!0)},a),x.resolve(this.ti(c))}ti(e){const t=[];return e.forEach(s=>{const r=this.Xr(s);r!==null&&t.push(r)}),t}removeMutationBatch(e,t){re(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Zr;return x.forEach(t.mutations,r=>{const i=new Te(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)}).next(()=>{this.Zr=s})}ir(e){}containsKey(e,t){const s=new Te(t,0),r=this.Zr.firstAfterOrEqual(s);return x.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,x.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oI{constructor(e){this.ri=e,this.docs=function(){return new fe(j.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,r=this.docs.get(s),i=r?r.size:0,a=this.ri(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return x.resolve(s?s.document.mutableCopy():Ve.newInvalidDocument(t))}getEntries(e,t){let s=Ct();return t.forEach(r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Ve.newInvalidDocument(r))}),x.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Ct();const a=t.path,c=new j(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Ny(Vy(p),s)<=0||(r.has(p.key)||wi(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return x.resolve(i)}getAllFromCollectionGroup(e,t,s,r){z(9500)}ii(e,t){return x.forEach(this.docs,s=>t(s))}newChangeBuffer(e){return new aI(this)}getSize(e){return x.resolve(this.size)}}class aI extends Zv{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach((s,r)=>{r.isValidDocument()?t.push(this.Nr.addEntry(e,r)):this.Nr.removeEntry(s)}),x.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cI{constructor(e){this.persistence=e,this.si=new yn(t=>ea(t),ta),this.lastRemoteSnapshotVersion=$.min(),this.highestTargetId=0,this.oi=0,this._i=new oa,this.targetCount=0,this.ai=Xn.ur()}forEachTarget(e,t){return this.si.forEach((s,r)=>t(r)),x.resolve()}getLastRemoteSnapshotVersion(e){return x.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return x.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),x.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.oi&&(this.oi=t),x.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new Xn(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,x.resolve()}updateTargetData(e,t){return this.Pr(t),x.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,x.resolve()}removeTargets(e,t,s){let r=0;const i=[];return this.si.forEach((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.si.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),r++)}),x.waitFor(i).next(()=>r)}getTargetCount(e){return x.resolve(this.targetCount)}getTargetData(e,t){const s=this.si.get(t)||null;return x.resolve(s)}addMatchingKeys(e,t,s){return this._i.Wr(t,s),x.resolve()}removeMatchingKeys(e,t,s){this._i.zr(t,s);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach(a=>{i.push(r.markPotentiallyOrphaned(e,a))}),x.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),x.resolve()}getMatchingKeysForTargetId(e,t){const s=this._i.Hr(t);return x.resolve(s)}containsKey(e,t){return x.resolve(this._i.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wd{constructor(e,t){this.ui={},this.overlays={},this.ci=new yi(0),this.li=!1,this.li=!0,this.hi=new rI,this.referenceDelegate=e(this),this.Pi=new cI(this),this.indexManager=new Hv,this.remoteDocumentCache=function(r){return new oI(r)}(s=>this.referenceDelegate.Ti(s)),this.serializer=new $v(t),this.Ii=new nI(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new sI,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ui[e.toKey()];return s||(s=new iI(t,this.referenceDelegate),this.ui[e.toKey()]=s),s}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,s){L("MemoryPersistence","Starting transaction:",e);const r=new lI(this.ci.next());return this.referenceDelegate.Ei(),s(r).next(i=>this.referenceDelegate.di(r).next(()=>i)).toPromise().then(i=>(r.raiseOnCommittedEvent(),i))}Ai(e,t){return x.or(Object.values(this.ui).map(s=>()=>s.containsKey(e,t)))}}class lI extends Oy{constructor(e){super(),this.currentSequenceNumber=e}}class aa{constructor(e){this.persistence=e,this.Ri=new oa,this.Vi=null}static mi(e){return new aa(e)}get fi(){if(this.Vi)return this.Vi;throw z(60996)}addReference(e,t,s){return this.Ri.addReference(s,t),this.fi.delete(s.toString()),x.resolve()}removeReference(e,t,s){return this.Ri.removeReference(s,t),this.fi.add(s.toString()),x.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),x.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach(r=>this.fi.add(r.toString()));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next(r=>{r.forEach(i=>this.fi.add(i.toString()))}).next(()=>s.removeTargetData(e,t))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return x.forEach(this.fi,s=>{const r=j.fromPath(s);return this.gi(e,r).next(i=>{i||t.removeEntry(r,$.min())})}).next(()=>(this.Vi=null,t.apply(e)))}updateLimboDocument(e,t){return this.gi(e,t).next(s=>{s?this.fi.delete(t.toString()):this.fi.add(t.toString())})}Ti(e){return 0}gi(e,t){return x.or([()=>x.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class oi{constructor(e,t){this.persistence=e,this.pi=new yn(s=>Fy(s.path),(s,r)=>s.isEqual(r)),this.garbageCollector=Jv(this,t)}static mi(e,t){return new oi(e,t)}Ei(){}di(e){return x.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(s=>t.next(r=>s+r))}wr(e){let t=0;return this.pr(e,s=>{t++}).next(()=>t)}pr(e,t){return x.forEach(this.pi,(s,r)=>this.br(e,s,r).next(i=>i?x.resolve():t(r)))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ii(e,a=>this.br(e,a,t).next(c=>{c||(s++,i.removeEntry(a,$.min()))})).next(()=>i.apply(e)).next(()=>s)}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),x.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.pi.set(s,e.currentSequenceNumber),x.resolve()}removeReference(e,t,s){return this.pi.set(s,e.currentSequenceNumber),x.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),x.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Mr(e.data.value)),t}br(e,t,s){return x.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.pi.get(t);return x.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ca{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Es=s,this.ds=r}static As(e,t){let s=Z(),r=Z();for(const i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new ca(e,t.fromCache,s,r)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uI{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hI{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return rm()?8:Ly(Ne())>0?6:4}()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,s,r){const i={result:null};return this.ys(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.ws(e,t,r,s).next(a=>{i.result=a})}).next(()=>{if(i.result)return;const a=new uI;return this.Ss(e,t,a).next(c=>{if(i.result=c,this.Vs)return this.bs(e,t,a,c.size)})}).next(()=>i.result)}bs(e,t,s,r){return s.documentReadCount<this.fs?(Mn()<=X.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",On(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),x.resolve()):(Mn()<=X.DEBUG&&L("QueryEngine","Query:",On(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.gs*r?(Mn()<=X.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",On(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ut(t))):x.resolve())}ys(e,t){if(Bl(t))return x.resolve(null);let s=ut(t);return this.indexManager.getIndexType(e,s).next(r=>r===0?null:(t.limit!==null&&r===1&&(t=si(t,null,"F"),s=ut(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next(i=>{const a=Z(...i);return this.ps.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,s).next(u=>{const d=this.Ds(t,c);return this.Cs(t,d,a,u.readTime)?this.ys(e,si(t,null,"F")):this.vs(e,d,t,u)}))})))}ws(e,t,s,r){return Bl(t)||r.isEqual($.min())?x.resolve(null):this.ps.getDocuments(e,s).next(i=>{const a=this.Ds(t,i);return this.Cs(t,a,s,r)?x.resolve(null):(Mn()<=X.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),On(t)),this.vs(e,a,t,Dy(r,Ls)).next(c=>c))})}Ds(e,t){let s=new Ee(Zh(e));return t.forEach((r,i)=>{wi(e,i)&&(s=s.add(i))}),s}Cs(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}Ss(e,t,s){return Mn()<=X.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",On(t)),this.ps.getDocumentsMatchingQuery(e,t,Ht.min(),s)}vs(e,t,s,r){return this.ps.getDocumentsMatchingQuery(e,s,r).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const la="LocalStore",dI=3e8;class fI{constructor(e,t,s,r){this.persistence=e,this.Fs=t,this.serializer=r,this.Ms=new fe(J),this.xs=new yn(i=>ea(i),ta),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(s)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new tI(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Ms))}}function pI(n,e,t,s){return new fI(n,e,t,s)}async function Td(n,e){const t=W(n);return await t.persistence.runTransaction("Handle user change","readonly",s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next(i=>(r=i,t.Bs(e),t.mutationQueue.getAllMutationBatches(s))).next(i=>{const a=[],c=[];let u=Z();for(const d of r){a.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of i){c.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(s,u).next(d=>({Ls:d,removedBatchIds:a,addedBatchIds:c}))})})}function mI(n,e){const t=W(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",s=>{const r=e.batch.keys(),i=t.Ns.newChangeBuffer({trackRemovals:!0});return function(c,u,d,p){const _=d.batch,I=_.keys();let S=x.resolve();return I.forEach(C=>{S=S.next(()=>p.getEntry(u,C)).next(k=>{const D=d.docVersions.get(C);re(D!==null,48541),k.version.compareTo(D)<0&&(_.applyToRemoteDocument(k,d),k.isValidDocument()&&(k.setReadTime(d.commitVersion),p.addEntry(k)))})}),S.next(()=>c.mutationQueue.removeMutationBatch(u,_))}(t,s,e,i).next(()=>i.apply(s)).next(()=>t.mutationQueue.performConsistencyCheck(s)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,function(c){let u=Z();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u}(e))).next(()=>t.localDocuments.getDocuments(s,r))})}function Ad(n){const e=W(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Pi.getLastRemoteSnapshotVersion(t))}function gI(n,e){const t=W(n),s=e.snapshotVersion;let r=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const a=t.Ns.newChangeBuffer({trackRemovals:!0});r=t.Ms;const c=[];e.targetChanges.forEach((p,_)=>{const I=r.get(_);if(!I)return;c.push(t.Pi.removeMatchingKeys(i,p.removedDocuments,_).next(()=>t.Pi.addMatchingKeys(i,p.addedDocuments,_)));let S=I.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(_)!==null?S=S.withResumeToken(Ce.EMPTY_BYTE_STRING,$.min()).withLastLimboFreeSnapshotVersion($.min()):p.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(p.resumeToken,s)),r=r.insert(_,S),function(k,D,M){return k.resumeToken.approximateByteSize()===0||D.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=dI?!0:M.addedDocuments.size+M.modifiedDocuments.size+M.removedDocuments.size>0}(I,S,p)&&c.push(t.Pi.updateTargetData(i,S))});let u=Ct(),d=Z();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))}),c.push(_I(i,a,e.documentUpdates).next(p=>{u=p.ks,d=p.qs})),!s.isEqual($.min())){const p=t.Pi.getLastRemoteSnapshotVersion(i).next(_=>t.Pi.setTargetsMetadata(i,i.currentSequenceNumber,s));c.push(p)}return x.waitFor(c).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,u,d)).next(()=>u)}).then(i=>(t.Ms=r,i))}function _I(n,e,t){let s=Z(),r=Z();return t.forEach(i=>s=s.add(i)),e.getEntries(n,s).next(i=>{let a=Ct();return t.forEach((c,u)=>{const d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(c)),u.isNoDocument()&&u.version.isEqual($.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):L(la,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)}),{ks:a,qs:r}})}function yI(n,e){const t=W(n);return t.persistence.runTransaction("Get next mutation batch","readonly",s=>(e===void 0&&(e=Xo),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e)))}function vI(n,e){const t=W(n);return t.persistence.runTransaction("Allocate target","readwrite",s=>{let r;return t.Pi.getTargetData(s,e).next(i=>i?(r=i,x.resolve(r)):t.Pi.allocateTargetId(s).next(a=>(r=new Ft(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.Pi.addTargetData(s,r).next(()=>r))))}).then(s=>{const r=t.Ms.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(s.targetId,s),t.xs.set(e,s.targetId)),s})}async function Po(n,e,t){const s=W(n),r=s.Ms.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,a=>s.persistence.referenceDelegate.removeTarget(a,r))}catch(a){if(!ns(a))throw a;L(la,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Ms=s.Ms.remove(e),s.xs.delete(r.target)}function eu(n,e,t){const s=W(n);let r=$.min(),i=Z();return s.persistence.runTransaction("Execute query","readwrite",a=>function(u,d,p){const _=W(u),I=_.xs.get(p);return I!==void 0?x.resolve(_.Ms.get(I)):_.Pi.getTargetData(d,p)}(s,a,ut(e)).next(c=>{if(c)return r=c.lastLimboFreeSnapshotVersion,s.Pi.getMatchingKeysForTargetId(a,c.targetId).next(u=>{i=u})}).next(()=>s.Fs.getDocumentsMatchingQuery(a,e,t?r:$.min(),t?i:Z())).next(c=>(II(s,rv(e),c),{documents:c,Qs:i})))}function II(n,e,t){let s=n.Os.get(e)||$.min();t.forEach((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)}),n.Os.set(e,s)}class tu{constructor(){this.activeTargetIds=uv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class EI{constructor(){this.Mo=new tu,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,s){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new tu,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wI{Oo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nu="ConnectivityMonitor";class su{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){L(nu,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){L(nu,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sr=null;function xo(){return Sr===null?Sr=function(){return 268435456+Math.round(2147483648*Math.random())}():Sr++,"0x"+Sr.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const no="RestConnection",TI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class AI{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${s}/databases/${r}`,this.Wo=this.databaseId.database===Zr?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Go(e,t,s,r,i){const a=xo(),c=this.zo(e,t.toUriEncodedString());L(no,`Sending RPC '${e}' ${a}:`,c,s);const u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,r,i);const{host:d}=new URL(c),p=mn(d);return this.Jo(e,c,u,s,p).then(_=>(L(no,`Received RPC '${e}' ${a}: `,_),_),_=>{throw Gn(no,`RPC '${e}' ${a} failed with error: `,_,"url: ",c,"request:",s),_})}Ho(e,t,s,r,i,a){return this.Go(e,t,s,r,i)}jo(e,t,s){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+es}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((r,i)=>e[i]=r),s&&s.headers.forEach((r,i)=>e[i]=r)}zo(e,t){const s=TI[e];return`${this.Uo}/v1/${t}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bI{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ke="WebChannelConnection";class SI extends AI{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,s,r,i){const a=xo();return new Promise((c,u)=>{const d=new bh;d.setWithCredentials(!0),d.listenOnce(Sh.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Nr.NO_ERROR:const _=d.getResponseJson();L(ke,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(_)),c(_);break;case Nr.TIMEOUT:L(ke,`RPC '${e}' ${a} timed out`),u(new U(P.DEADLINE_EXCEEDED,"Request time out"));break;case Nr.HTTP_ERROR:const I=d.getStatus();if(L(ke,`RPC '${e}' ${a} failed with status:`,I,"response text:",d.getResponseText()),I>0){let S=d.getResponseJson();Array.isArray(S)&&(S=S[0]);const C=S?.error;if(C&&C.status&&C.message){const k=function(M){const F=M.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(F)>=0?F:P.UNKNOWN}(C.status);u(new U(k,C.message))}else u(new U(P.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new U(P.UNAVAILABLE,"Connection failed."));break;default:z(9055,{l_:e,streamId:a,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{L(ke,`RPC '${e}' ${a} completed.`)}});const p=JSON.stringify(r);L(ke,`RPC '${e}' ${a} sending request:`,r),d.send(t,"POST",p,s,15)})}T_(e,t,s){const r=xo(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Ph(),c=Ch(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const p=i.join("");L(ke,`Creating RPC '${e}' stream ${r}: ${p}`,u);const _=a.createWebChannel(p,u);this.I_(_);let I=!1,S=!1;const C=new bI({Yo:D=>{S?L(ke,`Not sending because RPC '${e}' stream ${r} is closed:`,D):(I||(L(ke,`Opening RPC '${e}' stream ${r} transport.`),_.open(),I=!0),L(ke,`RPC '${e}' stream ${r} sending:`,D),_.send(D))},Zo:()=>_.close()}),k=(D,M,F)=>{D.listen(M,B=>{try{F(B)}catch(Q){setTimeout(()=>{throw Q},0)}})};return k(_,Ts.EventType.OPEN,()=>{S||(L(ke,`RPC '${e}' stream ${r} transport opened.`),C.o_())}),k(_,Ts.EventType.CLOSE,()=>{S||(S=!0,L(ke,`RPC '${e}' stream ${r} transport closed`),C.a_(),this.E_(_))}),k(_,Ts.EventType.ERROR,D=>{S||(S=!0,Gn(ke,`RPC '${e}' stream ${r} transport errored. Name:`,D.name,"Message:",D.message),C.a_(new U(P.UNAVAILABLE,"The operation could not be completed")))}),k(_,Ts.EventType.MESSAGE,D=>{if(!S){const M=D.data[0];re(!!M,16349);const F=M,B=F?.error||F[0]?.error;if(B){L(ke,`RPC '${e}' stream ${r} received error:`,B);const Q=B.status;let de=function(g){const v=ye[g];if(v!==void 0)return hd(v)}(Q),ee=B.message;de===void 0&&(de=P.INTERNAL,ee="Unknown error status: "+Q+" with message "+B.message),S=!0,C.a_(new U(de,ee)),_.close()}else L(ke,`RPC '${e}' stream ${r} received:`,M),C.u_(M)}}),k(c,Rh.STAT_EVENT,D=>{D.stat===yo.PROXY?L(ke,`RPC '${e}' stream ${r} detected buffering proxy`):D.stat===yo.NOPROXY&&L(ke,`RPC '${e}' stream ${r} detected no buffering proxy`)}),setTimeout(()=>{C.__()},0),C}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(t=>t===e)}}function so(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Si(n){return new xv(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bd{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Mi=e,this.timerId=t,this.d_=s,this.A_=r,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const t=Math.floor(this.V_+this.y_()),s=Math.max(0,Date.now()-this.f_),r=Math.max(0,t-s);r>0&&L("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,r,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ru="PersistentStream";class Sd{constructor(e,t,s,r,i,a,c,u){this.Mi=e,this.S_=s,this.b_=r,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new bd(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===P.RESOURCE_EXHAUSTED?(Rt(t.toString()),Rt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===P.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([s,r])=>{this.D_===t&&this.G_(s,r)},s=>{e(()=>{const r=new U(P.UNKNOWN,"Fetching auth token failed: "+s.message);return this.z_(r)})})}G_(e,t){const s=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo(()=>{s(()=>this.listener.Xo())}),this.stream.t_(()=>{s(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(r=>{s(()=>this.z_(r))}),this.stream.onMessage(r=>{s(()=>++this.F_==1?this.J_(r):this.onNext(r))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return L(ru,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget(()=>this.D_===e?t():(L(ru,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class RI extends Sd{constructor(e,t,s,r,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=Vv(this.serializer,e),s=function(i){if(!("targetChange"in i))return $.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?$.min():a.readTime?ht(a.readTime):$.min()}(e);return this.listener.H_(t,s)}Y_(e){const t={};t.database=Co(this.serializer),t.addTarget=function(i,a){let c;const u=a.target;if(c=To(u)?{documents:Ov(i,u)}:{query:Lv(i,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=pd(i,a.resumeToken);const d=bo(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo($.min())>0){c.readTime=ii(i,a.snapshotVersion.toTimestamp());const d=bo(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const s=Fv(this.serializer,e);s&&(t.labels=s),this.q_(t)}Z_(e){const t={};t.database=Co(this.serializer),t.removeTarget=e,this.q_(t)}}class CI extends Sd{constructor(e,t,s,r,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=Mv(e.writeResults,e.commitTime),s=ht(e.commitTime);return this.listener.na(s,t)}ra(){const e={};e.database=Co(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map(s=>Nv(this.serializer,s))};this.q_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PI{}class xI extends PI{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ia=!1}sa(){if(this.ia)throw new U(P.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,s,r){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Go(e,So(t,s),r,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new U(P.UNKNOWN,i.toString())})}Ho(e,t,s,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.Ho(e,So(t,s),r,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U(P.UNKNOWN,a.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class kI{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Rt(t),this.aa=!1):L("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fn="RemoteStore";class DI{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(a=>{s.enqueueAndForget(async()=>{In(this)&&(L(fn,"Restarting streams for network reachability change."),await async function(u){const d=W(u);d.Ea.add(4),await Zs(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Ri(d)}(this))})}),this.Ra=new kI(s,r)}}async function Ri(n){if(In(n))for(const e of n.da)await e(!0)}async function Zs(n){for(const e of n.da)await e(!1)}function Rd(n,e){const t=W(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),fa(t)?da(t):ss(t).O_()&&ha(t,e))}function ua(n,e){const t=W(n),s=ss(t);t.Ia.delete(e),s.O_()&&Cd(t,e),t.Ia.size===0&&(s.O_()?s.L_():In(t)&&t.Ra.set("Unknown"))}function ha(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo($.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ss(n).Y_(e)}function Cd(n,e){n.Va.Ue(e),ss(n).Z_(e)}function da(n){n.Va=new Sv({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),ss(n).start(),n.Ra.ua()}function fa(n){return In(n)&&!ss(n).x_()&&n.Ia.size>0}function In(n){return W(n).Ea.size===0}function Pd(n){n.Va=void 0}async function VI(n){n.Ra.set("Online")}async function NI(n){n.Ia.forEach((e,t)=>{ha(n,e)})}async function MI(n,e){Pd(n),fa(n)?(n.Ra.ha(e),da(n)):n.Ra.set("Unknown")}async function OI(n,e,t){if(n.Ra.set("Online"),e instanceof fd&&e.state===2&&e.cause)try{await async function(r,i){const a=i.cause;for(const c of i.targetIds)r.Ia.has(c)&&(await r.remoteSyncer.rejectListen(c,a),r.Ia.delete(c),r.Va.removeTarget(c))}(n,e)}catch(s){L(fn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await ai(n,s)}else if(e instanceof Ur?n.Va.Ze(e):e instanceof dd?n.Va.st(e):n.Va.tt(e),!t.isEqual($.min()))try{const s=await Ad(n.localStore);t.compareTo(s)>=0&&await function(i,a){const c=i.Va.Tt(a);return c.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ia.get(d);p&&i.Ia.set(d,p.withResumeToken(u.resumeToken,a))}}),c.targetMismatches.forEach((u,d)=>{const p=i.Ia.get(u);if(!p)return;i.Ia.set(u,p.withResumeToken(Ce.EMPTY_BYTE_STRING,p.snapshotVersion)),Cd(i,u);const _=new Ft(p.target,u,d,p.sequenceNumber);ha(i,_)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(s){L(fn,"Failed to raise snapshot:",s),await ai(n,s)}}async function ai(n,e,t){if(!ns(e))throw e;n.Ea.add(1),await Zs(n),n.Ra.set("Offline"),t||(t=()=>Ad(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L(fn,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Ri(n)})}function xd(n,e){return e().catch(t=>ai(n,t,e))}async function Ci(n){const e=W(n),t=Yt(e);let s=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Xo;for(;LI(e);)try{const r=await yI(e.localStore,s);if(r===null){e.Ta.length===0&&t.L_();break}s=r.batchId,UI(e,r)}catch(r){await ai(e,r)}kd(e)&&Dd(e)}function LI(n){return In(n)&&n.Ta.length<10}function UI(n,e){n.Ta.push(e);const t=Yt(n);t.O_()&&t.X_&&t.ea(e.mutations)}function kd(n){return In(n)&&!Yt(n).x_()&&n.Ta.length>0}function Dd(n){Yt(n).start()}async function FI(n){Yt(n).ra()}async function jI(n){const e=Yt(n);for(const t of n.Ta)e.ea(t.mutations)}async function BI(n,e,t){const s=n.Ta.shift(),r=sa.from(s,e,t);await xd(n,()=>n.remoteSyncer.applySuccessfulWrite(r)),await Ci(n)}async function zI(n,e){e&&Yt(n).X_&&await async function(s,r){if(function(a){return Tv(a)&&a!==P.ABORTED}(r.code)){const i=s.Ta.shift();Yt(s).B_(),await xd(s,()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r)),await Ci(s)}}(n,e),kd(n)&&Dd(n)}async function iu(n,e){const t=W(n);t.asyncQueue.verifyOperationInProgress(),L(fn,"RemoteStore received new credentials");const s=In(t);t.Ea.add(3),await Zs(t),s&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Ri(t)}async function qI(n,e){const t=W(n);e?(t.Ea.delete(2),await Ri(t)):e||(t.Ea.add(2),await Zs(t),t.Ra.set("Unknown"))}function ss(n){return n.ma||(n.ma=function(t,s,r){const i=W(t);return i.sa(),new RI(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)}(n.datastore,n.asyncQueue,{Xo:VI.bind(null,n),t_:NI.bind(null,n),r_:MI.bind(null,n),H_:OI.bind(null,n)}),n.da.push(async e=>{e?(n.ma.B_(),fa(n)?da(n):n.Ra.set("Unknown")):(await n.ma.stop(),Pd(n))})),n.ma}function Yt(n){return n.fa||(n.fa=function(t,s,r){const i=W(t);return i.sa(),new CI(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)}(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:FI.bind(null,n),r_:zI.bind(null,n),ta:jI.bind(null,n),na:BI.bind(null,n)}),n.da.push(async e=>{e?(n.fa.B_(),await Ci(n)):(await n.fa.stop(),n.Ta.length>0&&(L(fn,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))})),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new qt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){const a=Date.now()+s,c=new pa(e,t,a,r,i);return c.start(s),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(P.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ma(n,e){if(Rt("AsyncQueue",`${e}: ${n}`),ns(n))return new U(P.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{static emptySet(e){return new qn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||j.comparator(t.key,s.key):(t,s)=>j.comparator(t.key,s.key),this.keyedMap=As(),this.sortedSet=new fe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,s)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof qn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new qn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ou{constructor(){this.ga=new fe(j.comparator)}track(e){const t=e.doc.key,s=this.ga.get(t);s?e.type!==0&&s.type===3?this.ga=this.ga.insert(t,e):e.type===3&&s.type!==1?this.ga=this.ga.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.ga=this.ga.remove(t):e.type===1&&s.type===2?this.ga=this.ga.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):z(63341,{Rt:e,pa:s}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal((t,s)=>{e.push(s)}),e}}class Jn{constructor(e,t,s,r,i,a,c,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){const a=[];return t.forEach(c=>{a.push({type:0,doc:c})}),new Jn(e,t,qn.emptySet(t),a,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ei(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $I{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class WI{constructor(){this.queries=au(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,s){const r=W(t),i=r.queries;r.queries=au(),i.forEach((a,c)=>{for(const u of c.Sa)u.onError(s)})})(this,new U(P.ABORTED,"Firestore shutting down"))}}function au(){return new yn(n=>Jh(n),Ei)}async function HI(n,e){const t=W(n);let s=3;const r=e.query;let i=t.queries.get(r);i?!i.ba()&&e.Da()&&(s=2):(i=new $I,s=e.Da()?0:1);try{switch(s){case 0:i.wa=await t.onListen(r,!0);break;case 1:i.wa=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){const c=ma(a,`Initialization of query '${On(e.query)}' failed`);return void e.onError(c)}t.queries.set(r,i),i.Sa.push(e),e.va(t.onlineState),i.wa&&e.Fa(i.wa)&&ga(t)}async function GI(n,e){const t=W(n),s=e.query;let r=3;const i=t.queries.get(s);if(i){const a=i.Sa.indexOf(e);a>=0&&(i.Sa.splice(a,1),i.Sa.length===0?r=e.Da()?0:1:!i.ba()&&e.Da()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function KI(n,e){const t=W(n);let s=!1;for(const r of e){const i=r.query,a=t.queries.get(i);if(a){for(const c of a.Sa)c.Fa(r)&&(s=!0);a.wa=r}}s&&ga(t)}function QI(n,e,t){const s=W(n),r=s.queries.get(e);if(r)for(const i of r.Sa)i.onError(t);s.queries.delete(e)}function ga(n){n.Ca.forEach(e=>{e.next()})}var ko,cu;(cu=ko||(ko={})).Ma="default",cu.Cache="cache";class YI{constructor(e,t,s){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=s||{}}Fa(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Jn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const s=t!=="Offline";return(!this.options.qa||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Jn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==ko.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vd{constructor(e){this.key=e}}class Nd{constructor(e){this.key=e}}class XI{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Z(),this.mutatedKeys=Z(),this.eu=Zh(e),this.tu=new qn(this.eu)}get nu(){return this.Ya}ru(e,t){const s=t?t.iu:new ou,r=t?t.tu:this.tu;let i=t?t.mutatedKeys:this.mutatedKeys,a=r,c=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal((p,_)=>{const I=r.get(p),S=wi(this.query,_)?_:null,C=!!I&&this.mutatedKeys.has(I.key),k=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations);let D=!1;I&&S?I.data.isEqual(S.data)?C!==k&&(s.track({type:3,doc:S}),D=!0):this.su(I,S)||(s.track({type:2,doc:S}),D=!0,(u&&this.eu(S,u)>0||d&&this.eu(S,d)<0)&&(c=!0)):!I&&S?(s.track({type:0,doc:S}),D=!0):I&&!S&&(s.track({type:1,doc:I}),D=!0,(u||d)&&(c=!0)),D&&(S?(a=a.add(S),i=k?i.add(p):i.delete(p)):(a=a.delete(p),i=i.delete(p)))}),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),s.track({type:1,doc:p})}return{tu:a,iu:s,Cs:c,mutatedKeys:i}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const a=e.iu.ya();a.sort((p,_)=>function(S,C){const k=D=>{switch(D){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return z(20277,{Rt:D})}};return k(S)-k(C)}(p.type,_.type)||this.eu(p.doc,_.doc)),this.ou(s),r=r??!1;const c=t&&!r?this._u():[],u=this.Xa.size===0&&this.current&&!r?1:0,d=u!==this.Za;return this.Za=u,a.length!==0||d?{snapshot:new Jn(this.query,e.tu,i,a,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new ou,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(t=>this.Ya=this.Ya.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ya=this.Ya.delete(t)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Z(),this.tu.forEach(s=>{this.uu(s.key)&&(this.Xa=this.Xa.add(s.key))});const t=[];return e.forEach(s=>{this.Xa.has(s)||t.push(new Nd(s))}),this.Xa.forEach(s=>{e.has(s)||t.push(new Vd(s))}),t}cu(e){this.Ya=e.Qs,this.Xa=Z();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Jn.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const _a="SyncEngine";class JI{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class ZI{constructor(e){this.key=e,this.hu=!1}}class eE{constructor(e,t,s,r,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new yn(c=>Jh(c),Ei),this.Iu=new Map,this.Eu=new Set,this.du=new fe(j.comparator),this.Au=new Map,this.Ru=new oa,this.Vu={},this.mu=new Map,this.fu=Xn.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function tE(n,e,t=!0){const s=jd(n);let r;const i=s.Tu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.lu()):r=await Md(s,e,t,!0),r}async function nE(n,e){const t=jd(n);await Md(t,e,!0,!1)}async function Md(n,e,t,s){const r=await vI(n.localStore,ut(e)),i=r.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t);let c;return s&&(c=await sE(n,e,i,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&Rd(n.remoteStore,r),c}async function sE(n,e,t,s,r){n.pu=(_,I,S)=>async function(k,D,M,F){let B=D.view.ru(M);B.Cs&&(B=await eu(k.localStore,D.query,!1).then(({documents:E})=>D.view.ru(E,B)));const Q=F&&F.targetChanges.get(D.targetId),de=F&&F.targetMismatches.get(D.targetId)!=null,ee=D.view.applyChanges(B,k.isPrimaryClient,Q,de);return uu(k,D.targetId,ee.au),ee.snapshot}(n,_,I,S);const i=await eu(n.localStore,e,!0),a=new XI(e,i.Qs),c=a.ru(i.documents),u=Js.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=a.applyChanges(c,n.isPrimaryClient,u);uu(n,t,d.au);const p=new JI(e,t,a);return n.Tu.set(e,p),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),d.snapshot}async function rE(n,e,t){const s=W(n),r=s.Tu.get(e),i=s.Iu.get(r.targetId);if(i.length>1)return s.Iu.set(r.targetId,i.filter(a=>!Ei(a,e))),void s.Tu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Po(s.localStore,r.targetId,!1).then(()=>{s.sharedClientState.clearQueryState(r.targetId),t&&ua(s.remoteStore,r.targetId),Do(s,r.targetId)}).catch(ts)):(Do(s,r.targetId),await Po(s.localStore,r.targetId,!0))}async function iE(n,e){const t=W(n),s=t.Tu.get(e),r=t.Iu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),ua(t.remoteStore,s.targetId))}async function oE(n,e,t){const s=fE(n);try{const r=await function(a,c){const u=W(a),d=he.now(),p=c.reduce((S,C)=>S.add(C.key),Z());let _,I;return u.persistence.runTransaction("Locally write mutations","readwrite",S=>{let C=Ct(),k=Z();return u.Ns.getEntries(S,p).next(D=>{C=D,C.forEach((M,F)=>{F.isValidDocument()||(k=k.add(M))})}).next(()=>u.localDocuments.getOverlayedDocuments(S,C)).next(D=>{_=D;const M=[];for(const F of c){const B=yv(F,_.get(F.key).overlayedDocument);B!=null&&M.push(new vn(F.key,B,qh(B.value.mapValue),Tt.exists(!0)))}return u.mutationQueue.addMutationBatch(S,d,M,c)}).next(D=>{I=D;const M=D.applyToLocalDocumentSet(_,k);return u.documentOverlayCache.saveOverlays(S,D.batchId,M)})}).then(()=>({batchId:I.batchId,changes:td(_)}))}(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),function(a,c,u){let d=a.Vu[a.currentUser.toKey()];d||(d=new fe(J)),d=d.insert(c,u),a.Vu[a.currentUser.toKey()]=d}(s,r.batchId,t),await er(s,r.changes),await Ci(s.remoteStore)}catch(r){const i=ma(r,"Failed to persist write");t.reject(i)}}async function Od(n,e){const t=W(n);try{const s=await gI(t.localStore,e);e.targetChanges.forEach((r,i)=>{const a=t.Au.get(i);a&&(re(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.hu=!0:r.modifiedDocuments.size>0?re(a.hu,14607):r.removedDocuments.size>0&&(re(a.hu,42227),a.hu=!1))}),await er(t,s,e)}catch(s){await ts(s)}}function lu(n,e,t){const s=W(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const r=[];s.Tu.forEach((i,a)=>{const c=a.view.va(e);c.snapshot&&r.push(c.snapshot)}),function(a,c){const u=W(a);u.onlineState=c;let d=!1;u.queries.forEach((p,_)=>{for(const I of _.Sa)I.va(c)&&(d=!0)}),d&&ga(u)}(s.eventManager,e),r.length&&s.Pu.H_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function aE(n,e,t){const s=W(n);s.sharedClientState.updateQueryState(e,"rejected",t);const r=s.Au.get(e),i=r&&r.key;if(i){let a=new fe(j.comparator);a=a.insert(i,Ve.newNoDocument(i,$.min()));const c=Z().add(i),u=new bi($.min(),new Map,new fe(J),a,c);await Od(s,u),s.du=s.du.remove(i),s.Au.delete(e),ya(s)}else await Po(s.localStore,e,!1).then(()=>Do(s,e,t)).catch(ts)}async function cE(n,e){const t=W(n),s=e.batch.batchId;try{const r=await mI(t.localStore,e);Ud(t,s,null),Ld(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await er(t,r)}catch(r){await ts(r)}}async function lE(n,e,t){const s=W(n);try{const r=await function(a,c){const u=W(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return u.mutationQueue.lookupMutationBatch(d,c).next(_=>(re(_!==null,37113),p=_.keys(),u.mutationQueue.removeMutationBatch(d,_))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>u.localDocuments.getDocuments(d,p))})}(s.localStore,e);Ud(s,e,t),Ld(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await er(s,r)}catch(r){await ts(r)}}function Ld(n,e){(n.mu.get(e)||[]).forEach(t=>{t.resolve()}),n.mu.delete(e)}function Ud(n,e,t){const s=W(n);let r=s.Vu[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Vu[s.currentUser.toKey()]=r}}function Do(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Iu.get(e))n.Tu.delete(s),t&&n.Pu.yu(s,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach(s=>{n.Ru.containsKey(s)||Fd(n,s)})}function Fd(n,e){n.Eu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(ua(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),ya(n))}function uu(n,e,t){for(const s of t)s instanceof Vd?(n.Ru.addReference(s.key,e),uE(n,s)):s instanceof Nd?(L(_a,"Document no longer in limbo: "+s.key),n.Ru.removeReference(s.key,e),n.Ru.containsKey(s.key)||Fd(n,s.key)):z(19791,{wu:s})}function uE(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Eu.has(s)||(L(_a,"New document in limbo: "+t),n.Eu.add(s),ya(n))}function ya(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Eu.values().next().value;n.Eu.delete(e);const t=new j(ce.fromString(e)),s=n.fu.next();n.Au.set(s,new ZI(t)),n.du=n.du.insert(t,s),Rd(n.remoteStore,new Ft(ut(Yh(t.path)),s,"TargetPurposeLimboResolution",yi.ce))}}async function er(n,e,t){const s=W(n),r=[],i=[],a=[];s.Tu.isEmpty()||(s.Tu.forEach((c,u)=>{a.push(s.pu(u,e,t).then(d=>{if((d||t)&&s.isPrimaryClient){const p=d?!d.fromCache:t?.targetChanges.get(u.targetId)?.current;s.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(d){r.push(d);const p=ca.As(u.targetId,d);i.push(p)}}))}),await Promise.all(a),s.Pu.H_(r),await async function(u,d){const p=W(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",_=>x.forEach(d,I=>x.forEach(I.Es,S=>p.persistence.referenceDelegate.addReference(_,I.targetId,S)).next(()=>x.forEach(I.ds,S=>p.persistence.referenceDelegate.removeReference(_,I.targetId,S)))))}catch(_){if(!ns(_))throw _;L(la,"Failed to update sequence numbers: "+_)}for(const _ of d){const I=_.targetId;if(!_.fromCache){const S=p.Ms.get(I),C=S.snapshotVersion,k=S.withLastLimboFreeSnapshotVersion(C);p.Ms=p.Ms.insert(I,k)}}}(s.localStore,i))}async function hE(n,e){const t=W(n);if(!t.currentUser.isEqual(e)){L(_a,"User change. New user:",e.toKey());const s=await Td(t.localStore,e);t.currentUser=e,function(i,a){i.mu.forEach(c=>{c.forEach(u=>{u.reject(new U(P.CANCELLED,a))})}),i.mu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await er(t,s.Ls)}}function dE(n,e){const t=W(n),s=t.Au.get(e);if(s&&s.hu)return Z().add(s.key);{let r=Z();const i=t.Iu.get(e);if(!i)return r;for(const a of i){const c=t.Tu.get(a);r=r.unionWith(c.view.nu)}return r}}function jd(n){const e=W(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Od.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=dE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=aE.bind(null,e),e.Pu.H_=KI.bind(null,e.eventManager),e.Pu.yu=QI.bind(null,e.eventManager),e}function fE(n){const e=W(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=cE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=lE.bind(null,e),e}class ci{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Si(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return pI(this.persistence,new hI,e.initialUser,this.serializer)}Cu(e){return new wd(aa.mi,this.serializer)}Du(e){return new EI}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}ci.provider={build:()=>new ci};class pE extends ci{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){re(this.persistence.referenceDelegate instanceof oi,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new Yv(s,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?Fe.withCacheSize(this.cacheSizeBytes):Fe.DEFAULT;return new wd(s=>oi.mi(s,t),this.serializer)}}class Vo{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>lu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=hE.bind(null,this.syncEngine),await qI(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new WI}()}createDatastore(e){const t=Si(e.databaseInfo.databaseId),s=function(i){return new SI(i)}(e.databaseInfo);return function(i,a,c,u){return new xI(i,a,c,u)}(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return function(s,r,i,a,c){return new DI(s,r,i,a,c)}(this.localStore,this.datastore,e.asyncQueue,t=>lu(this.syncEngine,t,0),function(){return su.v()?new su:new wI}())}createSyncEngine(e,t){return function(r,i,a,c,u,d,p){const _=new eE(r,i,a,c,u,d);return p&&(_.gu=!0),_}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await async function(t){const s=W(t);L(fn,"RemoteStore shutting down."),s.Ea.add(5),await Zs(s),s.Aa.shutdown(),s.Ra.set("Unknown")}(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}Vo.provider={build:()=>new Vo};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mE{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Rt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xt="FirestoreClient";class gE{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=De.UNAUTHENTICATED,this.clientId=Yo.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,async a=>{L(Xt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(s,a=>(L(Xt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new qt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=ma(t,"Failed to shutdown persistence");e.reject(s)}}),e.promise}}async function ro(n,e){n.asyncQueue.verifyOperationInProgress(),L(Xt,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener(async r=>{s.isEqual(r)||(await Td(e.localStore,r),s=r)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function hu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await _E(n);L(Xt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(s=>iu(e.remoteStore,s)),n.setAppCheckTokenChangeListener((s,r)=>iu(e.remoteStore,r)),n._onlineComponents=e}async function _E(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L(Xt,"Using user provided OfflineComponentProvider");try{await ro(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(r){return r.name==="FirebaseError"?r.code===P.FAILED_PRECONDITION||r.code===P.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11}(t))throw t;Gn("Error using user provided cache. Falling back to memory cache: "+t),await ro(n,new ci)}}else L(Xt,"Using default OfflineComponentProvider"),await ro(n,new pE(void 0));return n._offlineComponents}async function Bd(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L(Xt,"Using user provided OnlineComponentProvider"),await hu(n,n._uninitializedComponentsProvider._online)):(L(Xt,"Using default OnlineComponentProvider"),await hu(n,new Vo))),n._onlineComponents}function yE(n){return Bd(n).then(e=>e.syncEngine)}async function vE(n){const e=await Bd(n),t=e.eventManager;return t.onListen=tE.bind(null,e.syncEngine),t.onUnlisten=rE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=nE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=iE.bind(null,e.syncEngine),t}function IE(n,e,t={}){const s=new qt;return n.asyncQueue.enqueueAndForget(async()=>function(i,a,c,u,d){const p=new mE({next:I=>{p.Nu(),a.enqueueAndForget(()=>GI(i,_)),I.fromCache&&u.source==="server"?d.reject(new U(P.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(I)},error:I=>d.reject(I)}),_=new YI(c,p,{includeMetadataChanges:!0,qa:!0});return HI(i,_)}(await vE(n),n.asyncQueue,e,t,s)),s.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zd(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const du=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qd="firestore.googleapis.com",fu=!0;class pu{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new U(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=qd,this.ssl=fu}else this.host=e.host,this.ssl=e.ssl??fu;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Ed;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Kv)throw new U(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ky("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=zd(e.experimentalLongPollingOptions??{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new U(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new U(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new U(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(s,r){return s.timeoutSeconds===r.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Pi{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new pu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new pu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(s){if(!s)return new Ey;switch(s.type){case"firstParty":return new by(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new U(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const s=du.get(t);s&&(L("ComponentProvider","Removing Datastore"),du.delete(t),s.terminate())}(this),Promise.resolve()}}function EE(n,e,t,s={}){n=Xr(n,Pi);const r=mn(e),i=n._getSettings(),a={...i,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;r&&(Mo(`https://${c}`),Oo("Firestore",!0)),i.host!==qd&&i.host!==c&&Gn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:c,ssl:r,emulatorOptions:s};if(!ln(u,a)&&(n._setSettings(u),s.mockUserToken)){let d,p;if(typeof s.mockUserToken=="string")d=s.mockUserToken,p=De.MOCK_USER;else{d=Bu(s.mockUserToken,n._app?.options.projectId);const _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new U(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new De(_)}n._authCredentials=new wy(new kh(d,p))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class En{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new En(this.firestore,e,this._query)}}class Ae{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new $t(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ae(this.firestore,e,this._key)}toJSON(){return{type:Ae._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Qs(t,Ae._jsonSchema))return new Ae(e,s||null,new j(ce.fromString(t.referencePath)))}}Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:Ie("string",Ae._jsonSchemaVersion),referencePath:Ie("string")};class $t extends En{constructor(e,t,s){super(e,t,Yh(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new j(e))}withConverter(e){return new $t(this.firestore,e,this._path)}}function $d(n,e,...t){if(n=Be(n),Dh("collection","path",e),n instanceof Pi){const s=ce.fromString(e,...t);return Rl(s),new $t(n,null,s)}{if(!(n instanceof Ae||n instanceof $t))throw new U(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(ce.fromString(e,...t));return Rl(s),new $t(n.firestore,null,s)}}function wE(n,e,...t){if(n=Be(n),arguments.length===1&&(e=Yo.newId()),Dh("doc","path",e),n instanceof Pi){const s=ce.fromString(e,...t);return Sl(s),new Ae(n,null,new j(s))}{if(!(n instanceof Ae||n instanceof $t))throw new U(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(ce.fromString(e,...t));return Sl(s),new Ae(n.firestore,n instanceof $t?n.converter:null,new j(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mu="AsyncQueue";class gu{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new bd(this,"async_queue_retry"),this._c=()=>{const s=so();s&&L(mu,"Visibility state changed to "+s.visibilityState),this.M_.w_()},this.ac=e;const t=so();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=so();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const t=new qt;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ns(e))throw e;L(mu,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const t=this.ac.then(()=>(this.rc=!0,e().catch(s=>{throw this.nc=s,this.rc=!1,Rt("INTERNAL UNHANDLED ERROR: ",_u(s)),s}).then(s=>(this.rc=!1,s))));return this.ac=t,t}enqueueAfterDelay(e,t,s){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const r=pa.createAndSchedule(this,e,t,s,i=>this.hc(i));return this.tc.push(r),r}uc(){this.nc&&z(47125,{Pc:_u(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((t,s)=>t.targetTimeMs-s.targetTimeMs);for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function _u(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class va extends Pi{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new gu,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new gu(e),this._firestoreClient=void 0,await e}}}function TE(n,e){const t=typeof n=="object"?n:Fo(),s=typeof n=="string"?n:Zr,r=pi(t,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=Uu("firestore");i&&EE(r,...i)}return r}function Wd(n){if(n._terminated)throw new U(P.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||AE(n),n._firestoreClient}function AE(n){const e=n._freezeSettings(),t=function(r,i,a,c){return new zy(r,i,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,zd(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)}(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new gE(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&function(r){const i=r?._online.build();return{_offline:r?._offline.build(i),_online:i}}(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qe{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Qe(Ce.fromBase64String(e))}catch(t){throw new U(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Qe(Ce.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Qe._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Qs(e,Qe._jsonSchema))return Qe.fromBase64String(e.bytes)}}Qe._jsonSchemaVersion="firestore/bytes/1.0",Qe._jsonSchema={type:Ie("string",Qe._jsonSchemaVersion),bytes:Ie("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ia{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Re(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ea{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:dt._jsonSchemaVersion}}static fromJSON(e){if(Qs(e,dt._jsonSchema))return new dt(e.latitude,e.longitude)}}dt._jsonSchemaVersion="firestore/geoPoint/1.0",dt._jsonSchema={type:Ie("string",dt._jsonSchemaVersion),latitude:Ie("number"),longitude:Ie("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:ft._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Qs(e,ft._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new ft(e.vectorValues);throw new U(P.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ft._jsonSchemaVersion="firestore/vectorValue/1.0",ft._jsonSchema={type:Ie("string",ft._jsonSchemaVersion),vectorValues:Ie("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bE=/^__.*__$/;class SE{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new vn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Xs(e,this.data,t,this.fieldTransforms)}}function Hd(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw z(40011,{Ac:n})}}class wa{constructor(e,t,s,r,i,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new wa({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){const t=this.path?.child(e),s=this.Vc({path:t,fc:!1});return s.gc(e),s}yc(e){const t=this.path?.child(e),s=this.Vc({path:t,fc:!1});return s.Rc(),s}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return li(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Hd(this.Ac)&&bE.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class RE{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Si(e)}Cc(e,t,s,r=!1){return new wa({Ac:e,methodName:t,Dc:s,path:Re.emptyPath(),fc:!1,bc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Gd(n){const e=n._freezeSettings(),t=Si(n._databaseId);return new RE(n._databaseId,!!e.ignoreUndefinedProperties,t)}function CE(n,e,t,s,r,i={}){const a=n.Cc(i.merge||i.mergeFields?2:0,e,t,r);Yd("Data must be an object, but it was:",a,s);const c=Kd(s,a);let u,d;if(i.merge)u=new nt(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const p=[];for(const _ of i.mergeFields){const I=xE(e,_,t);if(!a.contains(I))throw new U(P.INVALID_ARGUMENT,`Field '${I}' is specified in your field mask but missing from your input data.`);DE(p,I)||p.push(I)}u=new nt(p),d=a.fieldTransforms.filter(_=>u.covers(_.field))}else u=null,d=a.fieldTransforms;return new SE(new Ke(c),u,d)}class Ta extends Ea{_toFieldTransform(e){return new pv(e.path,new Bs)}isEqual(e){return e instanceof Ta}}function PE(n,e,t,s=!1){return Aa(t,n.Cc(s?4:3,e))}function Aa(n,e){if(Qd(n=Be(n)))return Yd("Unsupported field value:",e,n),Kd(n,e);if(n instanceof Ea)return function(s,r){if(!Hd(r.Ac))throw r.Sc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.Sc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(s,r){const i=[];let a=0;for(const c of s){let u=Aa(c,r.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}}(n,e)}return function(s,r){if((s=Be(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return hv(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=he.fromDate(s);return{timestampValue:ii(r.serializer,i)}}if(s instanceof he){const i=new he(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ii(r.serializer,i)}}if(s instanceof dt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Qe)return{bytesValue:pd(r.serializer,s._byteString)};if(s instanceof Ae){const i=r.databaseId,a=s.firestore._databaseId;if(!a.isEqual(i))throw r.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:ia(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof ft)return function(a,c){return{mapValue:{fields:{[Bh]:{stringValue:zh},[ei]:{arrayValue:{values:a.toArray().map(d=>{if(typeof d!="number")throw c.Sc("VectorValues must only contain numeric values.");return na(c.serializer,d)})}}}}}}(s,r);throw r.Sc(`Unsupported field value: ${_i(s)}`)}(n,e)}function Kd(n,e){const t={};return Mh(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):_n(n,(s,r)=>{const i=Aa(r,e.mc(s));i!=null&&(t[s]=i)}),{mapValue:{fields:t}}}function Qd(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof he||n instanceof dt||n instanceof Qe||n instanceof Ae||n instanceof Ea||n instanceof ft)}function Yd(n,e,t){if(!Qd(t)||!Vh(t)){const s=_i(t);throw s==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+s)}}function xE(n,e,t){if((e=Be(e))instanceof Ia)return e._internalPath;if(typeof e=="string")return Xd(n,e);throw li("Field path arguments must be of type string or ",n,!1,void 0,t)}const kE=new RegExp("[~\\*/\\[\\]]");function Xd(n,e,t){if(e.search(kE)>=0)throw li(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ia(...e.split("."))._internalPath}catch{throw li(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function li(n,e,t,s,r){const i=s&&!s.isEmpty(),a=r!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${s}`),a&&(u+=` in document ${r}`),u+=")"),new U(P.INVALID_ARGUMENT,c+n+u)}function DE(n,e){return n.some(t=>t.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jd{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new VE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Zd("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class VE extends Jd{data(){return super.data()}}function Zd(n,e){return typeof e=="string"?Xd(n,e):e instanceof Ia?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(P.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class ba{}class ef extends ba{}function ME(n,e,...t){let s=[];e instanceof ba&&s.push(e),s=s.concat(t),function(i){const a=i.filter(u=>u instanceof Ra).length,c=i.filter(u=>u instanceof Sa).length;if(a>1||a>0&&c>0)throw new U(P.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(s);for(const r of s)n=r._apply(n);return n}class Sa extends ef{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new Sa(e,t,s)}_apply(e){const t=this._parse(e);return tf(e._query,t),new En(e.firestore,e.converter,Ao(e._query,t))}_parse(e){const t=Gd(e.firestore);return function(i,a,c,u,d,p,_){let I;if(d.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new U(P.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){vu(_,p);const C=[];for(const k of _)C.push(yu(u,i,k));I={arrayValue:{values:C}}}else I=yu(u,i,_)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||vu(_,p),I=PE(c,a,_,p==="in"||p==="not-in");return ve.create(d,p,I)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}class Ra extends ba{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new Ra(e,t)}_parse(e){const t=this._queryConstraints.map(s=>s._parse(e)).filter(s=>s.getFilters().length>0);return t.length===1?t[0]:rt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(r,i){let a=r;const c=i.getFlattenedFilters();for(const u of c)tf(a,u),a=Ao(a,u)}(e._query,t),new En(e.firestore,e.converter,Ao(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Ca extends ef{constructor(e,t,s){super(),this.type=e,this._limit=t,this._limitType=s}static _create(e,t,s){return new Ca(e,t,s)}_apply(e){return new En(e.firestore,e.converter,si(e._query,this._limit,this._limitType))}}function OE(n){return Ca._create("limit",n,"F")}function yu(n,e,t){if(typeof(t=Be(t))=="string"){if(t==="")throw new U(P.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Xh(e)&&t.indexOf("/")!==-1)throw new U(P.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const s=e.path.child(ce.fromString(t));if(!j.isDocumentKey(s))throw new U(P.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Ml(n,new j(s))}if(t instanceof Ae)return Ml(n,t._key);throw new U(P.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${_i(t)}.`)}function vu(n,e){if(!Array.isArray(n)||n.length===0)throw new U(P.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function tf(n,e){const t=function(r,i){for(const a of r)for(const c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new U(P.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(P.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class LE{convertValue(e,t="none"){switch(Qt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ge(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Kt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return _n(e,(r,i)=>{s[r]=this.convertValue(i,t)}),s}convertVectorValue(e){const t=e.fields?.[ei].arrayValue?.values?.map(s=>ge(s.doubleValue));return new ft(t)}convertGeoPoint(e){return new dt(ge(e.latitude),ge(e.longitude))}convertArray(e,t){return(e.values||[]).map(s=>this.convertValue(s,t))}convertServerTimestamp(e,t){switch(t){case"previous":const s=Ii(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Us(e));default:return null}}convertTimestamp(e){const t=Gt(e);return new he(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=ce.fromString(e);re(Id(s),9688,{name:e});const r=new Fs(s.get(1),s.get(3)),i=new j(s.popFirst(5));return r.isEqual(t)||Rt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UE(n,e,t){let s;return s=n?n.toFirestore(e):e,s}class Rr{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class $n extends Jd{constructor(e,t,s,r,i,a){super(e,t,s,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Fr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(Zd("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(P.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=$n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}$n._jsonSchemaVersion="firestore/documentSnapshot/1.0",$n._jsonSchema={type:Ie("string",$n._jsonSchemaVersion),bundleSource:Ie("string","DocumentSnapshot"),bundleName:Ie("string"),bundle:Ie("string")};class Fr extends $n{data(e={}){return super.data(e)}}class Wn{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Rr(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(s=>{e.call(t,new Fr(this._firestore,this._userDataWriter,s.key,s,new Rr(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(P.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(r,i){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map(c=>{const u=new Fr(r._firestore,r._userDataWriter,c.doc.key,c.doc,new Rr(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const u=new Fr(r._firestore,r._userDataWriter,c.doc.key,c.doc,new Rr(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);let d=-1,p=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:FE(c.type),doc:u,oldIndex:d,newIndex:p}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(P.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Wn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Yo.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],r=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function FE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return z(61501,{type:n})}}Wn._jsonSchemaVersion="firestore/querySnapshot/1.0",Wn._jsonSchema={type:Ie("string",Wn._jsonSchemaVersion),bundleSource:Ie("string","QuerySnapshot"),bundleName:Ie("string"),bundle:Ie("string")};class jE extends LE{constructor(e){super(),this.firestore=e}convertBytes(e){return new Qe(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}}function BE(n){n=Xr(n,En);const e=Xr(n.firestore,va),t=Wd(e),s=new jE(e);return NE(n._query),IE(t,n._query).then(r=>new Wn(e,s,n,r))}function zE(n,e){const t=Xr(n.firestore,va),s=wE(n),r=UE(n.converter,e);return qE(t,[CE(Gd(n.firestore),"addDoc",s._key,r,n.converter!==null,{}).toMutation(s._key,Tt.exists(!1))]).then(()=>s)}function qE(n,e){return function(s,r){const i=new qt;return s.asyncQueue.enqueueAndForget(async()=>oE(await yE(s),r,i)),i.promise}(Wd(n),e)}function Iu(){return new Ta("serverTimestamp")}(function(e,t=!0){(function(r){es=r})(gn),un(new Wt("firestore",(s,{instanceIdentifier:r,options:i})=>{const a=s.getProvider("app").getImmediate(),c=new va(new Ty(s.getProvider("auth-internal")),new Sy(a,s.getProvider("app-check-internal")),function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new U(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Fs(d.options.projectId,p)}(a,r),a);return i={useFetchStreams:t,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),at(wl,Tl,e),at(wl,Tl,"esm2020")})();var $E="firebase",WE="12.0.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */at($E,WE,"app");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nf="firebasestorage.googleapis.com",HE="storageBucket",GE=120*1e3,KE=600*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t extends gt{constructor(e,t,s=0){super(io(e),`Firebase Storage: ${t} (${io(e)})`),this.status_=s,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,_t.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return io(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var mt;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(mt||(mt={}));function io(n){return"storage/"+n}function QE(){const n="An unknown error occurred, please check the error payload for server response.";return new _t(mt.UNKNOWN,n)}function YE(){return new _t(mt.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function XE(){return new _t(mt.CANCELED,"User canceled the upload/download.")}function JE(n){return new _t(mt.INVALID_URL,"Invalid URL '"+n+"'.")}function ZE(n){return new _t(mt.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function Eu(n){return new _t(mt.INVALID_ARGUMENT,n)}function sf(){return new _t(mt.APP_DELETED,"The Firebase app was deleted.")}function ew(n){return new _t(mt.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class st{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let s;try{s=st.makeFromUrl(e,t)}catch{return new st(e,"")}if(s.path==="")return s;throw ZE(e)}static makeFromUrl(e,t){let s=null;const r="([A-Za-z0-9.\\-_]+)";function i(Q){Q.path.charAt(Q.path.length-1)==="/"&&(Q.path_=Q.path_.slice(0,-1))}const a="(/(.*))?$",c=new RegExp("^gs://"+r+a,"i"),u={bucket:1,path:3};function d(Q){Q.path_=decodeURIComponent(Q.path)}const p="v[A-Za-z0-9_]+",_=t.replace(/[.]/g,"\\."),I="(/([^?#]*).*)?$",S=new RegExp(`^https?://${_}/${p}/b/${r}/o${I}`,"i"),C={bucket:1,path:3},k=t===nf?"(?:storage.googleapis.com|storage.cloud.google.com)":t,D="([^?#]*)",M=new RegExp(`^https?://${k}/${r}/${D}`,"i"),B=[{regex:c,indices:u,postModify:i},{regex:S,indices:C,postModify:d},{regex:M,indices:{bucket:1,path:2},postModify:d}];for(let Q=0;Q<B.length;Q++){const de=B[Q],ee=de.regex.exec(e);if(ee){const E=ee[de.indices.bucket];let g=ee[de.indices.path];g||(g=""),s=new st(E,g),de.postModify(s);break}}if(s==null)throw JE(e);return s}}class tw{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nw(n,e,t){let s=1,r=null,i=null,a=!1,c=0;function u(){return c===2}let d=!1;function p(...D){d||(d=!0,e.apply(null,D))}function _(D){r=setTimeout(()=>{r=null,n(S,u())},D)}function I(){i&&clearTimeout(i)}function S(D,...M){if(d){I();return}if(D){I(),p.call(null,D,...M);return}if(u()||a){I(),p.call(null,D,...M);return}s<64&&(s*=2);let B;c===1?(c=2,B=0):B=(s+Math.random())*1e3,_(B)}let C=!1;function k(D){C||(C=!0,I(),!d&&(r!==null?(D||(c=2),clearTimeout(r),_(0)):D||(c=1)))}return _(0),i=setTimeout(()=>{a=!0,k(!0)},t),k}function sw(n){n(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rw(n){return n!==void 0}function wu(n,e,t,s){if(s<e)throw Eu(`Invalid value for '${n}'. Expected ${e} or greater.`);if(s>t)throw Eu(`Invalid value for '${n}'. Expected ${t} or less.`)}function iw(n){const e=encodeURIComponent;let t="?";for(const s in n)if(n.hasOwnProperty(s)){const r=e(s)+"="+e(n[s]);t=t+r+"&"}return t=t.slice(0,-1),t}var ui;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(ui||(ui={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ow(n,e){const t=n>=500&&n<600,r=[408,429].indexOf(n)!==-1,i=e.indexOf(n)!==-1;return t||r||i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aw{constructor(e,t,s,r,i,a,c,u,d,p,_,I=!0,S=!1){this.url_=e,this.method_=t,this.headers_=s,this.body_=r,this.successCodes_=i,this.additionalRetryCodes_=a,this.callback_=c,this.errorCallback_=u,this.timeout_=d,this.progressCallback_=p,this.connectionFactory_=_,this.retry=I,this.isUsingEmulator=S,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((C,k)=>{this.resolve_=C,this.reject_=k,this.start_()})}start_(){const e=(s,r)=>{if(r){s(!1,new Cr(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const a=c=>{const u=c.loaded,d=c.lengthComputable?c.total:-1;this.progressCallback_!==null&&this.progressCallback_(u,d)};this.progressCallback_!==null&&i.addUploadProgressListener(a),i.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(a),this.pendingConnection_=null;const c=i.getErrorCode()===ui.NO_ERROR,u=i.getStatus();if(!c||ow(u,this.additionalRetryCodes_)&&this.retry){const p=i.getErrorCode()===ui.ABORT;s(!1,new Cr(!1,null,p));return}const d=this.successCodes_.indexOf(u)!==-1;s(!0,new Cr(d,i))})},t=(s,r)=>{const i=this.resolve_,a=this.reject_,c=r.connection;if(r.wasSuccessCode)try{const u=this.callback_(c,c.getResponse());rw(u)?i(u):i()}catch(u){a(u)}else if(c!==null){const u=QE();u.serverResponse=c.getErrorText(),this.errorCallback_?a(this.errorCallback_(c,u)):a(u)}else if(r.canceled){const u=this.appDelete_?sf():XE();a(u)}else{const u=YE();a(u)}};this.canceled_?t(!1,new Cr(!1,null,!0)):this.backoffId_=nw(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&sw(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Cr{constructor(e,t,s){this.wasSuccessCode=e,this.connection=t,this.canceled=!!s}}function cw(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function lw(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function uw(n,e){e&&(n["X-Firebase-GMPID"]=e)}function hw(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function dw(n,e,t,s,r,i,a=!0,c=!1){const u=iw(n.urlParams),d=n.url+u,p=Object.assign({},n.headers);return uw(p,e),cw(p,t),lw(p,i),hw(p,s),new aw(d,n.method,p,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,r,a,c)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fw(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function pw(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi{constructor(e,t){this._service=e,t instanceof st?this._location=t:this._location=st.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new hi(e,t)}get root(){const e=new st(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return pw(this._location.path)}get storage(){return this._service}get parent(){const e=fw(this._location.path);if(e===null)return null;const t=new st(this._location.bucket,e);return new hi(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw ew(e)}}function Tu(n,e){const t=e?.[HE];return t==null?null:st.makeFromBucketSpec(t,n)}function mw(n,e,t,s={}){n.host=`${e}:${t}`;const r=mn(e);r&&(Mo(`https://${n.host}/b`),Oo("Storage",!0)),n._isUsingEmulator=!0,n._protocol=r?"https":"http";const{mockUserToken:i}=s;i&&(n._overrideAuthToken=typeof i=="string"?i:Bu(i,n.app.options.projectId))}class gw{constructor(e,t,s,r,i,a=!1){this.app=e,this._authProvider=t,this._appCheckProvider=s,this._url=r,this._firebaseVersion=i,this._isUsingEmulator=a,this._bucket=null,this._host=nf,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=GE,this._maxUploadRetryTime=KE,this._requests=new Set,r!=null?this._bucket=st.makeFromBucketSpec(r,this._host):this._bucket=Tu(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=st.makeFromBucketSpec(this._url,e):this._bucket=Tu(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){wu("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){wu("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){if(et(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new hi(this,e)}_makeRequest(e,t,s,r,i=!0){if(this._deleted)return new tw(sf());{const a=dw(e,this._appId,s,r,t,this._firebaseVersion,i,this._isUsingEmulator);return this._requests.add(a),a.getPromise().then(()=>this._requests.delete(a),()=>this._requests.delete(a)),a}}async makeRequestWithTokens(e,t){const[s,r]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,s,r).getPromise()}}const Au="@firebase/storage",bu="0.14.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rf="storage";function _w(n=Fo(),e){n=Be(n);const s=pi(n,rf).getImmediate({identifier:e}),r=Uu("storage");return r&&yw(s,...r),s}function yw(n,e,t,s={}){mw(n,e,t,s)}function vw(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),s=n.getProvider("auth-internal"),r=n.getProvider("app-check-internal");return new gw(t,s,r,e,gn)}function Iw(){un(new Wt(rf,vw,"PUBLIC").setMultipleInstances(!0)),at(Au,bu,""),at(Au,bu,"esm2020")}Iw();const kn={},Dn={apiKey:kn?.VITE_FIREBASE_API_KEY,authDomain:kn?.VITE_FIREBASE_AUTH_DOMAIN,projectId:kn?.VITE_FIREBASE_PROJECT_ID,storageBucket:kn?.VITE_FIREBASE_STORAGE_BUCKET,messagingSenderId:kn?.VITE_FIREBASE_MESSAGING_SENDER_ID,appId:kn?.VITE_FIREBASE_APP_ID},of="stephenfreem367",Ew=`${of}.appspot.com`,Su={apiKey:Dn.apiKey||"AIzaSyAk29wx85zKZ-KABO8phaJHjYnWwVqf3j0",authDomain:Dn.authDomain||"stephenfreem367.firebaseapp.com",projectId:Dn.projectId||of,storageBucket:Dn.storageBucket||Ew,messagingSenderId:Dn.messagingSenderId||"57739551751",appId:Dn.appId||"1:57739551751:web:6b55c0ea9e5c29f96236a2"},ww=n=>{const t=["apiKey","authDomain","projectId","storageBucket","messagingSenderId","appId"].filter(s=>!n[s]);if(t.length>0)throw new Error(`Missing Firebase configuration fields: ${t.join(", ")}`);return!0};let Pr,af,Pa,Tw;try{console.log("Validating Firebase configuration..."),ww(Su),console.log("Initializing Firebase app..."),Pr=$u(Su),console.log("Initializing Firebase services..."),af=vy(Pr),Pa=TE(Pr),Tw=_w(Pr),console.log("Firebase initialization successful")}catch(n){throw console.error("Firebase initialization failed:",n),new Error(`Firebase initialization failed: ${n instanceof Error?n.message:"Unknown error"}`)}const Aw=n=>c_(af,n),bw=async()=>{try{const n=$d(Pa,"settings"),e=ME(n,OE(1)),t=await BE(e);if(!t.empty){const s=t.docs[0];return{id:s.id,...s.data()}}return null}catch(n){throw console.error("Error getting settings:",n),n}},Sw=async()=>{try{const n=$d(Pa,"settings");await zE(n,{maxFileSize:10*1024*1024,allowedFileTypes:["image/jpeg","image/png","image/webp"],defaultImageDimensions:{width:1920,height:1080},maintenanceMode:!1,allowUserCameraControls:!0,createdAt:Iu(),updatedAt:Iu()})}catch(n){throw console.error("Error creating default settings:",n),n}},Rw=({children:n})=>{const[e,t]=G.useState(!0),[s,r]=G.useState(null),[i,a]=G.useState(!1),[c,u]=G.useState(!1),{refreshData:d}=He();G.useEffect(()=>{(async()=>{try{console.log("Starting Firebase initialization...");const C=Aw(k=>{console.log("Auth state changed:",k?"User signed in":"User signed out")});try{await bw()||(console.log("Creating default settings..."),await Sw())}catch(k){console.warn("Settings initialization failed, continuing...",k),(k?.message?.includes("permission")||k?.code==="permission-denied")&&(u(!0),r("Firestore security rules are blocking access. Please update the rules in Firebase Console."))}try{await d()}catch(k){console.warn("Data refresh failed, continuing...",k),(k?.message?.includes("permission")||k?.code==="permission-denied")&&(u(!0),r("Firestore security rules are blocking access. Please update the rules in Firebase Console."))}return console.log("Firebase initialization completed"),t(!1),()=>C()}catch(C){console.error("Firebase initialization error:",C);const k=C instanceof Error?C.message:"Unknown error";k.includes("network")||k.includes("permission")||k.includes("config")?r(`Firebase connection failed: ${k}`):r(`Firebase initialization failed: ${k}`),t(!1)}})()},[d]);const p=()=>{r(null),u(!1),a(!1),t(!0),window.location.reload()},_=()=>{r(null),u(!1),a(!0),t(!1)},I=()=>{window.open("https://console.firebase.google.com/project/stephenfreem367/firestore/rules","_blank")};return e?f.jsxs(O,{sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",gap:2},children:[f.jsx(gp,{size:60}),f.jsx(K,{variant:"h6",color:"text.secondary",children:"Initializing Firebase..."}),f.jsx(K,{variant:"body2",color:"text.secondary",align:"center",children:"Please wait while we connect to the database"})]}):s&&!i?f.jsxs(O,{sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",gap:3,p:3},children:[f.jsx(K,{variant:"h6",color:"error",align:"center",children:"Connection Error"}),c?f.jsxs(Le,{severity:"warning",sx:{maxWidth:500},children:[f.jsx(K,{variant:"body1",gutterBottom:!0,children:f.jsx("strong",{children:"Firestore Security Rules Issue"})}),f.jsx(K,{variant:"body2",sx:{mb:2},children:"The Firebase database is rejecting requests due to security rules. To fix this:"}),f.jsxs(O,{component:"ol",sx:{pl:2,mb:2},children:[f.jsxs("li",{children:["Go to ",f.jsx(_p,{href:"#",onClick:I,children:"Firebase Console"})]}),f.jsx("li",{children:"Navigate to Firestore Database → Rules"}),f.jsx("li",{children:"Replace the rules with the following:"})]}),f.jsx(O,{component:"pre",sx:{bgcolor:"grey.100",p:2,borderRadius:1,fontSize:"0.75rem",overflow:"auto",maxWidth:"100%"},children:`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}`}),f.jsxs(K,{variant:"body2",sx:{mt:2,color:"warning.dark"},children:[f.jsx("strong",{children:"Note:"})," This allows full access for development. For production, you should implement proper authentication rules."]})]}):f.jsxs(Le,{severity:"warning",sx:{maxWidth:400},children:["Firebase connection failed. This could be due to:",f.jsx("br",{}),"• Network connectivity issues",f.jsx("br",{}),"• Firebase configuration problems",f.jsx("br",{}),"• Database access restrictions",f.jsx("br",{}),"• Development environment setup"]}),f.jsx(K,{variant:"body2",color:"text.secondary",align:"center",sx:{maxWidth:400},children:s}),f.jsxs(O,{sx:{display:"flex",gap:2,mt:2,flexWrap:"wrap",justifyContent:"center"},children:[f.jsx(ue,{variant:"contained",onClick:p,children:"Retry Connection"}),f.jsx(ue,{variant:"outlined",onClick:_,children:"Continue Without Firebase"}),c&&f.jsx(ue,{variant:"outlined",onClick:I,children:"Open Firebase Console"}),f.jsx(ue,{variant:"outlined",onClick:()=>window.location.reload(),children:"Refresh Page"})]})]}):i?f.jsxs(f.Fragment,{children:[f.jsx(Le,{severity:"info",sx:{position:"fixed",top:16,left:16,right:16,zIndex:1e3,maxWidth:"none"},action:f.jsx(ue,{color:"inherit",size:"small",onClick:p,children:"Retry Firebase"}),children:"Running in offline mode. Some features may be limited."}),n]}):f.jsx(f.Fragment,{children:n})};function Cw(){const{camera:n,size:e}=Gf(),{modelSize:t}=ot(),{isAdminAuthenticated:s}=He();return G.useEffect(()=>{if(!t)return;const r=n.fov*Math.PI/180,i=n.aspect||e.width/e.height||1,a=t.y/2,c=t.x/2,u=a/Math.tan(r/2),d=c/(Math.tan(r/2)*i),p=Math.max(u,d),_=Math.max(.8,Math.min(1.2,Math.max(t.x,t.y)*.18)),I=Math.max(t.x,t.y)*1.2,S=a;if(s){const C=Math.min(Math.max(p*.5,_),I);n.position.set(0,S,C)}else{const C=Math.min(Math.max(p*.16,_),I);n.position.set(0,S,C)}n.lookAt(0,S,0),n.updateProjectionMatrix(),n.updateMatrixWorld()},[n,e.width,e.height,t,s]),null}function Ru(){return typeof window>"u"?!1:new URLSearchParams(window.location.search).get("admin")==="1"?!0:window.location.pathname.toLowerCase().startsWith("/admin")}function Pw(){const{isDark:n,toggleTheme:e,isLoading:t,uploadedImage:s,cameraPosition:r,lightingPreset:i,showControls:a,setShowControls:c,selectedModel:u,setUploadedImage:d,getAllowCameraControls:p}=ot(),[_,I]=G.useState(null),[S,C]=G.useState(null),[k,D]=G.useState(!1),M=50;G.useEffect(()=>{const Y=()=>{document.hidden?D(!0):D(!1)};return document.addEventListener("visibilitychange",Y),()=>document.removeEventListener("visibilitychange",Y)},[]);const F=Y=>{C(null),I({x:Y.targetTouches[0].clientX,y:Y.targetTouches[0].clientY})},B=Y=>{C({x:Y.targetTouches[0].clientX,y:Y.targetTouches[0].clientY})},Q=()=>{if(!_||!S)return;const Y=_.x-S.x,qe=_.y-S.y;Math.abs(Y)>Math.abs(qe)&&Math.abs(Y)>M&&(Y>0?console.log("Swipe left detected"):console.log("Swipe right detected"))},{settings:de,previewAsUser:ee,isAdminAuthenticated:E,isUserAuthenticated:g}=He();G.useEffect(()=>{Ru()&&!E&&He.setState({isAdminAuthenticated:!0,isUserAuthenticated:!1})},[E]);const v=G.useRef(null),T=yp({palette:{mode:n?"dark":"light",primary:{main:"#1976d2"},secondary:{main:"#dc004e"}},typography:{fontFamily:["Inter","-apple-system","BlinkMacSystemFont",'"Segoe UI"',"Roboto","Helvetica","Arial","sans-serif"].join(","),h1:{fontFamily:"Inter, sans-serif",fontWeight:700},h2:{fontFamily:"Inter, sans-serif",fontWeight:600},h3:{fontFamily:"Inter, sans-serif",fontWeight:600},h4:{fontFamily:"Inter, sans-serif",fontWeight:500},h5:{fontFamily:"Inter, sans-serif",fontWeight:500},h6:{fontFamily:"Inter, sans-serif",fontWeight:500},body1:{fontFamily:"Inter, sans-serif",fontWeight:400},body2:{fontFamily:"Inter, sans-serif",fontWeight:400},button:{fontFamily:"Inter, sans-serif",fontWeight:500,textTransform:"none"},caption:{fontFamily:"Inter, sans-serif",fontWeight:400},overline:{fontFamily:"Inter, sans-serif",fontWeight:500}},components:{MuiCssBaseline:{styleOverrides:{body:{fontFamily:"Inter, sans-serif",WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale",textRendering:"optimizeLegibility"}}}}}),A=Ru()||E;u&&p(u.value);const y=kp(E)&&a;G.useEffect(()=>{if(!s||!u)return;const Y=new window.Image;Y.onload=()=>{const{width:qe,height:yt}=Y,{requiredDimensions:Jt}=u;console.log("Image dimensions:",qe,"x",yt),console.log("Required dimensions:",Jt.width,"x",Jt.height)},Y.src=s},[s,u,d]);const ie=(()=>{switch(i.value){case"studio":return{ambient:{intensity:2.5,color:"#ffffff"},directional:{intensity:4,color:"#ffffff",position:[0,2,4]},point:{intensity:3,color:"#ffffff",position:[-3,1,3]},fill:{intensity:2.8,color:"#ffffff",position:[3,1,3]},backlight:{intensity:2,color:"#ffffff",position:[0,0,-2]},frontFill:{intensity:3.5,color:"#ffffff",position:[0,0,5]}};case"sunset":return{ambient:{intensity:2,color:"#ff7f50"},directional:{intensity:3.5,color:"#ff6b35",position:[0,2,4]},point:{intensity:2.5,color:"#ff8c42",position:[-3,1,3]},fill:{intensity:2.3,color:"#ffd700",position:[3,1,3]},backlight:{intensity:1.5,color:"#ffd700",position:[0,0,-2]},frontFill:{intensity:3,color:"#ffd700",position:[0,0,5]}};case"night":return{ambient:{intensity:1.8,color:"#1a1a2e"},directional:{intensity:3.2,color:"#4a90e2",position:[0,2,4]},point:{intensity:2.2,color:"#7b68ee",position:[-3,1,3]},fill:{intensity:2,color:"#4a90e2",position:[3,1,3]},backlight:{intensity:1.3,color:"#4a90e2",position:[0,0,-2]},frontFill:{intensity:2.8,color:"#4a90e2",position:[0,0,5]}};case"dramatic":return{ambient:{intensity:2,color:"#2c2c2c"},directional:{intensity:4.5,color:"#ffffff",position:[0,2,5]},point:{intensity:3,color:"#ff4444",position:[-4,1,4]},fill:{intensity:2.5,color:"#ffffff",position:[4,1,4]},backlight:{intensity:2,color:"#ffffff",position:[0,0,-3]},frontFill:{intensity:3.5,color:"#ffffff",position:[0,0,6]}};default:return{ambient:{intensity:2.5,color:"#ffffff"},directional:{intensity:4,color:"#ffffff",position:[0,2,4]},point:{intensity:3,color:"#ffffff",position:[-3,1,3]},fill:{intensity:2.8,color:"#ffffff",position:[3,1,3]},backlight:{intensity:2,color:"#ffffff",position:[0,0,-2]},frontFill:{intensity:3.5,color:"#ffffff",position:[0,0,5]}}}})(),Ye=1;return f.jsxs(vp,{theme:T,children:[f.jsx(Ip,{}),f.jsxs(O,{sx:{display:"flex",height:"100vh",bgcolor:"background.default",flexDirection:{xs:"column",md:"row"}},children:[f.jsx(O,{sx:{width:{xs:"100%",md:Dp(E)},height:{xs:"auto",md:"100vh"},order:{xs:2,md:1}},children:f.jsx(Lp,{})}),f.jsxs(O,{sx:{flex:1,display:"flex",flexDirection:"column",order:{xs:1,md:2}},children:[xp(E)&&f.jsx(Up,{onToggleTheme:e,isDark:n}),f.jsx(O,{sx:{flex:1,p:{xs:1,sm:ku(E)},position:"relative",bgcolor:Du(E),minHeight:{xs:"60vh",md:"auto"}},children:f.jsxs(on,{elevation:Vu(E),sx:{width:"100%",height:"100%",position:"relative",overflow:"hidden",borderRadius:A?2:0,border:A?"1px solid":"none",borderColor:"divider"},children:[f.jsx(jf,{gl:{alpha:!1,preserveDrawingBuffer:!0,toneMapping:Bf,outputColorSpace:Cu},onCreated:({gl:Y})=>{Y.toneMapping=$f,Y.toneMappingExposure=1,Y.shadowMap.enabled=!0,Y.shadowMap.type=Wf,Y.physicallyCorrectLights=!0,Y.setClearColor("#ffffff",1)},camera:{position:E?Mp():Np(),fov:45,near:.1,far:1e3},style:{width:"100%",height:"100%"},ref:v,onTouchStart:F,onTouchMove:B,onTouchEnd:Q,children:f.jsxs(G.Suspense,{fallback:null,children:[f.jsx(Cw,{}),f.jsx("color",{attach:"background",args:["#ffffff"]}),f.jsx("ambientLight",{intensity:ie.ambient.intensity*.3,color:ie.ambient.color}),f.jsx("directionalLight",{castShadow:!0,position:ie.directional.position,intensity:ie.directional.intensity*Ye,color:ie.directional.color,"shadow-bias":-1e-4,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024}),f.jsx("pointLight",{position:ie.point.position,intensity:ie.point.intensity*Ye,color:ie.point.color}),f.jsx("pointLight",{position:ie.fill.position,intensity:ie.fill.intensity*Ye,color:ie.fill.color}),f.jsx("pointLight",{position:ie.backlight.position,intensity:ie.backlight.intensity*Ye,color:ie.backlight.color}),f.jsx("pointLight",{position:ie.frontFill.position,intensity:ie.frontFill.intensity*Ye,color:ie.frontFill.color}),u&&f.jsx(jp,{}),f.jsx(zf,{position:[0,.001,0],opacity:.25,scale:20,blur:1.6,far:6,resolution:1024,color:"#000000"}),y&&f.jsx(qf,{enablePan:!0,enableZoom:!0,enableRotate:!0,...Vp(E),maxPolarAngle:Math.PI*.8,minPolarAngle:Math.PI*.2,enableDamping:!0,dampingFactor:.05,rotateSpeed:window.innerWidth<768?.5:1,zoomSpeed:window.innerWidth<768?.5:1,panSpeed:window.innerWidth<768?.5:1,minDistance:.5,maxDistance:20,target:[0,0,0]})]})}),A&&f.jsxs(O,{sx:{position:"absolute",top:{xs:8,sm:16},right:{xs:8,sm:16},display:"flex",flexDirection:"column",gap:1,zIndex:1e3},children:[f.jsxs(on,{sx:{p:{xs:.5,sm:1},bgcolor:"error.main",color:"white",borderRadius:1,display:"flex",alignItems:"center",gap:{xs:.5,sm:1}},children:[f.jsx(O,{sx:{width:{xs:6,sm:8},height:{xs:6,sm:8},borderRadius:"50%",bgcolor:"success.main",animation:"pulse 2s infinite"}}),f.jsx(O,{sx:{fontSize:{xs:"0.6rem",sm:"0.75rem"},fontWeight:"bold",display:{xs:"none",sm:"block"}},children:"ADMIN MODE"}),f.jsx(O,{sx:{fontSize:"0.6rem",fontWeight:"bold",display:{xs:"block",sm:"none"}},children:"ADMIN"})]}),f.jsx(on,{sx:{p:{xs:.5,sm:1},bgcolor:"rgba(0,0,0,0.7)",color:"white",borderRadius:1,cursor:"pointer","&:hover":{bgcolor:"rgba(0,0,0,0.8)"}},onClick:()=>c(!a),children:f.jsxs(O,{sx:{fontSize:{xs:"0.6rem",sm:"0.75rem"},textAlign:"center"},children:[a?"Hide":"Show"," ",window.innerWidth<600?"":"Controls"]})})]}),t&&f.jsx(O,{sx:{position:"absolute",top:0,left:0,right:0,bottom:0,bgcolor:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},children:f.jsx(O,{sx:{p:{xs:2,sm:3},bgcolor:"background.paper",borderRadius:2,boxShadow:3,maxWidth:{xs:"90%",sm:"auto"}},children:f.jsx(O,{sx:{width:{xs:32,sm:40},height:{xs:32,sm:40},border:"3px solid",borderColor:"primary.main",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 1s linear infinite"}})})}),f.jsx(O,{sx:{position:"absolute",bottom:{xs:16,md:"auto"},left:{xs:16,md:"auto"},top:{xs:"auto",md:"auto"},zIndex:1e3,display:{xs:"block",md:"none"}},children:f.jsx(jr,{sx:{bgcolor:"rgba(0,0,0,0.7)",color:"white","&:hover":{bgcolor:"rgba(0,0,0,0.8)"},width:48,height:48},onClick:()=>{Hf(async()=>{const{enqueueSnackbar:Y}=await import("./utils-4BoB5Wgx.js").then(qe=>qe.n);return{enqueueSnackbar:Y}},__vite__mapDeps([0,1,2,3])).then(({enqueueSnackbar:Y})=>{Y("Upload an image and select a model to get started",{variant:"info",autoHideDuration:4e3})})},children:f.jsx(xu,{sx:{fontSize:20}})})}),!ot.getState().uploadedImage&&f.jsxs(O,{sx:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",zIndex:1e3,display:{xs:"block",md:"none"},textAlign:"center",color:"rgba(255,255,255,0.7)",pointerEvents:"none"},children:[f.jsx(O,{sx:{fontSize:"3rem",mb:1,opacity:.5,animation:"pulse 2s infinite"},children:"👆"}),f.jsx(K,{variant:"body2",sx:{opacity:.8},children:"Upload an image to get started"})]}),ot.getState().uploadedImage&&ot.getState().selectedModel&&f.jsx(O,{sx:{position:"absolute",top:{xs:16,sm:24},left:"50%",transform:"translateX(-50%)",zIndex:1e3,display:{xs:"block",md:"none"},animation:"slideDown 0.5s ease-out"},children:f.jsxs(on,{sx:{p:{xs:1,sm:1.5},bgcolor:"success.main",color:"white",borderRadius:2,display:"flex",alignItems:"center",gap:1,boxShadow:"0 4px 12px rgba(0,0,0,0.15)"},children:[f.jsx(O,{sx:{width:16,height:16,borderRadius:"50%",bgcolor:"white",display:"flex",alignItems:"center",justifyContent:"center",animation:"bounce 0.6s ease-in-out"},children:"✓"}),f.jsx(K,{variant:"body2",fontWeight:"medium",children:"Ready to Generate!"})]})})]})})]})]}),f.jsx("style",{children:`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes slideDown {
            from { 
              transform: translateX(-50%) translateY(-100%);
              opacity: 0;
            }
            to { 
              transform: translateX(-50%) translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0);
            }
            40% {
              transform: translateY(-10px);
            }
            60% {
              transform: translateY(-5px);
            }
          }
          
          @keyframes slideUp {
            from {
              transform: translateY(20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes progressPulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }
          
          @keyframes rotate {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(180deg);
            }
          }
          
          /* Mobile optimizations */
          @media (max-width: 768px) {
            input, select, textarea {
              font-size: 16px !important;
            }
            
            .MuiSlider-root {
              touch-action: pan-x;
            }
            
            .MuiButton-root {
              touch-action: manipulation;
            }
            
            /* Prevent zoom on input focus */
            input:focus, select:focus, textarea:focus {
              font-size: 16px !important;
            }
          }
          
          /* Touch-friendly button hover states */
          @media (hover: none) and (pointer: coarse) {
            .MuiButton-root:hover {
              background-color: inherit !important;
            }
          }
          
          /* Mobile-specific optimizations */
          @media (max-width: 768px) {
            /* Prevent text selection on buttons */
            .MuiButton-root {
              -webkit-touch-callout: none;
              -webkit-user-select: none;
              -khtml-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }
            
            /* Smooth scrolling for mobile */
            * {
              -webkit-overflow-scrolling: touch;
            }
            
            /* Better touch targets */
            .MuiChip-root {
              min-height: 32px;
            }
            
            /* Prevent zoom on double tap */
            .MuiSlider-root {
              touch-action: pan-x;
            }
          }
        `})]})}function xw(){return f.jsx(Rw,{children:f.jsx(Pw,{})})}class kw extends G.Component{constructor(e){super(e),this.handleReset=()=>{this.setState({hasError:!1,error:void 0,errorInfo:void 0})},this.state={hasError:!1}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){console.error("Error caught by boundary:",e,t),this.setState({error:e,errorInfo:t})}render(){return this.state.hasError?this.props.fallback?this.props.fallback:f.jsx(O,{sx:{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",p:3},children:f.jsxs(on,{elevation:3,sx:{p:4,maxWidth:600,textAlign:"center"},children:[f.jsx(Ep,{sx:{fontSize:64,color:"error.main",mb:2}}),f.jsx(K,{variant:"h4",gutterBottom:!0,color:"error",children:"Something went wrong"}),f.jsx(K,{variant:"body1",color:"text.secondary",sx:{mb:3},children:"An unexpected error occurred. Please try refreshing the page or contact support if the problem persists."}),f.jsx(Le,{severity:"error",sx:{mb:3,textAlign:"left"},children:f.jsx(K,{variant:"body2",fontFamily:"monospace",children:this.state.error?.message})}),f.jsxs(O,{sx:{display:"flex",gap:2,justifyContent:"center"},children:[f.jsx(ue,{variant:"contained",startIcon:f.jsx(wp,{}),onClick:this.handleReset,children:"Try Again"}),f.jsx(ue,{variant:"outlined",onClick:()=>window.location.reload(),children:"Refresh Page"})]})]})}):this.props.children}}document.fonts.ready.then(()=>{console.log("Fonts loaded:",document.fonts.check("1em Inter"))});const Dw=Kf.createRoot(document.getElementById("root"));Dw.render(f.jsx(Qf.StrictMode,{children:f.jsx(kw,{children:f.jsx(Yf,{maxSnack:3,children:f.jsx(xw,{})})})}));
