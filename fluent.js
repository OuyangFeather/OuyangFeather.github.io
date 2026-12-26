(function(){
  var items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(function(el){el.classList.add('in');});return;}
  var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -25px 0px'});
  items.forEach(function(el){observer.observe(el);});
  // Subtle depth response only for a precise pointer; no motion on touch devices.
  if(window.matchMedia&&window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    var visual=document.querySelector('.hero-visual');
    if(visual){
      visual.addEventListener('pointermove',function(ev){var r=visual.getBoundingClientRect();var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;visual.style.setProperty('--tiltx',(-y*2.3).toFixed(2)+'deg');visual.style.setProperty('--tilty',(x*2.3).toFixed(2)+'deg');});
      visual.addEventListener('pointerleave',function(){visual.style.removeProperty('--tiltx');visual.style.removeProperty('--tilty');});
    }
  }
})();
