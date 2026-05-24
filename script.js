// Smooth Scroll

document.querySelectorAll('a[href="#"]').forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});