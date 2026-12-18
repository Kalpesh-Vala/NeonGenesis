import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Game,initial} from '../src/game.js'
test('Steel reserve counts field pickups and wreck salvage, excludes overflow, production and quest rewards',()=>{
 const g=new Game(initial('steel')),s=g.s
 g.accept(2)
 s.loot.push({x:0,y:0,end:10,items:[6,2,0,1,0,0]})
 g.step(1/60,{})
 assert.equal(s.metrics.metal,6)
 g.give([70])
 g.collect([6])
 assert.equal(s.metrics.metal,10)
 assert.equal(s.stock[0],120)
 g.pay([70]);g.collect([50]);g.check()
 assert.ok(s.done.includes(2))
 assert.equal(s.metrics.metal,60)
})
