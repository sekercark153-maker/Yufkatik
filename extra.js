// extra.js - BOZMAYAN SÜRÜM
setTimeout(function(){
  try{
    let hedef = Number(localStorage.getItem('yufka_hedef') || 500);
    let kutu = document.createElement('div');
    kutu.style.cssText = 'background:#fff;border:3px solid #F97316;border-radius:16px;padding:12px;margin:12px;text-align:center';
    kutu.innerHTML = '<div style="font-weight:800">Hedef: ' + hedef + '</div><br><input id="ekInput" type="number" placeholder="Hedef yaz" style="padding:12px;border-radius:99px;border:1px solid #ccc;width:130px;text-align:center"><button id="ekBtn" style="background:#111;color:#fff;border:0;padding:12px 18px;border-radius:99px;font-weight:700;margin-left:6px">Hedefi Kaydet</button><div id="ekDurum"></div>';
    document.body.appendChild(kutu);
    document.getElementById('ekBtn').onclick = function(){
      try{
        let v = Number(document.getElementById('ekInput').value);
        if(!v) return;
        localStorage.setItem('yufka_hedef', v);
        document.getElementById('ekDurum').textContent = 'Hedef ayarlandı: ' + v + ' ✓';
      }catch(e){}
    };
  }catch(e){
    // Hata olursa hiçbir şey yapma, ana sayfa çalışsın
  }
}, 1000);
