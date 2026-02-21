let button = document.getElementById("start")
let carousel = document.getElementById('carousel')
let buttons = document.getElementById('buttons')

button.addEventListener('click', (e) => {
    const main = document.querySelector(".main")
    const subtitle = document.querySelector(".subtitle")
    const selectedImg = document.querySelector('.carousel .selected img')
    const imageSrc = selectedImg ? selectedImg.src : 'images/heart.jpg'

    main.style.display = "flex"
    button.style.display = "none"
    carousel.style.display = "none"
    buttons.style.display = "none"
    if (subtitle) subtitle.style.display = "none"

    if (typeof window.startPuzzle === 'function') {
        window.startPuzzle(imageSrc)
    }
})