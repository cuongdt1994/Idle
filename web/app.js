const DB_NAME='cuu-chau-vo-lo';const STORE='game';const zones=[{id:'tuyet-son',name:'Tuyết Sơn Cổ Đạo',region:'Bắc Cảnh',desc:'Đường núi phủ tuyết, lang sói và đạo tặc rình rập.',power:10,kills:18,xp:12,silver:8,maxHours:8},{id:'bach-van',name:'Bạch Vân Trấn',region:'Bắc Cảnh',desc:'Trấn nhỏ dưới chân núi, cao thủ giang hồ tụ hội.',power:18,kills:17,xp:16,silver:11,maxHours:8},{id:'thien-mon',name:'Thiên Môn Quan',region:'Trung Nguyên',desc:'Quan ải hiểm yếu, nơi các đoàn quân tranh chấp.',power:28,kills:15,xp:20,silver:14,maxHours:8},{id:'thiet-kiem',name:'Thiết Kiếm Sơn Trang',region:'Trung Nguyên',desc:'Sơn trang của những kiếm khách ẩn cư.',power:38,kills:14,xp:26,silver:18,maxHours:8},{id:'yen-vu',name:'Yên Vũ Tây Hồ',region:'Giang Nam',desc:'Mặt hồ mờ sương, hoa đăng che giấu sát cơ.',power:50,kills:12,xp:34,silver:22,maxHours:8},{id:'thanh-khe',name:'Thanh Khê Cốc',region:'Giang Nam',desc:'Thung lũng dược cốc, độc trùng và kỳ hoa sinh trưởng.',power:64,kills:11,xp:43,silver:28,maxHours:8},{id:'hoa-son',name:'Hoa Sơn Vân Hải',region:'Tây Vực',desc:'Biển mây quanh đỉnh kiếm, chỉ người đủ công lực mới đặt chân tới.',power:80,kills:10,xp:55,silver:36,maxHours:8},{id:'hoang-sa',name:'Hoang Sa Cổ Thành',region:'Tây Vực',desc:'Phế tích vùi trong cát, bảo vật và quỷ ảnh cùng tồn tại.',power:100,kills:9,xp:70,silver:48,maxHours:8},{id:'long-mach',name:'Long Mạch Địa Cung',region:'Tây Vực',desc:'Địa cung cổ đại chứa bí pháp thất truyền.',power:125,kills:8,xp:90,silver:62,maxHours:8},{id:'dao-hoa',name:'Đào Hoa Đảo',region:'Đông Hải',desc:'Đảo hoa đào giữa biển, nơi kỳ nhân ẩn cư.',power:145,kills:7,xp:110,silver:75,maxHours:8}];;const factions=[{id:'thieu-lam',name:'Thiếu Lâm',element:'Kim',icon:'☸️',desc:'Kim cang hộ thể, bền bỉ phòng thủ.',bonus:'+12% sinh lực'},{id:'duong-mon',name:'Đường Môn',element:'Mộc',icon:'🎯',desc:'Cơ quan ám khí, kết liễu từ xa.',bonus:'+10% chí mạng'},{id:'nga-my',name:'Nga My',element:'Thủy',icon:'🌙',desc:'Tâm pháp nhu hòa, hồi phục linh hoạt.',bonus:'+10% XP'},{id:'cai-bang',name:'Cái Bang',element:'Hỏa',icon:'🔥',desc:'Khí thế bùng cháy, công kích liên hoàn.',bonus:'+10% tốc độ đánh'},{id:'vo-dang',name:'Võ Đang',element:'Thổ',icon:'☯️',desc:'Thái cực hộ thân, cân bằng công thủ.',bonus:'+8% bạc'},{id:'thien-vuong',name:'Thiên Vương',element:'Kim',icon:'🛡️',desc:'Thương pháp cương mãnh, tuyến đầu bất khuất.',bonus:'+10% phòng thủ'},{id:'ngu-doc',name:'Ngũ Độc',element:'Mộc',icon:'🦂',desc:'Độc thuật bí hiểm, bào mòn đối thủ.',bonus:'+8% sát thương độc'},{id:'thien-nhan',name:'Thiên Nhẫn',element:'Hỏa',icon:'🗡️',desc:'Ảnh độn quỷ mị, ra đòn bất ngờ.',bonus:'+8% né tránh'},{id:'doan-thi',name:'Đoàn Thị',element:'Thủy',icon:'🌺',desc:'Chỉ pháp tinh diệu, đánh xuyên hộ thể.',bonus:'+8% xuyên giáp'},{id:'con-luan',name:'Côn Lôn',element:'Thổ',icon:'⛰️',desc:'Kiếm khí như núi, công thủ vững vàng.',bonus:'+10% công lực'}];
const villages=[
 ['Bản Tùng','Sói Xám','Lông Sói'],['Làng Mây','Chồn Núi','Da Chồn'],
 ['Thôn Cửa Ải','Lưu Khấu','Đồng Vụn'],['Xóm Lò Rèn','Kẻ Trộm Sắt','Quặng Sắt'],
 ['Làng Sen','Rắn Nước','Vảy Rắn'],['Thôn Dược','Bọ Cánh Ngọc','Cánh Bọ'],
 ['Bản Đá','Dê Sừng Cong','Sừng Dê'],['Làng Cát','Bọ Cạp Cát','Đuôi Bọ Cạp'],
 ['Thôn Long Tuyền','Thằn Lằn Đá','Vảy Đá'],['Xóm Đào','Khỉ Đuôi Dài','Hạt Đào']
].map(([name,enemy,drop],i)=>{
 const region=zones[i].region
 const id='village-'+zones[i].id
 return {id,name,region,enemy,drop,desc:'Ngoại ô · '+enemy}
})
zones.push({id:'thien-khe',name:'Thiên Khê Tuyệt Đỉnh',region:'Bắc Cảnh',desc:'Đường lên đỉnh núi giữa hai vách đá.',power:165,kills:6,xp:135,silver:90,maxHours:8})
zones.forEach((z,i)=>{z.levelMin=i*10;z.levelMax=i===10?999:i*10+9})

