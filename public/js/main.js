(function(){
  var links = document.querySelectorAll('.nav-link');
  links.forEach(function(a){ if (a.getAttribute('href') === location.pathname) a.classList.add('active'); });
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function(){
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
})();


