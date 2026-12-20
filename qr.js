/* QR v3-L byte mode, mask 0, for ASCII book identifiers <=53 bytes. */
function libraryQR(text){
 if(!/^[\x20-\x7e]{1,53}$/.test(text))throw Error('qr');
 const bits=[],put=(n,k)=>{for(let i=k-1;i>=0;i--)bits.push((n>>i)&1)};
 put(4,4);put(text.length,8);for(const c of text)put(c.charCodeAt(0),8);
 put(0,Math.min(4,440-bits.length));while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((n,b)=>(n<<1)|b,0));
 for(let i=0;data.length<55;i++)data.push(i%2?17:236);
 const gf=(a,b)=>{let p=0;while(b){if(b&1)p^=a;b>>=1;a<<=1;if(a&256)a^=285}return p};
 let gen=[1],pow=1;for(let i=0;i<15;i++){const n=Array(gen.length+1).fill(0);gen.forEach((v,j)=>{n[j]^=v;n[j+1]^=gf(v,pow)});gen=n;pow=gf(pow,2)}
 const enc=[...data,...Array(15).fill(0)];for(let i=0;i<55;i++){const a=enc[i];for(let j=0;j<gen.length;j++)enc[i+j]^=gf(gen[j],a)}
 const words=data.concat(enc.slice(55)),stream=[];words.forEach(w=>{for(let j=7;j>=0;j--)stream.push((w>>j)&1)});
 const n=29,m=Array.from({length:n},()=>Array(n).fill(null)),set=(r,c,v)=>{if(r>=0&&c>=0&&r<n&&c<n)m[r][c]=v?1:0};
 function finder(r,c){for(let y=-1;y<=7;y++)for(let x=-1;x<=7;x++){let z=y>=0&&y<=6&&x>=0&&x<=6&&(y===0||y===6||x===0||x===6||(y>=2&&y<=4&&x>=2&&x<=4));set(r+y,c+x,z)}}
 finder(0,0);finder(0,n-7);finder(n-7,0);
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(22+y,22+x,Math.max(Math.abs(x),Math.abs(y))!==1);
 for(let i=8;i<n-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 const fmt=0x77c4;for(let i=0;i<15;i++){const v=(fmt>>i)&1;set(i<6?i:i<8?i+1:n-15+i,8,v);set(8,i<8?n-i-1:i===8?7:14-i,v)}set(n-8,8,1);
 let k=0,up=true;for(let right=n-1;right>0;right-=2){if(right===6)right--;for(let j=0;j<n;j++){const r=up?n-1-j:j;for(let dx=0;dx<2;dx++){const c=right-dx;if(m[r][c]===null)set(r,c,(stream[k++]||0)^((r+c)%2===0?1:0))}}up=!up}
 return m;
}
function libraryQRSvg(text){const m=libraryQR(text);let p='';m.forEach((r,y)=>r.forEach((v,x)=>{if(v)p+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}));return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 37 37" width="240" height="240" shape-rendering="crispEdges" aria-label="QR"><rect width="37" height="37" fill="white"/><path d="'+p+'" fill="black"/></svg>'}
if(typeof module!=='undefined')module.exports={libraryQR,libraryQRSvg};
