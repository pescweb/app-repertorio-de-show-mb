const {execSync}=require('child_process'),fs=require('fs'),win=process.platform==='win32';
const run=c=>execSync(c,{stdio:'inherit'});
if(!fs.existsSync('android'))run('npx cap add android');
run('npx capacitor-assets generate --android');
run('node patch-manifest.js');
run('npx cap sync android');
process.chdir('android');
run(win?'gradlew.bat assembleDebug':'./gradlew assembleDebug');
console.log('\nPRONTO: android/app/build/outputs/apk/debug/app-debug.apk');
