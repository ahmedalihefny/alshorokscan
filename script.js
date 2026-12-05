const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));document.getElementById('year').textContent=new Date().getFullYear();
// Photo carousel with enlarged image viewing.
const slides=[...document.querySelectorAll('.gallery-slide')];let slideIndex=0;
const currentLabel=document.getElementById('gallery-current');const totalLabel=document.getElementById('gallery-total');if(totalLabel)totalLabel.textContent=slides.length;
function showSlide(index){if(!slides.length)return;slideIndex=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===slideIndex));if(currentLabel)currentLabel.textContent=slideIndex+1;}
document.querySelector('.gallery-prev')?.addEventListener('click',()=>showSlide(slideIndex-1));document.querySelector('.gallery-next')?.addEventListener('click',()=>showSlide(slideIndex+1));
const lightbox=document.getElementById('image-lightbox');const lightboxImage=lightbox?.querySelector('img');function closeLightbox(){lightbox?.classList.remove('open');}
document.querySelectorAll('.gallery-slide img').forEach(img=>img.addEventListener('click',()=>{lightboxImage.src=img.src;lightboxImage.alt=img.alt;lightbox.classList.add('open');}));
lightbox?.addEventListener('click',e=>{if(e.target===lightbox||e.target.classList.contains('lightbox-close'))closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showSlide(slideIndex-1);if(e.key==='ArrowLeft')showSlide(slideIndex+1);if(e.key==='Escape')closeLightbox();});
