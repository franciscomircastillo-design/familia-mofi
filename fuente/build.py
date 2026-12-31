import json,re,subprocess,os,shutil,time,sys
R=os.path.dirname(os.path.abspath(__file__));os.chdir(R)
es=lambda *a:subprocess.run(['npx','esbuild',*a,'--log-level=warning'],check=True)
J=['--bundle','--jsx=automatic','--jsx-import-source=preact','--format=esm','--target=safari16']
META='<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{t}</title>'
# 1) versión instalable
D='dist';shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
es('src/app.jsx',*J,'--minify','--splitting','--outdir=dist','--chunk-names=nube-[hash]')
es('src/app.css','--bundle','--minify','--outdir=dist','--loader:.woff2=file','--asset-names=[name]')
cfg=open('firebase.json.txt').read().strip() if os.path.exists('firebase.json.txt') else 'null'
open(D+'/config.js','w').write('// Datos de conexion de Firebase (no son claves secretas; el acceso lo protegen las reglas).\nwindow.MOFI_FIREBASE = '+cfg+';\n')
open(D+'/index.html','w').write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'+META.format(t='Familia Mofi')+'<meta name="robots" content="noindex"><meta name="theme-color" content="#EDF1F8"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mofi"><meta name="apple-mobile-web-app-status-bar-style" content="default"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icono-180.png"><link rel="icon" href="icono-192.png"><link rel="stylesheet" href="app.css"></head><body><div id="app"></div><script src="config.js"></script><script type="module" src="app.js"></script></body></html>')
json.dump({"name":"Familia Mofi","short_name":"Mofi","lang":"es","start_url":"./","scope":"./","display":"standalone","background_color":"#EDF1F8","theme_color":"#EDF1F8","icons":[{"src":"icono-192.png","sizes":"192x192","type":"image/png"},{"src":"icono-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},open(D+'/manifest.webmanifest','w'))
for s in(180,192,512):
    if os.path.exists(f'iconos/icono-{s}.png'):shutil.copy(f'iconos/icono-{s}.png',D)
fs=sorted(f for f in os.listdir(D))
open(D+'/sw.js','w').write('const V="mofi-%d",F=%s;\n'%(time.time(),json.dumps(['./']+fs))+'''self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mofi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));});
''')
# 2) versión de prueba en Claude, con los datos
os.makedirs('prueba',exist_ok=True)
open('/tmp/nada.js','w').write('export const conecta=0')
subprocess.run('sed "s#await import(\'./nube.js\')#null#" src/datos.js > /tmp/datos_p.js',shell=True,check=True)
shutil.rmtree('/tmp/psrc',ignore_errors=True);shutil.copytree('src','/tmp/psrc');shutil.copy('/tmp/datos_p.js','/tmp/psrc/datos.js')
if not os.path.exists('/tmp/node_modules'):os.symlink(R+'/node_modules','/tmp/node_modules')
es('/tmp/psrc/app.jsx','--bundle','--jsx=automatic','--jsx-import-source=preact','--format=iife','--target=safari16','--charset=utf8','--outfile=/tmp/p.js')
es('src/app.css','--bundle','--outfile=/tmp/p.css','--loader:.woff2=dataurl')
sem=open('datos-iniciales.json').read()
open('prueba/index.html','w').write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">'+META.format(t='App Familia Mofi')+'<meta name="claude:search" content="App para el iPhone con el presupuesto familiar: cuentas del mes por pagar y pagadas, ingresos, gastos, resumen del año y una pestaña para editar nombres y montos. Tiene cuatro mascotas animadas que se mueven con el dedo.">'+'<style>'+open('/tmp/p.css').read()+'</style></head><body><div id="app"></div><script>window.EN_CLAUDE=1;window.SEMILLA='+sem.replace('<','\\u003c')+'</script><script>'+open('/tmp/p.js').read().replace('</script','<\\/script')+'</script></body></html>')
print({f:os.path.getsize('dist/'+f)//1024 for f in os.listdir('dist')},os.path.getsize('prueba/index.html')//1024)
