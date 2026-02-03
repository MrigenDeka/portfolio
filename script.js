// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
// const navLinks = document.querySelector('.nav-links');
const navLinks = document.querySelector('.navSlide');
const Links = document.querySelectorAll('.navSlide li');

Links.forEach(li =>{
  const link = li.querySelector('a');
  link.addEventListener('click', () => {
    setTimeout(()=>{
      navLinks.classList.remove('active');
      menuToggle.innerHTML= '&#9776';
      times = false;
    }, 300);
  });
})

let times = false;
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  if(times == false){
    menuToggle.innerHTML= '&#10005';
    times = true;
  }else{
    menuToggle.innerHTML= '&#9776';
    times = false;
  }
});

// Animate skill progress when in view
const skills = document.querySelectorAll('.progress div');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  skills.forEach(skill => {
    const boxTop = skill.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      skill.style.width = skill.getAttribute('style').split(':')[1];
    }
  });
});


const toTop = document.getElementById('toTop');
const floatTop = document.getElementById('floatTop');

window.addEventListener('scroll', ()=>{
    // console.log(window.pageYOffset);
    if(window.pageYOffset > 500){
        floatTop.style.display = "block";
    }else{
        floatTop.style.display = "none";
    }
});

toTop.addEventListener('click', ()=>{
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});