const elementCounter={Kim:'Mộc',Mộc:'Thổ',Thổ:'Thủy',Thủy:'Hỏa',Hỏa:'Kim'};const elementWeak={Kim:'Hỏa',Mộc:'Kim',Thổ:'Mộc',Thủy:'Thổ',Hỏa:'Thủy'};
factions.forEach((f,i)=>f.asset=['thieulam.png','duongmon.png','ngami.png','caibang.png','vodang.png','thienvuong.png','ngudoc.png','thiennhan.png','doanthi.png','conlon.png'][i]);
const enemies={'tuyet-son':[{name:'Lang Tuyết',hp:80,attack:9,drop:'Da Sói Tuyết'},{name:'Đạo Tặc Sơn Cước',hp:120,attack:14,drop:'Mảnh Thiết Phiến'}],'bach-van':[{name:'Vân Du Kiếm Khách',hp:140,attack:16,drop:'Túi Hương Bạch Vân'},{name:'Sơn Tặc Áo Xám',hp:170,attack:19,drop:'Thiết Phiến'}],'thien-mon':[{name:'Kỵ Binh Quan Ngoại',hp:180,attack:22,drop:'Mảnh Giáp Đồng'},{name:'Hắc Y Sứ',hp:240,attack:28,drop:'Hắc Ngọc'}],'thiet-kiem':[{name:'Kiếm Nô',hp:260,attack:31,drop:'Mảnh Kiếm Cũ'},{name:'Trang Chủ Thiết Kiếm',hp:340,attack:38,drop:'Thiết Kiếm Lệnh'}],'yen-vu':[{name:'Túy Hoa Khách',hp:320,attack:35,drop:'Long Tỉnh Trà'},{name:'Yên Hoa Nương Tử',hp:420,attack:42,drop:'Tây Hồ Tán'}],'thanh-khe':[{name:'Bích Nhãn Xà',hp:460,attack:48,drop:'Nọc Xà Bích'},{name:'Dược Cốc Hộ Vệ',hp:520,attack:55,drop:'Thanh Tâm Thảo'}],'hoa-son':[{name:'Tử Hà Đệ Tử',hp:600,attack:62,drop:'Tử Hà Bí Lục'},{name:'Vân Hải Kiếm Ma',hp:720,attack:70,drop:'Kiếm Ý Tàn Chương'}],'hoang-sa':[{name:'Sa Mạc Đao Khách',hp:800,attack:78,drop:'Cát Vàng'},{name:'Cổ Thành Quỷ Tướng',hp:950,attack:90,drop:'Quỷ Diện Đồng' }],'long-mach':[{name:'Địa Cung Thạch Vệ',hp:1100,attack:105,drop:'Long Tủy Thạch'},{name:'Hộ Long Sứ',hp:1400,attack:125,drop:'Mảnh Long Văn'}],'dao-hoa':[{name:'Đào Hoa Kiếm Khách',hp:1600,attack:140,drop:'Đào Hoa Lệnh'},{name:'Hải Ngoại Kỳ Nhân',hp:1900,attack:160,drop:'Mảnh Kỳ Thư'}]};;
enemies['thien-khe']=[{name:'Huyền Ưng',hp:2200,attack:180,drop:'Lông Huyền Ưng'},{name:'Vệ Binh Thiên Khê',hp:2600,attack:210,drop:'Ấn Thiên Khê'}]
for(const v of villages) enemies[v.id]=[{name:v.enemy,hp:60,attack:6,drop:v.drop}]
function homeVillage(){
 return villages.find(v=>v.id===state.character.villageId||v.id==='village-'+state.character.villageId)||villages[0]
}
function routes(){
 const v=homeVillage()
 return [{...zones[0],...v},...zones.slice(1)]
}
const gearCatalog=[{slot:'weapon',name:'Kiếm Hành Vân',power:5},{slot:'helmet',name:'Mão Thanh Vân',power:3},{slot:'armor',name:'La Sam Yên Vũ',power:6},{slot:'belt',name:'Đai Bích Ngọc',power:3},{slot:'gloves',name:'Hộ Uyển Thiết Tâm',power:4},{slot:'boots',name:'Ngoa Lưu Phong',power:3},{slot:'ring',name:'Giới Chỉ Ngưng Khí',power:5},{slot:'amulet',name:'Ngọc Bội Trấn Tâm',power:4}];
const skillCatalog=[{id:'noiCong',name:'Tâm Pháp Nội Công',type:'Nội công',attribute:'Sinh lực tối đa',base:40,growth:12,desc:'Tăng sức bền và khả năng chống chịu.'},{id:'kiemPhap',name:'Vân Ảnh Kiếm',type:'Chủ động',attribute:'Sát thương',base:65,growth:18,desc:'Một đường kiếm nhanh, tăng sát thương chí mạng.'},{id:'thanPhap',name:'Lưu Vân Bộ',type:'Thân pháp',attribute:'Né tránh',base:6,growth:2,desc:'Bộ pháp nhẹ như mây, tăng khả năng né đòn.'},{id:'hoThe',name:'Kim Chung Hộ Thể',type:'Phòng thủ',attribute:'Giảm sát thương',base:4,growth:1,desc:'Ngưng khí thành giáp, giảm sát thương nhận vào.'},{id:'khinhCong',name:'Đạp Tuyết Vô Ngân',type:'Khinh công',attribute:'Tốc độ farm',base:3,growth:1,desc:'Tăng số lần hành động trong mỗi phút.'},{id:'chiLuc',name:'Nhất Dương Chỉ',type:'Chỉ pháp',attribute:'Xuyên giáp',base:5,growth:2,desc:'Chỉ lực hội tụ, xuyên qua hộ thể của địch.'},{id:'docCong',name:'Ngũ Độc Tâm Kinh',type:'Độc thuật',attribute:'Sát thương theo thời gian',base:8,growth:3,desc:'Đặt độc lên mục tiêu sau mỗi chu kỳ chiến đấu.'},{id:'amKhi',name:'Thiên Ngoại Lưu Tinh',type:'Ám khí',attribute:'Chí mạng',base:7,growth:2,desc:'Ám khí bay như sao băng, tăng tỉ lệ chí mạng.'},{id:'kiemY',name:'Kiếm Ý Vô Hình',type:'Kiếm ý',attribute:'Công lực',base:10,growth:4,desc:'Kiếm ý lan tỏa, tăng công lực tổng.'},{id:'thienLy',name:'Thiên Lý Truy Hồn',type:'Tâm pháp',attribute:'Phần thưởng',base:4,growth:1,desc:'Cảm nhận linh khí, tăng lượng vật phẩm rơi.'},{id:'hoiNguyen',name:'Xuân Phong Hóa Vũ',type:'Hồi phục',attribute:'Hồi phục',base:9,growth:3,desc:'Khí cơ tuần hoàn, tăng hiệu quả điều tức.'},{id:'voCuc',name:'Vô Cực Thái Hư',type:'Tuyệt học',attribute:'Toàn thuộc tính',base:2,growth:1,desc:'Tuyệt học cân bằng, tăng nhẹ mọi thuộc tính.'}];
let state={user:null,character:null,activity:null,logs:[],selectedFaction:null,selectedZone:'tuyet-son',view:'home',inventory:[],equipment:{weapon:null,armor:null,ring:null,helmet:null,boots:null,belt:null,amulet:null,gloves:null},skills:{noiCong:1,kiemPhap:1,thanPhap:1,hoThe:1,khinhCong:1,chiLuc:1,docCong:1,amKhi:1,kiemY:1,thienLy:1,hoiNguyen:1,voCuc:1},daily:{claim:false,combat:0,training:0}};let db;
function fmt(n){return new Intl.NumberFormat('vi-VN').format(n||0)}function faction(){return factions.find(f=>f.id===state.character?.factionId)||factions.find(f=>f.id===state.selectedFaction)||factions[0]}function zone(){return routes().find(z=>z.id===(state.activity?.zoneId||state.selectedZone))||routes()[0]}function openDb(){return new Promise((res,rej)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>{db=r.result;res()};r.onerror=()=>rej(r.error)})}async function request(path,body,method='POST'){
 const response=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json','X-Player':state.user?.username||''},body:JSON.stringify(body)})
 if(!response.ok)throw response.status
 return response.json()
}
let pending=Promise.resolve()
function save(){
 const snapshot=structuredClone(state)
 pending=pending.then(()=>request('state',snapshot,'PUT')).then(result=>{
 state.profile=result.profile
 if(state.view==='home')render()
 if(db)db.transaction(STORE,'readwrite').objectStore(STORE).put(snapshot,'player:'+snapshot.user.username)
 }).catch(status=>{
 if(status===401||status===409)return location.reload()
 toast('Lưu thất bại. Kiểm tra kết nối rồi thử lại.')
 })
}
async function logout(){
 await pending
 try{await request('logout',{});notifySession();location.reload()}
 catch{toast('Chưa đăng xuất được. Vui lòng thử lại.')}
}
function processActivity(){if(!state.activity)return null;const z=zone();const elapsed=Math.min(Date.now()-state.activity.startedAt,z.maxHours*3600000);const minutes=Math.floor(elapsed/60000);if(minutes<1)return null;const kills=minutes*z.kills;return{elapsed,kills,xp:kills*z.xp,silver:kills*z.silver,materials:Math.max(1,Math.floor(kills/18)),zone:z}}function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2500)}function start(){if(!state.character){state.character={name:'Lữ Khách',gender:'nam',factionId:state.selectedFaction,level:1,xp:0,silver:500,materials:0,power:12}}const z=zone();if(state.character.level>z.levelMax)return toast("Hãy chọn bãi phù hợp với cấp hiện tại.");if(state.character.level<z.levelMin){toast(`Cần đạt cấp ${z.levelMin} mới vào được khu vực này.`);return}if(state.character.power<z.power){toast('Công lực chưa đủ.');return}if(state.activity){toast('Đang có hoạt động.');return}state.activity={zoneId:z.id,startedAt:Date.now()};save();render();toast('Đã bắt đầu luyện công.')}function claim(){const r=processActivity();if(!r){toast('Chưa đủ một phút.');return}const before=state.character.level;state.character.xp+=r.xp;state.character.level=Math.min(120,Math.max(state.character.level,Math.floor(Math.sqrt(state.character.xp/100))+1));state.character.power+=2*(state.character.level-before);state.character.silver+=r.silver;state.character.materials+=r.materials;state.daily.training=1;state.daily.combat+=r.kills;state.inventory.push({icon:'🧪',name:enemies[r.zone.id][0].drop,type:'Nguyên liệu',qty:r.materials,desc:'Vật liệu dùng để nâng cấp.'});const drop=gearCatalog[Math.floor(Math.random()*gearCatalog.length)];state.inventory.push({icon:'⚔️',name:drop.name,type:'Trang bị',slot:drop.slot,power:drop.power,qty:1,desc:`Trang bị ${drop.slot}, tăng ${drop.power} công lực.`});state.logs.unshift({zone:r.zone.name,duration:r.elapsed,kills:r.kills,xp:r.xp,silver:r.silver,materials:r.materials});state.activity=null;state.selectedZone=routes()[Math.min(10,Math.floor(state.character.level/10))].id;save();render();toast(`Nhận ${fmt(r.xp)} XP và ${fmt(r.silver)} bạc.`)}
function itemCard(i){return `<div class="item-card">${i.name} × ${i.qty}</div>`}
function range(z){
 return z.levelMax===999?'100+':z.levelMin+'–'+z.levelMax
}
function screen(){const c=state.character;if(state.view==='journal')return `<section class="card"><h2>Nhật ký hoạt động</h2>${state.logs.map(l=>`<p>${l.zone} · ${fmt(l.kills)} hạ gục · +${fmt(l.xp)} XP · +${fmt(l.silver)} bạc · ${fmt(l.materials)} nguyên liệu</p>`).join('')||'Chưa có hoạt động.'}</section>`
 if(state.view==='maps')return `<section class="card full"><h2>Bản đồ giang hồ</h2><p class="muted">Chọn một vùng để xem khu vực luyện công và phần thưởng dự kiến.</p><div class="map-world"></div><div class="map-grid">${routes().map(z=>`<button class="map-card ${z.id===state.selectedZone?'selected':''}" data-zone="${z.id}"><strong>${z.name}</strong><span>${z.desc}</span><small>Cấp ${range(z)} · Công lực ${z.power} · ${z.kills} hạ gục/phút · tối đa ${z.maxHours} giờ</small><small>Quái: ${(enemies[z.id]||[]).map(e=>e.name).join(' · ')}</small></button>`).join('')}</div></section>`;if(state.view==='battle')return `<section class="card full"><h2>Chiến đấu</h2><p class="muted">Hoạt động tự động tại khu vực đã chọn.</p><div class="battle-panel"><div><strong>${zone().name}</strong><span>${zone().desc}</span><span>Địch: ${zone().kills} nhóm/phút · XP: ${zone().xp}/hạ gục · Bạc: ${zone().silver}/hạ gục</span><span>Quái: ${(enemies[zone().id]||[]).map(e=>`${e.name} · HP ${e.hp} · rơi ${e.drop}`).join(' | ')}</span></div><button class="btn" id="start" ${state.activity||!c?'disabled':''}>Bắt đầu chiến đấu</button></div>${state.activity?`<div class="activity"><strong>Đang chiến đấu</strong><span>${processActivity()?fmt(processActivity().kills)+' hạ gục đang chờ nhận':'Đang khởi động...'}</span><button class="btn" id="claim">Nhận kết quả</button></div>`:'<p class="muted">Chưa có trận chiến đang chạy.</p>'}</section>`;if(state.view==='meditation')return `<section class="card full"><h2>Điều tức</h2><p class="muted">Tĩnh tâm để nhận thêm tài nguyên theo thời gian.</p><div class="meditation-card"><strong>Tiểu Chu Thiên</strong><span>+1 điểm tu luyện mỗi 5 phút</span><span>+2% hiệu quả luyện công</span><button class="btn" id="meditate" ${!c?'disabled':''}>Bắt đầu điều tức</button></div></section>`;if(state.view==='inventory')return `<section class="card full"><h2>Túi đồ</h2><p class="muted">${state.inventory.length} vật phẩm đang sở hữu</p><div class="item-grid">${state.inventory.length?state.inventory.map(itemCard).join(''):'Chưa có vật phẩm. Hãy luyện công để nhận chiến lợi phẩm.'}</div></section>`;if(state.view==='skills')return `<section class="card full"><h2>Kỹ năng & tu luyện</h2><p class="muted">Hệ ${faction().element} khắc ${elementCounter[faction().element]} · bị khắc bởi ${elementWeak[faction().element]||"Hỏa"}. Dùng bạc để nâng cấp công pháp.</p>${skillCatalog.slice(0,10).map(k=>`<div class="upgrade-row"><div><strong>${faction().name} · ${k.name} · Cấp ${state.skills[k.id]}</strong><span>${k.type} · ${k.attribute}: ${k.base+(state.skills[k.id]-1)*k.growth}</span><span>${k.desc}</span></div><button class="btn secondary" data-upgrade="${k.id}" ${!c||c.silver<100?'disabled':''}>Nâng cấp · 100 bạc</button></div>`).join('')}</section>`;if(state.view==='equipment')return `<section class="card full"><h2>Trang bị</h2><p class="muted">Trang bị đang dùng tăng trực tiếp công lực.</p><div class="equipment-grid">${[['weapon','Vũ khí'],['helmet','Mũ'],['armor','Áo giáp'],['belt','Đai lưng'],['gloves','Hộ uyển'],['boots','Giày'],['ring','Nhẫn'],['amulet','Ngọc bội']].map(([key,n])=>`<div class="equip-slot"><span>${n}</span><strong>${state.equipment[key]?state.equipment[key].name:'Chưa trang bị'}</strong><button class="btn secondary" data-equip="${key}" ${!state.inventory.length?'disabled':''}>Trang bị vật phẩm tốt nhất</button></div>`).join('')}</div></section>`;if(state.view==='daily')return `<section class="card full"><h2>Nhiệm vụ ngày</h2><p class="muted">Đặt lại sau 08:00:00 · Hoàn thành hoạt động để nhận thưởng.</p><div class="quest ${state.daily.claim?'done':''}"><div><strong>Điểm danh hôm nay</strong><span>Nhận 100 bạc</span></div><button class="btn" id="daily-claim" ${state.daily.claim||!c?'disabled':''}>${state.daily.claim?'Đã nhận':'Nhận thưởng'}</button></div><div class="quest"><div><strong>Luyện công 1 lần</strong><span>Tiến độ ${state.daily.training}/1 · Thưởng 1 nguyên liệu</span></div><span>${state.daily.training?'✓ Hoàn thành':'Đang chờ'}</span></div><div class="quest"><div><strong>Hạ gục 20 địch</strong><span>Tiến độ ${state.daily.combat}/20 · Thưởng 150 bạc</span></div><span>${state.daily.combat>=20?'✓ Hoàn thành':'Đang chờ'}</span></div></section>`;return overview(state.profile)
}

