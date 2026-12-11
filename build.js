/* Assemble index.html (un seul fichier, sans dépendance) à partir de src/.
   Usage : node build.js   (ou npm run build) */
const fs=require('fs'),path=require('path');
const src=f=>fs.readFileSync(path.join(__dirname,'src',f),'utf8');
let html=src('index.template.html')
  .replace(/<!--BUILD:CSS (\S+)-->/g,(_,f)=>'<style>\n'+src(f)+'\n</style>')
  .replace(/<!--BUILD:JS (\S+)-->/g,(_,f)=>'<script>\n'+src(f).replace(/<\/script/gi,'<\\/script')+'\n</script>');
html=html.replace('<head>','<head>\n<!-- Fichier généré par build.js à partir de src/ : modifie src/ puis lance npm run build. -->');
fs.writeFileSync(path.join(__dirname,'index.html'),html);
console.log('index.html généré ('+Math.round(html.length/1024)+' Ko)');
