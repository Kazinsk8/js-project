
function openModal(modalSelector, modalTimerID){
    const modal = document.querySelector(modalSelector);
    modal.classList.add('show');
    modal.classList.remove('hide');
    document.body.style.overflow = 'hidden';
    console.log(modalTimerID);  
    if(modalTimerID){
        clearInterval(modalTimerID);
    }
    
}
function closeModal(modalSelector){
    const modal = document.querySelector(modalSelector);
    modal.classList.add('hide');
    modal.classList.remove('show');
    document.body.style.overflow = '';        
}

function modal(triggerSelector, modalSelector, modalTimerID){

    const modalTrigger = document.querySelectorAll(triggerSelector),
          modal = document.querySelector(modalSelector);
          

    modalTrigger.forEach((item)=>{
        item.addEventListener('click', () => openModal(modalSelector, modalTimerID))
    })

    
    // If user will click somewhere outside the modal window it will be closed
    modal.addEventListener('click', (event) =>{
        if(event.target == modal || event.target.getAttribute('data-close') == ''){
            closeModal(modalSelector);
        }
    })

    document.addEventListener('keydown', (event) =>{
        if(event.code === 'Escape' && modal.classList.contains('show')){
            closeModal(modalSelector);
        }
    })

    

    function showEventListenerByScroll(){
        if(window.pageYOffset + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 1){
            openModal(modalSelector, modalTimerID);
            removeEventListener('scroll',showEventListenerByScroll);
        }
    }

    window.addEventListener('scroll',showEventListenerByScroll)
}

export default modal;
export {closeModal};
export{openModal};