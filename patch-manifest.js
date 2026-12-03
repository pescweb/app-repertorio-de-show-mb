// Libera o microfone (afinador) no app Android
const fs=require('fs'),p='android/app/src/main/AndroidManifest.xml';let x=fs.readFileSync(p,'utf8');
for(const perm of['RECORD_AUDIO','MODIFY_AUDIO_SETTINGS'])
  if(!x.includes(perm))x=x.replace('</manifest>',`    <uses-permission android:name="android.permission.${perm}" />\n</manifest>`);
fs.writeFileSync(p,x);console.log('AndroidManifest ok');
