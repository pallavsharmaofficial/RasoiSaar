/* Sample data only. Nothing here is a real customer, price list or phone number. */
(function(){
const I=(id,cat,n,h,price,art,o={})=>Object.assign({id,cat,n,h,price,art,veg:1,stock:true,d:'',dh:'',adds:[]},o);
window.SEED_CATS=[
 {id:'thali',n:'Thali',h:'थाली',g:'thali'},{id:'curry',n:'Sabzi and dal',h:'सब्ज़ी और दाल',g:'curry'},{id:'bread',n:'Roti and parantha',h:'रोटी और परांठा',g:'bread'},
 {id:'rice',n:'Rice and biryani',h:'चावल और बिरयानी',g:'rice'},{id:'snack',n:'Snacks',h:'नाश्ता',g:'snack'},{id:'drink',n:'Drinks',h:'पेय',g:'drink'},{id:'sweet',n:'Sweets and sides',h:'मीठा और साथ में',g:'sweet'}];
window.SEED_ADDS={roti:{n:'2 extra roti',h:'2 रोटी और',p:20},rice:{n:'Extra rice',h:'चावल और',p:30},curd:{n:'Curd',h:'दही',p:25},butter:{n:'Extra butter',h:'मक्खन और',p:15},cheese:{n:'Cheese',h:'चीज़',p:30},papad:{n:'Roasted papad',h:'भुना पापड़',p:10},pickle:{n:'Pickle',h:'अचार',p:5},egg:{n:'Boiled egg',h:'उबला अंडा',p:15}};
window.SEED_ITEMS=[
 I('t1','thali','Ghar jaisi thali','घर जैसी थाली',120,'thali',{best:1,d:'Dal, seasonal sabzi, 4 roti, rice, raita, salad',dh:'दाल, मौसमी सब्ज़ी, 4 रोटी, चावल, रायता, सलाद',adds:['roti','rice','curd','papad']}),
 I('t2','thali','Special paneer thali','स्पेशल पनीर थाली',180,'thali2',{best:1,d:'Shahi paneer, dal makhani, 4 roti, rice, raita, sweet',dh:'शाही पनीर, दाल मखनी, 4 रोटी, चावल, रायता, मीठा',adds:['roti','rice','papad']}),
 I('t3','thali','Mini lunch','मिनी लंच',80,'thali',{d:'One sabzi, 4 roti, pickle',dh:'एक सब्ज़ी, 4 रोटी, अचार',adds:['roti','curd']}),
 I('c1','curry','Rajma masala','राजमा मसाला',130,'rajma',{half:75,best:1,d:'Slow cooked, home style',dh:'धीमी आँच पर, घर जैसा',adds:['rice','roti']}),
 I('c2','curry','Chole','छोले',130,'chole',{half:75,adds:['rice','roti']}),
 I('c3','curry','Yellow dal tadka','पीली दाल तड़का',110,'dal',{half:65,adds:['rice','roti']}),
 I('c4','curry','Dal makhani','दाल मखनी',150,'makhani',{half:85,adds:['butter','roti']}),
 I('c5','curry','Shahi paneer','शाही पनीर',190,'shahi',{half:110,best:1,adds:['butter','roti']}),
 I('c6','curry','Palak paneer','पालक पनीर',180,'palak',{half:105,adds:['roti']}),
 I('c7','curry','Aloo gobhi','आलू गोभी',110,'aloo',{half:65,adds:['roti']}),
 I('c8','curry','Egg curry','अंडा करी',120,'egg',{veg:0,d:'2 eggs',dh:'2 अंडे',adds:['egg','rice']}),
 I('c9','curry','Chicken curry','चिकन करी',220,'chicken',{veg:0,half:130,d:'4 pieces in full, 2 in half',dh:'फुल में 4 पीस, हाफ में 2',adds:['rice','roti']}),
 I('b1','bread','Tawa roti','तवा रोटी',10,'roti'),
 I('b2','bread','Butter naan','बटर नान',35,'naan'),
 I('b3','bread','Aloo parantha','आलू परांठा',50,'parantha',{best:1,d:'With curd and pickle',dh:'दही और अचार के साथ',adds:['butter','curd','pickle']}),
 I('b4','bread','Paneer parantha','पनीर परांठा',80,'parantha',{d:'With curd and pickle',dh:'दही और अचार के साथ',adds:['butter','curd','pickle']}),
 I('r1','rice','Steamed rice','सादा चावल',60,'rice',{half:35}),
 I('r2','rice','Rajma chawal','राजमा चावल',100,'rajmarice',{best:1,adds:['curd','papad','pickle']}),
 I('r3','rice','Veg biryani','वेज बिरयानी',150,'biryani',{half:90,d:'With raita',dh:'रायते के साथ'}),
 I('r4','rice','Chicken biryani','चिकन बिरयानी',230,'biryani',{veg:0,half:140,d:'With raita',dh:'रायते के साथ',adds:['egg']}),
 I('s1','snack','Samosa, 2 pieces','समोसा, 2 पीस',30,'samosa'),
 I('s2','snack','Mixed pakora','मिक्स पकौड़ा',70,'pakora'),
 I('s3','snack','Veg momos, 8 pieces','वेज मोमोज़, 8 पीस',80,'momos',{adds:['cheese']}),
 I('s4','snack','Veg chowmein','वेज चाऊमीन',90,'noodles',{half:55}),
 I('s5','snack','Pav bhaji','पाव भाजी',110,'pavbhaji',{adds:['butter','cheese']}),
 I('s6','snack','Masala dosa','मसाला डोसा',100,'dosa',{stock:false}),
 I('d1','drink','Masala chai','मसाला चाय',20,'chai'),
 I('d2','drink','Sweet lassi','मीठी लस्सी',60,'lassi'),
 I('d3','drink','Nimbu pani','नींबू पानी',35,'nimbu'),
 I('d4','drink','Water bottle, 1 litre','पानी की बोतल, 1 लीटर',20,'water'),
 I('m1','sweet','Gulab jamun, 2 pieces','गुलाब जामुन, 2 पीस',50,'jamun'),
 I('m2','sweet','Kheer','खीर',60,'kheer'),
 I('m3','sweet','Boondi raita','बूंदी रायता',50,'raita'),
 I('m4','sweet','Green salad','हरा सलाद',40,'salad')];
const Z=(id,n,h,km,fee,min,eta,on=true)=>({id,n,h,km,fee,min,eta,on});
window.SEED_AREAS=[Z('a1','Sector 7','सेक्टर 7',0.8,0,99,20),Z('a2','Sector 6','सेक्टर 6',1.2,15,120,25),Z('a3','Sector 10','सेक्टर 10',1.6,20,149,25),Z('a4','Sector 12','सेक्टर 12',2.4,25,149,30),Z('a5','Ramphal Chowk','रामफल चौक',1.0,10,99,20),Z('a6','Palam','पालम',2.6,30,199,35),Z('a7','Sector 19','सेक्टर 19',3.2,35,199,35),Z('a8','Sector 21 Metro','सेक्टर 21 मेट्रो',4.1,45,249,40),Z('a9','Sector 23','सेक्टर 23',5.0,55,299,45,false)];
window.SEED_PLANS=[
 {id:'p1',n:'Trial, 3 days',h:'ट्रायल, 3 दिन',meals:3,price:240,d:'One meal a day. See if you like the taste.',dh:'रोज़ एक खाना। स्वाद देख लीजिए।'},
 {id:'p2',n:'Monthly, one meal',h:'महीना, एक समय',meals:26,price:1950,best:1,d:'Lunch or dinner, 26 meals',dh:'लंच या डिनर, 26 खाने'},
 {id:'p3',n:'Monthly, both meals',h:'महीना, दोनों समय',meals:52,price:3640,d:'Lunch and dinner, 52 meals',dh:'लंच और डिनर, 52 खाने'}];
window.SEED_WEEK=[
 [['Chole, jeera rice, 4 roti, salad','छोले, जीरा चावल, 4 रोटी, सलाद'],['Paneer bhurji, dal, 4 roti','पनीर भुर्जी, दाल, 4 रोटी']],
 [['Rajma, rice, 4 roti, raita','राजमा, चावल, 4 रोटी, रायता'],['Aloo gobhi, dal, 4 roti','आलू गोभी, दाल, 4 रोटी']],
 [['Kadhi pakora, rice, 4 roti','कढ़ी पकौड़ा, चावल, 4 रोटी'],['Lauki chana, 4 roti, kheer','लौकी चना, 4 रोटी, खीर']],
 [['Dal makhani, rice, 4 roti','दाल मखनी, चावल, 4 रोटी'],['Mix veg, dal, 4 roti','मिक्स वेज, दाल, 4 रोटी']],
 [['Bhindi, dal, 4 roti, rice','भिंडी, दाल, 4 रोटी, चावल'],['Matar paneer, 4 roti','मटर पनीर, 4 रोटी']],
 [['Aloo matar, dal, rice, 4 roti','आलू मटर, दाल, चावल, 4 रोटी'],['Veg pulao, raita, papad','वेज पुलाव, रायता, पापड़']],
 [['Sambar, rice, poriyal, papad','सांभर, चावल, पोरियल, पापड़'],['Baingan bharta, dal, 4 roti','बैंगन भरता, दाल, 4 रोटी']]];
window.SEED_COUPONS={NAYA50:{flat:50,min:299,n:'₹50 off above ₹299',h:'₹299 से ऊपर ₹50 की छूट'},GHAR10:{pct:10,max:60,min:199,n:'10% off above ₹199, up to ₹60',h:'₹199 से ऊपर 10% छूट, ₹60 तक'}};
const PPL=[['Sample: Asha','a1','Flat 12, Block B'],['Sample: Ravi','a2','House 48, Gali 3'],['Sample: Meenu','a4','Flat 305, Pocket 2'],['Sample: Imran','a5','PG, 2nd floor, room 6'],['Sample: Joseph','a3','Flat 81, Pocket 1'],['Sample: Kavita','a6','House 9, near temple'],['Sample: Deepak','a7','Flat 1204, Tower C']];
window.seedState=function(){
 const now=Date.now(),D=864e5,r=(s=>()=>(s=(s*48271)%2147483647)/2147483647)(20261);
 const items=JSON.parse(JSON.stringify(SEED_ITEMS)),areas=JSON.parse(JSON.stringify(SEED_AREAS));
 const orders=[];let no=101;
 const mk=(at,who,ids,o={})=>{const lines=ids.map(([id,q,half])=>{const it=items.find(x=>x.id===id);return{id,n:it.n,h:it.h,q,half:!!half,p:half?it.half:it.price,adds:[]}});
  const sub=lines.reduce((s,l)=>s+l.p*l.q,0),type=o.type||'delivery',a=areas.find(x=>x.id===who[1]),fee=type==='delivery'?(sub>=499?0:a.fee):0,pack=type==='dinein'?0:10;
  const ord=Object.assign({id:'o'+no,no:no++,at,type,name:who[0],phone:'',area:who[1],addr:type==='delivery'?who[2]:'',table:'',lines,sub,fee,pack,disc:0,coupon:'',total:sub+fee+pack,pay:'cod',paid:true,status:'done',src:'app',note:''},o);orders.push(ord);return ord};
 const sets=[[['t1',2]],[['c1',1],['b1',6]],[['r2',2],['d2',1]],[['t2',1]],[['b3',2],['d1',2]],[['c5',1],['b2',3]],[['s3',1],['s4',1]],[['r3',1],['m1',1]],[['c4',1],['r1',1],['b1',4]],[['t3',3]],[['c9',1],['b1',6]]];
 for(let d=6;d>=1;d--){const n=5+Math.floor(r()*4);for(let k=0;k<n;k++){const t=new Date(now-d*D);t.setHours(12+Math.floor(r()*9),Math.floor(r()*60),0,0);mk(+t,PPL[Math.floor(r()*7)],sets[Math.floor(r()*sets.length)],{pay:r()<.5?'upi':'cod',type:r()<.75?'delivery':'pickup'})}}
 const m0=new Date(now);m0.setHours(0,1,0,0);const ago=m=>Math.max(now-m*6e4,+m0);
 mk(ago(150),PPL[4],sets[1],{pay:'upi'});mk(ago(120),PPL[2],sets[5],{pay:'khata',paid:false});mk(ago(95),['Counter','a1',''],sets[4],{type:'dinein',table:'3',src:'counter'});
 mk(ago(38),PPL[1],sets[8],{status:'out',paid:false,eta:20});mk(ago(17),PPL[0],sets[2],{status:'cooking',pay:'upi',paid:false,eta:25,src:'phone'});mk(ago(3),PPL[3],[['t1',1],['s1',2]],{status:'new',paid:false,note:'Less spicy, please'});
 const S0=new Date(now-9*D),sub=(id,p,plan,slot,left,due,rotis,at)=>{const pl=SEED_PLANS.find(x=>x.id===plan);return{id,name:p[0],phone:'',area:p[1],addr:p[2],plan,slot,left,total:pl.meals,price:pl.price,due,rotis,start:at||dkey(S0),skips:{},log:{}}};
 const subs=[sub('s1',PPL[0],'p2','lunch',17,0,4),sub('s2',PPL[3],'p3','both',34,1640,5),sub('s3',PPL[2],'p2','dinner',3,0,4),sub('s4',PPL[4],'p2','lunch',18,950,3),sub('s5',PPL[1],'p3','both',35,0,4),sub('s6',PPL[5],'p2','lunch',2,0,4)];
 subs[3].skips[dkey(new Date(now))+'-lunch']=1;subs[1].skips[dkey(new Date(now+D))+'-dinner']=1;
 return{v:1,shop:{n:'Sample Rasoi, Dwarka',h:'सैंपल रसोई, द्वारका',open:true,from:'08:00',to:'22:30',phone:'',upi:'',addr:'Shop 4, Sector 7 market (sample)',freeAbove:499,pack:10,lunch:'10:00',dinner:'17:00'},
  cats:JSON.parse(JSON.stringify(SEED_CATS)),items,areas,adds:JSON.parse(JSON.stringify(SEED_ADDS)),plans:JSON.parse(JSON.stringify(SEED_PLANS)),week:JSON.parse(JSON.stringify(SEED_WEEK)),coupons:SEED_COUPONS,
  orders,subs,nextNo:no,pays:[{id:'x1',at:ago(200),amt:1950,mode:'upi',kind:'tiffin',who:PPL[0][0]}],exps:[{id:'e1',at:ago(300),n:'Vegetables',h:'सब्ज़ी',amt:480},{id:'e2',at:ago(260),n:'Milk and paneer',h:'दूध और पनीर',amt:350}],
  mine:{sub:null,orders:[],prof:{name:'',phone:'',addr:'',area:'a1'}},cart:[],fb:{}};
};
window.dkey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
})();
