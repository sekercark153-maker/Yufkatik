// extra.js - EK DOSYA, index.html'e dokunma
(function(){
  // 1) "Kayıtlara ulaşılamadı" yazısını gizle
  setInterval(()=>{
    document.querySelectorAll('*').forEach(el=>{
      if(el.textContent && el.textContent.includes('Kayıtlara ulaşılamadı')){
        el.style.display='none';
      }
      if(el.textContent && el.textContent.includes('%{progress}')){
        el.textContent = el.textContent.replace('%{progress}', '%0');
      }
    });
  }, 500);

  // 2) Hedef verisi - telefonda saklanıyor
  let hedef = Number(localStorage.getItem('yufka_hedef') || 500);

  // 3) Hedef kutusunu sayacın altına ekle
  function kutuEkle(){
    if(document.getElementById('ekHedefKutu')) return;
    let sayac = document.querySelector('#counter') || document.body;
    let kutu = document.createElement('div');
    kutu.id = 'ekHedefKutu';
    kutu.style.cssText = 'background:#fff;border:2px solid #F97316;border-radius:16px;padding:12px;margin:12px;text-align:center';
    kutu.innerHTML = `
      <div id="ekHedefYazi" style="font-weight:800">Hedef: ${hedef} - Kalan: ${hedef}</div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:8px">
        <input id="ekHedefInput" type="number" placeholder="Hedef yaz" style="padding:10px;border-radius:99px;border:1px solid #ccc;width:120px;text-align:center;font-size:16px">
        <button id="ekHedefBtn" style="background:#111;color:#fff;border:0;padding:10px 16px;border-radius:99px;font-weight:700">Hedefi Kaydet</button>
      </div>
      <div id="ekHedefDurum" style="margin-top:6px;font-size:13px"></div>
    `;
    sayac.after(kutu);

    document.getElementById('ekHedefBtn').onclick = ()=>{
      let v = Number(document.getElementById('ekHedefInput').value);
      if(!v){ document.getElementById('ekHedefDurum').textContent = 'Önce sayı yaz kanka'; return; }
      hedef = v;
      localStorage.setItem('yufka_hedef', hedef);
      document.getElementById('ekHedefDurum').textContent = 'Hedef ayarlandı: ' + hedef + ' ✓';
      guncelle();
    };
  }

  // 4) Sayacı oku, hedefi güncelle
  function guncelle(){
    let countEl = document.getElementById('count');
    let sayi = countEl ? Number(countEl.textContent) || 0 : 0;
    let yazı = document.getElementById('ekHedefYazi');
    if(yazı) yazı.textContent = 'Hedef: ' + hedef + ' - Kalan: ' + Math.max(0, hedef - sayi) + ' - %' + Math.round(sayi/hedef*100);
  }

  kutuEkle();
  setInterval(()=>{ kutuEkle(); guncelle(); }, 500);
})();
