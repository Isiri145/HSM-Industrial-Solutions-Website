const tabs = document.querySelectorAll('.work__button');
const contents = document.querySelectorAll('.work__content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {

        // remove active from all
        tabs.forEach(t => t.classList.remove('work-active'));
        contents.forEach(c => c.classList.remove('work-active'));

        // activate clicked
        tab.classList.add('work-active');
        document.querySelector(tab.dataset.target).classList.add('work-active');
    });
});

///////////////toggle icon navbar//////////////////////
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};
///////////////////////scroll sections active link/////////////
let sections=document.querySelectorAll('section');
let navLinks=document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset =sec.offsetTop -150;
        let height =sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top>=offset && top < offset +height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
    ///////////////////////////////////////////////////////sticky nav bar/////////
    let header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 100);
    ////////////////remove toggle icon and navbar when click navbar link scroll////////////////
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
    
};

///////////////////scroll reveal//////////////////
 ScrollReveal({ 
    //reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
 });

 ScrollReveal().reveal('.home-content, .heading, .section__title', { origin: 'top' });
 ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
 ScrollReveal().reveal('.home-content h3, .about-img', { origin: 'left' });
 ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });



///////////////////////typed js///////////////////////////////////
const typed1 = new Typed('.multiple-text',{
    strings: ['HSM Industrial Solutions', 'HSM Industrial Solutions', 'HSM Industrial Solutions'],
    typeSpeed: 100,
    backSpeed:100,
    backDelay:1000,
    loop: true
});

const typed2 = new Typed('.multiple1-text',{
    strings: ['LASER CUTTING SERVICES', 'LASER CUTTING SERVICES', 'LASER CUTTING SERVICES'],
    typeSpeed: 100,
    backSpeed:100,
    backDelay:1000,
    loop: true
});

const typed3 = new Typed('.multiple2-text',{
    strings: ['INDUSTRIES WE SERVE', 'INDUSTRIES WE SERVE', 'INDUSTRIES WE SERVE'],
    typeSpeed: 100,
    backSpeed:100,
    backDelay:1000,
    loop: true
});

const typed4 = new Typed('.multiple3-text',{
    strings: ['SERVICES WE OFFER', 'SERVICES WE OFFER', 'SERVICES WE OFFER'],
    typeSpeed: 100,
    backSpeed:100,
    backDelay:1000,
    loop: true
});

//////////////////faq section//////////////////////////
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(faq => {
            faq.classList.remove('active');
            faq.querySelector('.faq-answer').style.maxHeight = null;
        });
        if(!isActive){
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });

});