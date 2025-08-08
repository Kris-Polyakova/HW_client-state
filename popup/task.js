const popup = document.getElementById('subscribe-modal');
const closeBtn = document.querySelector('.modal__close_times');

function getCookie (name) {
    const value = "; " + document.cookie;
    let parts = value.split("; " + name + "=");
    if (parts.length === 2) {
        return parts.pop().split(";").shift();
    }
}

let isShow = getCookie('popupIsShow');

if(!isShow) {
    popup.classList.add('modal_active');

    closeBtn.addEventListener('click', () => {
        document.cookie = 'popupIsShow=true'
        popup.classList.remove('modal_active');
    });
}

