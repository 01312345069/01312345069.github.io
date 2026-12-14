(function(){
var c=document.getElementById('net');
if(c&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var x=c.getContext('2d'),W,H,P=[];
function size(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];for(var i=0;i<Math.min(46,W/22);i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3})}
function draw(){x.clearRect(0,0,W,H);
for(var i=0;i<P.length;i++){var a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
x.fillStyle='rgba(56,189,248,.7)';x.beginPath();x.arc(a.x,a.y,2,0,6.3);x.fill();
for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.strokeStyle='rgba(56,189,248,'+(.25*(1-d/130))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
requestAnimationFrame(draw)}
size();addEventListener('resize',size);draw()}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(n){if(n.isIntersecting){n.target.classList.add('in');io.unobserve(n.target)}})},{threshold:.1});els.forEach(function(n){io.observe(n)})}else{els.forEach(function(n){n.classList.add('in')})}
})();
