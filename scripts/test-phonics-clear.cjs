const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const source=fs.readFileSync('phonics-learning.html','utf8').split('<script>')[1];
const data=source.slice(0,source.indexOf('const state =')) + source.slice(source.indexOf('function ipaForPart'),source.indexOf('function practice('));
const {sounds,phonemeAudioFiles,ipaForPart,blendLevels,segmentLevels,trickyWords}=vm.runInNewContext(data+';({sounds,phonemeAudioFiles,ipaForPart,blendLevels,segmentLevels,trickyWords})');
const files = new Set();
const uk = require('./phonics-uk.json');
const words = new Set(Object.values(trickyWords).flat());
for (const sound of sounds) {
  files.add(phonemeAudioFiles[sound.ipa]);
  assert(uk[sound.word].includes(sound.ipa.slice(1,-1)),sound.word);
  words.add(sound.word);
  assert(sound.g.split(' ').some(g=>sound.word.includes(g)));
}
for (const item of [...blendLevels,...segmentLevels].flat()){
  words.add(item.word);
  const assembled = item.parts.map(p=>ipaForPart(p,item.word).slice(1,-1)).join('');
  assert.equal(assembled,uk[item.word],item.word);
  for (const part of item.parts) assert(phonemeAudioFiles[ipaForPart(part,item.word)],item.word);
}
for(const [,a,b] of source.matchAll(/,'([a-z]+)','([a-z]+)'\]/g)){
  assert(blendLevels.flat().some(x=>x.word===a),a);
  assert(segmentLevels.flat().some(x=>x.word===b),b);
}
for(const [part,word,ipa] of [['a','path','/ɑː/'],['a','plant','/ɑː/'],['th','this','/ð/'],['th','thin','/θ/'],['oo','moon','/uː/'],['oo','book','/ʊ/']])assert.equal(ipaForPart(part,word),ipa);
assert.deepEqual([...words].sort(),Object.keys(uk).sort());
for(const name of [...files,...Array.from(words,w=>'words/'+w)]){
  const buf=fs.readFileSync('assets/phonics-clear/'+name+'.wav');
  assert.equal(buf.toString('ascii',0,4),'RIFF');
  let peak=0;
  for(let i=44;i<buf.length;i+=2)peak=Math.max(peak,Math.abs(buf.readInt16LE(i)));
  assert(peak>4000 && peak<32767,name);
  assert(buf.subarray(44,3244).every(x=>x===0)&&buf.subarray(-4800).every(x=>x===0),name);
}
console.log('PASS',sounds.length,'cards',files.size,'sound clips',words.size,'words');
