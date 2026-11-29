import test from 'node:test';
import assert from 'node:assert/strict';

const audio = await import('../public/game/audio.js').catch(() => ({}));
test('combat misses use the uploaded swish recording',()=>{
 assert.equal(audio.RECORDED_EFFECTS.miss,'sfx-miss');
});
test('all travel footsteps use the supplied recording',()=>{
 assert.equal(audio.RECORDED_EFFECTS.step,'sfx-footstep');
});
const {musicScene} = await import('../public/game/location-music.js');

test('ruined shrines alone use the supplied Shrine of Dead Gods soundtrack',()=>{
 for(const minorId of ['minor-r0-1','minor-r0-4']){
  const s={mode:'dungeon',dungeon:{site:'minor-site',minorId,index:0}};
  assert.equal(musicScene(s),'dungeon:ruined-shrine');
  assert.equal(audio.recordedMusic(musicScene(s)),'/assets/shrine-of-dead-gods.mp3');
  assert.equal(musicScene({...s,mode:'battle'}),'battle');
 }
 assert.equal(audio.recordedMusic(musicScene({mode:'dungeon',dungeon:{site:'minor-site',minorId:'minor-r0-2',index:0}})),'/assets/whispers-beneath-stone.mp3');
 assert.equal(audio.recordedMusic('dungeon:kobold'),null);
});

test('Title playback errors cannot overlap the synthesized fallback',async()=>{
 const h=harness();h.options.Audio=class{paused=true;play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}};
 const d=new audio.AudioDirector(h.options);await d.unlock();
 d.titlePlayer.onerror();
 assert.equal(d.titlePlayer.paused,true);
 assert.equal(h.timers.size,1);
 d.titlePlayer.paused=false;d.titlePlayer.onplaying();
 assert.equal(d.titlePlayer.paused,true,'failed recording cannot revive over the fallback');
 await d.destroy();
});

test('late countryside play completion is silenced after entering Bellwether',async()=>{
 const h=harness();let finish;
 h.options.Audio=class{paused=true;constructor(src){this.src=src;}play(){if(this.src.includes('countryside'))return new Promise(resolve=>{finish=()=>{this.paused=false;resolve();};});this.paused=false;return Promise.resolve();}pause(){this.paused=true;}};
 const d=new audio.AudioDirector(h.options);d.setScene('land:0');await d.unlock();
 d.setScene(musicScene({mode:'town',location:'bellwether'}));finish();await Promise.resolve();
 assert.equal(d.scene,'town:bellwether');
 assert.equal(d.backgroundPlayers.get('/assets/countryside-wander.mp3').paused,true);
 assert.equal(h.timers.size,1);
 await d.destroy();
});

test('a rejected shrine recording stops before fallback synthesis starts',async()=>{
 const h=harness();h.options.Audio=class{paused=true;play(){this.paused=false;return Promise.reject(new Error('decode failure'));}pause(){this.paused=true;}};
 const d=new audio.AudioDirector(h.options);d.setScene('dungeon:ruined-shrine');await d.unlock();await Promise.resolve();
 assert.equal(d.backgroundPlayers.get('/assets/shrine-of-dead-gods.mp3')?.paused,true);
 assert.equal(h.timers.size,1);
 await d.destroy();
});

test('shrine music loops exclusively, follows mute and resumes after combat and suspension',async()=>{
 const h=harness();h.options.Audio=class{paused=true;currentTime=0;play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}};
 const d=new audio.AudioDirector(h.options);await d.unlock();d.setVolumes(.6,.7);d.setScene('dungeon:ruined-shrine');await Promise.resolve();
 const player=d.backgroundPlayers.get('/assets/shrine-of-dead-gods.mp3');
 assert.equal(player.loop,true);assert.equal(player.volume,.3);assert.equal(d.titlePlayer.paused,true);assert.equal(h.timers.size,0);
 player.currentTime=42;d.setScene('battle');assert.equal(player.paused,true);d.setScene('dungeon:ruined-shrine');await Promise.resolve();assert.equal(player.currentTime,42);assert.equal(player.paused,false);assert.equal(h.timers.size,0);
 d.setVolumes(0,.7);assert.equal(player.volume,0);await d.suspend();assert.equal(player.paused,true);await d.resume();assert.equal(player.paused,false);assert.equal(player.volume,0);
 d.setScene('title');assert.equal(player.paused,true);await d.destroy();
});

