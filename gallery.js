const dialog=document.querySelector('.lightbox');
if(dialog){
 const cards=[...document.querySelectorAll('.art')];
 const expanded=dialog.querySelector('img');
 let current=0;
 function display(index){current=(index+cards.length)%cards.length;const source=cards[current].querySelector('img');expanded.src=source.src;expanded.alt=source.alt;}
 function close(){dialog.close();}
 cards.forEach((card,index)=>card.addEventListener('click',()=>{display(index);dialog.showModal();document.body.style.overflow='hidden';}));
 dialog.querySelector('.close').addEventListener('click',close);
 dialog.addEventListener('click',event=>{if(event.target===dialog)close();});
 dialog.addEventListener('close',()=>{document.body.style.overflow='';cards[current].focus();});
 dialog.querySelector('.previous').addEventListener('click',()=>display(current-1));
 dialog.querySelector('.next').addEventListener('click',()=>display(current+1));
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();display(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();display(current-1);}});
}
