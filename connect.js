
['db.js','pi.js'].forEach(s=>{if(!document.querySelector(`script[src="${s}"]`)){let x=document.createElement('script');x.src=s;document.head.appendChild(x)}});
let page=location.pathname.split('/').pop()||'index.html';
let open=['index.html','login.html','signup.html','privacy.html','create.html','profile.html',''];
let user=localStorage.getItem('piUser')||localStorage.getItem('user');
let profile=localStorage.getItem('profile')||localStorage.getItem('myProfile');
if(!open.includes(page)&&!user)location.href='index.html';
else if(!open.includes(page)&&user&&!profile)location.href='create.html';
