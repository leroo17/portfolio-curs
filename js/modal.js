const modalButton = document.querySelector('.more');
const modalCloseButton = document.querySelector('.modal__close');
const modal = document.querySelector('.modal');
const overlay = modal.querySelector('.overlay');

console.log(modalButton);
console.log(modal);

modalButton.addEventListener('click', () => {
    modal.classList.remove('hidden')
})

overlay.addEventListener('click', () => {
    modal.classList.add('hidden')

})

modalCloseButton.addEventListener('click', () => {
    modal.classList.add('hidden')
})