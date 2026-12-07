const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const script=fs.readFileSync('frontend/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function deferred(){let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve}}
function setup(){
 const checks=[deferred(),deferred()],history=deferred(),calls=[],messages=[];
 const session={state:'ready',captureCount:0,selectedSlot:{kind:'product',round:0},rounds:[{eventId:'one',qr:'QR1'},{eventId:'two',qr:'QR2'}],stateElement:{},setState(state){this.state=state}};
 const nodes={saveBtn:{disabled:false},autoAdvance:{checked:false}};
 let freshId=0;
 const ctx=vm.createContext({current:()=>session,stations:[session],$:id=>nodes[id]??={},newEventId:()=>`fresh-${++freshId}`,
  persistEditor(){},requireWeighSource:()=>true,persistSourceFromFields(){},sessionOverWeightLimit:()=>false,
  savableRoundIndexes:()=>[0,1],sourceContext:{order:'LSX'},sessionRoundCount:()=>2,
  roundCode:(s,i)=>s.rounds[i].qr,qrDuplicateMessage:()=>'',roundQrId:i=>'qr'+i,
  verifyQrAgainstServer:async(code,s,index)=>{calls.push('verify'+index);return checks[index].promise},
  renderControls(){nodes.saveBtn.disabled=!!session._saveLock},captureStatus:{},
  status:(_,message)=>messages.push(message),appStatus:{sync_enabled:true},
  saveMeasurementRound:async(s,r)=>{calls.push('save'+r.eventId);return {event_id:r.eventId,sync_status:'synced'}},
  productionQrByCode:{},normalizeQrKey:code=>code.toLowerCase(),
  loadRecords:()=>{calls.push('history');history.resolve(1);return history.promise},
  maybePromptRollBatchConfirm:async()=>{},compactUnsavedRounds(){},stayOnSelectedRound(){},
  allRoundsSaved:s=>s.rounds.every(r=>r.saved),captureCount:0,
  prepareNextCapture:()=>calls.push('reset'),isAuthenticationRequired:()=>false,
  syncSessionAliases(){},syncCameraStatusPill(){},nextCaptureStep:()=>null,savedRoundCount:s=>s.rounds.filter(r=>r.saved).length,
  renderEvidence(){},showPostCaptureSource(){},syncCaptureProductCodes(){},
 });
 for(const name of ['emptyWeighRound','resetWeighRound','roundHasData','hasPendingRoundData']){
  const line=script.split('\n').find(line=>line.startsWith('function '+name+'('));
  assert.ok(line,name);vm.runInContext(line,ctx);
 }
 let start=script.indexOf('function clearSavedRoundAfterLocalWrite(');
 vm.runInContext(script.slice(start,script.indexOf('\nasync function saveValidatedCapture(',start)),ctx);
 start=script.indexOf('async function saveValidatedCapture(){');
 vm.runInContext(script.slice(start,script.indexOf('\nsaveCapture=saveValidatedCapture;',start)),ctx);
 return {ctx,session,calls,checks,history,nodes,messages};
}
test('default save writes only the selected round and blocks duplicate clicks',async()=>{
 const {ctx,session,calls,checks,nodes}=setup();
 const pending=ctx.saveValidatedCapture();
 assert.deepEqual(calls,['verify0']);assert.equal(nodes.saveBtn.disabled,true);
 await ctx.saveValidatedCapture();assert.equal(calls.length,1);
 checks[0].resolve(false);await pending;
 assert.deepEqual(calls,['verify0','saveone','history']);
 assert.equal(session.rounds[0].qr,'');
 assert.equal(session.rounds[0].eventId,'fresh-1');
 assert.equal(session.rounds[1].saved,undefined);
 assert.equal(session._saveLock,false);assert.equal(ctx.productionQrByCode.qr1.eventId,'one');
});
test('a duplicate QR stops all writes and releases save lock',async()=>{
 const {ctx,session,calls,checks}=setup();const pending=ctx.saveValidatedCapture();
 checks[0].resolve(true);await pending;
 assert.deepEqual(calls,['verify0']);assert.equal(session._saveLock,false);
});

test('keyboard and per-round saves cannot run while the camera is still capturing or discarding',async()=>{
 const {ctx,session,calls}=setup();
 for(const flag of ['_analyzeLock','_discardLock']){
  session[flag]=true;
  await ctx.saveValidatedCapture();await ctx.saveRoundEvidence(0);await ctx.saveAllRounds();
  assert.deepEqual(calls,[]);
  session[flag]=false;
 }
});
test('saving one completed pair keeps the other pair and its QR draft',async()=>{
 const {ctx,session,calls,checks}=setup();
 session.rounds[0].coreImage='core-photo-1';session.rounds[0].productImage='product-photo-1';
 const pending=ctx.saveValidatedCapture(0);
 assert.deepEqual(calls,['verify0']);
 checks[0].resolve(false);await pending;
 assert.deepEqual(calls,['verify0','saveone','history']);
 assert.equal(session.rounds[0].saved,false);
 assert.equal(session.rounds[0].qr,'');
 assert.equal(session.rounds[0].coreImage,'');
 assert.equal(session.rounds[0].productImage,'');
 assert.equal(session.rounds[1].saved,undefined);
 assert.equal(session.rounds[1].qr,'QR2');
 assert.equal(session.state,'idle');
 assert.equal(session._saveLock,false);
});
test('the second round button writes only the second round',async()=>{
 const {ctx,session,calls,checks}=setup();
 const pending=ctx.saveValidatedCapture(1);checks[1].resolve(false);await pending;
 assert.deepEqual(calls,['verify1','savetwo','history']);
 assert.equal(session.rounds[0].saved,undefined);
 assert.equal(session.rounds[1].saved,false);
 assert.equal(session.rounds[1].qr,'');
 assert.equal(session.rounds[0].qr,'QR1');
});
test('saving one pair keeps an image draft in the remaining pair',async()=>{
 const {ctx,session,calls,checks}=setup();
 session.rounds[1].qr='';session.rounds[1].coreImage='photo-core-2';
 const pending=ctx.saveValidatedCapture(0);checks[0].resolve(false);await pending;
 assert.equal(session.rounds[1].coreImage,'photo-core-2');
 assert.equal(calls.includes('reset'),false);
});
test('saving a pair clears the screen when no other pair has data',async()=>{
 const {ctx,session,calls,checks}=setup();
 session.rounds[1].qr='';
 const pending=ctx.saveValidatedCapture(0);checks[0].resolve(false);await pending;
 assert.deepEqual(calls,['verify0','saveone','history','reset']);
 assert.equal(session.state,'saved');
});
test('partial save failure retains the remaining round and releases save lock',async()=>{
 const {ctx,session,calls,checks,messages}=setup();
 ctx.saveMeasurementRound=async(s,r)=>{if(r.eventId==='two')throw Error('Network failure');return {event_id:r.eventId,sync_status:'synced'}};
 const first=ctx.saveValidatedCapture(0);checks[0].resolve(false);await first;
 const pending=ctx.saveValidatedCapture(1);checks[1].resolve(false);await pending;
 assert.equal(session.rounds[0].saved,false);assert.equal(session.rounds[1].saved,undefined);
 assert.equal(session._saveLock,false);assert.equal(calls.includes('reset'),false);
 assert.match(messages.at(-1),/Network failure/);
});
test('weighing-batch confirmation state does not block saving a round',async()=>{
 const {ctx,session,calls,checks}=setup();
 ctx.rollBatchSaving=true;ctx.rollBatchPendingCount=0;
 const pending=ctx.saveValidatedCapture(0);checks[0].resolve(false);await pending;
 assert.ok(calls.includes('saveone'));
 assert.equal(session.rounds[0].saved,false);
});
