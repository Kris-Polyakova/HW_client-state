const form = document.getElementById('signin__form');
const signin = document.getElementById('signin')
const signinBtn = document.getElementById('signin__btn');
const inputs = document.querySelectorAll('.control');
const isUser = localStorage.getItem('userId');
const userId = document.getElementById('user_id');
const welcome = document.getElementById('welcome');

if (isUser) {
    signin.classList.remove('signin_active');
    userId.textContent = isUser;
    welcome.classList.add('welcome_active');
} else {
    signinBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        let xhr = new XMLHttpRequest();
        xhr.open('POST', 'https://students.netoservices.ru/nestjs-backend/auth');
        xhr.send(data);
        
        xhr.onload = function() {  
            let responseObj = xhr.responseText;  
            try {
                let response = JSON.parse(responseObj);
                if (response.success) {
                    localStorage.userId = response['user_id'];
                    userId.textContent = localStorage.getItem('userId');
                    welcome.classList.add('welcome_active');
                    signin.classList.remove('signin_active');
                } else {
                    alert('Неверный логин/пароль');
                }
            } catch {
                alert('Ошибка чтения JSON.');
            }
        };
    });
}







