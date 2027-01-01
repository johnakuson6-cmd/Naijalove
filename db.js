js
const DB={
get(k,d){try{return JSON.parse(localStorage.getItem('naija_'+k))??d}catch(e){return d}},
set(k,v){localStorage.setItem('naija_'+k,JSON.stringify(v))},
user:{save(v){DB.set('user',v)},get(){return DB.get('user',null)}},
members:{save(v){DB.set('members',v)},get(){return DB.get('members',[])}},
likes:{add(id){let l=DB.get('likes',[]);if(!l.includes(id))l.push(id);DB.set('likes',l)},get(){return DB.get('likes',[])}},
matches:{save(v){DB.set('matches',v)},get(){return DB.get('matches',[])}},
chats:{save(v){DB.set('chats',v)},get(){return DB.get('chats',[])}},
groups:{save(v){DB.set('groups',v)},get(){return DB.get('groups',[])}},
gifts:{save(v){DB.set('gifts',v)},get(){return DB.get('gifts',[])}},
reports:{add(v){let r=DB.get('reports',[]);r.push(v);DB.set('reports',r)},get(){return DB.get('reports',[])}},
settings:{save(v){DB.set('settings',v)},get(){return DB.get('settings',{})}},
vip:{set(v){DB.set('vip',v)},get(){return DB.get('vip','Free')}},
diamonds:{set(v){DB.set('diamonds',v)},get(){return DB.get('diamonds',0)}},
coins:{set(v){DB.set('coins',v)},get(){return DB.get('coins',0)}},
wallet:{set(v){DB.set('wallet',v)},get(){return DB.get('wallet',0)}}
};
