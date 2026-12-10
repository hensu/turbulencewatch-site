(function(){
var box=document.getElementById('rides');if(!box)return;
var API=/^(127\.0\.0\.1|localhost)$/.test(location.hostname)?'':'https://d1golbt8ia97pi.cloudfront.net';
var COL={0:'#D5E3F5',0.5:'#8ED1A5',1:'#F5A623',2:'#E5484D'};
function words(r){
  if(r.severe)return 'Severe turbulence forecast on '+r.severe+'% of the route';
  if(r.moderate)return 'Moderate turbulence forecast on '+r.moderate+'% of the route'+(r.light?', light on '+r.light+'%':'');
  if(r.light>=50)return 'Light bumps on much of the route ('+r.light+'%), nothing moderate or severe';
  if(r.light)return 'Mostly smooth, light bumps on '+r.light+'% of the route';
  return 'Smooth along the whole route';}
function when(r){
  if(!r.ahead)return 'Leaving now';
  var d=new Date(r.dep*1000);
  return 'Leaving in '+r.ahead+' hours <span>'+d.toLocaleString([], {weekday:'short',hour:'numeric',minute:'2-digit'})+' your time</span>';}
fetch(API+'/api/route?from='+box.dataset.from+'&to='+box.dataset.to).then(function(x){return x.json();}).then(function(d){
  if(!d.rides||!d.rides.length){box.innerHTML='<p class="fnote">The forecast for this route is not available right now. Please try again in a few minutes.</p>';return;}
  var go='/?from='+box.dataset.from+'&to='+box.dataset.to+'#top';
  box.innerHTML=d.rides.slice(0,1).map(function(r){
    return '<div class="ride"><div class="top"><div>'+when(r)+'</div><span>'+words(r)+'</span></div><div class="strip" role="img" aria-label="'+words(r)+'">'+
      r.levels.map(function(l){return '<i style="background:'+COL[l]+'"></i>';}).join('')+'</div><div class="ends"><span>'+box.dataset.from+'</span><span>'+box.dataset.to+'</span></div></div>';}).join('')+[6,12,24].map(function(h){
    return '<a class="ride locked" href="'+go+'"><div class="top"><div>Leaving in '+h+' hours</div><span>Check your flight to see this</span></div><div class="strip"></div></a>';}).join('')+
    '<p class="fnote">Flying later? <a href="'+go+'">Check your flight</a> to see the forecast for your own departure time, along the route your airline filed.</p>';
}).catch(function(){box.innerHTML='<p class="fnote">The forecast could not be loaded. Check your connection and reload the page.</p>';});
})();
