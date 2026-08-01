// Scroll-reveal via IntersectionObserver
// Content is visible by default (see styles.css). This only ADDS the
// fade-in animation for browsers that support it — it never hides content.
(function(){
  var items = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    return; // leave content visible as-is
  }
  items.forEach(function(el){ el.classList.add('reveal-init'); });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  items.forEach(function(el){ io.observe(el); });
})();

// Mobile nav toggle
(function(){
  var btn = document.getElementById('navToggle');
  var nav = document.getElementById('navLinks');
  if(!btn || !nav) return;
  btn.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click', function(){
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();
