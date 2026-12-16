(function(){
'use strict';
/* ========== Konstanta ========== */
var KEL=['AC','Workshop','Kompresor','Boiler','Robot Gantry','Forklift','Lift','Rapid Door','Lainnya'];
var ST_T=['Baru','Proposal','Kode Material','Tunggu Penawaran','PR','PO','CS','Selesai'];
var PRIO=['','Tinggi','Sedang','Rendah'];
var KOND=['Baik','Perlu Perhatian','Bermasalah','Belum dicek'];
var ST_K=['Aktif','Dalam proses','Belum ada','Perlu data'];
var DIV=['Utility','Workshop','AC'];
var SCHEMA={
  tugas:{label:'Tugas',prefix:'t',req:'judul',fields:[
    {k:'judul',l:'Tugas',t:'area',full:1},
    {k:'kelompok',l:'Kelompok',t:'sel',o:KEL,d:'Lainnya'},
    {k:'status',l:'Status',t:'sel',o:ST_T,d:'Baru'},
    {k:'pic',l:'PIC',t:'text',list:'pic'},
    {k:'prioritas',l:'Prioritas',t:'sel',o:PRIO,d:''},
    {k:'target',l:'Target selesai',t:'date'},
    {k:'no_pr',l:'No PR / PO',t:'text'},
    {k:'update',l:'Update terakhir',t:'area',full:1}]},
  kontrak:{label:'Kontrak service',prefix:'k',req:'lingkup',fields:[
    {k:'lingkup',l:'Lingkup kontrak',t:'text',full:1},
    {k:'kelompok',l:'Kelompok',t:'sel',o:KEL,d:'Lainnya'},
    {k:'vendor',l:'Vendor',t:'text'},
    {k:'status',l:'Status',t:'sel',o:ST_K,d:'Perlu data'},
    {k:'nilai',l:'Nilai (Rp)',t:'num'},
    {k:'mulai',l:'Mulai',t:'date'},
    {k:'berakhir',l:'Berakhir',t:'date'},
    {k:'rincian',l:'Rincian',t:'area',full:1},
    {k:'catatan',l:'Catatan',t:'area',full:1}]},
  peralatan:{label:'Peralatan',prefix:'p',req:'nama',fields:[
    {k:'nama',l:'Nama peralatan',t:'text',full:1},
    {k:'kelompok',l:'Kelompok',t:'sel',o:KEL,d:'Lainnya'},
    {k:'kondisi',l:'Kondisi',t:'sel',o:KOND,d:'Belum dicek'},
    {k:'lokasi',l:'Lokasi',t:'text'},
    {k:'spesifikasi',l:'Spesifikasi (PK, model, SN)',t:'text'},
    {k:'jumlah',l:'Jumlah unit',t:'num',d:1},
    {k:'no_aset',l:'No aset',t:'text'},
    {k:'tahun',l:'Tahun',t:'text'},
    {k:'tgl_cek',l:'Terakhir dicek',t:'date'},
    {k:'tgl_fu',l:'Tanggal follow up',t:'date'},
    {k:'no_pr',l:'No PR / PO',t:'text'},
    {k:'kendala',l:'Kendala',t:'area',full:1},
    {k:'tindak_lanjut',l:'Tindak lanjut',t:'area',full:1},
    {k:'catatan',l:'Catatan',t:'area',full:1}]},
  tim:{label:'Tim',prefix:'m',req:'nama',fields:[
    {k:'nama',l:'Nama',t:'text'},
    {k:'nik',l:'NIK',t:'text'},
    {k:'divisi',l:'Divisi',t:'sel',o:DIV,d:'Utility'},
    {k:'bidang',l:'Bidang',t:'text'},
    {k:'area',l:'Area tugas',t:'text',full:1},
    {k:'catatan',l:'Catatan',t:'area',full:1}]}
};
var COLS=['tugas','kontrak','peralatan','tim'];

/* ========== Helper ========== */
function h(tag,props){
  var el=document.createElement(tag), kids=Array.prototype.slice.call(arguments,2);
  if(props){for(var k in props){var v=props[k]; if(v==null||v===false) continue;
    if(k==='class') el.className=v; else if(k==='text') el.textContent=v;
    else if(k.slice(0,2)==='on') el.addEventListener(k.slice(2),v);
    else if(k==='value') el.value=v; else el.setAttribute(k,v===true?'':v);}}
  (function add(list){list.forEach(function(c){ if(c==null||c===false) return; if(Array.isArray(c)) return add(c); el.append(c.nodeType?c:document.createTextNode(String(c)));});})(kids);
  return el;
}
function pad(n){return String(n).padStart(2,'0');}
function todayISO(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function daysTo(iso){var p=iso.split('-').map(Number),t=new Date();return Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);}
function fmtDate(iso){if(!iso) return ''; var d=new Date(iso+'T00:00:00'); return isNaN(d)?iso:d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});}
function rupiah(n){return (n==null||n==='')?'':'Rp'+Number(n).toLocaleString('id-ID');}
function lc(s){return String(s==null?'':s).toLowerCase();}
function newId(prefix){return prefix+Date.now().toString(36)+Math.random().toString(36).slice(2,5);}
function sortBy(arr,fn){return arr.slice().sort(function(a,b){var x=fn(a),y=fn(b);for(var i=0;i<x.length;i++){if(x[i]<y[i])return -1;if(x[i]>y[i])return 1;}return 0;});}
function store(k,v){try{if(v===undefined) return localStorage.getItem('mt_'+k); localStorage.setItem('mt_'+k,v);}catch(e){return null;}}
var toastT=null;
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true;},3200);}

/* ========== State ========== */
var db=null, dl=null;
var data={tugas:[],kontrak:[],peralatan:[],tim:[]};
var loaded={tugas:false,kontrak:false,peralatan:false,tim:false};
var seen={tugas:false,kontrak:false,peralatan:false,tim:false};
var slow=false, dbMissing=false;
var S={tab:'ringkasan',lead:parseInt(store('lead'),10)||90,
  f:{tugas:{q:'',kel:'',status:'',open:true},peralatan:{q:'',kel:'',kondisi:''},kontrak:{q:'',kel:'',state:''},tim:{q:'',div:''}}};
var TABS=[['ringkasan','Ringkasan'],['tugas','Tugas'],['kontrak','Kontrak'],['peralatan','Peralatan'],['tim','Tim']];

