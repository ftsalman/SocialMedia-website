
const settingsMenu = document.querySelector('.selct-menu')

const darkBtn = document.getElementById('dark-btn')

function settingsMenuToggle(){

    settingsMenu.classList.toggle('selct-menu-height')

}



darkBtn.onclick = function(){

    darkBtn.classList.toggle('dark-btn-on')
    document.body.classList.toggle('theme-dark')

   
    if(localStorage.getItem('theme') == 'light'){
        localStorage.setItem('theme','dark');
    }else{
        localStorage.setItem('theme','light');
    }
   
}


if(localStorage.getItem('theme') == 'light'){
    
    darkBtn.classList.remove('dark-btn-on')
    document.body.classList.remove('theme-dark')


}else if(localStorage.getItem('theme') == 'dark'){
    
    darkBtn.classList.add('dark-btn-on');
    document.body.classList.add('theme-dark');

}else{

    localStorage.setItem('theme','light');
}

