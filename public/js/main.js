(function(){
  var links = document.querySelectorAll('.nav-link');
  links.forEach(function(a){ if (a.getAttribute('href') === location.pathname) a.classList.add('active'); });
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');
  var backdrop = document.querySelector('.nav-backdrop');
  if (toggle && nav) {
    toggle.addEventListener('click', function(){
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (backdrop) {
        backdrop.hidden = !isOpen;
      }
      document.documentElement.classList.toggle('no-scroll', isOpen);
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', function(){
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      backdrop.hidden = true;
      document.documentElement.classList.remove('no-scroll');
    });
  }
})();


