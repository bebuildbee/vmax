// Usage: node tools/export-issues.js   (run before each push; writes issues-4b7e2d.json)
const fs=require('fs'),vm=require('vm');
const h=fs.readFileSync('issues-4b7e2d.html','utf8');
const a=h.indexOf('var STATUS='),b=h.indexOf('var DATA=[');
const e=h.indexOf('\n];',b)+3;
const sc=h.match(/var SCORE=(\{.*?\});/)[1];
const ctx={};vm.createContext(ctx);
vm.runInContext(h.slice(h.indexOf('var STEPS='),e)+';var STATUS_=typeof STATUS!=="undefined"?STATUS:null;',ctx);
vm.runInContext(h.slice(a,h.indexOf('\n',a)),ctx);
const PIN=JSON.parse(h.match(/var PIN=(\{.*?\});/)[1]);const SCORE=JSON.parse(sc),G={};ctx.GROUPS.forEach(g=>G[g.k]=g.t);
const upd=h.match(/var UPDATED='([^']*)'/)[1];
const out={name:'VMax issue tracker',updated:upd,statuses:ctx.STATUS,
 priority:{formula:'score = severity x reach + ease (max 30)',P1:'18+ fix before CTBU launch',P2:'13-17 first weeks after launch',P3:'9-12 backlog',P4:'8 or less later'},
 note:'Image and file paths are relative to the tracker page.',
 issues:ctx.DATA.map(d=>{const x=SCORE[d.id],n=(d.status==='solved'||!x)?null:x[0]*x[1]+x[2];
  return{id:d.id,status:ctx.STATUS[d.status],priority:(PIN[d.id]&&d.status!=='solved')?PIN[d.id]:(n==null?null:(n>=18?'P1':n>=13?'P2':n>=9?'P3':'P4')),manualPriority:!!(PIN[d.id]&&d.status!=='solved'),score:n,
   severity:x?x[0]:null,reach:x?x[1]:null,ease:x?x[2]:null,mode:d.mode||null,area:d.area||null,group:G[d.g]||d.g,source:d.src||null,
   title:d.title,note:d.note||null,related:d.rel||null,details:d.list||null,promptTemplate:d.pre||null,images:d.img||[],files:(d.dl||[]).map(f=>({url:f[0],label:f[1]}))}})};
fs.writeFileSync('issues-4b7e2d.json',JSON.stringify(out,null,1));
console.log(out.issues.length+' issues written');

// Slim files for AI readers with a ~20,000 character read limit
const open=out.issues.filter(i=>i.status!=='Fixed');
const rank=i=>({P1:1,P2:2,P3:3,P4:4}[i.priority]||5);
fs.writeFileSync('issues-index.json',JSON.stringify({updated:upd,note:'Slim index of all issues. Full text is in issues-4b7e2d.json, P1/P2 detail in issues-p1.json and issues-p2.json.',
 issues:out.issues.map(i=>({id:i.id,status:i.status,priority:i.priority,score:i.score,area:i.area,title:i.title,source:i.source}))}));
['P1','P2'].forEach(p=>fs.writeFileSync('issues-'+p.toLowerCase()+'.json',JSON.stringify({updated:upd,priority:p,note:'Open '+p+' issues, notes included, no image paths.',
 issues:open.filter(i=>i.priority===p).map(i=>({id:i.id,status:i.status,score:i.score,mode:i.mode,area:i.area,source:i.source,title:i.title,note:i.note,related:i.related,details:i.details}))})));
