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
  'Khám phá': [
    ['islands/dua','Nắng sớm trên Đảo Dừa'], ['screenshots/mit','Gặp Mít ở bến chuối'],
    ['islands/ca-phe','Đồi cà phê'], ['islands/da-lua','Miệng núi Đá Lửa'],
    ['screenshots/ban','Ra bến cùng bạn thú'], ['islands/ca-he','Quán cá nóc trên Đảo Cá Hề'],
    ['islands/hoang-hon','Hoàng hôn trên biển'], ['islands/luu-ly','Bụi tre phát sáng'],
    ['islands/bang','Hồ băng'], ['screenshots/hien','Giờ nghỉ bên hiên quán'],
    ['islands/cu-cai','Vườn rau trên Đảo Củ Cải'], ['islands/cacao','Rừng ca cao'],
    ['islands/ong-mat','Ghé nhà ong'], ['islands/rung','Vịnh Chuối Cong'],
    ['islands/suoi','Suối Mây'], ['islands/sua','Đàn bò bên đồi cỏ'],
    ['screenshots/mo','Một người bạn mới'], ['screenshots/vuon','Luống rau sau bếp'],
    ['islands/dem','Đêm ở Đá Lửa'], ['islands/cookie','Tiệm bánh giữa biển'],
    ['islands/cua-cuoi','Bến Cua Cười'], ['islands/cat','Bãi cát dưới nắng']
  ],
  'Vào bếp': [
    ['cooking/bep','Bếp nhà dưới hàng dừa'], ['cooking/nam','Sơ chế nấm'],
    ['cooking/goi','Gỏi cuốn miệt vườn'], ['banners/bua-toi','Mang bữa tối ra biển']
  ],
  'Câu cá': [
    ['fishing/bien','Thả câu từ bờ cát'], ['fishing/ho','Câu cá dung nham'],
    ['screenshots/bien-xanh','Giữa trời và biển']
  ],
  'Android': [
    ['serika-ultra','Gặp Serika ở Đảo Dừa'], ['coffee-ultra','Chèo bè đến Đảo Cà Phê'],
    ['kitchen-ultra','Về bếp lúc trưa'], ['graphics6','Chọn độ nét'],
    ['peel','Gọt theo từng đường dao'], ['cup','Nghiêng tay, rót đầy ly'],
    ['layout2','Đặt nút vừa tầm tay'], ['boat3','Nhận bè từ Serika'],
    ['map3','Chọn bến tiếp theo'], ['atsea3','Tự tay lái bè'],
    ['csave3','Thu hoạch ở Củ Cải'], ['baysaved35','Mít bên cầu gỗ'],
    ['save35','Bến Đá Lửa'], ['harvest4','Gieo lại một củ'],
    ['filled4','Xếp đủ bốn lớp nhân'], ['roll4','Cuốn cho chắc tay'], ['launch1','Chọn hành trình']
  ]
};
const groups = Object.values(albums);
const featured = [groups[0][1],groups[1][0],groups[2][1],groups[3][1],groups[0][8],groups[3][5],groups[0][3],groups[0][4]];
const all = [...new Set([...featured,...groups.flat()])];
const filters = document.querySelector('.filters');
const rail = document.querySelector('.rail');
const dialog = document.querySelector('dialog');
const asset = item => item[0].includes('/') ? 'media/'+item[0]+'.webp' : 'media/android/'+item[0]+'.png';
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
