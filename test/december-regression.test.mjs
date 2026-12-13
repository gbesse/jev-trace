import test from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../src/index.mjs';
test('exact clause and artifact identities are indexed without delimiter collision',()=>{
 const cell={clauseId:'a:b',artifactId:'c',probability:0.6};
 const misleading={clauseId:'a',artifactId:'b:c',probability:1};
 assert.deepEqual(check({coverage:1,cells:[cell]},{coverage:1,cells:[misleading]}),{ok:false,coverageDropped:false});
 assert.equal(check({coverage:1,cells:[cell]},{coverage:1,cells:[cell]}).ok,true);
});
