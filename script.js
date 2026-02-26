function reveal(){
  let reveals = document.querySelectorAll(".reveal");

  reveals.forEach(section => {
    let windowHeight = window.innerHeight;
    let elementTop = section.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);