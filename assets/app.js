(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const fa=n=>new Intl.NumberFormat('fa-IR',{useGrouping:false}).format(n);
const today=new Date(); today.setHours(0,0,0,0);
const dayFormat=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric'}), monthFormat=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{month:'long',year:'numeric'});
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
$('.menu')?.addEventListener('click',e=>{const open=$('header nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',open)});
$$('header nav a').forEach(a=>a.addEventListener('click',()=>{$('header nav').classList.remove('open');$('.menu')?.setAttribute('aria-expanded','false')}));
$$('.calendar').forEach(cal=>{
 let selected='', shown=new Date(today);
 const render=()=>{
  const curDay=Number(dayFormat.format(shown).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)));
  let start=new Date(shown);start.setDate(start.getDate()-curDay+1);
  $('.month strong',cal).textContent=monthFormat.format(start);
  const grid=$('.days',cal);grid.replaceChildren();
  for(let i=0;i<(start.getDay()+1)%7;i++){const sp=document.createElement('span');sp.setAttribute('aria-hidden','true');grid.append(sp)}
  const month=monthFormat.format(start);
  for(let i=0;i<32;i++){
   let date=new Date(start);date.setDate(start.getDate()+i);if(monthFormat.format(date)!==month)break;
   const b=document.createElement('button');b.type='button';b.textContent=dayFormat.format(date);b.dataset.date=iso(date);b.disabled=date<today;b.setAttribute('aria-label',new Intl.DateTimeFormat('fa-IR',{dateStyle:'full'}).format(date));b.setAttribute('aria-pressed',String(selected===b.dataset.date));b.classList.toggle('active',selected===b.dataset.date);
   b.addEventListener('click',()=>{selected=b.dataset.date;cal.dataset.selected=selected;$$('.days button',cal).forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});const s=cal.closest('.scheduler');$('.status',s).textContent='تاریخ انتخاب شد؛ ساعت جلسه را انتخاب کنید.';});grid.append(b);
  }
 };
 $$('[data-month]',cal).forEach(b=>b.addEventListener('click',()=>{
  const d=Number(dayFormat.format(shown).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)));shown.setDate(shown.getDate()-d+1);shown.setDate(shown.getDate()+(b.dataset.month==='1'?33:-3));render();
 }));render();
});
$$('.slots').forEach(group=>$$('.slot',group).forEach(b=>b.addEventListener('click',()=>{$$('.slot',group).forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})})));
$$('.confirm').forEach(b=>b.addEventListener('click',()=>{const s=b.closest('.scheduler'),date=$('.calendar',s).dataset.selected,time=$('.slot.active',s);$('.status',s).textContent=date&&time?'تاریخ و ساعت انتخاب شد. این نسخه نمایشی است؛ نوبت واقعی ثبت نمی‌شود.':'لطفاً ابتدا تاریخ و ساعت جلسه را انتخاب کنید.'}));
$$('.booking-form').forEach(f=>{$('[type=date]',f).min=iso(today);f.addEventListener('submit',e=>{e.preventDefault();$('output',f).textContent='اطلاعات تکمیل شد. این نسخه پیش‌نمایش است؛ اطلاعات شما ارسال نشده و نوبتی ثبت نشده است.'})});
$$('.topic').forEach(b=>b.addEventListener('click',()=>{$$('.topic').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.topic-main>.button').textContent=`ادامه و رزرو مشاوره — ${b.dataset.topic}`}));
const modal=$('#modal'),content=$('.modal-content',modal);
$('.close-modal',modal)?.addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>{$('video',modal)?.pause()});
$('.video-poster')?.addEventListener('click',()=>{content.replaceChildren();const h=document.createElement('h2');h.textContent='معرفی من و رویکردم';const p=document.createElement('p');p.textContent='فایل ویدیوی معرفی هنوز اضافه نشده است. برای پیش‌نمایش می‌توانید ویدیوی خودتان را از دستگاه انتخاب کنید؛ فایل جایی ارسال نمی‌شود.';const input=document.createElement('input');input.type='file';input.accept='video/*';input.setAttribute('aria-label','انتخاب ویدیوی معرفی');input.addEventListener('change',()=>{if(!input.files[0])return;const old=$('video',content);old?.remove();const video=document.createElement('video');video.controls=true;video.autoplay=true;const url=URL.createObjectURL(input.files[0]);video.src=url;video.addEventListener('loadeddata',()=>URL.revokeObjectURL(url),{once:true});content.append(video)});content.append(h,p,input);modal.showModal()});
$$('.article-open').forEach(b=>b.addEventListener('click',()=>{content.replaceChildren();const h=document.createElement('h2'),p=document.createElement('p');h.textContent=b.dataset.title;p.textContent='این بخش برای مقاله‌های لیلا جبلی در نظر گرفته شده است. متن نهایی مقاله هنوز افزوده نشده است.';content.append(h,p);modal.showModal()}));
const chips=$('.date-chips');if(chips){for(let i=1;i<=5;i++){const d=new Date(today);d.setDate(d.getDate()+i);const b=document.createElement('button');b.className='date-chip';b.type='button';b.setAttribute('aria-pressed','false');const label=new Intl.DateTimeFormat('fa-IR',{weekday:'long'}).format(d);const small=new Intl.DateTimeFormat('fa-IR',{month:'short',day:'numeric'}).format(d);b.innerHTML=`${label}<span>${small}</span>`;b.addEventListener('click',()=>{$$('.date-chip').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})});chips.append(b)}$('.glass-confirm').addEventListener('click',()=>{$('.glass-book .status').textContent=$('.date-chip.active')&&$('.slot.active')?'انتخاب شد؛ نسخه نمایشی، بدون ثبت نوبت.':'لطفاً روز و ساعت را انتخاب کنید.'})}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(items=>items.forEach(x=>{if(x.isIntersecting){x.target.classList.add('reveal');observer.unobserve(x.target)}}),{threshold:.08});$$('.section,.service-cards article,.journal-section').forEach(el=>observer.observe(el))}
})();