test('kobold caves and burrows select their quiet synthesized score', () => {
  for (const minorId of ['minor-r0-0','minor-r0-6']) {
    const state = {mode:'dungeon',dungeon:{site:'minor-site',minorId,index:0}};
    assert.equal(musicScene(state),'dungeon:kobold');
    assert.equal(musicScene({...state,mode:'battle'}),'battle');
  }
  assert.equal(audio.recordedMusic('dungeon:kobold'),null);
  assert.equal(audio.THEMES['dungeon:kobold'].ambient,true);
  assert.ok(audio.THEMES['dungeon:kobold'].gain < 1);
  assert.equal(audio.recordedMusic('dungeon:0'),'/assets/whispers-beneath-stone.mp3');
});

test('kobold ambience obeys music mute, pauses and resumes after battle', async () => {
  const h = harness(), players = [];
  h.options.Audio = class { constructor(src) { players.push(src); } };
  const director = new audio.AudioDirector(h.options);
  director.setScene('dungeon:kobold');
  await director.unlock();
  assert.deepEqual(players,[],'the cave score does not attempt media playback');
  assert.equal(h.timers.size,1);
  assert.ok(director.voices.size > 0);
  assert.ok([...director.voices].every(v=>v.bus==='music'));
  director.setVolumes(0,.7);
  assert.equal(director.music.gain.value,0);
  director.beat=75;
  const old = [...director.voices];
  director.setScene('battle');
  assert.ok(old.every(v=>v.source.disconnected));
  director.setScene('dungeon:kobold');
  assert.ok(director.beat>=75 && director.beat<78);
  await director.suspend();
  assert.equal(h.timers.size,0);
  assert.equal(director.voices.size,0);
  await director.resume();
  assert.equal(h.timers.size,1);
  assert.equal(director.music.gain.value,0);
  await director.destroy();
  assert.equal(h.timers.size,0);
});

test('opening theme attempts playback before a blocked context resumes and retries on a gesture', async () => {
  const h = harness();
  let gesture = false, release, resumes = 0;
  h.options.AudioContext.prototype.resume = function () {
    resumes++;
    if (!gesture) return new Promise(resolve => { release = resolve; });
    this.state = 'running'; release?.(); return Promise.resolve();
  };
  h.options.Audio = class {
    paused = true; currentTime = 0;
    constructor(src) { this.src = src; }
    play() {
      if (!gesture) return Promise.reject(Object.assign(new Error('gesture required'), { name: 'NotAllowedError' }));
      this.paused = false; return Promise.resolve();
    }
    pause() { this.paused = true; }
  };
  const director = new audio.AudioDirector(h.options);
  const opening = director.unlock();
  await Promise.resolve();
  assert.equal(director.titlePlayer?.src, '/assets/title-theme.mp3');
  assert.equal(director.titleUnavailable, false);
  gesture = true;
  await director.unlock(); await opening;
  assert.equal(resumes, 2, 'a pending autoplay resume cannot swallow a gesture');
  assert.equal(director.titlePlayer.paused, false);
  const player = director.titlePlayer; player.currentTime = 2.4;
  director.setScene('title'); await director.unlock();
  assert.equal(director.titlePlayer, player);
  assert.equal(player.currentTime, 2.4, 'title handoff must not rewind the opening');
  await director.destroy();
});

test('title playback interruption remains retryable after suspension', async () => {
  const h = harness(); let interrupted = true;
  h.options.Audio = class {
    paused = true;
    play() {
      if (interrupted) return Promise.reject(Object.assign(new Error('paused during load'), { name: 'AbortError' }));
      this.paused = false; return Promise.resolve();
    }
    pause() { this.paused = true; }
  };
  const director = new audio.AudioDirector(h.options);
  await director.unlock(); await director.suspend();
  assert.equal(director.titleUnavailable, false);
  interrupted = false; await director.resume();
  assert.equal(director.titlePlayer.paused, false);
  await director.destroy();
});

