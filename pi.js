
let s=document.createElement('script');
s.src='https://sdk.minepi.com/pi-sdk.js';
document.head.appendChild(s);
s.onload=()=>Pi.init({version:'2.0',sandbox:true});

async function piLogin(){
  try{
    const auth=await Pi.authenticate(['username','payments'],p=>console.log('Incomplete',p));
    DB.user.save({username:auth.user.username,uid:auth.user.uid});
    alert('Welcome '+auth.user.username);
    location.href='discover.html';
  }catch(e){alert('Pi login failed: '+e)}
}

async function piPay(amount,memo){
  try{
    await Pi.createPayment({amount:amount,memo:memo,metadata:{type:memo}},{
      onReadyForServerApproval:id=>console.log('Approve',id),
      onReadyForServerCompletion:(id,tx)=>{alert('Payment complete');console.log(id,tx)},
      onCancel:id=>alert('Payment cancelled'),
      onError:(e,id)=>alert('Payment error: '+e)
    });
  }catch(e){alert('Pi payment failed: '+e)}
}