/* ========== Turunan data ========== */
function kState(k){
  var lead=S.lead;
  if(k.status==='Aktif'){
    if(!k.berakhir) return {key:'data',ord:4,tone:'warn',label:'Isi tanggal berakhir'};
    var d=daysTo(k.berakhir);
    if(d<0) return {key:'expired',ord:0,tone:'bad',label:'Berakhir '+(-d)+' hari lalu',days:d};
    if(d<=lead) return {key:'soon',ord:1,tone:'warn',label:d+' hari lagi',days:d};
    return {key:'ok',ord:5,tone:'ok',label:'Aktif, '+d+' hari lagi',days:d};
  }
  if(k.status==='Dalam proses') return {key:'proses',ord:2,tone:'info',label:'Dalam proses'};
  if(k.status==='Belum ada') return {key:'none',ord:3,tone:'',label:'Belum ada kontrak'};
  return {key:'data',ord:4,tone:'warn',label:'Lengkapi data'};
}
var isOpen=function(t){return t.status!=='Selesai';};
function units(p){var n=Number(p.jumlah);return n>0?n:1;}
function kondisiStats(list){
  var o={bad:0,warn:0,ok:0,na:0,total:0};
  list.forEach(function(p){var n=units(p);o.total+=n;
    if(p.kondisi==='Bermasalah')o.bad+=n;else if(p.kondisi==='Perlu Perhatian')o.warn+=n;else if(p.kondisi==='Baik')o.ok+=n;else o.na+=n;});
  return o;
}

/* ========== Penulisan ke database ========== */
var chain={};
function withRetry(fn){return fn().catch(function(e){if(e&&(e.code==='unavailable'||e.code==='resource_exhausted')){return new Promise(function(r){setTimeout(r,500+Math.random()*700);}).then(fn);}throw e;});}
function saveDoc(coll,obj){
  if(!db) return Promise.reject({message:'Penyimpanan tidak tersedia'});
  var path=coll+'/'+obj.id, prev=chain[path]||Promise.resolve();
  var next=prev.catch(function(){}).then(function(){return withRetry(function(){return db.doc(path).set(obj);});});
  chain[path]=next; return next;
}
function removeDoc(coll,id){
  if(!db) return Promise.reject({message:'Penyimpanan tidak tersedia'});
  var path=coll+'/'+id, prev=chain[path]||Promise.resolve();
  var next=prev.catch(function(){}).then(function(){return withRetry(function(){return db.doc(path).delete();});});
  chain[path]=next; return next;
}
function pool(items,n,fn,onStep){
  var i=0,done=0;
  return Promise.all(Array.from({length:n},function(){return (function loop(){
    if(i>=items.length) return Promise.resolve();
    var it=items[i++];
    return fn(it).then(function(){done++;if(onStep)onStep(done);}).then(loop);
  })();}));
}
function errText(e){
  if(!e) return 'Gagal menyimpan.';
  if(e.code==='quota_exceeded') return 'Kapasitas penyimpanan penuh. Hapus beberapa data lalu coba lagi.';
  if(e.code==='invalid_argument') return 'Tidak punya izin menulis data di tampilan ini.';
  return 'Gagal menyimpan: '+(e.message||e.code||'kesalahan tidak dikenal');
}

/* ========== Langganan data ========== */
function subscribe(){
  var timer=setTimeout(function(){slow=true;render();},10000);
  COLS.forEach(function(c){
    db.collection(c).onSnapshot(function(snap){
      data[c]=snap.docs.map(function(d){var o=Object.assign({},d.data());o.id=d.id;return o;});
      seen[c]=true; if(!snap.metadata.fromCache) loaded[c]=true;
      if(COLS.every(function(x){return loaded[x];})){clearTimeout(timer);slow=false;}
      render();
    },function(){loaded[c]=true;seen[c]=true;render();});
  });
}

/* ========== Render utama ========== */
var view=null, viewTab=null;
function renderNav(){
  var nav=document.getElementById('nav'); nav.replaceChildren();
  nav.append(h('div',{class:'brand'},'Monitor Teknik',h('small',null,'Utility, Workshop, AC')));
  var counts={ringkasan:'',tugas:data.tugas.filter(isOpen).length,kontrak:data.kontrak.filter(function(k){var s=kState(k);return s.key==='expired'||s.key==='soon';}).length,peralatan:data.peralatan.length,tim:data.tim.length};
  TABS.forEach(function(t){
    var c=counts[t[0]];
    nav.append(h('button',{type:'button','aria-current':S.tab===t[0]?'page':null,onclick:function(){go(t[0]);}},
      h('span',null,t[1]),h('span',{class:'cnt'},c===''||c===0&&t[0]==='kontrak'?'':String(c))));
  });
}
function go(tab){S.tab=tab;try{history.replaceState(null,'','#'+tab);}catch(e){location.hash=tab;}render(true);window.scrollTo(0,0);}
function render(force){
  renderNav();
  var main=document.getElementById('main');
  if(force||viewTab!==S.tab||!view){
    main.replaceChildren(); viewTab=S.tab;
    view=VIEWS[S.tab](main);
  }
  view.update();
}

function pageTop(title,sub,actions){
  return h('div',{class:'top'},h('div',null,h('h1',null,title),sub?h('div',{class:'sub'},sub):null),h('div',{class:'tools',style:'margin:0'},actions));
}
function dataBtn(){return h('button',{class:'btn',type:'button',onclick:openDataDialog},'Data: ekspor / impor');}
function addBtn(coll,preset){return h('button',{class:'btn primary',type:'button',onclick:function(){openEditor(coll,null,preset&&preset());}},'+ Tambah');}
function allLoaded(){return COLS.every(function(c){return loaded[c];});}
function totalDocs(){return COLS.reduce(function(n,c){return n+data[c].length;},0);}

