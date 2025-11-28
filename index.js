let a = false;
let bth = document.getElementById('tT');

function text() {
    if (a) {
        bth.innerText = "dark";
    } else {
        bth.innerText = "light";
    }
}

bth.addEventListener('click', function (){
    let b = document.getElementsByTagName('body')[0];
    a = !a;
    text();

    b.classList.toggle('dark');
})