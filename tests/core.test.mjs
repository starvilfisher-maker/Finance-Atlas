import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../src/content/book.json' with {type:'json'}
import {labs,topic,price,shock} from '../src/models.mjs'
import {take,edges,nodes,status} from '../src/extra.mjs'
test('curriculum relationships',()=>{
 assert.equal(data.lessons.length,take.length)
 assert.equal(data.history.length,7)
 assert.equal(nodes.length,12)
 for(const item of data.lessons){
 assert.equal(item.body.length,4);assert.equal(item.flow.length,4)
 assert.ok(item.refs.every(n=>data.refs[n-1][1].startsWith('https://')))
 }
 edges.forEach(([i,j])=>assert.ok(nodes[i]&&nodes[j]))
 assert.equal(status('制度规则',Date.UTC(2027,5))[1],'待复核')
})
test('all models at extrema and defaults',()=>{
 assert.equal(labs.length,18)
 labs.forEach(([, ,args,calc],i)=>{
 assert.ok(data.lessons[topic[i]])
 if(!calc)return
 for(let p of [2,3,5])assert.doesNotMatch(JSON.stringify(calc(...args.map(a=>a[p]))),/NaN|Infinity|undefined|null/)
 })
 for(let i=0;i<8;i++)assert.equal(shock(i&1,i&2,i&4).length,5)
})
test('worked examples',()=>{
 assert.equal(price(3).toFixed(2),'101.94');assert.equal(price(5,10,0).toFixed(2),'61.39')
 const val=(i,...a)=>labs[i][3](...a)[2][1]
 assert.equal(val(14,20),'25%');assert.equal(val(8,8,7.8,100),'620 万')
 assert.equal(val(9,20),'-50 万');assert.equal(val(10,20,15),'-10%')
 assert.equal(val(12,10,500),'200 股');assert.equal(val(17,40,3,.2),'0.4 元')
})
