/* AUEZOV LIBRARY — local data layer, independent of the UI. */
(function(root){
'use strict';
const KEY='auezov-library-v1', cats=['fiction','textbook','science','method','other'],langs=['ru','kk','other'];
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const fail=(code)=>{throw new Error(code)};
const str=(x)=>typeof x==='string'?x.trim():'';
const integer=(x,min=0)=>{if(String(x).trim()===''||!Number.isSafeInteger(Number(x))||Number(x)<min||Number(x)>10000000)fail('number');return Number(x)};
const date=(x)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))||new Date(x).toISOString().slice(0,10)!==x)fail('date');return x};
const clone=x=>JSON.parse(JSON.stringify(x));
const empty=()=>({version:1,demo:false,books:[],loans:[],events:[],requests:[],favorites:[],posts:[],settings:{hoursRu:'',hoursKk:'',aboutRu:'',aboutKk:'',contact:'',librarian:'',photo:''}});
const book=(v,id=uid())=>{const title=str(v.title),author=str(v.author),lang=str(v.lang),category=str(v.category);if(!title||!author||!langs.includes(lang)||!cats.includes(category))fail('required');return {id,title,author,lang,category,year:str(v.year),isbn:str(v.isbn),inventory:str(v.inventory),grade:str(v.grade),description:str(v.description),cover:str(v.cover),total:integer(v.total),added:date(v.added||today())}};
const find=(s,id)=>s.books.find(b=>b.id===id)||fail('missing');
const outstanding=(s,id)=>s.loans.filter(l=>l.bookId===id).reduce((n,l)=>n+l.remaining,0);
const available=(s,id)=>find(s,id).total-outstanding(s,id);
const log=(s,b,type,qty,d,detail='')=>s.events.push({id:uid(),bookId:b.id,title:b.title,type,qty,date:date(d),detail});
function add(s,v){const b=book(v);s.books.push(b);if(b.total)log(s,b,'in',b.total,b.added);return b}
function edit(s,id,v){const b=find(s,id);const edited=book({...b,...v,total:b.total,added:b.added},id);Object.assign(b,edited);return b}
function move(s,id,type,qty,d,detail=''){const b=find(s,id);qty=integer(qty,1);date(d);if(!['in','out'].includes(type))fail('invalid');if(type==='out'&&(!str(detail)||qty>available(s,id)))fail('stock');b.total+=type==='in'?qty:-qty;log(s,b,type,qty,d,detail)}
function issue(s,id,qty,reader,grade,d,due){const b=find(s,id);qty=integer(qty,1);date(d);date(due);if(due<d)fail('date');if(!str(reader))fail('required');if(qty>available(s,id))fail('stock');const l={id:uid(),bookId:id,reader:str(reader),grade:str(grade),date:d,due,qty,remaining:qty};s.loans.push(l);log(s,b,'issue',qty,d,reader);return l}
function restore(s,id,qty,d){const l=s.loans.find(l=>l.id===id)||fail('missing');qty=integer(qty,1);date(d);if(qty>l.remaining||d<l.date)fail('stock');l.remaining-=qty;log(s,find(s,l.bookId),'return',qty,d,l.reader)}
function stats(s,from='',to=''){const events=s.events.filter(e=>(!from||e.date>=from)&&(!to||e.date<=to)), count=t=>events.filter(e=>e.type===t).reduce((n,e)=>n+e.qty,0);const total=s.books.reduce((n,b)=>n+b.total,0),issued=s.loans.reduce((n,l)=>n+l.remaining,0);return {titles:s.books.length,total,available:total-issued,issued,readers:new Set(s.loans.map(l=>l.reader+'|'+l.grade)).size,overdue:s.loans.filter(l=>l.remaining&&l.due<today()).reduce((n,l)=>n+l.remaining,0),in:count('in'),out:count('out'),issue:count('issue'),return:count('return')}}
function seed(){const s=empty();s.demo=true;[['Путь Абая','Мухтар Ауэзов','ru','fiction',15,'9–11'],['Абай жолы','Мұхтар Әуезов','kk','fiction',20,'9–11'],['Менің атым Қожа','Бердібек Соқпақбаев','kk','fiction',10,'5–7'],['Маленький принц','Антуан де Сент-Экзюпери','ru','fiction',8,'5–7'],['Математика 6 класс','Учебное издание','ru','textbook',25,'6'],['Қазақ тілі 7 сынып','Оқу басылымы','kk','textbook',22,'7'],['Абай. Қара сөздер','Абай Құнанбайұлы','kk','fiction',12,'8–11'],['Занимательная математика','Сборник','ru','science',6,'5–9']].forEach(([title,author,lang,category,total,grade])=>add(s,{title,author,lang,category,total,grade}));return s}
function validate(s){if(!s||s.version!==1||typeof s.demo!=='boolean'||!s.settings||typeof s.settings!=='object'||!['books','loans','events','requests','favorites','posts'].every(x=>Array.isArray(s[x])))fail('backup');
const ids=new Set();for(const b of s.books){if(typeof b.id!=='string'||!b.id||ids.has(b.id))fail('backup');ids.add(b.id);const z=book(b,b.id);if(typeof b.total!=='number'||z.total!==b.total)fail('backup')}
const seen=new Set();for(const l of s.loans){if(!ids.has(l.bookId)||typeof l.id!=='string'||seen.has(l.id)||!str(l.reader)||typeof l.qty!=='number'||typeof l.remaining!=='number'||integer(l.remaining)>integer(l.qty,1)||date(l.due)<date(l.date))fail('backup');seen.add(l.id)}
const eventIds=new Set();for(const e of s.events){if(!ids.has(e.bookId)||typeof e.id!=='string'||eventIds.has(e.id)||!['in','out','issue','return'].includes(e.type)||typeof e.qty!=='number'||!integer(e.qty,1)||!date(e.date))fail('backup');eventIds.add(e.id)}
const nets=new Map(),out=new Map();for(const e of s.events){const n=nets.get(e.bookId)||{in:0,out:0,issue:0,return:0};n[e.type]+=e.qty;nets.set(e.bookId,n)}for(const l of s.loans)out.set(l.bookId,(out.get(l.bookId)||0)+l.remaining);for(const b of s.books){const n=nets.get(b.id)||{in:0,out:0,issue:0,return:0},o=out.get(b.id)||0;if(n.in-n.out!==b.total||n.issue-n.return!==o||b.total-o<0)fail('backup')}
for(const r of s.requests){if(!ids.has(r.bookId)||!str(r.id)||!str(r.reader)||!['pending','approved','rejected'].includes(r.status)||!date(r.date))fail('backup')}
for(const p of s.posts){if(!str(p.id)||!['news','review','event','auezov'].includes(p.type)||!str(p.titleRu)||!str(p.titleKk)||!date(p.date))fail('backup')}
if(s.favorites.some(id=>!ids.has(id)))fail('backup');return s}
function parseCSV(text){text=text.replace(/^\uFEFF/,'');const line=text.split(/\r?\n/,1)[0];const sep=line.includes(';')?';':',';let rows=[],row=[],val='',quote=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quote&&text[i+1]==='"'){val+='"';i++}else quote=!quote}else if(!quote&&c===sep){row.push(val);val=''}else if(!quote&&(c==='\n'||c==='\r')){if(c==='\r'&&text[i+1]==='\n')i++;row.push(val);if(row.some(x=>x.trim()))rows.push(row);row=[];val=''}else val+=c}if(quote)fail('csv');row.push(val);if(row.some(x=>x.trim()))rows.push(row);if(!rows.length)fail('csv');const heads=rows.shift().map(x=>x.trim());if(!['title','author','lang','category','total'].every(x=>heads.includes(x)))fail('csv');return rows.map(r=>{if(r.length!==heads.length)fail('csv');return Object.fromEntries(heads.map((h,i)=>[h,r[i]]))})}
const csv=(rows)=>'\uFEFF'+rows.map(r=>r.map(v=>{let t=String(v??'');if(/^[=+@\-\t\r]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'}).join(';')).join('\r\n');
const api={KEY,cats,langs,uid,today,empty,seed,clone,find,available,outstanding,add,edit,move,issue,restore,stats,validate,parseCSV,csv,integer,date};
if(typeof module!=='undefined')module.exports=api;else root.LibraryCore=api;
})(globalThis);
