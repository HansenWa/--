// Plant observation records are stored in localStorage.
(() => {
 const KEY='tkuPlantObservations';
 let pendingPhoto='';
 let observationMap=null;
 let observationMarker=null;
 let observationAccuracyCircle=null;
 let observationGpsWatchId=null;

 const records=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}};
 const store=data=>localStorage.setItem(KEY,JSON.stringify(data));
 const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 function showPhotoPreview(dataUrl){
  pendingPhoto=dataUrl;
  const preview=document.getElementById('observation-preview');
  preview.src=dataUrl;
  preview.classList.remove('hidden');
 }

 function readPhoto(file,input){
  const maxBytes=3*1024*1024;
  const readAsDataUrl=blob=>{
   const reader=new FileReader();
   reader.onload=()=>{if(typeof reader.result==='string')showPhotoPreview(reader.result)};
   reader.onerror=()=>{alert('無法讀取照片，請再試一次');input.value=''};
   reader.readAsDataURL(blob);
  };
  if(file.size<=maxBytes){readAsDataUrl(file);return}
  if(typeof createImageBitmap!=='function'){
   alert('照片超過 3MB，且此瀏覽器無法自動縮小照片');
   input.value='';
   return;
  }
  createImageBitmap(file).then(bitmap=>{
   const maxSide=1600,scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
   const canvas=document.createElement('canvas');
   canvas.width=Math.round(bitmap.width*scale);
   canvas.height=Math.round(bitmap.height*scale);
   const context=canvas.getContext('2d');
   if(!context){bitmap.close();alert('無法處理照片，請改選較小的圖片');input.value='';return}
   context.fillStyle='#fff';
   context.fillRect(0,0,canvas.width,canvas.height);
   context.drawImage(bitmap,0,0,canvas.width,canvas.height);
   bitmap.close();
   canvas.toBlob(blob=>{
    if(!blob){alert('照片縮小失敗，請再試一次');input.value='';return}
    if(blob.size>maxBytes){alert('照片縮小後仍超過 3MB，請改選較小的圖片');input.value='';return}
    readAsDataUrl(blob);
   },'image/jpeg',0.82);
  }).catch(error=>{
   console.error('照片縮小失敗',error);
   alert('無法處理照片，請改選其他圖片');
   input.value='';
  });
 }

 function setObservationPosition(lat, lon, label, accuracy) {
  document.getElementById('observation-lat').value=String(lat);
  document.getElementById('observation-lon').value=String(lon);
  const accuracyText=Number.isFinite(accuracy)?`　±${Math.round(accuracy)} 公尺`:'';
  document.getElementById('observation-coordinates').textContent=`${lat.toFixed(6)}, ${lon.toFixed(6)}${accuracyText}`;
  if (label) document.getElementById('observation-location').value=label;
  if (observationMap) {
   if (!observationMarker) observationMarker=L.marker([lat,lon]).addTo(observationMap);
   else observationMarker.setLatLng([lat,lon]);
   if (Number.isFinite(accuracy)) {
    if (!observationAccuracyCircle) {
     observationAccuracyCircle=L.circle([lat,lon],{radius:accuracy,color:'#b45309',fillColor:'#f59e0b',fillOpacity:0.12,weight:1}).addTo(observationMap);
    } else {
     observationAccuracyCircle.setLatLng([lat,lon]);
     observationAccuracyCircle.setRadius(accuracy);
    }
   }
   observationMap.setView([lat,lon],17);
  }
 }

 function initObservationMap() {
  const container=document.getElementById('observation-map');
  if(!container||!window.L) return;
  if(!observationMap) {
   observationMap=L.map(container,{scrollWheelZoom:true}).setView([25.1749822,121.4503498],17);
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap 貢獻者</a>'
   }).addTo(observationMap);
   observationMap.on('click',e=>{
    if (observationAccuracyCircle) {observationMap.removeLayer(observationAccuracyCircle);observationAccuracyCircle=null;}
    setObservationPosition(e.latlng.lat,e.latlng.lng);
   });
  }
  const lat=document.getElementById('observation-lat').value;
  const lon=document.getElementById('observation-lon').value;
  window.setTimeout(()=>{
   observationMap.invalidateSize();
   if(lat&&lon) setObservationPosition(Number(lat),Number(lon));
  },0);
 }

 function reset(){
  if(observationGpsWatchId!==null&&navigator.geolocation){
   navigator.geolocation.clearWatch(observationGpsWatchId);
   observationGpsWatchId=null;
  }
  document.getElementById('observation-form').reset();
  document.getElementById('observation-id').value='';
  document.getElementById('observation-lat').value='';
  document.getElementById('observation-lon').value='';
  document.getElementById('observation-coordinates').textContent='尚未選擇座標';
  document.getElementById('observation-date').value=new Date().toISOString().slice(0,10);
  const p=document.getElementById('observation-preview');p.src='';p.classList.add('hidden');
  document.getElementById('observation-submit-label').textContent='儲存紀錄';
  document.getElementById('observation-cancel').classList.add('hidden');
  if(observationMarker&&observationMap){observationMap.removeLayer(observationMarker);observationMarker=null;}
  if(observationAccuracyCircle&&observationMap){observationMap.removeLayer(observationAccuracyCircle);observationAccuracyCircle=null;}
  pendingPhoto='';
 }

 function openObservationForm(){
  document.getElementById('observation-form').classList.remove('hidden');
  document.getElementById('observation-records').classList.add('hidden');
  document.getElementById('observation-new').classList.add('hidden');
  document.getElementById('observation-cancel').classList.remove('hidden');
  initObservationMap();
 }

 function closeObservationForm(){
  reset();
  document.getElementById('observation-form').classList.add('hidden');
  document.getElementById('observation-records').classList.remove('hidden');
  document.getElementById('observation-new').classList.remove('hidden');
 }

 window.renderObservations=()=>{
  const list=document.getElementById('observation-list');if(!list)return;
  const data=records().sort((a,b)=>b.date.localeCompare(a.date));
  const query=document.getElementById('observation-search').value.trim().toLocaleLowerCase();
  const filtered=data.filter(r=>!query||[r.name,r.date,r.location,r.features].some(value=>String(value||'').toLocaleLowerCase().includes(query)));
  document.getElementById('observation-count').textContent=query?`${filtered.length} / ${data.length} 筆`:`${data.length} 筆`;
  list.innerHTML=filtered.length?filtered.map(r=>`<article class="bg-white p-4 rounded-2xl border border-amber-900/10 shadow-sm"><div class="flex gap-3">${r.photo?`<img src="${r.photo}" alt="植物照片" class="w-24 h-24 shrink-0 rounded-xl object-cover">`:''}<div class="min-w-0 flex-1"><h5 class="font-bold text-amber-950">${esc(r.name)}</h5><p class="text-xs text-stone-400 mt-1">${esc(r.date)}${r.location?'　·　'+esc(r.location):''}${r.lat&&r.lon?'　·　'+Number(r.lat).toFixed(5)+', '+Number(r.lon).toFixed(5):''}</p><p class="text-sm text-stone-600 leading-relaxed mt-2 whitespace-pre-wrap">${esc(r.features||'未填寫觀察描述')}</p></div></div><div class="flex justify-end gap-2 mt-3 pt-3 border-t border-stone-100"><button type="button" data-edit="${r.id}" class="text-xs font-bold text-amber-800 px-3 py-1.5 rounded-lg bg-amber-50">編輯</button><button type="button" data-delete="${r.id}" class="text-xs font-bold text-red-700 px-3 py-1.5 rounded-lg bg-red-50">刪除</button></div></article>`).join(''):query?`<p class="rounded-2xl bg-white p-4 text-sm text-stone-500 border border-amber-900/10">找不到符合「${esc(query)}」的紀錄。</p>`:'<p class="rounded-2xl bg-white p-4 text-sm text-stone-500 border border-amber-900/10">目前還沒有觀察紀錄，點選右上角「新的記錄」開始記錄吧！</p>';
 };

 document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('observation-form');if(!form)return;
  document.getElementById('observation-date').value=new Date().toISOString().slice(0,10);
  document.getElementById('observation-search').addEventListener('input',renderObservations);
  document.getElementById('observation-new').addEventListener('click',()=>{
   reset();
   openObservationForm();
   document.getElementById('observation-name').focus();
  });
  document.getElementById('observation-photo').addEventListener('change',e=>{
   const file=e.target.files[0];if(!file)return;
   if(!file.type.startsWith('image/')){alert('請選擇圖片檔案');e.target.value='';return}
   readPhoto(file,e.target);
  });
  document.getElementById('observation-gps').addEventListener('click',()=>{
   if(!navigator.geolocation){alert('此瀏覽器不支援 GPS 定位');return}
   const button=document.getElementById('observation-gps');
   button.disabled=true;button.innerHTML='<i class="fa-solid fa-spinner fa-spin mr-1"></i>定位中';
   let bestPosition=null;
   const finish=()=>{
    if(observationGpsWatchId!==null){
     navigator.geolocation.clearWatch(observationGpsWatchId);
     observationGpsWatchId=null;
    }
    if(bestPosition){
     setObservationPosition(bestPosition.coords.latitude,bestPosition.coords.longitude,'',bestPosition.coords.accuracy);
     if(bestPosition.coords.accuracy>100){
      alert(`目前定位誤差約 ${Math.round(bestPosition.coords.accuracy)} 公尺，可能來自 Wi-Fi／網路定位。請在地圖上點選實際位置微調。`);
     }
    }
    button.disabled=false;button.innerHTML='<i class="fa-solid fa-location-crosshairs mr-1"></i>定位';
   };
   observationGpsWatchId=navigator.geolocation.watchPosition(position=>{
    if(!bestPosition||position.coords.accuracy<bestPosition.coords.accuracy) bestPosition=position;
    setObservationPosition(position.coords.latitude,position.coords.longitude,'',position.coords.accuracy);
    if(position.coords.accuracy<=20) finish();
   },error=>{
    if(observationGpsWatchId!==null){
     navigator.geolocation.clearWatch(observationGpsWatchId);
     observationGpsWatchId=null;
    }
    let message='無法取得目前位置';
    if(error.code===1) message='請允許瀏覽器使用位置權限';
    else if(error.code===2) message='目前無法取得 GPS 訊號';
    else if(error.code===3) message='取得位置逾時';
    alert(message);
    button.disabled=false;button.innerHTML='<i class="fa-solid fa-location-crosshairs mr-1"></i>定位';
   },{enableHighAccuracy:true,timeout:15000,maximumAge:0});
   window.setTimeout(()=>{if(observationGpsWatchId!==null) finish()},12000);
  });
  form.addEventListener('submit',e=>{
   e.preventDefault();const data=records(),id=document.getElementById('observation-id').value,old=data.find(x=>x.id===id);
   const item={id:id||`${Date.now()}-${Math.random().toString(16).slice(2)}`,name:document.getElementById('observation-name').value.trim(),date:document.getElementById('observation-date').value,location:document.getElementById('observation-location').value.trim(),lat:document.getElementById('observation-lat').value,lon:document.getElementById('observation-lon').value,features:document.getElementById('observation-features').value.trim(),photo:pendingPhoto||(old&&old.photo)||''};
   if(!item.name||!item.date)return;
   if(old)data[data.findIndex(x=>x.id===id)]=item;else data.push(item);
   try{store(data);closeObservationForm();renderObservations()}catch(err){alert('儲存失敗，可能是瀏覽器儲存空間不足，請移除部分照片後再試')}
  });
  document.getElementById('observation-cancel').addEventListener('click',closeObservationForm);
  document.getElementById('observation-list').addEventListener('click',e=>{
   const edit=e.target.closest('[data-edit]')?.dataset.edit,del=e.target.closest('[data-delete]')?.dataset.delete,data=records();
   if(edit){const r=data.find(x=>x.id===edit);if(!r)return;document.getElementById('observation-id').value=r.id;document.getElementById('observation-name').value=r.name;document.getElementById('observation-date').value=r.date;document.getElementById('observation-location').value=r.location||'';document.getElementById('observation-lat').value=r.lat||'';document.getElementById('observation-lon').value=r.lon||'';document.getElementById('observation-features').value=r.features;pendingPhoto=r.photo||'';if(pendingPhoto){const p=document.getElementById('observation-preview');p.src=pendingPhoto;p.classList.remove('hidden')}document.getElementById('observation-submit-label').textContent='更新紀錄';openObservationForm();if(r.lat&&r.lon)setObservationPosition(Number(r.lat),Number(r.lon));else{document.getElementById('observation-coordinates').textContent='尚未選擇座標';if(observationMarker&&observationMap){observationMap.removeLayer(observationMarker);observationMarker=null}if(observationAccuracyCircle&&observationMap){observationMap.removeLayer(observationAccuracyCircle);observationAccuracyCircle=null}}form.scrollIntoView({behavior:'smooth',block:'start'})}
   else if(del&&confirm('確定要刪除這筆植物觀察紀錄嗎？')){store(data.filter(x=>x.id!==del));renderObservations()}
  });
  renderObservations();
 });
})();