/* ========== Tampilan: Ringkasan ========== */
function viewRingkasan(main){
  var root=h('div'); main.append(root);
  function chipFor(s){return h('span',{class:'chip '+s.tone},s.label);}
  return {update:function(){
    root.replaceChildren();
    var d=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    root.append(pageTop('Ringkasan',d,[dataBtn()]));
    if(dbMissing){root.append(h('div',{class:'banner'},'Penyimpanan data tidak tersedia di tampilan ini. Buka halaman ini dari claude.ai agar data bisa dibaca dan disimpan.'));return;}
    if(slow&&!allLoaded()) root.append(h('div',{class:'banner'},'Data belum bisa dijangkau. Tampilan mungkin belum terbaru.'));
    if(allLoaded()&&totalDocs()===0){
      root.append(h('div',{class:'welcome'},h('h2',null,'Belum ada data'),
        h('p',null,'Muat data awal dari file Work_ICBP.xlsx: '+'tugas, kontrak service, peralatan dan daftar tim yang sudah dirapikan. Data dobel sudah dihapus.'),
        h('button',{class:'btn primary',type:'button',onclick:loadSeed},'Muat data awal dari Excel'),
        h('p',{class:'muted',style:'margin:12px auto 0;font-size:13px'},'Atau impor file CSV lewat tombol Data.')));
      return;
    }
    if(!allLoaded()){root.append(h('div',{class:'empty'},'Memuat data…'));return;}

    var T=data.tugas, K=data.kontrak, P=data.peralatan, today=todayISO();
    var kst=K.map(function(k){return {k:k,s:kState(k)};});
    var urgent=kst.filter(function(x){return x.s.key==='expired'||x.s.key==='soon';});
    var expired=kst.filter(function(x){return x.s.key==='expired';}).length;
    var open=T.filter(isOpen), notStarted=open.filter(function(t){return t.status==='Baru';}).length;
    var late=open.filter(function(t){return t.target&&t.target<today;}).length;
    var noTarget=open.filter(function(t){return !t.target;}).length;
    var ks=kondisiStats(P);

    function stat(label,val,tone,hint,fn){return h('button',{class:'stat',type:'button',onclick:fn},h('span',{class:'lab'},label),h('span',{class:'big '+tone},String(val)),h('span',{class:'hint'},hint));}
    root.append(h('div',{class:'stats'},
      stat('Kontrak perlu diajukan',urgent.length,urgent.length?'bad':'ok',expired+' sudah berakhir, '+(urgent.length-expired)+' segera berakhir',function(){S.f.kontrak={q:'',kel:'',state:'urgent'};go('kontrak');}),
      stat('Tugas terbuka',open.length,'',notStarted+' belum dimulai',function(){S.f.tugas={q:'',kel:'',status:'',open:true};go('tugas');}),
      stat('Peralatan bermasalah',ks.bad,ks.bad?'bad':'ok',ks.warn+' unit perlu perhatian',function(){S.f.peralatan={q:'',kel:'',kondisi:'urgent'};go('peralatan');}),
      stat('Tugas lewat target',late,late?'warn':'ok',noTarget+' tugas belum diberi target',function(){S.f.tugas={q:'',kel:'',status:'late',open:true};go('tugas');})
    ));

    /* Kontrak */
    var kontrakList=sortBy(kst.filter(function(x){return x.s.ord<=2;}),function(x){return [x.s.ord,x.s.days==null?0:x.s.days];});
    var kpanel=h('section',{class:'panel pk'},
      h('header',null,h('h2',null,'Kontrak service: perlu tindakan'),h('button',{class:'more',type:'button',onclick:function(){S.f.kontrak={q:'',kel:'',state:''};go('kontrak');}},'Semua kontrak')));
    if(!kontrakList.length) kpanel.append(h('div',{class:'empty'},'Tidak ada kontrak yang perlu tindakan.'));
    kontrakList.slice(0,9).forEach(function(x){
      kpanel.append(h('button',{class:'li',type:'button',onclick:function(){openEditor('kontrak',x.k);}},
        h('span',null,h('span',{class:'t1'},x.k.lingkup),h('br'),h('span',{class:'t2'},[x.k.vendor||'Vendor belum diisi',x.k.berakhir?' · berakhir '+fmtDate(x.k.berakhir):''].join(''))),
        chipFor(x.s)));
    });
    var rest=kst.filter(function(x){return x.s.ord===3||x.s.ord===4;}).length;
    if(rest) kpanel.append(h('div',{class:'t2',style:'padding:8px 14px;border-top:1px solid var(--line)'},rest+' kontrak lain belum ada atau datanya belum lengkap.'));

    /* Matriks */
    var mp=h('section',{class:'panel pm'},h('header',null,h('h2',null,'Peralatan per kelompok')),
      h('div',{class:'legend'},[['seg-bad','Bermasalah'],['seg-warn','Perlu perhatian'],['seg-ok','Baik'],['','Belum dicek']].map(function(l){return h('span',null,h('i',{class:l[0],style:l[0]?null:'background:var(--line)'}),l[1]);})),
      h('div',{class:'mrow mhead'},h('span',null,'Kelompok'),h('span',null,'Kondisi unit'),h('span',null,'Tugas'),h('span',null,'Kontrak')));
    KEL.forEach(function(kel){
      var ps=P.filter(function(p){return p.kelompok===kel;}), st=kondisiStats(ps);
      var tOpen=T.filter(function(t){return t.kelompok===kel&&isOpen(t);}).length;
      var ks2=kst.filter(function(x){return x.k.kelompok===kel;}).sort(function(a,b){return a.s.ord-b.s.ord;});
      var worst=ks2[0];
      var parts=[];
      if(st.bad) parts.push(st.bad+' bermasalah'); if(st.warn) parts.push(st.warn+' perlu perhatian'); if(st.ok) parts.push(st.ok+' baik'); if(st.na) parts.push(st.na+' belum dicek');
      function pc(n){return st.total?(n/st.total*100)+'%':'0%';}
      mp.append(h('button',{class:'mrow',type:'button',onclick:function(){S.f.peralatan={q:'',kel:kel,kondisi:''};go('peralatan');}},
        h('span',{class:'nm'},kel),
        h('span',{class:'mb'},h('div',{class:'bar'},h('span',{class:'seg-bad',style:'width:'+pc(st.bad)}),h('span',{class:'seg-warn',style:'width:'+pc(st.warn)}),h('span',{class:'seg-ok',style:'width:'+pc(st.ok)})),
          h('div',{class:'tx'},st.total?st.total+' unit: '+parts.join(', '):'Belum ada peralatan')),
        h('span',{class:'mt num'},tOpen+' terbuka'),
        h('span',{class:'mk'},worst?chipFor(worst.s):h('span',{class:'muted'},'Tanpa kontrak'))));
    });

    /* Pipeline tugas */
    var stages=ST_T.filter(function(s){return s!=='Selesai';}), counts={}, max=1;
    stages.forEach(function(s){counts[s]=open.filter(function(t){return t.status===s;}).length;max=Math.max(max,counts[s]);});
    var pp=h('section',{class:'panel pp'},h('header',null,h('h2',null,'Tugas terbuka per tahap'),h('button',{class:'more',type:'button',onclick:function(){S.f.tugas={q:'',kel:'',status:'',open:true};go('tugas');}},'Semua tugas')));
    stages.forEach(function(s){
      pp.append(h('button',{class:'pl',type:'button',onclick:function(){S.f.tugas={q:'',kel:'',status:s,open:true};go('tugas');}},
        h('span',null,s),h('span',{class:'track'},h('span',{class:'fill',style:'display:block;width:'+(counts[s]/max*100)+'%'})),h('span',{class:'v'},String(counts[s]))));
    });
    pp.append(h('div',{class:'t2',style:'padding:8px 14px;border-top:1px solid var(--line)'},T.length-open.length+' tugas selesai.'));

    /* Peralatan perlu perhatian */
    var att=sortBy(P.filter(function(p){return p.kondisi==='Bermasalah'||p.kondisi==='Perlu Perhatian';}),function(p){return [p.kondisi==='Bermasalah'?0:1,p.kelompok,p.nama];});
    var ap=h('section',{class:'panel pa'},h('header',null,h('h2',null,'Peralatan yang perlu perhatian'),att.length>8?h('button',{class:'more',type:'button',onclick:function(){S.f.peralatan={q:'',kel:'',kondisi:'urgent'};go('peralatan');}},'Lihat semua ('+att.length+')'):null));
    if(!att.length) ap.append(h('div',{class:'empty'},'Tidak ada peralatan yang ditandai bermasalah.'));
    att.slice(0,8).forEach(function(p){
      ap.append(h('button',{class:'li',type:'button',onclick:function(){openEditor('peralatan',p);}},
        h('span',null,h('span',{class:'t1'},p.nama),h('br'),h('span',{class:'t2 clamp'},p.kelompok+(p.kendala?' · '+p.kendala:''))),
        h('span',{class:'chip '+(p.kondisi==='Bermasalah'?'bad':'warn')},p.kondisi)));
    });

    root.append(h('div',{class:'dgrid'},h('div',{class:'col'},mp,ap),h('div',{class:'col'},kpanel,pp)));
  }};
}

