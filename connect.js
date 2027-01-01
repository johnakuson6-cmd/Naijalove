
let page=location.pathname.split('/').pop()||'index.html';
let open=['index.html','login.html','signup.html','privacy.html','create.html','profile.html',''];
if(!open.includes(page)&&!localStorage.getItem('pi_uid'))location.href='login.html';
