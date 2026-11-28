window.addEventListener('load', function(){
  let hedef = Number(localStorage.getItem('yufka_hedef') || 500);
  let kutu = document.createElement('div');
  kutu.style.cssText = 'background:#fff;border:3px solid #F97316;border-radius:16px;padding:12px;margin:12px;text-align:center';
  kutu.innerHTML = '<div id="ekYazi" style="font-weight:800">Hedef: ' + hedef + '</div><br><input id="ekInput" type="number" placeholder="Hedef yaz" style="padding:12px;border-radius:99px;border:1px solid #ccc;width:130px;text-align:center;font-size:18px"> <button id="ekBtn" style="background:#111;color:#fff;border:0;padding:12px 18px;border-radius:99px;font-weight:700">Hedefi Kaydet</button><div id="ekDurum"></div>';
  document.body.prepend(kutu);
  document.getElementById('ekBtn').onclick = function(){
    let v = Number(document.getElementById('ekInput').value);
    if(!v){ document.getElementById('ekDurum').textContent = 'Önce sayı yaz'; return; }
    hedef = v;
    localStorage.setItem('yufka_hedef', hedef);
    document.getElementById('ekYazi').textContent = 'Hedef: ' + hedef;
    document.getElementById('ekDurum').textContent = 'Hedef ayarlandı: ' + hedef + ' ✓';
  };
});
