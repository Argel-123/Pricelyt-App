let intro = document.querySelector('.splashscreen');
let logospan = document.querySelectorAll('.logo');
let logoimg = document.querySelector('.logoimg');
let logoheader = document.querySelector('.logo-header');
const progress = document.querySelector('.loader');

window.addEventListener("DOMContentLoaded",()=>{
    setTimeout(()=>{
        
        // logospan.forEach((span,idx)=>{
        //     setTimeout(()=>{
        //         span.classList.add('active');
        //     },(idx + 1)*400);
        // });

        setTimeout(() => {
            logoheader.classList.add('active');
            progress.setAttribute('id','play-animation');
            // next page
            // setTimeout(()=>{
            //     window.location.href='login.html'
            // })
        });
        setTimeout(() => {
            logoimg.classList.remove('active');
            logoheader.classList.remove('active');
            logoheader.classList.add('fade');
            logoimg.classList.add('fade');
            // next page
            intro.classList.add('active');
            setTimeout(()=>{
                // progress.removeAttribute('id','play-animation');
                // progress.setAttribute('id','play-animation');
                window.location.href='login.html'
            },1000)
        },5800);
        setTimeout(()=>{
            logoimg.classList.add('active');
        });
        
    });
});