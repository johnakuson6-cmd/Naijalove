
let s=document.createElement('script');
s.src='https://sdk.minepi.com/pi-sdk.js';
document.head.appendChild(s);
let piReady=new Promise(r=>s.onload=()=>{Pi.init({version:'2.0',sandbox:true});r()});
async function piLogin(){
try{
await piReady;
const auth=await Pi.authenticate(['username','payments'],p=>{});
localStorage.setItem('pi_uid',auth.user.uid);
localStorage.setItem('pi_username',auth.user.username);
try{await DB.user.save({username:auth.user.username,uid:auth.user.uid})}catch(e){}
alert('Welcome '+auth.user.username);
location.href='discover.html';
}catch(e){alert('Pi login failed: '+e.message)}
}
async function piPay(amount,memo){
try{
await piReady;
await Pi.createPayment({amount:amount,memo:memo,metadata:{}},{
onReadyForServerApproval:id=>console.log(id),
onReadyForServerCompletion:(id,txid)=>alert('Payment successful'),
onCancel:id=>alert('Payment cancelled'),
onError:(e,id)=>alert('Payment error: '+e.message)
});
}catch(e){alert('Pi payment failed: '+e.message)}
}
