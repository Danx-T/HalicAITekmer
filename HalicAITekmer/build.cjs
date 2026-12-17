// node build.cjs [dosya.html]   Node 20+, harici paket yok.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dist=path.join(__dirname,'dist');
function read(file){return fs.readFileSync(path.join(dist,file),'utf8')}
function bundle(){
 const css=name=>read(name).replace(/url\('(art\/\w+\.png)'\)/g,(_,p)=>"url('data:image/png;base64,"+fs.readFileSync(path.join(dist,p)).toString('base64')+"')");
 let doc=read('index.html').replace(/<link rel="preload"[^>]+>/g,'')
 .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,f)=>'<style>\n'+css(f)+'\n</style>')
 .replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>\n'+read(f)+'\n</script>\n');
 assert.equal((doc.match(/data:image\/png;base64/g)||[]).length,4);
 assert(!/script src=|rel="stylesheet"|art\/\w+\.png/.test(doc));
 return doc;
}
if(require.main===module){
 const to=path.resolve(process.argv[2]||'Girisim-Macerasi-V2.html');
 fs.writeFileSync(to,bundle());
 console.log('Oyun oluşturuldu',to,fs.statSync(to).size);
}
module.exports=bundle;
