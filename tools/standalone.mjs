import {readFileSync,writeFileSync} from 'node:fs'
const read = path => readFileSync('docs/' + path, 'utf8')
function url(file) {
  const mime = file.endsWith('.svg') ? 'svg+xml' : file.endsWith('.jpg') ? 'jpeg' : 'png'
  return 'data:image/' + mime + ';base64,' + readFileSync('docs/' + file).toString('base64')
}
// Use a single blob URL for new-tab PDF viewing in the offline export.
// Browsers may block top-level navigation to a data URL.
const pdf = readFileSync('docs/Bhavya-Resume.pdf').toString('base64')
const resumeScript = `<script>
{
  const bytes = Uint8Array.from(atob('${pdf}'), c => c.charCodeAt(0))
  const url = URL.createObjectURL(new File([bytes], 'Bhavya-Resume.pdf', {type:'application/pdf'}))
  for (const link of document.querySelectorAll('a[href="Bhavya-Resume.pdf"]')) link.href = url
}
</script>`
const scripts = {
  'app.js':read('app.js'),
  'welcome.js':read('welcome.js').replace('welcome.png',url('welcome.png')).replace('hi.png',url('hi.png')),
  'motion.js':read('motion.js').replace('turns.jpg',url('turns.jpg')).replace('alpha.png',url('alpha.png')),
  'content.js':read('content.js')
}
const html = read('index.html')
  .replace(/<link rel="preload".*?>/g, '')
  .replace('<script src="content.js">', () => resumeScript + '\n  <script src="content.js">')
  .replaceAll('mark.svg',url('mark.svg'))
  .replace('portrait.png',url('portrait.png'))
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace(/<script src="(.+?)"><\/script>/g, (_,name)=>'<script>'+scripts[name].replace(/<\/script/gi,'<\\/script')+'</script>')
if (['portrait.png','turns.jpg','alpha.png','welcome.png','hi.png'].some(key=>html.includes(key))) throw Error('External assets remain')
writeFileSync('Motion-portfolio.html',html)
console.log('Created Motion-portfolio.html')
