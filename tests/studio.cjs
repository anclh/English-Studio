const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(require('node:path').join(__dirname,'..',name),'utf8');
const js = read('script.js');
new vm.Script(js);
const lessons = JSON.parse(js.slice(js.indexOf('['),js.indexOf('\n];')+2));
assert.equal(new Set(lessons.map(l=>l.n)).size,lessons.length);
for(const lesson of lessons){
  assert.equal(lesson.items.length,5);
  for(const i of lesson.items){
    assert.ok(i.p && i.m && i.s);
    if(lesson.n<=24){
      assert.ok(i.e && i.answer);
      assert.equal(i.f.replace('_____',i.answer),i.s.replaceAll('**',''));
    }
  }
}
const nodes = {};
const $ = id => nodes[id] ||= {addEventListener(_,fn){this.click=fn},querySelector(){return null}};
const data = {};
let now=1000000;
const context = {lessons, $, state:{known:new Set(['29-0'])},Date:class extends Date{static now(){return now}},
  localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},
  window:{addEventListener(){}},setInterval(){},safe:x=>x,markup:x=>x};
const run = ()=>vm.runInNewContext(read('revision.js'),context);
const click = rate=>$('#session').click({target:{dataset:{rate}}});
const records = ()=>JSON.parse(data['studio-review-v1']);
run();
click('start'); click('show'); click('again'); click('show'); click('good');
assert.equal(records()['29-1'].due,now+600000);
assert.equal(records()['29-2'].due,now+86400000);
now+=600000;
run(); click('start');
assert.ok($('#session').innerHTML.includes(lessons[0].items[1].p));
click('show');click('good');
assert.equal(records()['29-1'].step,1);
now+=86400000;run();click('start');click('show');click('good');
assert.equal(records()['29-2'].due,now+3*86400000);
const page=read('reading-chatbot.html');
assert.equal((page.match(/data-answer=/g)||[]).length,3);
assert.equal((page.match(/class="phrase-head"/g)||[]).length,6);
for(const file of ['index.html','reading.html'])assert.ok(read(file).includes('reading-chatbot.html'));
console.log('Passed lesson content, queue order, retry, persistence, intervals and guide checks.');
