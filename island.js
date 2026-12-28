const $ = id => document.getElementById(id);
const video = document.querySelector('video');
const play = $('play');
video.controls = false;
play.hidden = false;
function restorePoster() {
  video.controls = false;
  play.hidden = false;
  $('gameplay').classList.remove('playing');
}
play.onclick = async () => {
  play.hidden = true;
  video.controls = true;
  $('gameplay').classList.add('playing');
  try {
    await video.play();
    video.focus({preventScroll: true});
  } catch {
    restorePoster();
    if (video.error) location.href = video.src;
  }
};
video.onended = restorePoster;
function menu(open) {
  $('menu').setAttribute('aria-expanded', String(open));
  $('links').classList.toggle('open', open);
}
$('menu').onclick = () => menu(!$('links').classList.contains('open'));
document.addEventListener('click',e => {
  if (!e.target.closest('#menu')) menu(false);
});
document.addEventListener('keydown',e => {
  if (e.key==='Escape' && $('links').classList.contains('open')) {
    menu(false);
    $('menu').focus();
  }
});
document.addEventListener('focusin',e => { if (!e.target.closest('header')) menu(false); });
const albums = {
  'Dev 20': [
    ['dev20/meo-tren-dui','Ngủ quên trên đùi Bố'], ['dev20/nha-cua-bo','Năm phòng trong nhà của Bố'],
    ['dev20/dao-meo','Ngôi nhà trên Đảo Mèo'], ['dev20/king-kiwi','King Kiwi thách đấu'],
    ['dev20/bao-cat','Bão cát qua di tích'], ['dev20/vuon-cu-cai','Khu vườn tự vẽ'],
    ['dev20/dan-ong','Dẫn đàn ong qua đồng hoa'], ['dev20/kem-cuon','Ba cuộn kem trong vỏ dừa'],
    ['dev20/suoi-may','Suối Mây lúc chiều tối'], ['dev20/ngam-suoi','Ngâm mình cùng Pon'],
    ['dev20/ca-troi-len','Cá đầu đàn trồi lên'], ['dev20/ghe-dai','Nằm dài dưới bóng dù'],
    ['dev20/ban-moi','Alva, Lụa, Nefi và Pon'], ['dev20/ban-dai','Bữa tối ở Đảo Băng'],
    ['dev20/nha-ban-dem','Phòng khách lúc 21 giờ'], ['dev20/hien-nha','Hiên nhà trên Đảo Dừa'],
    ['dev20/can-long','Chơi cần lông'], ['dev20/nha-meo-dem','Nhà mèo sáng đèn'],
    ['dev20/may-bit','Máy trò chơi BIT'], ['dev20/dan-piano','Tập một bài'],
    ['dev20/dao-co-vat','Quét sạch cổ vật'], ['dev20/bao-tang','Bảo tàng trên cát'],
    ['dev20/ban-ve-vuon','Bản vẽ khu vườn'], ['dev20/quay-bo','Quay bơ ở xưởng sữa'],
    ['dev20/lo-ren','Lò rèn trên Đá Lửa'], ['dev20/an-kem','Mang kem ra bãi cát'],
    ['dev20/mu','Mũ kiwi, Valkyrie và burger'],
    ['dev20/hai-do','Hải đồ 17 bến'], ['dev20/menu','Màn hình đầu ở dưới nước'],
    ['dev20/menu-toi','Rạn san hô về đêm'], ['dev20/the-gioi','Thế giới của bạn']
  ],
  'Dev 19': [
    ['dev19/quang-truong','Quảng trường Bellmarket'],
    ['dev19/tiem-banh','Trong Christmas Bakery'], ['dev19/lo-ren','Gõ búa dưới chân Mount Ember'],
    ['dev19/tuan-loc','Đưa bánh gừng cho tuần lộc'], ['dev19/dai-ngam','Đài ngắm ở Vịnh Chuối Cong'],
    ['dev19/quang-truong-toi','Làng tuyết lên đèn'], ['dev19/thuy-cung','Bữa sáng trong Thủy cung'],
    ['dev19/tu-chup','Bố tự chụp trên Đảo Dừa'], ['dev19/len-sao','Cần câu lên ba sao'],
    ['dev19/nuong-banh','Mẻ croissant vừa vàng vỏ'], ['dev19/so-banh','Sổ bánh của Holly'],
    ['dev19/chuyen-gio','Chuyền giỏ về ổ'], ['dev19/lau-dai-cat','Mở đường cho Cua Dừa'],
    ['dev19/tuan-loc-di-cung','Một bé tuần lộc đi theo Bố'], ['dev19/dinh-doi','Chuông trên đỉnh đồi'],
    ['dev19/ho-bang','Hồ băng phía nam làng'], ['dev19/mui-bac','Lò rèn ở mũi bắc Đá Lửa'],
    ['dev19/tao-the-gioi','Sinh tồn hay Sáng tạo?'], ['dev19/menu-sang','Rạn san hô buổi sáng']
  ],
  'Khám phá': [
    ['islands/dua','Nắng sớm trên Đảo Dừa'], ['islands/meo','Đảo Mèo nhìn từ biển'], ['islands/bang','Toàn cảnh Frostbell Bay'],
    ['islands/da-lua','Đá Lửa và vòng đường mới'], ['islands/rung','Vịnh Chuối Cong'],
    ['islands/ca-phe','Đồi cà phê'], ['islands/bang-dem','Frostbell Bay về đêm'],
    ['islands/hoang-hon','Hoàng hôn trên biển'], ['islands/luu-ly','Bụi tre phát sáng'],
    ['screenshots/hien','Giờ nghỉ bên hiên quán'], ['islands/ca-he','Bến Cá Hề'],
    ['islands/cu-cai','Vườn rau trên Đảo Củ Cải'], ['islands/cacao','Rừng ca cao'],
    ['islands/ong-mat','Ghé nhà ong'], ['islands/suoi','Suối Mây'],
    ['islands/sua','Đàn bò bên đồi cỏ'], ['islands/cookie','Tiệm bánh giữa biển'],
    ['islands/cua-cuoi','Bến Cua Cười'], ['islands/cat','Kim tự tháp trên Đảo Cát'],
    ['screenshots/mit','Suối nhỏ ở Vịnh Chuối Cong'], ['screenshots/vuon','Vườn thống nhất trên Đảo Củ Cải'],
    ['dev19/serika','Hỏi chuyện Serika'], ['screenshots/mo','Trò chuyện với Mơ'], ['islands/dem','Đêm ở Đá Lửa']
  ],
  'Vào bếp': [
    ['dev20/kem-cuon','Ba cuộn kem trong vỏ dừa'], ['dev20/cuon-kem','Cuộn từng thanh kem'],
    ['dev20/quay-bo','Quay bơ ở xưởng sữa'],
    ['cooking/goi','Gỏi cuốn tôm miệt vườn'], ['dev19/tiem-banh','Trong Christmas Bakery'],
    ['dev19/nuong-banh','Mẻ croissant vừa vàng vỏ'], ['dev19/cuon-banh-trang','Cuốn cho chắc tay'],
    ['cooking/bep','Bếp nhà dưới hàng dừa'], ['cooking/nam','Sơ chế nấm'], ['dev19/so-banh','Sổ bánh của Holly']
  ],
  'Câu cá': [
    ['dev20/ca-troi-len','Cá đầu đàn trồi lên'],
    ['dev19/lo-ren','Gõ búa dưới chân Mount Ember'], ['dev19/len-sao','Cần câu lên ba sao'],
    ['fishing/bien','Thả câu từ bờ cát'], ['fishing/ho','Câu cá dung nham'],
    ['dev19/thuy-cung','Bữa sáng trong Thủy cung'], ['screenshots/bien-xanh','Giữa trời và biển']
  ],
  'Android': [
    ['dev20/an-menu','Menu thủy cung trên Android'], ['dev20/an-dao','Nút cảm ứng trên Đảo Dừa'],
    ['dev20/an-dao-meo','Ghé Đảo Mèo bằng cảm ứng'], ['dev20/an-hai-do','Chọn bến tiếp theo'],
    ['dev20/an-the-gioi','Mở lại thế giới cũ']
  ]
};
const groups = Object.values(albums);
const all = [...new Map(groups.flat().map(item=>[item[0],item])).values()];
const filters = document.querySelector('.filters');
const rail = document.querySelector('.rail');
const dialog = document.querySelector('dialog');
const asset = item => 'media/'+item[0]+'.webp';
let selected = [], active = 0, lastCard;
const step = () => rail.children[1].offsetLeft - rail.children[0].offsetLeft;
const first = () => Math.round(rail.scrollLeft/step());
const atEnd = () => rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
function update() {
  if (!rail.children.length) return;
  const n = atEnd() ? selected.length : Math.min(selected.length, first()+Math.round(rail.clientWidth/step()));
  $('count').textContent = n+' / '+selected.length;
  document.querySelector('.meter span').style.width = n/selected.length*100+'%';
  for (const id of ['next','prev']) $(id).hidden=rail.scrollWidth<=rail.clientWidth+2;
}
function move(sign) {
  const x = sign<0 && rail.scrollLeft<2 ? rail.scrollWidth : sign>0 && atEnd() ? 0 : (first()+sign)*step();
  rail.scrollTo({left:x,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('prev').onclick = () => move(-1);
$('next').onclick = () => move(1);
rail.onscroll = update;
new ResizeObserver(update).observe(rail);
function choose(filter,items) {
  for (const item of filters.children) item.setAttribute('aria-pressed',String(filter===item));
  selected = items;
  rail.replaceChildren(...items.map((item,i)=>{
    const button=document.createElement('button');
    button.className='card';
    const photo=new Image();
    photo.loading='lazy';
    photo.alt='';
    photo.src=asset(item);
    const text=document.createElement('strong');
    text.textContent=item[1];
    button.append(photo,text);
    button.onclick=()=>{
      lastCard=button;
      show(i);
      dialog.showModal();
    };
    return button;
  }));
  rail.scrollLeft=0;
  update();
}
for (const [name,items] of Object.entries({'Tất cả':all,...albums})) {
  const button=document.createElement('button');
  button.textContent=name;
  filters.append(button);
  button.onclick=()=>{
    choose(button,items);
  };
}
choose(filters.firstElementChild,all);
function show(index) {
  active=(index+selected.length)%selected.length;
  const item=selected[active];
  $('title').textContent=item[1];
  $('full').alt=item[1];
  $('full').src=asset(item);
  $('pos').textContent=(active+1)+' / '+selected.length;
}
$('older').onclick=()=>show(active-1);
$('newer').onclick=()=>show(active+1);
$('exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
dialog.onclose=()=>{lastCard?.focus({preventScroll:true})};
dialog.onkeydown=e=>{
  if (e.key==='ArrowLeft') show(active-1);
  if (e.key==='ArrowRight') show(active+1);
};
let start;
$('full').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
$('full').ontouchend=e=>{
  if (!start || e.touches.length) return;
  const dx=e.changedTouches[0].clientX-start.clientX;
  if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)*1.5) show(active-Math.sign(dx));
  start=null;
};