/* ========== Tampilan: Tugas ========== */
function viewTugas(main){
  var f=S.f.tugas, root=h('div'), list=h('div'), note=h('p',{class:'count-note'});
  var q=h('input',{class:'fld',id:'tg_q',type:'search',placeholder:'Cari tugas, PIC, nomor PR',value:f.q,oninput:function(){f.q=q.value;paint();}});
  var kel=h('select',{class:'fld',id:'tg_kel','aria-label':'Kelompok',onchange:function(){f.kel=kel.value;paint();}},h('option',{value:''},'Semua kelompok'),KEL.map(function(x){return h('option',{value:x},x);}));
  var st=h('select',{class:'fld',id:'tg_st','aria-label':'Status',onchange:function(){f.status=st.value;paint();}},h('option',{value:''},'Semua status'),h('option',{value:'late'},'Lewat target'),ST_T.map(function(x){return h('option',{value:x},x);}));
  var op=h('input',{type:'checkbox',id:'tg_open',onchange:function(){f.open=op.checked;paint();}});
  kel.value=f.kel;st.value=f.status;op.checked=f.open;
  root.append(pageTop('Tugas','Daftar pekerjaan dan tindak lanjut',[dataBtn(),addBtn('tugas',function(){return {kelompok:f.kel||'Lainnya'};})]),
    h('div',{class:'tools'},h('div',{class:'grow'},q),kel,st,h('label',{class:'chk'},op,'Hanya yang terbuka')),note,list);
  main.append(root);
  function paint(){
    var today=todayISO(), qq=lc(f.q);
    var rows=data.tugas.filter(function(t){
      if(f.open&&!isOpen(t)) return false;
      if(f.kel&&t.kelompok!==f.kel) return false;
      if(f.status==='late'){if(!(isOpen(t)&&t.target&&t.target<today)) return false;}
      else if(f.status&&t.status!==f.status) return false;
      if(qq&&lc([t.judul,t.pic,t.no_pr,t.update,t.kelompok].join(' ')).indexOf(qq)<0) return false;
      return true;});
    rows=sortBy(rows,function(t){return [t.status==='Selesai'?1:0,PRIO.indexOf(t.prioritas||'')===0?9:PRIO.indexOf(t.prioritas),KEL.indexOf(t.kelompok),t.id];});
    note.textContent=rows.length+' dari '+data.tugas.length+' tugas';
    list.replaceChildren(); list.className='list';
    if(!rows.length){list.append(h('div',{class:'empty'},h('b',null,'Tidak ada tugas'),'Ubah filter atau tambah tugas baru.'));return;}
    list.append(h('div',{class:'row head r-t'},h('span',{class:'a-m'},'Tugas'),h('span',{class:'a-k'},'Kelompok'),h('span',{class:'a-p'},'PIC'),h('span',{class:'a-s'},'Status')));
    rows.forEach(function(t){
      var tone=t.status==='Selesai'?'ok':(t.status==='Baru'?'':(t.status==='PO'||t.status==='CS'||t.status==='PR'?'accent':'info'));
      var late=isOpen(t)&&t.target&&t.target<today;
      list.append(h('button',{class:'row r-t',type:'button',onclick:function(){openEditor('tugas',t);}},
        h('span',{class:'cell a-m'},h('span',{class:'t1'},t.judul),t.update?h('div',{class:'t2 clamp'},t.update):null,
          (t.no_pr||t.target||t.prioritas)?h('div',{class:'t2'},[t.prioritas?'Prioritas '+t.prioritas:'',t.no_pr?'PR/PO '+t.no_pr:'',t.target?'Target '+fmtDate(t.target):''].filter(Boolean).join(' · ')):null),
        h('span',{class:'cell a-k'},h('span',{class:'chip'},t.kelompok)),
        h('span',{class:'cell a-p t2'},t.pic||'-'),
        h('span',{class:'cell a-s'},h('span',{class:'chip '+(late?'bad':tone)},late?'Lewat target':t.status))));
    });
  }
  return {update:paint};
}

/* ========== Tampilan: Kontrak ========== */
function viewKontrak(main){
  var f=S.f.kontrak, root=h('div'), list=h('div'), note=h('p',{class:'count-note'});
  var q=h('input',{class:'fld',id:'kn_q',type:'search',placeholder:'Cari lingkup atau vendor',value:f.q,oninput:function(){f.q=q.value;paint();}});
  var kel=h('select',{class:'fld',id:'kn_kel','aria-label':'Kelompok',onchange:function(){f.kel=kel.value;paint();}},h('option',{value:''},'Semua kelompok'),KEL.map(function(x){return h('option',{value:x},x);}));
  var stt=h('select',{class:'fld',id:'kn_st','aria-label':'Keadaan',onchange:function(){f.state=stt.value;paint();}},
    [['','Semua keadaan'],['urgent','Perlu diajukan (berakhir atau segera)'],['proses','Dalam proses'],['none','Belum ada kontrak'],['data','Perlu data'],['ok','Aktif aman']].map(function(o){return h('option',{value:o[0]},o[1]);}));
  var lead=h('select',{class:'fld',id:'kn_lead','aria-label':'Batas peringatan',onchange:function(){S.lead=parseInt(lead.value,10);store('lead',String(S.lead));paint();renderNav();}},
    [30,60,90,120,180].map(function(n){return h('option',{value:n},'Peringatan '+n+' hari');}));
  kel.value=f.kel;stt.value=f.state;lead.value=String(S.lead);
  root.append(pageTop('Kontrak service','Pantau masa berlaku dan kapan perlu mengajukan kontrak baru',[dataBtn(),addBtn('kontrak',function(){return {kelompok:f.kel||'Lainnya'};})]),
    h('div',{class:'tools'},h('div',{class:'grow'},q),kel,stt,lead),note,list);
  main.append(root);
  function paint(){
    var qq=lc(f.q);
    var rows=data.kontrak.map(function(k){return {k:k,s:kState(k)};}).filter(function(x){
      if(f.kel&&x.k.kelompok!==f.kel) return false;
      if(f.state==='urgent'){if(x.s.key!=='expired'&&x.s.key!=='soon') return false;}
      else if(f.state&&x.s.key!==f.state) return false;
      if(qq&&lc([x.k.lingkup,x.k.vendor,x.k.kelompok,x.k.catatan].join(' ')).indexOf(qq)<0) return false;
      return true;});
    rows=sortBy(rows,function(x){return [x.s.ord,x.s.days==null?99999:x.s.days,x.k.lingkup];});
    note.textContent=rows.length+' dari '+data.kontrak.length+' kontrak';
    list.replaceChildren(); list.className='list';
    if(!rows.length){list.append(h('div',{class:'empty'},h('b',null,'Tidak ada kontrak'),'Ubah filter atau tambah kontrak.'));return;}
    list.append(h('div',{class:'row head r-k'},h('span',{class:'a-m'},'Lingkup dan vendor'),h('span',{class:'a-g'},'Kelompok'),h('span',{class:'a-d'},'Periode'),h('span',{class:'a-n cell r'},'Nilai'),h('span',{class:'a-s'},'Keadaan')));
    rows.forEach(function(x){
      var k=x.k;
      list.append(h('button',{class:'row r-k',type:'button',onclick:function(){openEditor('kontrak',k);}},
        h('span',{class:'cell a-m'},h('span',{class:'t1'},k.lingkup),h('div',{class:'t2'},k.vendor||'Vendor belum diisi'),k.catatan?h('div',{class:'t2 clamp'},k.catatan):null),
        h('span',{class:'cell a-g'},h('span',{class:'chip'},k.kelompok)),
        h('span',{class:'cell a-d t2'},k.mulai||k.berakhir?(fmtDate(k.mulai)||'?')+' sampai '+(fmtDate(k.berakhir)||'?'):'Tanggal belum diisi'),
        h('span',{class:'cell a-n r num t2'},k.nilai!=null&&k.nilai!==''?rupiah(k.nilai):''),
        h('span',{class:'cell a-s'},h('span',{class:'chip '+x.s.tone},x.s.label))));
    });
  }
  return {update:paint};
}

