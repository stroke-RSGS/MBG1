/* R4 progression, graphics settings and in-game accessibility. Local only. */
(function(){
'use strict';
const games = {
 'mbg-simulator': ['MBG Simulator','Masak bahan, kemas porsi, lalu bagikan kepada pengunjung yang mengantre. Pilih menu sebelum memasak; tiap menu berbeda biaya bahan dan pendapatan.'],
 'kopdes-simulator': ['Kopdes Simulator','Layani beras, LPG, atau anggota sesuai kebutuhan. Restock saat persediaan menipis. Harga pasar berubah; upgrade untuk menambah kapasitas usaha.'],
 'nyelip-tol-jakarta': ['Nyelip Tol Jakarta','Tahan kiri/kanan, geser layar, atau gunakan A/D. Nitro memakai energi dan mengisi kembali saat dilepas. Hindari kendaraan dan kerucut.'],
 'sling-orbit': ['Sling Orbit','Tarik dari pesawat lalu lepas menuju orbit hijau. Titik biru menunjukkan prediksi lintasan. Bintang tambahan memberi skor; planet makin jauh saat sektor naik.'],
 'flow-lock': ['Flow Lock','Ketuk pipa untuk menghubungkan sumber biru ke tujuan hijau. Gunakan petunjuk jika buntu. Reset mengulang papan yang sama.'],
 'slipstream-dash': ['Slipstream Dash','Ketuk kiri/kanan atau geser layar. Lewati cincin emas untuk boost; ambil perisai biru untuk menahan satu benturan.']
};
const tasks=[
 ['meal','Bagikan 8 porsi MBG',8,180],
 ['sale','Layani 5 transaksi Kopdes',5,180],
 ['near','Lakukan 3 nyelip di Tol',3,160],
 ['planet','Capai 3 orbit',3,160],
 ['puzzle','Selesaikan 2 papan Flow',2,160],
 ['ring','Ambil 4 cincin Slipstream',4,160]
];
const badges=[
 ['meal','Pahlawan Dapur',25,400],['sale','Mitra Desa',25,400],['near','Gesit',15,350],
 ['planet','Penjelajah Orbit',15,350],['puzzle','Teknisi Pipa',10,350],['ring','Pilot Neon',20,350]
];
const skins = [
 {id:'classic',name:'Original',color:null,price:0},
 {id:'emerald',name:'Emerald',color:0x22c55e,price:250},
 {id:'solar',name:'Solar Gold',color:0xfbbf24,price:450},
 {id:'violet',name:'Cosmic Violet',color:0xa78bfa,price:650}
];
const profiles=['auto','low','medium','high','safe'];
const profileNames={auto:'Auto',low:'Low',medium:'Medium',high:'High',safe:'Darurat'};
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function week(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return localDay(d)}
function data(){
 const st=MBG.getState(), r=st.r4 || {};
 r.profile=profiles.includes(r.profile)?r.profile:'auto';r.life=r.life||{};r.saves=r.saves||{};r.owned=Array.isArray(r.owned)?r.owned:['classic'];r.skin=r.owned.includes(r.skin)?r.skin:'classic';r.awards=r.awards||{};
 if(!r.day || r.day.id!==localDay())r.day={id:localDay(),counts:{},claims:{}};
 if(!r.week || r.week.id!==week())r.week={id:week(),total:0,claimed:false};
 st.r4=r;return [st,r];
}
function mutate(fn){const [st,r]=data();const out=fn(r,st);MBG.saveState(st);return out;}
const r4 = {
 get:()=>data()[1],
 profile:()=>new URLSearchParams(location.search).get('safe')==='1'?'safe':data()[1].profile,
 setProfile:v=>mutate(r=>{if(profiles.includes(v))r.profile=v}),
 track:(id,n=1)=>{if(!tasks.some(t=>t[0]===id)||!Number.isFinite(n)||n<=0)return;mutate(r=>{r.life[id]=(r.life[id]||0)+n;r.day.counts[id]=(r.day.counts[id]||0)+n;r.week.total+=n;});},
 claim:(kind,id)=>mutate((r,st)=>{
  let pay=0;
  if(kind==='day'){const t=tasks.find(t=>t[0]===id);if(t&&!r.day.claims[id]&&(r.day.counts[id]||0)>=t[2]){r.day.claims[id]=true;pay=t[3]}}
  if(kind==='week'&&!r.week.claimed&&r.week.total>=50){r.week.claimed=true;pay=900}
  if(kind==='badge'){const t=badges.find(t=>t[0]===id);if(t&&!r.awards[id]&&(r.life[id]||0)>=t[2]){r.awards[id]=true;pay=t[3]}}
  if(pay){st.coins+=pay;st.totalEarned+=pay;}return pay;
 }),
 buySkin:id=>mutate((r,st)=>{const item=skins.find(x=>x.id===id);if(!item)return false;if(!r.owned.includes(id)){if(st.coins<item.price)return false;st.coins-=item.price;r.owned.push(id)}r.skin=id;return true;}),
 paint:(mat)=>{const skin=skins.find(x=>x.id===data()[1].skin);if(!skin||skin.color===null)return;if(mat.baseColor){mat.baseColor.setHex(skin.color).convertSRGBToLinear();mat._lastLevel=-1;}else mat.color.setHex(skin.color);},
 save:(id,value)=>mutate(r=>{r.saves[id]=value;}),
 load:id=>data()[1].saves[id]||null,
 paused:false, fps:0,
 game:()=>location.pathname.split('/').pop().replace(/-r4\.html$/,''),
 notice:(msg)=>{let el=document.getElementById('r4-toast');if(!el){el=document.createElement('div');el.id='r4-toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=msg;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2300);},
 toggleFullscreen:async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else r4.notice('Layar penuh tidak tersedia di browser ini.')}catch(e){r4.notice('Layar penuh tidak tersedia.');}},
 bindSave:(id,getter)=>{const save=()=>{const payload=getter();if(payload)r4.save(id,payload)};setInterval(save,3000);window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});return save;},
 profiles,profileNames,tasks,badges,skins,games
};
MBG.R4=r4;
const style=document.createElement('style');
style.textContent=`
#r4-menu,#r4-panel button,#r4-panel select,#r4-hub button,#r4-hub select{font:700 13px system-ui;color:#ecf4ff;background:#182940;border:1px solid #40536e;border-radius:10px;padding:10px 13px;cursor:pointer;min-height:38px}
#r4-menu{position:fixed;z-index:90;bottom:26px;left:50%;transform:translateX(-50%);font-size:12px;background:#0c1b2de8;box-shadow:0 5px 20px #0005}
#r4-menu.sim{bottom:112px}#r4-panel{position:fixed;inset:0;z-index:9990;background:#030916d9;display:grid;place-items:center;padding:18px;overflow:auto;color:#fff;font:14px/1.5 system-ui}
#r4-panel[hidden]{display:none}#r4-panel .inner{background:#112137;border:1px solid #52657e;border-radius:20px;width:min(420px,100%);padding:22px;box-shadow:0 20px 80px #0008}
#r4-panel h2{font-size:23px;margin:0 0 8px}#r4-panel p{color:#c3d1e4;margin:10px 0}#r4-panel .rr{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}#r4-panel label{display:flex;gap:12px;align-items:center;justify-content:space-between}
#r4-panel button.primary,#r4-hub button.primary{background:#166b62;border-color:#4dd3ad;color:white}#r4-hub button:disabled{opacity:.5;cursor:default}
#r4-toast{position:fixed;left:50%;bottom:155px;transform:translateX(-50%);z-index:9989;max-width:90%;text-align:center;background:#133c35;color:#ecfff3;border:1px solid #55caa0;border-radius:12px;padding:9px 14px;font:700 13px system-ui;opacity:0;pointer-events:none;transition:opacity .15s}#r4-toast.show{opacity:1}
@media(max-height:480px){#r4-menu.sim{bottom:90px}#r4-panel .inner{padding:12px 18px}#r4-panel p{margin:5px 0}}
`; document.head.appendChild(style);
function opts(value){return profiles.map(p=>'<option value="'+p+'"'+(value===p?' selected':'')+'>'+profileNames[p]+'</option>').join('')}
r4.mountGame=function(){
 const id=r4.game();if(!games[id]||document.getElementById('r4-menu'))return;
 const b=document.createElement('button');b.id='r4-menu';b.textContent='Ⅱ Menu';if(id.includes('simulator'))b.className='sim';document.body.appendChild(b);
 const panel=document.createElement('div');panel.id='r4-panel';panel.hidden=true;panel.innerHTML='<div class="inner" role="dialog" aria-modal="true" aria-label="Menu game"><h2>'+games[id][0]+'</h2><p>'+games[id][1]+'</p><label>Grafis <select id="r4-quality">'+opts(r4.profile())+'</select></label><p id="r4-fps">FPS: —</p><p style="font-size:12px">Grafis berubah setelah halaman dimuat ulang. Progres simulator dan rekor tersimpan di perangkat ini.</p><div class="rr"><button id="r4-resume" class="primary">Lanjut main</button><button id="r4-full">Layar penuh</button><button id="r4-help">Portal</button></div></div>';
 document.body.appendChild(panel);
 const close=()=>{panel.hidden=true;r4.paused=false;b.focus()};const open=()=>{r4.paused=true;panel.hidden=false;window.dispatchEvent(new Event('blur'));panel.querySelector('#r4-fps').textContent='FPS terakhir: '+(r4.fps||'—');panel.querySelector('#r4-resume').focus()};
 b.onclick=open;panel.querySelector('#r4-resume').onclick=close;panel.querySelector('#r4-full').onclick=r4.toggleFullscreen;panel.querySelector('#r4-help').onclick=()=>location.href='../index-v4.html';
 panel.querySelector('#r4-quality').onchange=e=>{if(!confirm('Ganti grafis dan muat ulang game? Sesi arkade yang sedang berjalan akan berakhir.')){e.target.value=r4.profile();return}r4.setProfile(e.target.value);const u=new URL(location.href);u.searchParams.delete('safe');if(e.target.value==='safe')u.searchParams.set('safe','1');location.href=u.href;};
 window.addEventListener('keydown',e=>{if(e.code==='Escape'){e.preventDefault();panel.hidden?open():close()}});
};
r4.mountPortal=function(){
 const hub=document.getElementById('r4-hub');if(!hub)return;
 let tab='missions';
 const heading='<div class="r4h"><div><h2>Pusat progres</h2><p>Target harian, tantangan mingguan, dan koleksi skin.</p></div><span class="r4wallet" id="r4-wallet"></span></div>';
 const render=()=>{
  const r=r4.get();
  const buttons=[['missions','Misi'],['badges','Pencapaian'],['skins','Skin'],['scores','Rekor']].map(([id,name])=>'<button data-tab="'+id+'" class="'+(tab===id?'primary':'')+'">'+name+'</button>').join('');
  const progress=(n,max)=>'<div class="r4track"><i style="width:'+Math.min(100,n/max*100)+'%"></i></div><small>'+Math.min(n,max)+' / '+max+'</small>';
  const card=(kind,t,n,done)=>'<div class="r4tile"><div><strong>'+t[1]+'</strong><div class="r4reward">+'+t[3]+' koin</div></div>'+progress(n,t[2])+'<button data-claim="'+kind+':'+t[0]+'" '+(done||n<t[2]?'disabled':'')+'>'+(done?'✓ Diklaim':'Klaim')+'</button></div>';
  let body='';
  if(tab==='missions')body='<div class="r4meta">Harian • reset tengah malam ('+r.day.id+')</div><div class="r4tiles">'+tasks.map(t=>card('day',t,r.day.counts[t[0]]||0,r.day.claims[t[0]])).join('')+'</div><div class="r4meta">Mingguan • mulai '+r.week.id+'</div><div class="r4tiles">'+card('week',['all','Selesaikan 50 aksi misi',50,900],r.week.total,r.week.claimed)+'</div>';
  if(tab==='badges')body='<div class="r4tiles">'+badges.map(t=>card('badge',t,r.life[t[0]]||0,r.awards[t[0]])).join('')+'</div>';
  if(tab==='skins')body='<p class="r4meta">Skin berlaku untuk motor Nyelip, kapal Sling, dan jet Slipstream.</p><div class="r4tiles">'+skins.map(s=>'<div class="r4tile"><div class="r4swatch" style="background:'+(s.color===null?'#f8fafc':'#'+s.color.toString(16).padStart(6,'0'))+'"></div><strong>'+s.name+'</strong><small>'+(r.owned.includes(s.id)?'Dimiliki':s.price+' koin')+'</small><button data-skin="'+s.id+'" '+(r.skin===s.id?'disabled':'')+'>'+(r.skin===s.id?'✓ Dipakai':r.owned.includes(s.id)?'Pakai':'Beli & pakai')+'</button></div>').join('')+'</div>';
  if(tab==='scores')body='<div class="r4tiles">'+Object.entries(games).map(([id,g])=>'<div class="r4tile"><strong>'+g[0]+'</strong><div class="r4big">'+MBG.getBest(id).toLocaleString('id-ID')+'</div><small>'+(MBG.getState().plays[id]||0)+' kali dimainkan</small></div>').join('')+'</div>';
  hub.innerHTML=heading+'<div class="r4tabs">'+buttons+'</div>'+body;
  hub.querySelector('#r4-wallet').textContent='🪙 '+MBG.getState().coins.toLocaleString('id-ID');
  hub.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
  hub.querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>{const [kind,id]=b.dataset.claim.split(':');const pay=r4.claim(kind,id);if(pay){MBG.sfx.coin();r4.notice('+'+pay+' koin berhasil diklaim!')}render()});
  hub.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{if(r4.buySkin(b.dataset.skin)){MBG.sfx.click();r4.notice('Skin dipasang!')}else r4.notice('Koin belum cukup.');render()});
 };
 render();
 const quality=document.getElementById('r4-portal-quality');quality.innerHTML=opts(r4.profile());quality.onchange=()=>{r4.setProfile(quality.value);const u=new URL(location.href);u.searchParams.delete('safe');if(quality.value==='safe')u.searchParams.set('safe','1');location.href=u.href;};
};
})();