function overview(profile){
 const {school,gender,level,xp,nextXp,power,silver,materials,worn,slots}=profile
 const stats=[['Công lực',fmt(power)],['Bạc',fmt(silver)],['Nguyên liệu',fmt(materials)],['Trang bị',worn+'/'+slots]]
 return `<section class="card overview">
 <h2>Tổng quan nhân vật</h2>
 <p>${gender} · ${school.name} · Hệ ${school.element}</p>
 <div class="progress-line"><strong>Cấp ${level}</strong><span>${fmt(xp)} XP ${nextXp?'/ '+fmt(nextXp):'· Cấp tối đa'}</span></div>
 ${nextXp?`<progress aria-label="Kinh nghiệm" value="${xp}" max="${nextXp}"></progress>`:''}
 <div class="stat-grid">${stats.map(([title,value])=>`<div class="stat"><span>${title}</span><strong>${value}</strong></div>`).join('')}</div>
 </section>`
}
function renderAuth(login=true,name='',message=''){
 const title=login?'Đăng nhập':'Đăng ký'
 const root=document.querySelector('#app')
 root.innerHTML=`<main class="auth-shell"><section class="auth-card">
 <div class="brand">Cửu Châu Võ Lộ</div><h1>${title}</h1>
 <form><label>Tên đăng nhập<input name="username" required minlength="3" maxlength="32" pattern="[a-zA-Z0-9_]+" autocomplete="username" placeholder="Chữ cái, số hoặc dấu _"></label>
 <label>Mật khẩu<input type="password" name="password" required minlength="4" maxlength="128" autocomplete="${login?'current':'new'}-password"></label>
 <p role="alert"></p><button class="btn">${title}</button>
 <button type="button" class="btn secondary">${login?'Tạo tài khoản':'Quay lại đăng nhập'}</button></form></section></main>`
 const form=root.querySelector('form')
 const alert=form.querySelector('p')
 alert.textContent=message
 form.username.value=name
 form.querySelector('.secondary').onclick=()=>renderAuth(!login,form.username.value)
 form.onsubmit=async event=>{
 event.preventDefault()
 const input=Object.fromEntries(new FormData(form))
 const buttons=form.querySelectorAll('button')
 buttons.forEach(b=>b.disabled=true)
 try{
 const result=await request(login?'login':'register',input)
 if(!login)return renderAuth(true,result.username,'Đã đăng ký. Hãy đăng nhập để tiếp tục.')
 notifySession()
 state={...state,...result}
 render()
 window.scrollTo(0,0)
 }catch(status){
 alert.textContent=({401:'Sai tên đăng nhập hoặc mật khẩu.',409:'Tên đăng nhập đã tồn tại.',400:'Kiểm tra tên và mật khẩu.'})[status]||'Không thể kết nối máy chủ.'
 buttons.forEach(b=>b.disabled=false)
 }
 }
}
function portrait(gender){
 return 'assets/avatar/avatar_'+(gender==='nu'?'female_2':'male_1')+'.webp'
}
function renderCreate(){
 const root=document.querySelector('#app')
 const choice=(field,id,label,details='',disabled=false,img='')=>`<button type="button" class="choice" data-field="${field}" data-id="${id}" aria-pressed="false" ${disabled?'disabled':''}>${img?`<img src="${img}" alt="">`:""}<strong>${label}</strong><span>${details}</span></button>`
 root.innerHTML=`<main class="auth-shell"><section class="auth-card wide"><div class="brand">Cửu Châu Võ Lộ</div>
 <h1>Tạo nhân vật</h1>
 <form class="creation">
 <fieldset><legend>Ngũ hành</legend><div class="elements">${['Kim','Mộc','Thủy','Hỏa','Thổ'].map(e=>choice('element',e,({Kim:'✦',Mộc:'🌿',Thủy:'💧',Hỏa:'🔥',Thổ:'⛰'})[e]+' '+e,'Khắc '+elementCounter[e])).join('')}</div></fieldset>
 <fieldset><legend>Giới tính</legend><div class="pair">${choice('gender','nam','Nam','',false,portrait('nam'))}${choice('gender','nu','Nữ','',false,portrait('nu'))}</div></fieldset>
 <fieldset><legend>Môn phái</legend><div class="pair schools"></div></fieldset>
 <label>Tên nhân vật<input name="name" required minlength="2" maxlength="18" placeholder="Tên hiệp khách"></label>
 <p role="alert"></p><button class="btn">Nhập giang hồ</button></form></section></main>`
 const form=root.querySelector('form')
 const input=form.elements.namedItem('name')
 const alert=form.querySelector('p')
 const submit=form.querySelector('[class="btn"]')
 const schools=form.querySelector('.schools')
 function refresh(){
 const available=factions.filter(f=>f.element===state.element)
 if(!available.some(f=>f.id===state.selectedFaction) || state.gender==='nu'&&state.selectedFaction==='thieu-lam')state.selectedFaction=null
 if(schools.dataset.element!==state.element||schools.dataset.gender!==state.gender){
 schools.dataset.element=state.element
 schools.dataset.gender=state.gender
 schools.innerHTML=available.length?available.map(f=>{
 const blocked=state.gender==='nu'&&f.id==='thieu-lam'
 return choice('selectedFaction',f.id,f.name,blocked?'Chỉ dành cho Nam':f.desc+' '+f.bonus,blocked,"assets/faction/"+f.asset.replace(".png",".webp"))
 }).join(''):'Chọn ngũ hành để xem môn phái.'
 }
 for(const button of form.querySelectorAll('[data-field]')){
 const selected=state[button.dataset.field]===button.dataset.id
 button.classList.toggle('selected',selected)
 button.setAttribute('aria-pressed',String(selected))
 }
 submit.disabled=!state.gender||!state.selectedFaction
 alert.textContent=''
 }
 form.onclick=event=>{
 const button=event.target.closest('[data-field]')
 if(!button||button.disabled)return
 state[button.dataset.field]=button.dataset.id
 refresh()
 }
 refresh()
 form.onsubmit=async event=>{
 event.preventDefault()
 const name=input.value.trim().normalize('NFC')
 if(!/^[\p{L}\p{N} _-]{2,18}$/u.test(name))return alert.textContent='Tên cần 2–18 chữ cái, số, khoảng trắng hoặc dấu _ -.'
 if(submit.disabled)return
 const fields=form.querySelectorAll('fieldset')
 fields.forEach(field=>field.disabled=true)
 submit.disabled=true
 try{
 const result=await request('characters',{name,gender:state.gender,factionId:state.selectedFaction})
 state={...state,...result}
 render()
 window.scrollTo(0,0)
 }catch(status){
 if(status===401||status===409)return location.reload()
 fields.forEach(field=>field.disabled=false)
 submit.disabled=false
 alert.textContent='Chưa tạo được nhân vật. Vui lòng thử lại.'
 }
 }
}
function renderGame(){if(!state.user)return renderAuth();if(!state.character)return renderCreate();const c=state.character;const f=state.profile.school;document.querySelector('#app').innerHTML=`<div class="shell"><aside class="sidebar"><div class="brand">Cửu Châu Võ Lộ<small>Một bước nhập thế · Một đời giang hồ</small></div><div class="nav-group"><h4>NHÂN VẬT</h4><div class="nav"><button data-view="home" class="${state.view==='home'?'active':''}">Tổng quan</button><button data-view="inventory" class="${state.view==='inventory'?'active':''}">Túi đồ</button><button data-view="skills" class="${state.view==='skills'?'active':''}">Kỹ năng</button><button data-view="equipment" class="${state.view==='equipment'?'active':''}">Trang bị</button></div></div><div class="nav-group"><h4>HÀNH TẨU</h4><div class="nav"><button data-view="maps">Bản đồ</button><button data-view="battle">Chiến đấu</button><button data-view="meditation">Điều tức</button></div></div><div class="nav-group"><h4>NHẬT KÝ</h4><div class="nav"><button data-view="journal">Nhật ký hoạt động</button><button data-view="daily" class="${state.view==='daily'?'active':''}">Nhiệm vụ ngày</button></div></div></aside><main class="main"><div class="topbar"><div class="crumb"> ${homeVillage().name} · ${c.name}</div><div class="wallet"><span class="pill">🪙 ${fmt(c?.silver||0)}</span><span class="pill">🔔 0</span></div></div><section class="hero"><img class="hero-portrait" src="${state.profile.portrait}" alt=""><h1>${c?c.name:'Nhập giang hồ'}</h1><p>${f.name} · Hệ ${f.element} · Cấp ${state.profile.level}</p></section>${screen()}</main><nav class="mobile-nav"><button data-view="home">⌂<br>Tổng quan</button><button data-view="maps">🗺<br>Bản đồ</button><button data-view="battle">⚔<br>Chiến đấu</button><button data-view="meditation">☯<br>Điều tức</button><button data-view="skills">✦<br>Kỹ năng</button><button data-view="equipment">Trang bị</button><button data-view="inventory">🎒<br>Túi đồ</button><button data-view="journal">Nhật ký hoạt động</button><button data-view="daily">📜<br>Nhiệm vụ</button></nav></div>`;document.querySelector('#app').onclick=e=>{const b=e.target.closest('[data-view]');if(b){state.view=b.dataset.view;render();window.scrollTo(0,0)}};document.querySelectorAll('[data-faction]').forEach(b=>b.onclick=()=>{state.selectedFaction=b.dataset.faction;render()});document.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{if(state.activity)return toast("Hãy nhận kết quả trước khi đổi bãi.");state.selectedZone=b.dataset.zone;state.view="battle";render()});document.querySelector('#create')?.addEventListener('click',start);document.querySelector('#start')?.addEventListener('click',start);document.querySelector('#claim')?.addEventListener('click',claim);document.querySelector('#daily-claim')?.addEventListener('click',()=>{state.daily.claim=true;state.character.silver+=100;save();render();toast('Đã nhận 100 bạc.')});document.querySelectorAll('[data-upgrade]').forEach(b=>b.onclick=()=>{const k=b.dataset.upgrade;state.character.silver-=100;state.skills[k]++;state.character.power+=3;save();render();toast('Công pháp đã tăng cấp.')});document.querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{const key=b.dataset.equip;const item=state.inventory.find(i=>i.type==='Trang bị'&&i.slot===key);if(item){state.equipment[key]=item;state.character.power+=item.power;save();render();toast('Đã trang bị '+item.name)}});document.querySelector('#meditate')?.addEventListener('click',()=>{state.character.materials+=1;save();render();toast('Điều tức hoàn tất, nhận 1 điểm tu luyện.')})}
function render(){
 renderGame()
 if(state.user){
 const button=document.createElement('button')
 button.className='btn secondary'
 button.textContent='Đăng xuất · '+state.user.username
 button.onclick=logout
 document.querySelector('.auth-card,.topbar').append(button)
 }
}
async function boot(){
 try{state={...state,...await request('state',undefined,'GET')}}
 catch(status){
 if(status!==401){
 document.querySelector('#app').innerHTML='<button class="btn">Mất kết nối · Thử lại</button>'
 document.querySelector('#app button').onclick=boot
 return
 }
 }
 render()
}
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('account'):null
function notifySession(){channel?.postMessage('changed')}
if(channel)channel.onmessage=()=>location.reload()
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()})
openDb().catch(()=>{})
boot()
setInterval(()=>{if(state.activity)render()},30000)
