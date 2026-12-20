(()=>{
/* Keeps the original prototype's actions and data; decorates its rendered screens. */
const logoSource=document.querySelector('.lgs').src;
const loginHero=document.querySelector('.lhero');
loginHero.insertAdjacentHTML('afterbegin','<div class="login-brand"><span class="brand-symbol">🎓</span>Smart School<span style="font-size:9px;font-weight:500;letter-spacing:1px;margin-left:6px;opacity:.5">LEARNING SPACE</span></div><p class="login-eyebrow">Ruang untuk bertumbuh</p><h1 class="login-title">Langkah kecil hari ini.<br><em>Masa depan yang besar.</em></h1>');
loginHero.querySelector('.lgs').style.display='none';
loginHero.insertAdjacentHTML('beforeend','<div class="login-features"><span><i class="check-icon">✓</i>Semua aktivitas sekolah, dalam satu tempat</span><span><i class="check-icon">✓</i>Belajar lebih terarah, setiap hari</span><span><i class="check-icon">✓</i>Terhubung dengan guru dan teman</span></div><div class="login-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="login-bottom">SMART SCHOOL · BELAJAR, TERHUBUNG, BERTUMBUH</div>');
const loginBody=document.querySelector('.lbody');
loginBody.insertAdjacentHTML('afterbegin','<div class="login-kicker">Selamat datang di Smart School</div>');
document.querySelector('#lt').textContent='Senang bertemu lagi 👋';
document.querySelector('#lsub').textContent='Pilih peran Anda untuk masuk ke ruang belajar.';
document.querySelector('#roles').insertAdjacentHTML('beforebegin','<label class="field-label">Masuk sebagai</label>');
document.querySelector('#em').closest('.fld').insertAdjacentHTML('beforebegin','<label class="field-label" for="em">NIS / NIP / email</label>');
document.querySelector('#pw').closest('.fld').insertAdjacentHTML('beforebegin','<label class="field-label" for="pw">Kata sandi</label>');
document.querySelector('#go').textContent='Masuk ke Smart School  →';
const note=loginBody.querySelector('.note');note.className='demo-note';note.style.textAlign='left';note.innerHTML='<b>ⓘ Anda sedang mencoba versi demo</b>Akun contoh terisi otomatis. Data dan perubahan hanya berlaku selama halaman ini terbuka, bukan data sekolah sungguhan.';
loginBody.insertAdjacentHTML('beforeend','<div class="login-footer">Siswa · Guru · Admin &nbsp; / &nbsp; Satu ruang, banyak kemungkinan.</div>');
const sidebar=document.createElement('aside');sidebar.className='sidebar';sidebar.setAttribute('aria-label','Menu sekolah');document.querySelector('#main').prepend(sidebar);
const top=document.querySelector('#top');top.insertAdjacentHTML('afterbegin','<span class="top-title">Ruang belajar Anda</span>');
top.querySelector('#tr').insertAdjacentHTML('afterend','<span class="top-date">'+new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</span>');
function calendarMarkup(){const now=new Date(),first=new Date(now.getFullYear(),now.getMonth(),1).getDay(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();return '<div class="right-card"><h3>Kalender akademik</h3><div class="calendar-title"><span>'+now.toLocaleDateString('id-ID',{month:'long',year:'numeric'})+'</span><span>▦</span></div><div class="calendar-grid">'+['M','S','S','R','K','J','S'].map(d=>'<span>'+d+'</span>').join('')+'<span></span>'.repeat(first)+Array.from({length:days},(_,i)=>'<b class="'+(i+1===now.getDate()?'today':'')+'">'+(i+1)+'</b>').join('')+'</div><div class="calendar-legend">● &nbsp; Hari ini &nbsp; · &nbsp; Kalender bulan berjalan</div></div>'}
function decorateSchool(){if(!D.me)return;
const nav=NAV[D.role],active=D.v;
sidebar.innerHTML='<div class="sidebar-brand"><img src="'+logoSource+'" alt="Logo Smart School">Smart School</div><div class="sidebar-label">MENU UTAMA</div>'+nav.filter(n=>n[0]!=='menu').map(n=>'<button data-a="go" data-v="'+E(n[0])+'" class="'+(active===n[0]?'active':'')+'"'+(active===n[0]?' aria-current="page"':'')+'><span class="nav-icon">'+n[1]+'</span>'+n[2]+'</button>').join('')+'<div class="sidebar-label">RUANG SEKOLAH</div>'+MENUS[D.role].map(n=>'<button data-a="go" data-v="'+E(n[0])+'" class="'+(active===n[0]?'active':'')+'"'+(active===n[0]?' aria-current="page"':'')+'><span class="nav-icon">'+n[1]+'</span>'+E(n[2].replace('AI Smart Tutor','Tutor belajar'))+'</button>').join('')+'<div class="sidebar-bottom"><div class="sidebar-profile"><span class="profile-initial">'+E(D.me.n.slice(0,1))+'</span><div><b>'+E(D.me.n)+'</b><small>'+E(D.role)+' · Akun demo</small></div></div><button data-a="go" data-v="profil"><span class="nav-icon">⚙</span>Pengaturan profil</button><button data-a="out"><span class="nav-icon">↪</span>Keluar</button></div>';
const app=document.querySelector('#app');
if(D.me.tmp){sidebar.style.visibility='hidden';return}sidebar.style.visibility='';
const home=HOME[D.role]===D.v;
if(home){app.insertAdjacentHTML('afterbegin','<div class="page-intro"><div><h1>'+({Siswa:'Beranda',Guru:'Beranda Guru',Admin:'Beranda Admin'}[D.role])+'</h1><p>Semua yang Anda butuhkan untuk hari belajar yang lebih baik.</p></div><span class="semester-pill">▦ &nbsp; Semester Ganjil · 2026/2027</span></div>');
const h3s=[...app.querySelectorAll(':scope > h3')];const column=document.createElement('div');column.className='dashboard-content';
h3s.forEach(h=>{const section=document.createElement('section');section.className='dashboard-section';const head=document.createElement('div');head.className='section-heading';let next=h.nextSibling;head.append(h);section.append(head);while(next&&!(next.nodeType===1&&next.tagName==='H3')){const following=next.nextSibling;section.append(next);next=following}column.append(section)});
const columns=document.createElement('div');columns.className='dashboard-columns';columns.append(column);const aside=document.createElement('aside');aside.className='dashboard-aside';aside.innerHTML=calendarMarkup()+'<div class="right-card study-card"><div class="study-icon">✦</div><h3>Sedikit lebih baik, setiap hari.</h3><p>Luangkan waktu untuk mengulang materi. Langkah kecil yang konsisten membuat perbedaan besar.</p><button data-a="go" data-v="'+(D.role==='Siswa'?'tutor':'menu')+'">'+(D.role==='Siswa'?'Buka tutor belajar':'Jelajahi menu sekolah')+' &nbsp; ↗</button></div><div class="right-card support-card"><b>Ruang belajar yang terhubung</b>Butuh bantuan belajar? Hubungi guru Anda melalui menu Chat.</div>';columns.append(aside);app.append(columns)}
app.insertAdjacentHTML('beforeend','<div class="demo-banner"><i></i>Mode demo · Perubahan tidak tersimpan setelah halaman dimuat ulang.</div>');
}
const originalRender=render;render=function(){originalRender();decorateSchool()};

})();