/* ========== Tampilan: Peralatan ========== */
function viewPeralatan(main){
  var f=S.f.peralatan, root=h('div'), list=h('div'), note=h('p',{class:'count-note'});
  var q=h('input',{class:'fld',id:'pr_q',type:'search',placeholder:'Cari nama, lokasi, no aset, kendala',value:f.q,oninput:function(){f.q=q.value;paint();}});
  var kel=h('select',{class:'fld',id:'pr_kel','aria-label':'Kelompok',onchange:function(){f.kel=kel.value;paint();}},h('option',{value:''},'Semua kelompok'),KEL.map(function(x){return h('option',{value:x},x);}));
  var kd=h('select',{class:'fld',id:'pr_kd','aria-label':'Kondisi',onchange:function(){f.kondisi=kd.value;paint();}},h('option',{value:''},'Semua kondisi'),h('option',{value:'urgent'},'Bermasalah dan perlu perhatian'),KOND.map(function(x){return h('option',{value:x},x);}));
  kel.value=f.kel;kd.value=f.kondisi;
  root.append(pageTop('Peralatan','Kondisi AC, kompresor, boiler, robot gantry, forklift, lift dan lainnya',[dataBtn(),addBtn('peralatan',function(){return {kelompok:f.kel||'AC'};})]),
    h('div',{class:'tools'},h('div',{class:'grow'},q),kel,kd),note,list);
  main.append(root);
  function paint(){
    var qq=lc(f.q);
    var rows=data.peralatan.filter(function(p){
      if(f.kel&&p.kelompok!==f.kel) return false;
      if(f.kondisi==='urgent'){if(p.kondisi!=='Bermasalah'&&p.kondisi!=='Perlu Perhatian') return false;}
      else if(f.kondisi&&p.kondisi!==f.kondisi) return false;
      if(qq&&lc([p.nama,p.lokasi,p.spesifikasi,p.no_aset,p.kendala,p.tindak_lanjut,p.no_pr].join(' ')).indexOf(qq)<0) return false;
      return true;});
    rows=sortBy(rows,function(p){return [KEL.indexOf(p.kelompok),p.lokasi||'',p.id];});
    var u=rows.reduce(function(n,p){return n+units(p);},0);
    note.textContent=rows.length+' catatan, '+u+' unit';
    list.replaceChildren(); list.className='list';
    if(!rows.length){list.append(h('div',{class:'empty'},h('b',null,'Tidak ada peralatan'),'Ubah filter atau tambah peralatan.'));return;}
    list.append(h('div',{class:'row head r-p'},h('span',{class:'a-m'},'Peralatan'),h('span',{class:'a-j cell r'},'Unit'),h('span',{class:'a-s'},'Kondisi'),h('span',{class:'a-d'},'Dicek')));
    var cur=null;
    rows.forEach(function(p){
      if(p.kelompok!==cur){cur=p.kelompok;var n=rows.filter(function(r){return r.kelompok===cur;}).length;list.append(h('div',{class:'grp'},h('span',null,cur),h('span',{class:'num'},n+' catatan')));}
      var tone=p.kondisi==='Bermasalah'?'bad':p.kondisi==='Perlu Perhatian'?'warn':p.kondisi==='Baik'?'ok':'';
      var sub=[p.lokasi,p.spesifikasi,p.no_aset?'Aset '+p.no_aset:'',p.tahun?'Thn '+p.tahun:''].filter(Boolean).join(' · ');
      list.append(h('button',{class:'row r-p',type:'button',onclick:function(){openEditor('peralatan',p);}},
        h('span',{class:'cell a-m'},h('span',{class:'t1'},p.nama),sub?h('div',{class:'t2'},sub):null,p.kendala?h('div',{class:'t2 clamp',style:'color:var(--fg-2)'},'Kendala: '+p.kendala):null),
        h('span',{class:'cell a-j r num'},'×'+units(p)),
        h('span',{class:'cell a-s'},h('span',{class:'chip '+tone},p.kondisi)),
        h('span',{class:'cell a-d t2'},p.tgl_cek?fmtDate(p.tgl_cek):'Belum pernah')));
    });
  }
  return {update:paint};
}

