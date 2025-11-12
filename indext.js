let password= document.getElementById('pass');
let lockIcon= document.getElementById('lock');

lockIcon.addEventListener('click', ()=>{
    let passValue = password.value;
    if (password.type=='password' && passValue) {
        password.type='text'
        lockIcon.classList.remove('fa-eye-slash')
        lockIcon.classList.add('fa-eye');
        lockIcon.style.color='#0a0f35';
    } else {
        password.type='password'
          lockIcon.classList.add('fa-eye-slash');
        lockIcon.style.color='#2005cbff';

    }
})