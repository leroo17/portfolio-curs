const tabButtons = document.querySelectorAll('.design-list__item');
const tabDescriptions = document.querySelectorAll('.design__descr');
const tabImages = document.querySelectorAll('.design-images');

const changeContent = (array, value) => {
            array.forEach((el, indexImage) => {
            if(el.dataset.tabsField === value) {
                el.classList.remove('hidden')
            } else {
                el.classList.add('hidden')
            }
        })
    
}


tabButtons.forEach((tabButton, index) => {
    tabButton.addEventListener('click', (e) => {
        
        const dataValue = tabButton.dataset.tabsHandler

        // tabDescriptions.forEach((descr, indexDescr) => {
        //     if(descr.dataset.tabsField === dataValue) {
        //         descr.classList.remove('hidden')
        //     } else {
        //         descr.classList.add('hidden')
        //     }
        // })
        // tabImages.forEach((image, indexImage) => {
        //     if(image.dataset.tabsField === dataValue) {
        //         image.classList.remove('hidden')
        //     } else {
        //         image.classList.add('hidden')
        //     }
        // })

        changeContent(tabImages, dataValue)
        changeContent(tabDescriptions, dataValue)

        tabButtons.forEach((btn) => {
            if(btn === e.target) {
                btn.classList.add('design-list__item_active')
            } else {
                btn.classList.remove('design-list__item_active')
            }
        })
    })
})