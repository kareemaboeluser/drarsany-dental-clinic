(function(){
  var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var rows=$$('.row');
  rows.forEach(function(r){
    var h=r.querySelector('.row__h');
    h.addEventListener('click',function(){
      var open=!r.classList.contains('is-open');
      rows.forEach(function(o){
        o.classList.remove('is-open');
        o.querySelector('.row__h').setAttribute('aria-expanded','false');
      });
      if(open){ r.classList.add('is-open'); h.setAttribute('aria-expanded','true'); }
    });
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero .col,.row,.doc__l li').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
