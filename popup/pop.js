let send=document.getElementById('open');
let card=document.getElementById('card');
let close=document.getElementById('close');

send.onclick=()=>{
    card.classList.remove('hide');
      send.classList.add('hide');
}

close.onclick=()=>{
    card.classList.add('hide');
    send.classList.remove('hide');
  
}