/* ========== Tampilan: Tim ========== */
function viewTim(main){
  var f=S.f.tim, root=h('div'), list=h('div'), note=h('p',{class:'count-note'});
  var q=h('input',{class:'fld',id:'tm_q',type:'search',placeholder:'Cari nama, NIK, bidang',value:f.q,oninput:function(){f.q=q.value;paint();}});
  var dv=h('select',{class:'fld',id:'tm_dv','aria-label':'Divisi',onchange:function(){f.div=dv.value;paint();}},h('option',{value:''},'Semua divisi'),DIV.map(function(x){return h('option',{value:x},x);}));
  dv.value=f.div;
  root.append(pageTop('Tim','Daftar anggota tim. Tidak terhubung ke data lain.',[dataBtn(),addBtn('tim',function(){return {divisi:f.div||'Utility'};})]),
    h('div',{class:'tools'},h('div',{class:'grow'},q),dv),note,list);
  main.append(root);
  function paint(){
    var qq=lc(f.q);
    var rows=data.tim.filter(function(m){
      if(f.div&&m.divisi!==f.div) return false;
      if(qq&&lc([m.nama,m.nik,m.bidang,m.area].join(' ')).indexOf(qq)<0) return false;
      return true;});
    rows=sortBy(rows,function(m){return [DIV.indexOf(m.divisi),lc(m.nama)];});
    note.textContent=rows.length+' orang';
    list.replaceChildren(); list.className='list';
    if(!rows.length){list.append(h('div',{class:'empty'},h('b',null,'Belum ada anggota'),'Tambah anggota tim.'));return;}
    list.append(h('div',{class:'row head r-m'},h('span',{class:'a-m'},'Nama'),h('span',{class:'a-n'},'NIK'),h('span',{class:'a-a'},'Area tugas')));
    var cur=null;
    rows.forEach(function(m){
      if(m.divisi!==cur){cur=m.divisi;list.append(h('div',{class:'grp'},h('span',null,cur||'Tanpa divisi'),h('span',{class:'num'},rows.filter(function(r){return r.divisi===cur;}).length+' orang')));}
      list.append(h('button',{class:'row r-m',type:'button',onclick:function(){openEditor('tim',m);}},
        h('span',{class:'cell a-m'},h('span',{class:'t1'},m.nama),m.bidang?h('div',{class:'t2'},m.bidang):null),
        h('span',{class:'cell a-n mono t2'},m.nik||'-'),
        h('span',{class:'cell a-a t2'},m.area||'')));
    });
  }
  return {update:paint};
}
var VIEWS={ringkasan:viewRingkasan,tugas:viewTugas,kontrak:viewKontrak,peralatan:viewPeralatan,tim:viewTim};

/* ========== Dialog ========== */
var layer=document.getElementById('layer'), lastFocus=null;
function closeDialog(){layer.replaceChildren();document.removeEventListener('keydown',onEsc);if(lastFocus&&lastFocus.focus)try{lastFocus.focus();}catch(e){}}
function onEsc(e){if(e.key==='Escape')closeDialog();}
function openSheet(title,bodyEls,footerEls){
  lastFocus=document.activeElement;
  var sheet=h('div',{class:'sheet',role:'dialog','aria-modal':'true','aria-label':title},
    h('header',null,h('h2',null,title),h('button',{class:'x',type:'button','aria-label':'Tutup',onclick:closeDialog},'×')),
    h('div',{class:'body'},bodyEls),footerEls?h('footer',null,footerEls):null);
  var scrim=h('div',{class:'scrim',onmousedown:function(e){if(e.target===scrim)closeDialog();}},sheet);
  layer.replaceChildren(scrim); document.addEventListener('keydown',onEsc);
  var first=sheet.querySelector('input,textarea,select'); if(first&&window.innerWidth>=760) first.focus();
  return sheet;
}

function openEditor(coll,rec,preset){
  var sc=SCHEMA[coll], isNew=!rec, cur=rec?Object.assign({},rec):Object.assign({id:newId(sc.prefix)},preset||{});
  sc.fields.forEach(function(f){if(cur[f.k]==null)cur[f.k]=f.d!=null?f.d:'';});
  var inputs={}, body=[];
  sc.fields.forEach(function(f){
    var el;
    var id='f_'+coll+'_'+f.k;
    if(f.t==='sel') el=h('select',{class:'fld',id:id},f.o.map(function(o){return h('option',{value:o},o===''?'(kosong)':o);}));
    else if(f.t==='area') el=h('textarea',{class:'fld',id:id,rows:3});
    else el=h('input',{class:'fld',id:id,type:f.t==='date'?'date':f.t==='num'?'number':'text',inputmode:f.t==='num'?'numeric':null,list:f.list?'dl_'+f.list:null});
    el.value=cur[f.k]==null?'':cur[f.k];
    inputs[f.k]=el;
    body.push(h('label',{class:f.full?'full':null,for:id},f.l,el));
  });
  var pics=Array.from(new Set(data.tim.map(function(m){return m.nama;}).concat(['UTL','AC','WS','Agus','Marwan']))).filter(Boolean);
  body.push(h('datalist',{id:'dl_pic'},pics.map(function(p){return h('option',{value:p});})));
  var err=h('div',{class:'err',hidden:true});
  body.push(err);
  if(coll==='peralatan'){
    body.push(h('div',{class:'full'},h('button',{class:'btn sm',type:'button',onclick:function(){inputs.tgl_cek.value=todayISO();}},'Tandai dicek hari ini')));
  }
  if(coll==='tugas'){
    body.push(h('div',{class:'full'},h('button',{class:'btn sm',type:'button',onclick:function(){inputs.status.value='Selesai';}},'Tandai selesai')));
  }
  if(!isNew&&cur.diubah) body.push(h('div',{class:'note'},'Terakhir diubah '+new Date(cur.diubah).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})));
  var saveBtn=h('button',{class:'btn primary',type:'button'},'Simpan');
  var delBtn=null, armed=false, armT=null;
  if(!isNew){
    delBtn=h('button',{class:'btn danger',type:'button',onclick:function(){
      if(!armed){armed=true;delBtn.textContent='Ketuk lagi untuk menghapus';delBtn.classList.add('armed');armT=setTimeout(function(){armed=false;delBtn.textContent='Hapus';delBtn.classList.remove('armed');},4000);return;}
      clearTimeout(armT);delBtn.disabled=true;
      removeDoc(coll,cur.id).then(function(){closeDialog();toast('Dihapus');}).catch(function(e){delBtn.disabled=false;err.hidden=false;err.textContent=errText(e);});
    }},'Hapus');
  }
  saveBtn.addEventListener('click',function(){
    var obj=Object.assign({},cur);
    sc.fields.forEach(function(f){
      var v=inputs[f.k].value;
      if(f.t==='num'){v=v===''?null:Number(v); if(v!=null&&isNaN(v)) v=null;}
      else v=String(v).trim();
      obj[f.k]=v;
    });
    if(!String(obj[sc.req]||'').trim()){err.hidden=false;err.textContent='Kolom "'+sc.fields.filter(function(f){return f.k===sc.req;})[0].l+'" wajib diisi.';inputs[sc.req].focus();return;}
    if(coll==='peralatan'&&(obj.jumlah==null||obj.jumlah<1)) obj.jumlah=1;
    if(coll==='tugas'){ if(obj.status==='Selesai'){obj.selesai=obj.selesai||todayISO();} else obj.selesai=''; }
    obj.diubah=new Date().toISOString();
    saveBtn.disabled=true; saveBtn.textContent='Menyimpan…';
    saveDoc(coll,obj).then(function(){closeDialog();toast(isNew?'Ditambahkan':'Tersimpan');}).catch(function(e){saveBtn.disabled=false;saveBtn.textContent='Simpan';err.hidden=false;err.textContent=errText(e);});
  });
  openSheet((isNew?'Tambah ':'Ubah ')+sc.label.toLowerCase(),body,[h('div',{class:'grp2'},delBtn),h('div',{class:'grp2'},h('button',{class:'btn',type:'button',onclick:closeDialog},'Batal'),saveBtn)]);
}

