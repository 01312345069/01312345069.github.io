(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var c=document.getElementById('net');if(c&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var x=c.getContext('2d'),W,H,P=[],N=48;
function rs(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight}rs();addEventListener('resize',rs);
for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4});
(function f(){x.clearRect(0,0,W,H);for(var i=0;i<N;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
for(var j=i+1;j<N;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<150){x.strokeStyle='rgba(125,211,252,'+(1-d/150)*.5+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
x.fillStyle='rgba(125,211,252,.9)';x.beginPath();x.arc(p.x,p.y,2.2,0,6.3);x.fill()}requestAnimationFrame(f)})();}
var t=document.getElementById('typed');if(t){var w=JSON.parse(t.dataset.words),wi=0,ci=0,del=false;
(function ty(){var s=w[wi];t.textContent=s.slice(0,ci);if(!del&&ci<s.length)ci++;else if(del&&ci>0)ci--;else{del=!del;if(!del)wi=(wi+1)%w.length}
setTimeout(ty,del?45:(ci===s.length?1600:85))})();}
document.querySelectorAll('[data-count]').forEach(function(el){var n=+el.dataset.count,s=el.dataset.suffix||'',k=0;
var ob=new IntersectionObserver(function(es){if(es[0].isIntersecting){ob.disconnect();var iv=setInterval(function(){k++;el.textContent=k+s;if(k>=n)clearInterval(iv)},60)}});ob.observe(el)});
})();
