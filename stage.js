const lightbox=document.querySelector('.stage-lightbox');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{const image=lightbox.querySelector('img');image.src=button.dataset.image;image.alt=button.querySelector('img').alt;lightbox.showModal();}));
lightbox.querySelector('.close').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
