/* Cloudflare Web Analytics: cookieless page views. Loads only on the live host,
   so deploy previews and local runs are not counted. */
(function(){
  if(location.hostname!=='scalestreet.com') return;
  var s=document.createElement('script'); s.defer=true;
  s.src='https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon','{"token": "99bbb802c60d4023ae339542653bb57a"}');
  document.head.appendChild(s);
})();
