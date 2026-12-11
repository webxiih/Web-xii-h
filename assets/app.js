import { students, defaultSchedule } from './data.js?v=20261210-24';
import { firebaseConfig, firebaseReady } from './firebase-config.js';
let db=null;
if(firebaseReady){try{const {initializeApp}=await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js');const {getFirestore}=await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');const app=initializeApp(firebaseConfig);db=getFirestore(app);}catch(e){console.error(e)}}
const $=id=>document.getElementById(id);
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function getDocData(collection){if(db){try{const {collection:col,getDocs}=await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');const snap=await getDocs(col(db,collection));return snap.docs.map(d=>({id:d.id,...d.data()}))}catch(e){console.warn(e)}}return JSON.parse(localStorage.getItem('xiiH_'+collection)||'[]')}
async function getSingle(id,fallback){if(db){try{const {doc,getDoc}=await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');const request=getDoc(doc(db,'site',id));const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error('Firebase timeout')),5000));const s=await Promise.race([request,timeout]);if(s.exists())return s.data()}catch(e){console.warn('Menggunakan data cadangan untuk '+id+':',e)}}try{return JSON.parse(localStorage.getItem('xiiH_'+id)||'null')||fallback}catch(e){console.warn('Data lokal tidak valid untuk '+id,e);return fallback}}
function cardList(items,kind){if(!items.length)return '<div class="empty" style="grid-column:1/-1">Belum ada data yang dipublikasikan.</div>';return items.map(x=>`<article class="card item-card">${kind==='gallery'&&x.imageUrl?`<img src="${safe(x.imageUrl)}" alt="${safe(x.title)}" loading="lazy" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:13px;margin-bottom:12px">`:''}<span class="pill">${safe(kind==='tasks'?'TUGAS':kind==='announcements'?'INFO':kind==='agenda'?'AGENDA':'GALERI')}</span><h3 style="margin-top:10px">${safe(x.title||x.subject||'')}</h3><p>${safe(x.detail||'')}</p><div class="meta">${safe(x.deadline?'Tenggat: '+x.deadline:x.date||'')}</div></article>`).join('')}
function renderStudents(){const el=$('studentList');if(!el)return;const q=$('studentSearch');const draw=()=>{const filtered=students.filter(s=>(s.name+' '+s.number).toLowerCase().includes(q.value.toLowerCase()));el.innerHTML=filtered.map(s=>`<div class="student"><span class="student-num">${s.number}</span><b>${safe(s.name)}</b></div>`).join('')||'<div class="empty">Nama tidak ditemukan.</div>';$('studentCount').textContent=`Menampilkan ${filtered.length} dari ${students.length} siswa.`};q.addEventListener('input',draw);draw()}
async function renderSchedule(){const body=$('scheduleBody');if(!body)return;const data=await getSingle('schedule',defaultSchedule);const days=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];const today=days[new Date().getDay()];$('todayCard').innerHTML=`<div><span>HARI INI</span><br><strong>${today}</strong></div><span>${(data[today]||[]).length?`${data[today].length} sesi pelajaran`:'Tidak ada jadwal pelajaran'}</span>`;let rows=[];for(const [day,lessons] of Object.entries(data)){for(const lesson of lessons)rows.push(`<tr ${day===today?'style="background:#f0f4ff"':''}><td><b>${safe(day)}</b>${day===today?' <span class="pill">Hari ini</span>':''}</td><td>${safe(lesson[0])}</td><td>${safe(lesson[1])}</td><td>${safe(lesson[2])}</td></tr>`)}body.innerHTML=rows.join('')||'<tr><td colspan="4">Jadwal belum tersedia.</td></tr>';$('scheduleStatus').textContent=db?'Jadwal tersinkron dari database online.':'Mode pratinjau: jadwal dasar berasal dari paket website. Sinkronisasi online aktif setelah Firebase dikonfigurasi.'}
async function renderCollections(){const jobs=[['tasks','tasksList'],['announcements','announcementsList'],['agenda','agendaList'],['gallery','galleryList']].filter(([,id])=>$(id)).map(async([kind,id])=>{const data=await getDocData(kind);$(id).innerHTML=cardList(data,kind)});const st=$('structureContent');if(st)jobs.push((async()=>{const x=await getSingle('structure',{content:''});st.innerHTML=x.content?`<div style="white-space:pre-wrap">${safe(x.content)}</div>`:'<div class="empty">Data struktur belum diisi oleh admin.</div>'})());await Promise.all(jobs)}

async function applySiteSettings(){
  const s=await getSingle('settings',{});
  if(!s||!Object.keys(s).length)return;

  const root=document.documentElement;
  if(s.primaryColor&&/^#[0-9a-fA-F]{6}$/.test(s.primaryColor)){
    root.style.setProperty('--blue',s.primaryColor);
    root.style.setProperty('--blue2',s.primaryColor);
  }
  if(s.backgroundColor&&/^#[0-9a-fA-F]{6}$/.test(s.backgroundColor)){
    root.style.setProperty('--bg',s.backgroundColor);
  }
  if(s.textColor&&/^#[0-9a-fA-F]{6}$/.test(s.textColor)){
    root.style.setProperty('--ink',s.textColor);
  }
  if(s.fontFamily&&['DM Sans','Manrope','Arial','Georgia','Trebuchet MS'].includes(s.fontFamily)){
    document.body.style.fontFamily="'"+s.fontFamily+"',Arial,sans-serif";
  }

  const brand=document.querySelector('.brand b');
  if(brand&&s.siteName)brand.textContent=s.siteName;
  const school=document.querySelector('.brand small');
  if(school&&s.schoolName)school.textContent=s.schoolName;

  const hero=document.querySelector('.hero-panel');
  if(hero){
    const eyebrow=hero.querySelector('.eyebrow');
    const h=hero.querySelector('h1');
    const ps=hero.querySelectorAll('p');
    if(eyebrow&&s.heroEyebrow)eyebrow.textContent=s.heroEyebrow;
    if(h&&s.heroTitle)h.textContent=s.heroTitle;
    if(ps[1]&&s.heroDescription)ps[1].textContent=s.heroDescription;
    if(ps[0]&&(s.heroSubtitle||s.waliKelas)){
      ps[0].innerHTML=`${safe(s.heroSubtitle||'MAN 2 Hulu Sungai Utara · Wali kelas')} <b>${safe(s.waliKelas||'')}</b>`;
    }
  }

  const foot=document.querySelector('.footer-inner>div>b');
  if(foot&&s.siteName)foot.textContent=s.siteName;
  const footSchool=document.querySelector('.footer-inner>div>p');
  if(footSchool&&s.schoolName)footSchool.textContent=s.schoolName;
  const footText=document.querySelector('.footer-inner>span');
  if(footText&&s.footerText)footText.textContent=s.footerText;

  const head=document.querySelector('main .section-head h2');
  const desc=document.querySelector('main .section-head p');
  const pageKey=location.pathname.split('/').filter(Boolean).pop()||'home';
  if(head&&s.pageTitles&&s.pageTitles[pageKey])head.textContent=s.pageTitles[pageKey];
  if(desc&&s.pageDescriptions&&s.pageDescriptions[pageKey])desc.textContent=s.pageDescriptions[pageKey];

  if(s.navLabels){
    document.querySelectorAll('.nav-links .nav-link').forEach((a,i)=>{
      const key=['home','jadwal','anggota','struktur','tugas','pengumuman','agenda','galeri'][i];
      if(s.navLabels[key])a.textContent=s.navLabels[key];
    });
  }
}
applySiteSettings();$('menuToggle')?.addEventListener('click',()=>$('navLinks').classList.toggle('open'));$('year')&&($('year').textContent=new Date().getFullYear());renderStudents();renderSchedule();renderCollections();
