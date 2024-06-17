import Splide from "@splidejs/splide";
document.addEventListener('DOMContentLoaded', function () {
    const splid = new Splide('.splide', {
        arrows: false,
        autoplay: true,
        rewind: true
    });
    splid.mount();
    new Splide('#imgspl', {
        type: "fade",
        arrows: false,
        drag: false,
        pagination: false

    }).sync(splid).mount();
});

const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
    if(document.getElementById('mainBG') != null ){
        localStorage.setItem('color-theme', 'dark');
        document.getElementById('mainBG').classList.remove("bgLight");
        document.getElementById('mainBG').classList.add("bgDark");
    }
} else {
    localStorage.setItem('color-theme', 'light');
    themeToggleDarkIcon.classList.remove('hidden');
}

const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
            if(document.getElementById('mainBG') != null ){
                document.getElementById('mainBG').classList.remove("bgLight");
                document.getElementById('mainBG').classList.add("bgDark");
            }
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
            if(document.getElementById('mainBG') != null){
                document.getElementById('mainBG').classList.remove("bgDark");
                document.getElementById('mainBG').classList.add("bgLight");
            }
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
            
            
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');

        }
    }
    
});


const dlCard = document.getElementsByClassName("opt");
    for (let element of dlCard) {
        element.addEventListener('click', function () {
            if(element.classList.contains('close')) {
                element.classList.remove('close');
                element.classList.add('open')
                for(let elm of dlCard) {
                    if (elm !== element && elm.classList.contains('open')) {
                        elm.classList.remove('open');
                        elm.classList.add('close');
                    }
                }
            }
        })
    }