function harness() {
  const timers = new Map();
  let nextTimer = 0;
  const contexts = [];
  class Param {
    value = 0;
    setValueAtTime(value) { this.value = value; }
    linearRampToValueAtTime(value) { this.value = value; }
    exponentialRampToValueAtTime(value) { this.value = value; }
    cancelScheduledValues() {}
    setTargetAtTime(value) { this.value = value; }
  }
  class Node {
    gain = new Param(); frequency = new Param(); Q = new Param();
    connections = []; stopped = false; disconnected = false;
    connect(target) { this.connections.push(target); return target; }
    disconnect() { this.disconnected = true; }
    start(time) { this.startedAt = time; }
    stop(time) { this.stopped = true; this.stoppedAt = time; }
  }
  class Context {
    currentTime = 0; state = 'suspended'; sampleRate = 44100;
    destination = new Node(); nodes = []; gains = [];
    constructor() { contexts.push(this); }
    createGain() { const node = new Node(); this.gains.push(node); return node; }
    createOscillator() { const node = new Node(); this.nodes.push(node); return node; }
    createBufferSource() { const node = new Node(); this.nodes.push(node); return node; }
    createBuffer(channels, length) { return { getChannelData: () => new Float32Array(length) }; }
    createBiquadFilter() { return new Node(); }
    async resume() { this.state = 'running'; }
    async suspend() { this.state = 'suspended'; }
    async close() { this.state = 'closed'; }
  }
  const options = { AudioContext: Context,
    setInterval(fn) { const id = ++nextTimer; timers.set(id, fn); return id; },
    clearInterval(id) { timers.delete(id); } };
  return { options, contexts, timers };
}

test('encounter cue uses the supplied decoded sample on the effects bus',async()=>{
 const h=harness();let requested='';const sample={duration:.8};
 h.options.fetch=async url=>{requested=url;return {ok:true,arrayBuffer:async()=>new ArrayBuffer(8)};};
 const director=new audio.AudioDirector(h.options);await director.unlock();director.setScene('battle');
 director.context.decodeAudioData=async()=>sample;
 const before=director.context.nodes.length;await director.effect('encounter');
 const notes=director.context.nodes.slice(before);assert.equal(notes.length,1);
 assert.equal(requested,'/assets/encounter.mp3');assert.equal(notes[0].buffer,sample);
 assert.ok(notes[0].connections[0].connections.includes(director.effects));
 await director.destroy();
});

test('a late encounter decode cannot play after leaving battle',async()=>{
 const h=harness();h.options.fetch=async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(8)});
 const director=new audio.AudioDirector(h.options);await director.unlock();director.setScene('battle');
 let finish;director.context.decodeAudioData=()=>new Promise(resolve=>{finish=resolve;});
 const pending=director.effect('encounter');while(!finish)await Promise.resolve();
 director.setScene('overworld');finish({duration:.8});await pending;
 assert.equal([...director.voices].some(v=>v.encounter),false);await director.destroy();
});

test('original score supplies location-specific playable themes without browser globals', () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  assert.ok(Object.keys(audio.THEMES).length >= 33);
  const melodies = new Set();
  for (const theme of Object.values(audio.THEMES)) {
    assert.ok(theme.bpm >= 50 && theme.bpm <= 180);
    assert.ok(theme.melody.length >= 16);
    assert.ok(theme.melody.every(note => note === null || (Number.isInteger(note) && note >= 36 && note <= 96)));
    melodies.add(JSON.stringify(theme.melody));
  }
  assert.equal(melodies.size, Object.keys(audio.THEMES).length);
});

test('construction and locked calls never allocate an audio context', async () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  const h = harness();
  const director = new audio.AudioDirector(h.options);
  director.setScene('town'); director.effect('click'); director.setVolumes(.2, .6);
  assert.equal(h.contexts.length, 0);
  assert.equal(h.timers.size, 0);
  assert.equal(await director.unlock(), true);
  assert.equal(h.contexts.length, 1);
  assert.ok(h.contexts[0].nodes.length >= 3);
  assert.equal(h.timers.size, 1);
  await director.destroy();
});