/* ========== CSV ========== */
function csvEscape(v){v=v==null?'':String(v);return /[",\n\r;]|^\s|\s$/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function toCSV(coll,rows){
  var keys=['id'].concat(SCHEMA[coll].fields.map(function(f){return f.k;}));
  var out=[keys.join(',')];
  rows.forEach(function(r){out.push(keys.map(function(k){return csvEscape(r[k]);}).join(','));});
  return '﻿'+out.join('\r\n')+'\r\n';
}
function parseCSV(text){
  text=text.replace(/^﻿/,'');
  var first=text.split(/\r?\n/)[0]||'', delim=',', best=0;
  [',',';','\t'].forEach(function(d){var c=first.split(d).length;if(c>best){best=c;delim=d;}});
  var rows=[],row=[],cur='',q=false;
  for(var i=0;i<text.length;i++){
    var c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
    else if(c==='"') q=true;
    else if(c===delim){row.push(cur);cur='';}
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n') i++; row.push(cur);cur=''; if(row.length>1||row[0]!=='') rows.push(row); row=[]; }
    else cur+=c;
  }
  if(cur!==''||row.length){row.push(cur);if(row.length>1||row[0]!=='') rows.push(row);}
  return rows;
}
function norm(s){return lc(s).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');}
function matchEnum(v,opts){var n=norm(v);for(var i=0;i<opts.length;i++){if(norm(opts[i])===n) return opts[i];}return null;}
function fixDate(v){
  v=String(v||'').trim(); if(!v) return '';
  var m=v.match(/^(\d{4})-(\d{2})-(\d{2})$/), iso=null;
  if(m) iso=v; else { m=v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if(m) iso=m[3]+'-'+pad(+m[2])+'-'+pad(+m[1]); }
  if(!iso) return null;
  var d=new Date(iso+'T00:00:00'); return (isNaN(d)||d.toISOString().slice(0,10)!==iso&&d.getDate()!==+iso.slice(8))?null:iso;
}
function buildImport(coll,rows){
  var sc=SCHEMA[coll], head=rows[0].map(norm), idx={}, warns=[], ignored=[];
  var alias={}; sc.fields.forEach(function(f){alias[f.k]=f.k;alias[norm(f.l)]=f.k;}); alias.id='id'; alias.no_pr_po='no_pr'; alias.nomor_aset='no_aset';
  head.forEach(function(h2,i){ if(alias[h2]) idx[alias[h2]]=i; else if(h2) ignored.push(rows[0][i]); });
  var out=[], skipped=0, unknown=0;
  rows.slice(1).forEach(function(r,ri){
    var o={}; if(idx.id!=null) o.id=String(r[idx.id]||'').trim();
    sc.fields.forEach(function(f){
      var raw=idx[f.k]!=null?String(r[idx[f.k]]==null?'':r[idx[f.k]]).trim():'';
      var v=raw;
      if(f.t==='num'){var n=raw.replace(/[^\d\-,.]/g,''); if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(n)) n=n.replace(/\./g,'').replace(',','.'); else n=n.replace(',','.'); v=raw===''?null:Number(n); if(v!=null&&isNaN(v)) v=null; if(f.k==='jumlah'&&(v==null||v<1)) v=1;}
      else if(f.t==='date'){var d=fixDate(raw); if(d===null){warns.push('Baris '+(ri+2)+': tanggal "'+raw+'" diabaikan (pakai format 2026-12-31).');d='';} v=d;}
      else if(f.t==='sel'){ if(raw===''){v=f.d!=null?f.d:'';} else {var m=matchEnum(raw,f.o); if(m==null){unknown++;warns.push('Baris '+(ri+2)+': '+f.l+' "'+raw+'" tidak dikenal, diganti "'+(f.d||'(kosong)')+'".');v=f.d!=null?f.d:'';} else v=m;} }
      o[f.k]=v;
    });
    if(!String(o[sc.req]||'').trim()){skipped++;return;}
    out.push(o);
  });
  return {rows:out,warns:warns,ignored:ignored,skipped:skipped,hasId:idx.id!=null,missingReq:idx[sc.req]==null};
}
function detectColl(head){
  var hs=head.map(norm), best=null, bs=0;
  COLS.forEach(function(c){var s=SCHEMA[c].fields.filter(function(f){return hs.indexOf(f.k)>=0;}).length;if(hs.indexOf(SCHEMA[c].req)>=0&&s>bs){bs=s;best=c;}});
  return best;
}
function saveFile(name,text){
  if(!dl){return navigator.clipboard&&navigator.clipboard.writeText(text).then(function(){toast('Penyimpanan file tidak tersedia, CSV disalin ke clipboard');},function(){toast('Tidak bisa menyimpan file di tampilan ini');});}
  return dl.save({filename:name,data:text}).then(function(){toast('File disimpan');}).catch(function(e){
    if(e&&e.code==='declined') return; toast(e&&e.code==='host_unavailable'?'Aplikasi ini tidak bisa menyimpan file. Buka di browser.':'Gagal menyimpan file');});
}
function openDataDialog(){
  var body=[], status=h('div',{class:'prev',hidden:true}), importBtn=h('button',{class:'btn primary',type:'button',disabled:true},'Impor');
  body.push(h('div',{class:'note full',style:'font-size:13px'},(localMode?'Data tersimpan di browser ini saja. Ekspor CSV secara berkala sebagai cadangan. ':'')+'Ekspor menghasilkan file CSV (UTF-8) yang bisa dibuka di Excel. Gunakan file ekspor atau template sebagai dasar untuk impor.'));
  var tbl=h('div',{class:'dtable'});
  COLS.forEach(function(c){
    tbl.append(h('div',null,h('div',{class:'t1'},SCHEMA[c].label),h('div',{class:'t2'},data[c].length+' baris')),
      h('div',{class:'btns'},
        h('button',{class:'btn sm',type:'button',onclick:function(){saveFile(c+'-'+todayISO()+'.csv',toCSV(c,data[c]));}},'Ekspor CSV'),
        h('button',{class:'btn sm',type:'button',onclick:function(){saveFile('template-'+c+'.csv',toCSV(c,[]));}},'Template')));
  });
  body.push(tbl,h('div',{class:'sep'}));
  var file=h('input',{type:'file',id:'imp_file',accept:'.csv,text/csv,text/plain',class:'fld'});
  var collSel=h('select',{class:'fld',id:'imp_coll'},COLS.map(function(c){return h('option',{value:c},SCHEMA[c].label);}));
  var modeSel=h('select',{class:'fld',id:'imp_mode'},h('option',{value:'merge'},'Tambah dan perbarui (cocokkan kolom id)'),h('option',{value:'replace'},'Ganti semua data di tabel ini'));
  body.push(h('label',{class:'full',for:'imp_file'},'Impor dari file CSV',file),h('label',{for:'imp_coll'},'Tabel tujuan',collSel),h('label',{for:'imp_mode'},'Cara impor',modeSel),status);
  var parsed=null, armed=false;
  function preview(){
    if(!parsed){return;}
    var coll=collSel.value, res=buildImport(coll,parsed);
    var existing={}; data[coll].forEach(function(r){existing[r.id]=1;});
    var upd=res.rows.filter(function(r){return r.id&&existing[r.id];}).length, add=res.rows.length-upd;
    var lines=[];
    if(res.missingReq){lines.push('Kolom wajib "'+SCHEMA[coll].req+'" tidak ditemukan. Cek tabel tujuan atau gunakan template.');}
    lines.push(res.rows.length+' baris siap diimpor: '+add+' baru, '+upd+' memperbarui data yang ada.');
    if(modeSel.value==='replace'){var keep={};res.rows.forEach(function(r){if(r.id)keep[r.id]=1;});lines.push(data[coll].filter(function(r){return !keep[r.id];}).length+' baris lama yang tidak ada di file akan dihapus.');}
    if(res.skipped) lines.push(res.skipped+' baris dilewati karena kolom wajib kosong.');
    if(res.ignored.length) lines.push('Kolom diabaikan: '+res.ignored.join(', ')+'.');
    res.warns.slice(0,5).forEach(function(w){lines.push(w);}); if(res.warns.length>5) lines.push('…dan '+(res.warns.length-5)+' peringatan lain.');
    status.hidden=false; status.textContent=lines.join('\n');
    importBtn.disabled=!res.rows.length||res.missingReq; importBtn.textContent='Impor'; armed=false;
    importBtn._res=res;
  }
  file.addEventListener('change',function(){
    var f=file.files&&file.files[0]; if(!f) return;
    var rd=new FileReader();
    rd.onload=function(){ parsed=parseCSV(String(rd.result)); if(!parsed.length){status.hidden=false;status.textContent='File kosong.';return;}
      var d=detectColl(parsed[0]); if(d) collSel.value=d; preview(); };
    rd.onerror=function(){status.hidden=false;status.textContent='File tidak bisa dibaca.';};
    rd.readAsText(f,'utf-8');
  });
  collSel.addEventListener('change',preview); modeSel.addEventListener('change',preview);
  importBtn.addEventListener('click',function(){
    var coll=collSel.value, res=importBtn._res; if(!res) return;
    if(modeSel.value==='replace'&&!armed){armed=true;importBtn.textContent='Ketuk lagi: data lama akan dihapus';return;}
    importBtn.disabled=true; importBtn.textContent='Mengimpor…';
    var sc=SCHEMA[coll], keep={}, items=res.rows.map(function(r){var o=Object.assign({},r); if(!o.id) o.id=newId(sc.prefix); keep[o.id]=1; o.diubah=new Date().toISOString(); return o;});
    var dels=modeSel.value==='replace'?data[coll].filter(function(r){return !keep[r.id];}):[];
    var total=items.length+dels.length;
    pool(items,5,function(o){return saveDoc(coll,o);},function(n){importBtn.textContent='Mengimpor '+n+'/'+total;})
      .then(function(){return pool(dels,5,function(r){return removeDoc(coll,r.id);});})
      .then(function(){closeDialog();toast(items.length+' baris diimpor'+(dels.length?', '+dels.length+' dihapus':''));})
      .catch(function(e){status.hidden=false;status.textContent=errText(e);importBtn.disabled=false;importBtn.textContent='Impor';});
  });
  openSheet('Data: ekspor dan impor',body,[h('div'),h('div',{class:'grp2'},h('button',{class:'btn',type:'button',onclick:closeDialog},'Tutup'),importBtn)]);
}

/* ========== Muat data awal ========== */
function loadSeed(){
  var bar=h('div',{class:'prev'},'Mengambil data awal…');
  var sheet=openSheet('Memuat data awal',[bar]);
  fetch('seed.json').then(function(r){if(!r.ok) throw new Error('seed');return r.json();}).then(function(seed){
    var items=[]; COLS.forEach(function(c){(seed[c]||[]).forEach(function(o){items.push([c,Object.assign({},o,{diubah:new Date().toISOString()})]);});});
    bar.textContent='Menyimpan 0/'+items.length+'…';
    return pool(items,5,function(it){return saveDoc(it[0],it[1]);},function(n){bar.textContent='Menyimpan '+n+'/'+items.length+'…';}).then(function(){closeDialog();toast(items.length+' baris dimuat');});
  }).catch(function(e){bar.textContent=e&&e.message==='seed'?'File data awal tidak ditemukan.':errText(e);});
}


/* ========== Penyimpanan lokal (dipakai bila dijalankan di luar claude.ai) ========== */
function localDb(){
  var KEY='mt_localdb', subs={};
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}}
  function save(o){localStorage.setItem(KEY,JSON.stringify(o));}
  function snap(c){var all=load()[c]||{};return {docs:Object.keys(all).map(function(id){return {id:id,exists:true,data:function(){return all[id];}};}),metadata:{fromCache:false}};}
  function notify(c){(subs[c]||[]).forEach(function(f){f();});}
  return {
    collection:function(c){return {onSnapshot:function(cb){var f=function(){cb(snap(c));};(subs[c]=subs[c]||[]).push(f);setTimeout(f,0);return function(){};}};},
    doc:function(p){var a=p.split('/');return {
      set:function(o){try{var s=load();(s[a[0]]=s[a[0]]||{})[a[1]]=JSON.parse(JSON.stringify(o));save(s);}catch(e){return Promise.reject({code:'quota_exceeded',message:String(e)});}notify(a[0]);return Promise.resolve();},
      delete:function(){var s=load();if(s[a[0]]) delete s[a[0]][a[1]];save(s);notify(a[0]);return Promise.resolve();}};}
  };
}
function localDownloads(){
  return {save:function(x){
    var blob=new Blob([x.data],{type:'text/csv;charset=utf-8'}), url=URL.createObjectURL(blob);
    var a=document.createElement('a'); a.href=url; a.download=x.filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},2000); return Promise.resolve({status:'saved'});}};
}
var localMode=false;

/* ========== Mulai ========== */
function start(){
  var hash=(location.hash||'').replace('#',''); if(VIEWS[hash]) S.tab=hash;
  window.addEventListener('hashchange',function(){var x=(location.hash||'').replace('#','');if(VIEWS[x]&&x!==S.tab){S.tab=x;render(true);}});
  render(true);
  var c=window.claude;
  function useLocal(){localMode=true;db=localDb();dl=localDownloads();subscribe();}
  if(!c||!c.use){useLocal();return;}
  c.use('db').then(function(d){
    if(!d){useLocal();return;}
    db=d; subscribe();
  }).catch(useLocal);
  c.use('downloads').then(function(d){if(d)dl=d;}).catch(function(){});
}
start();
})();
