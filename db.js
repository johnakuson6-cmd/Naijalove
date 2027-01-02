alert('db loaded');
const DB={get(k,d){try{return JSON.parse(localStorage.getItem('naija_'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('naija_'+k,JSON.stringify(v));DB.sync(k,v)}};
['user','members','matches','chats','groups','gifts','settings','vip','diamonds','coins','wallet'].forEach(n=>DB[n]={save(v){DB.set(n,v)},set(v){DB.set(n,v)},get(d){return DB.get(n,d)}});
DB.likes={add(id){let l=DB.get('likes',[]);if(!l.includes(id))l.push(id);DB.set('likes',l)},get(d){return DB.get('likes',d)}};
DB.reports={add(v){let r=DB.get('reports',[]);r.push(v);DB.set('reports',r)},get(d){return DB.get('reports',d)}};
DB.ready=new Promise(res=>{let s=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/10.12.2/firebase-'+n+'-compat.js');(function load(i){if(i>=s.length)return res();let e=document.createElement('script');e.src=s[i];e.onload=()=>load(i+1);document.head.appendChild(e)})(0)});
DB.sync=async(k,v)=>{try{await DB.ready;if(!firebase.apps.length)firebase.initializeApp({apiKey:"AIzaSyBQyG_VlPwNefjmBK0ajIY9z_HS7lCTM9I",authDomain:"naijalove-b568f.firebaseapp.com",projectId:"naijalove-b568f",storageBucket:"naijalove-b568f.firebasestorage.app",messagingSenderId:"472337389477",appId:"1:472337389477:web:2887303b1bffbf76ebfa4c"});let u=firebase.auth().currentUser||(await firebase.auth().signInAnonymously()).user;await firebase.firestore().collection('users').doc(u.uid).set({[k]:v,updatedAt:Date.now()},{merge:true});console.log('Firebase saved',k)}catch(e){console.error(e);alert('Firebase error: '+e.message)}}
DB.ready.then(()=>alert('firebase '+typeof firebase));
DB.ready.then(()=>alert('me '+JSON.stringify(DB.me)));
DB.set('test',{name:'test123'});
