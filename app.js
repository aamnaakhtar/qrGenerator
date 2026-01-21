let text = document.querySelector('input');
let qrCode = document.querySelector('.qr-image');
let btn = document.querySelector('button');

const generateQrCode = () => {
    if (text.value.length) {
        qrCode.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text.value}">`;
        text.value = '';
        qrCode.classList.remove('hide');
    }
    else {
        text.classList.add('error');
        qrCode.classList.add('hide');
        setTimeout(() => { text.classList.remove('error'); }, 1000);
    }
}

btn.addEventListener('click', generateQrCode);