test('repeated unlock and scene changes own exactly one scheduler and retire old voices', async () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  const h = harness(); const director = new audio.AudioDirector(h.options);
  await Promise.all([director.unlock(), director.unlock()]);
  const context = h.contexts[0]; const old = [...context.nodes];
  director.setScene('battle'); director.setScene('overworld');
  assert.equal(h.contexts.length, 1);
  assert.equal(h.timers.size, 1);
  assert.ok(old.every(node => node.stopped));
  const before = context.nodes.length;
  context.currentTime = 1;
  for (const tick of h.timers.values()) tick();
  assert.ok(context.nodes.length > before, 'scheduler replenishes voices as audio time advances');
  await director.destroy();
  assert.equal(h.timers.size, 0);
  assert.equal(context.state, 'closed');
  assert.ok(context.nodes.every(node => node.disconnected));
  assert.equal(await director.unlock(), false);
});

test('music and effects route to independent gains with clamped volume values', async () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  const h = harness(); const director = new audio.AudioDirector(h.options);
  director.setVolumes(.2, .7); await director.unlock();
  const context = h.contexts[0];
  assert.equal(context.gains[0].gain.value, .2);
  assert.equal(context.gains[1].gain.value, .7);
  assert.ok(context.nodes.every(node => node.connections[0].connections.includes(context.gains[0])));
  const before = context.nodes.length;
  for (const effect of ['step', 'hit', 'hurt', 'coin', 'door', 'magic', 'click', 'defeat']) director.effect(effect);
  assert.ok(context.nodes.length >= before + 8);
  for (const node of context.nodes.slice(before)) {
    const downstream = node.connections[0];
    assert.ok(downstream.connections.includes(context.gains[1]) || downstream.connections[0].connections.includes(context.gains[1]), 'effect voices route through the effects bus');
    node.onended();
    assert.ok(node.disconnected, 'ended sources release their audio connections');
  }
  director.setVolumes(-2, 5);
  assert.equal(context.gains[0].gain.value, 0);
  assert.equal(context.gains[1].gain.value, 1);
  await director.destroy();
});

test('suspension silences scheduling and effects, then resumes one fresh schedule', async () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  const h = harness(); const director = new audio.AudioDirector(h.options);
  await director.unlock();
  const staleTick = [...h.timers.values()][0];
  await director.suspend();
  assert.equal(h.timers.size, 0);
  const context = h.contexts[0]; const before = context.nodes.length;
  context.currentTime = 10;
  staleTick();
  director.effect('hit'); director.setScene('casino');
  assert.equal(context.nodes.length, before);
  assert.equal(context.state, 'suspended');
  await director.resume(); await director.resume();
  assert.equal(context.state, 'running');
  assert.equal(h.timers.size, 1);
  assert.ok(context.nodes.length > before);
  await director.destroy();
});

test('unsupported audio remains a silent usable game', async () => {
  assert.equal(typeof audio.AudioDirector, 'function');
  const director = new audio.AudioDirector({ AudioContext: null });
  assert.equal(await director.unlock(), false);
  director.setScene('title'); director.effect('click');
  await director.suspend(); await director.resume(); await director.destroy();
});

test('hiding and reopening the tab before the first gesture still allows sound activation', async () => {
  const h = harness(); const director = new audio.AudioDirector(h.options);
  await director.suspend();
  await director.resume();
  assert.equal(h.contexts.length, 0, 'visibility changes must not allocate audio before a gesture');
  assert.equal(h.timers.size, 0);
  await director.unlock();
  assert.equal(h.contexts[0].state, 'running');
  assert.equal(h.timers.size, 1);
  assert.ok(h.contexts[0].nodes.length > 0, 'the gesture starts music after returning to the tab');
  await director.destroy();
});



