// Kiểm tra dữ liệu bài học: node noi-dung/kiem.js
global.window=global;require('./lop10.js');require('./lop11.js');require('./lop12.js');
const E=[];let n={bai:0,q:0,cau:0};const kd=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
for(const[k,b]of Object.entries(BAI)){n.bai++;const e=(c,m)=>{if(!c)E.push(k+' '+m)};
 for(const x of['hinh','mon','ph','mo','th'])e(b[x],'thiếu '+x);
 e(b.v.length===6,'v '+b.v.length);
 for(const s of b.v){e('hlfcqk'.includes(s[0]),'kiểu');for(const i of s.slice(3)){const p=i.split('|');e(p.length===(s[0]==='c'?4:3),'cảnh: '+i);n.cau++}if(s[0]==='c')e(s[1].split('#').length===3,'cột')}
 e(b.q.length===6,'q');n.q+=b.q.length;for(const q of b.q){const p=q.split('|');e(p.length===5&&new Set(p.slice(1,4)).size===3,'q: '+q)}
 e(b.p.length>=5,'p');for(const p of b.p)e(p.split('|').length===2,'p '+p);e(new Set(b.p.map(p=>p.split('|')[1])).size===b.p.length,'p trùng');
 e(b.f.length===4,'f');for(const f of b.f)e((f.match(/\[[^\]]+\]/g)||[]).length===1,'f '+f);
 const w=[...b.f.map(f=>f.match(/\[(.+)\]/)[1]),...b.fx];e(new Set(w).size===w.length,'f trùng từ');
 for(const i of b.i){const p=i.split('|');e(p.length===3&&b.s[+p[1]],'i '+i)}b.s.forEach((_,j)=>e(b.i.some(i=>i.split('|')[1]==j),'nhóm rỗng '+j));
 e(b.c.length===6,'c '+b.c.length);b.c.slice(2).forEach(r=>e(r.split('|').length===2,'c '+r));for(const r of b.c.slice(2)){const[a,h]=r.split('|');e(!kd(h).toUpperCase().includes(kd(a)),'lộ đáp án: '+r)}
 e(b.n.length===3,'n');for(const x of b.n){const[a,h]=x.split('|');e(a.split(' ').every(t=>t.length<=9),'từ dài '+a);e(!kd(h).toUpperCase().includes(kd(a)),'lộ '+x)}
}
console.log(n,E.length?E:'không lỗi');process.exit(E.length?1:0);

// Phần thêm cho video (video-them.js)
{eval(require('fs').readFileSync(__dirname+'/video-them.js','utf8'));const L=[];for(const[k,b]of Object.entries(BAI)){const v=b.v;if(v.map(s=>s[0]).join('').replace(/[hlfcq]/g,'.')!=='d..b...sdk')L.push(k+' thứ tự cảnh '+v.map(s=>s[0]).join(''));
 for(const s of v)for(const x of s.slice(3)){const p=x.split('|');if(s[0]==='d'&&!/^(Minh|Lan|Bít)(:(vui|lo|nghi))?$/.test(p[0]))L.push(k+' nhân vật '+x);if(s[0]==='b'&&(p.length!==4||isNaN(p[1])))L.push(k+' biểu đồ '+x);if(s[0]==='s'&&(p.length!==3||!/^[01]$/.test(p[1])))L.push(k+' đúng sai '+x)}}console.log('video-them:',L.length?L:'không lỗi')}
