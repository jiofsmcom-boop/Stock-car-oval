// put the libraries inside the app, so single player works offline, and lock the app to landscape
const fs=require('fs'),mode=process.argv[2];
if(mode==='web'){
  fs.copyFileSync('node_modules/three/build/three.min.js','www/three.min.js');
  fs.copyFileSync('node_modules/peerjs/dist/peerjs.min.js','www/peerjs.min.js');
  let s=fs.readFileSync('www/index.html','utf8');
  s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js').replace('https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js','peerjs.min.js');
  fs.writeFileSync('www/index.html',s);
}else{
  const f='android/app/src/main/AndroidManifest.xml';
  fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace('<activity','<activity\n            android:screenOrientation="sensorLandscape"'));
}