test('dungeon scores last over two minutes and vary across sixteen phrases',()=>{
 for(const [name,theme] of Object.entries(audio.THEMES).filter(([name])=>name.startsWith('dungeon:'))){
  assert.ok(theme.melody.length*30/theme.bpm>120,name);
  const phrases=Array.from({length:16},(_,i)=>JSON.stringify(theme.melody.slice(i*16,i*16+16)));
  assert.ok(new Set(phrases).size>=12,name);
  assert.equal(theme.ambient,true);
 }
});
test('dungeon music resumes its position after combat',async()=>{
 const h=harness(),director=new audio.AudioDirector(h.options);director.setScene('dungeon:0');await director.unlock();director.beat=75;director.setScene('battle');director.setScene('dungeon:0');assert.ok(director.beat>=75&&director.beat<78);await director.destroy();
});

test('supplied countryside and dungeon recordings use half music volume and stop for combat',async()=>{
 const h=harness(),players=[];class Media{constructor(src){this.src=src;this.paused=true;players.push(this);}play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}}
 h.options.Audio=Media;const d=new audio.AudioDirector(h.options);d.setVolumes(.6,.7);await d.unlock();d.setScene('land:0');let countryside=players.find(p=>p.src==='/assets/countryside-wander.mp3');assert.ok(countryside);assert.equal(countryside.volume,.3);assert.equal(countryside.paused,false);d.setScene('dungeon:0');let dungeon=players.find(p=>p.src==='/assets/whispers-beneath-stone.mp3');assert.ok(dungeon);assert.equal(countryside.paused,true);assert.equal(dungeon.volume,.3);d.setScene('battle');assert.equal(dungeon.paused,true);assert.equal(d.music.gain.value,.27);await d.destroy();
});

test('an interrupted background play does not permanently disable its recording',async()=>{const h=harness();class Media{constructor(src){this.src=src;this.paused=true;}play(){this.paused=false;return Promise.reject(Object.assign(new Error('paused during load'),{name:'AbortError'}));}pause(){this.paused=true;}}h.options.Audio=Media;const d=new audio.AudioDirector(h.options);await d.unlock();d.setScene('dungeon:0');await d.suspend();await Promise.resolve();assert.equal(d.backgroundUnavailable.has('/assets/whispers-beneath-stone.mp3'),false);await d.resume();assert.equal(d.backgroundPlayers.get('/assets/whispers-beneath-stone.mp3').paused,false);await d.destroy();});

test('royal dungeon clips queue to completion and stop cleanly when the game suspends', async () => {
  const h = harness(), clips = [];
  h.options.Audio = class {
    constructor(path) { this.path = path; clips.push(this); }
    async play() { this.played = true; }
    pause() { this.paused = true; }
  };
  const director = new audio.AudioDirector(h.options);
  const intro = director.playRoyalDungeonVoice('royal-torturer-intro');
  const taunt = director.playRoyalDungeonVoice('royal-heckler-0');
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(clips.map(clip => clip.path), ['/assets/voice-royal-torturer-intro.mp3']);
  clips[0].onended();
  await intro;
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(clips.map(clip => clip.path), ['/assets/voice-royal-torturer-intro.mp3','/assets/voice-royal-heckler-0.mp3']);
  await director.suspend();
  await taunt;
  assert.equal(clips[1].paused, true);
  await director.destroy();
});

test('psychic crackle is short, effects-volume controlled, and cannot autoplay when muted',async()=>{
 const h=harness(),director=new audio.AudioDirector(h.options);director.effect('psychic-crackle');assert.equal(h.contexts.length,0);
 await director.unlock();const calls=[];director.tone=(...args)=>calls.push(['tone',...args]);director.brush=(...args)=>calls.push(['brush',...args]);
 director.setVolumes(.2,0);director.effect('psychic-crackle');assert.equal(calls.length,0);
 director.setVolumes(.2,.4);director.effect('psychic-crackle');assert.ok(calls.length>=10);assert.ok(calls.length<=20);
 for(const [kind,...args] of calls){const start=kind==='tone'?args[1]:args[0],duration=kind==='tone'?args[2]:args[1],bus=kind==='tone'?args[5]:args[3],amplitude=kind==='tone'?args[4]:args[2];assert.ok(start+duration<.7);assert.equal(bus,'effects');assert.ok(amplitude<=.12);}
 const count=calls.length;await director.suspend();director.effect('psychic-crackle');assert.equal(calls.length,count);await director.destroy();
});
