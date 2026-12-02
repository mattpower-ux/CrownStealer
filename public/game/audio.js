import {LOCATION_THEMES} from './location-music.js';
// Original Bar the Gates score. MIDI pitches; null marks a breath.
// Soft triangle leads, plucked bass and low-level brushed noise keep long loops restful.
export const THEMES = Object.freeze({
  ...LOCATION_THEMES,
  'dungeon:druid-grove': {...LOCATION_THEMES['dungeon:0'], bpm:58, melody:LOCATION_THEMES['dungeon:0'].melody.map(note=>note===null?null:note+2)},
  // Soft low drones and sparse unresolved notes for earthen kobold tunnels.
  'dungeon:kobold': {...LOCATION_THEMES['dungeon:0'], bpm:52, gain:.65,
    melody:LOCATION_THEMES['dungeon:0'].melody.map(n=>n===null?null:n-2),
    roots:LOCATION_THEMES['dungeon:0'].roots.map(n=>n-2)},
  snow:{...LOCATION_THEMES['land:3'],melody:LOCATION_THEMES['land:3'].melody.map(n=>n===null?null:n+1)},
  desert: {...LOCATION_THEMES['land:1'],melody:LOCATION_THEMES['land:1'].melody.map(n=>n===null?null:n-1)},
  title: { bpm: 76, melody: [69,null,72,76,74,null,72,69,67,null,64,67,69,72,71,null,69,null,72,76,79,null,76,74,72,71,69,67,64,null,67,null], roots: [45,41,48,43], mood: 'hushed', gain: .8 },
  overworld: { bpm: 104, melody: [67,71,74,null,76,74,71,69,67,null,64,67,69,71,74,null,76,79,78,74,71,null,69,67,64,67,69,71,69,null,67,null], roots: [43,40,48,38], mood: 'walking', gain: .85 },
  town: { bpm: 92, melody: [72,76,79,null,81,79,76,null,74,77,81,79,77,null,74,null,76,79,83,81,79,null,76,72,74,76,77,74,72,null,67,null], roots: [48,41,45,43], mood: 'warm', gain: .75 },
  casino: { bpm: 128, melody: [74,null,77,81,80,81,77,null,76,79,null,82,81,79,76,null,77,81,84,null,83,84,81,77,76,null,73,76,74,69,72,null], roots: [38,43,41,45], mood: 'swing', gain: .75 },
  dungeon: { bpm: 62, melody: [57,null,null,64,60,null,59,null,57,null,56,null,52,null,null,null,60,null,64,null,65,null,64,60,59,null,56,null,57,null,null,null], roots: [33,29,32,33], mood: 'hushed', gain: .65 },
  battle: { bpm: 132, melody: [62,null,69,69,74,null,73,69,67,69,71,null,69,66,62,null,66,69,74,78,76,null,74,73,71,69,67,66,62,null,69,null], roots: [38,43,47,45], mood: 'heroic', third:4, lead:'sawtooth', bass:'triangle', gain: .8 },
  victory: { bpm: 112, melody: [72,null,72,76,79,null,84,null,83,79,76,79,81,null,79,null,77,81,84,86,88,null,84,81,79,76,74,71,72,null,null,null], roots: [48,45,41,43], mood: 'bright', gain: .85 },
});

export const recordedMusic=scene=>scene==='percival-confrontation'?'/assets/percival-confrontation.mp3':scene==='percival-defeat'?'/assets/percival-defeat.mp3':scene==='percival-victory'?'/assets/percival-victory.mp3':scene==='dungeon:dwarven'?'/assets/dwarven-lament.mp3':scene==='dungeon:ruined-shrine'?'/assets/shrine-of-dead-gods.mp3':scene==='dungeon:druid-grove'?'/assets/druidic-tomb.mp3':scene==='dungeon:kobold'?null:scene==='boss'?'/assets/mob-boss.mp3':scene==='dungeon:ship'?'/assets/hollow-signal.mp3':scene==='dungeon:6'?'/assets/the-echoing-clock.mp3':scene==='dungeon:sewer'?'/assets/below-the-grates.mp3':scene==='snow'?'/assets/against-the-whiteout.mp3':scene==='desert'?'/assets/sands-beyond-the-horizon.mp3':scene==='land:0'?'/assets/countryside-wander.mp3':scene==='dungeon'||scene.startsWith('dungeon:')?'/assets/whispers-beneath-stone.mp3':null;
export const RECORDED_EFFECTS={...Object.fromEntries(["sfx-impact-him-0","sfx-impact-him-1","sfx-impact-him-2","sfx-impact-her-0","sfx-impact-her-1","sfx-impact-her-2"].map(name=>[name,name])),chestExplosion:'sfx-chest-explosion',step:'sfx-footstep',hit:'sfx-strike',hurt:'sfx-hurt',miss:'sfx-miss',roulette:'sfx-roulette',cards:'sfx-cards',beans:'bucket-of-beans',royalDungeonEntry:'royal-dungeon-entry',rescue:'sfx-rescue',multiverse:'multiverse-teleport',rooster:'rooster-crowing',dungeonEntrance:'sfx-dungeon',casinoWin:'sfx-casino-win',goldFound:'sfx-gold',townEntrance:'sfx-town',defeat:'sfx-defeat',wolfEncounter:'sfx-wolf','dragon-greep':'sfx-gleep',drakeVoice:'voice-drake','voice-rock-troll':'voice-rock-troll','voice-bailiff':'voice-bailiff','voice-haghilda':'voice-haghilda','voice-leviathan':'voice-leviathan','voice-morgana':'voice-morgana'};
const hz = midi => 440 * 2 ** ((midi - 69) / 12);
const volume = (value, fallback) => Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback;

export class AudioDirector {
  constructor(options = {}) {
    this.Context = options.AudioContext === undefined ? globalThis.AudioContext || globalThis.webkitAudioContext : options.AudioContext;
    this.MediaAudio = options.Audio === undefined ? globalThis.Audio : options.Audio;
    this.titlePlayer = null;
    this.backgroundPlayers=new Map();this.backgroundUnavailable=new Set();
    this.titleUnavailable = false;
    this.interval = options.setInterval || globalThis.setInterval.bind(globalThis);
    this.clear = options.clearInterval || globalThis.clearInterval.bind(globalThis);
    this.fetch = options.fetch || globalThis.fetch?.bind(globalThis);
    this.encounterReady = null;
    this.effectBuffers=new Map();
    this.encounterGeneration = 0;
    this.scene = 'title';
    this.musicVolume = .45;
    this.effectsVolume = .65;
    this.context = null;
    this.timer = null;
    this.voices = new Set();
    this.paused = false;
    this.destroyed = false;
    this.unlocking = null;
    this.transport = 0;
    this.positions = new Map();
    this.royalVoiceQueue = Promise.resolve();
    this.royalVoiceGeneration = 0;
    this.cancelRoyalVoice = null;
  }

  async unlock() {
    if (this.destroyed || !this.Context) return false;
    // Media play must happen inside the gesture, before awaiting Web Audio.
    this.startTitle();
    if (this.unlocking) {
      // A pre-gesture resume can stay pending until resume is called in a gesture.
      if (!this.paused) this.context?.resume().catch(() => {});
      return this.unlocking;
    }
    this.unlocking = (async () => {
      try {
        if (!this.context) {
          this.context = new this.Context();
          this.music = this.context.createGain();
          this.effects = this.context.createGain();
          this.music.connect(this.context.destination);
          this.effects.connect(this.context.destination);
          this.setVolumes(this.musicVolume, this.effectsVolume);
          const length = Math.floor(this.context.sampleRate * .2);
          this.noise = this.context.createBuffer(1, length, this.context.sampleRate);
          const data = this.noise.getChannelData(0);
          // Seeded noise means the score is reproducible without recording assets.
          let seed = 7183;
          for (let i = 0; i < data.length; i++) {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            data[i] = (seed / 4294967296 * 2 - 1) * (1 - i / length);
          }
        }
        if (!this.paused) await this.context.resume();
        if (this.destroyed) return false;
        if (!this.paused) this.start();
        if(this.context.decodeAudioData) this.loadEncounter();
        return true;
      } catch {
        // Autoplay denial or an unavailable audio device never blocks gameplay.
        return false;
      } finally {
        this.unlocking = null;
      }
    })();
    return this.unlocking;
  }

  startTitle() {
    if (this.scene !== 'title' || this.paused || this.destroyed || !this.MediaAudio || this.titleUnavailable) return false;
    if (!this.titlePlayer) {
      this.titlePlayer = new this.MediaAudio('/assets/title-theme.mp3');
      this.titlePlayer.loop = true;
      this.titlePlayer.preload = 'auto';
      this.titlePlayer.volume = this.musicVolume;
      this.titlePlayer.onplaying=()=>this.claimMusicPlayer(this.titlePlayer);
      this.titlePlayer.onerror = () => {
        this.titlePlayer.pause();
        this.titleUnavailable = true;
        if (this.scene === 'title' && !this.paused && !this.destroyed) this.start();
      };
    }
    if (this.titlePlayer.paused) this.titlePlayer.play().then(()=>this.claimMusicPlayer(this.titlePlayer)).catch(error => {
      // Policy denial and an interrupted load are recoverable on the next gesture.
      if (error?.name === 'NotAllowedError' || error?.name === 'AbortError') return;
      this.titlePlayer.pause();
      this.titleUnavailable = true;
      if (this.scene === 'title' && !this.paused && !this.destroyed) this.start();
    });
    return true;
  }

  // A late media callback must never revive an old track or layer a recording
  // over its Web Audio fallback. Effects and dialogue keep their separate bus.
  claimMusicPlayer(player, recording=null) {
    const current=recording
      ? recordedMusic(this.scene)===recording&&!this.backgroundUnavailable.has(recording)
      : this.scene==='title'&&!this.titleUnavailable;
    if(!current||this.paused||this.destroyed){player.pause();return false;}
    if(player.paused)return false;
    if(this.titlePlayer&&this.titlePlayer!==player)this.titlePlayer.pause();
    for(const other of this.backgroundPlayers.values())if(other!==player)other.pause();
    this.stopSchedule();
    this.retire('music');
    return true;
  }

  setVolumes(music, effects) {
    this.musicVolume = volume(music, this.musicVolume);
    this.effectsVolume = volume(effects, this.effectsVolume);
    if(this.titlePlayer)this.titlePlayer.volume=this.musicVolume;
    for(const player of this.backgroundPlayers.values())player.volume=this.musicVolume*.5;
    if (!this.context || this.destroyed) return;
    const now = this.context.currentTime;
    this.music.gain.setTargetAtTime(this.musicVolume*(this.scene==='battle'?.45:1), now, .035);
    this.effects.gain.setTargetAtTime(this.effectsVolume, now, .035);
  }

  setScene(name) {
    if(this.destroyed||typeof name!=='string'||name===this.scene||(!Object.hasOwn(THEMES,name)&&!recordedMusic(name)))return;
    this.positions.set(this.scene,this.beat||0);
    this.scene = name;
    if(name!=='title')this.titlePlayer?.pause();
    for(const player of this.backgroundPlayers.values())player.pause();
    this.setVolumes(this.musicVolume,this.effectsVolume);
    this.encounterGeneration++;
    this.stopSchedule();
    this.retire('music');
    if (this.context && !this.paused && this.context.state === 'running') this.start();
  }

  start() {
    if (this.timer !== null || this.paused || this.destroyed || this.context?.state !== 'running') return;
    if (this.startTitle()) return;
    const recording=recordedMusic(this.scene);
    if(recording&&this.MediaAudio&&!this.backgroundUnavailable.has(recording)){
      let player=this.backgroundPlayers.get(recording);
      if(!player){
        player=new this.MediaAudio(recording);
        player.loop=true;
        player.preload='none';
        this.backgroundPlayers.set(recording,player);
        const isCurrent=()=>recordedMusic(this.scene)===recording&&!this.paused&&!this.destroyed;
        player.onplaying=()=>this.claimMusicPlayer(player,recording);
        player.onerror=()=>{
          player.pause();
          this.backgroundUnavailable.add(recording);
          if(isCurrent())this.start();
        };
      }
      player.volume=this.musicVolume*.5;
      if(player.paused)player.play().then(()=>this.claimMusicPlayer(player,recording)).catch(error=>{if(error?.name==='AbortError')return;player.pause();this.backgroundUnavailable.add(recording);if(recordedMusic(this.scene)===recording&&!this.paused&&!this.destroyed)this.start();});
      return;
    }
    this.beat = this.positions.get(this.scene)||0;
    this.nextNote = this.context.currentTime + .035;
    this.schedule();
    this.timer = this.interval(() => this.schedule(), 50);
  }

  stopSchedule() {
    if (this.timer !== null) this.clear(this.timer);
    this.timer = null;
  }

  schedule() {
    if (this.paused || this.destroyed || this.context.state !== 'running') return;
    const theme=THEMES[this.scene]??(this.scene==='boss'?THEMES.battle:THEMES['dungeon:0']);
    const step = 30 / theme.bpm;
    // Drop missed notes after a delayed background timer instead of bursting them.
    if (this.nextNote < this.context.currentTime) this.nextNote = this.context.currentTime + .02;
    while (this.nextNote < this.context.currentTime + .18) {
      const i = this.beat % theme.melody.length;
      const root = theme.roots[Math.floor(i / 8) % theme.roots.length];
      const when = this.nextNote;
      const note = theme.melody[i];
      if(theme.ambient){
        // Low unresolved drones, irregular answering notes, and distant metallic whispers.
        const cycle=Math.floor(this.beat/theme.melody.length);
        if(note!==null&&(cycle+i)%5!==3)this.tone(hz(note+(cycle%3===2?-12:0)),when,step*(2.8+i%4*.4),'triangle',.055*theme.gain,'music');
        if(i%16===0){this.tone(hz(root),when,step*15.5,'sine',.1*theme.gain,'music');this.tone(hz(root+7),when+.2,step*11,'sine',.025*theme.gain,'music');}
        if(i%32===21)this.tone(hz(root+25),when,step*5,'sine',.025*theme.gain,'music');
        if(i%23===7)this.brush(when,.18,.018,'music',420+(i%7)*90);
        this.beat++;this.nextNote+=step;continue;
      }
      if (note !== null) this.tone(hz(note), when, step * (theme.noteLength||.86), theme.lead || 'triangle', (theme.lead==='sawtooth'?.035:.085) * theme.gain, 'music');
      if (i % 4 === 0) this.tone(hz(root + (i % 8 === 4 ? 7 : 0)), when, step * 2.5, theme.bass||'triangle', .07 * theme.gain, 'music');
      if (i % 8 === 0) {
        const third = theme.third ?? (['town', 'victory'].includes(this.scene) ? 4 : 3);
        for (const offset of [12, 12 + third, 19]) this.tone(hz(root + offset), when, step * 6.8, 'sine', .022 * theme.gain, 'music');
      }
      if(theme.drone&&i%8===0)this.tone(hz(root-12),when,step*7.8,'sine',.09*theme.gain,'music');
      if(theme.bells&&note!==null&&i%4===0)this.tone(hz(note+12),when,step*1.8,'sine',.035*theme.gain,'music');
      if (theme.drums??(theme.mood !== 'hushed')) {
        if (i % 4 === 0) this.tone(92, when, .10, 'sine', .10, 'music', 38);
        if (i % 4 === 2) this.brush(when, .075, .025, 'music', 1100);
        if (i % 2 === 1) this.brush(when, .028, .012, 'music', 5500);
      } else if (i % 8 === 4) this.brush(when, .14, .008, 'music', 1400);
      this.beat++;
      this.nextNote += step * (theme.mood === 'swing' ? (i % 2 === 0 ? 1.14 : .86) : 1);
    }
  }

  voice(source, envelope, extra, bus, when, duration, amplitude) {
    const gain = envelope.gain;
    gain.setValueAtTime(.0001, when);
    gain.linearRampToValueAtTime(amplitude, when + Math.min(.012, duration / 5));
    gain.exponentialRampToValueAtTime(.0001, when + duration);
    envelope.connect(bus === 'music' ? this.music : this.effects);
    const entry = { source, envelope, extra, bus };
    this.voices.add(entry);
    source.onended = () => this.disconnect(entry);
    source.start(when);
    source.stop(when + duration + .02);
  }

  tone(frequency, when, duration, type, amplitude, bus, endFrequency) {
    const oscillator = this.context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, when);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, when + duration);
    const envelope = this.context.createGain();
    oscillator.connect(envelope);
    this.voice(oscillator, envelope, null, bus, when, duration, amplitude);
  }

  brush(when, duration, amplitude, bus, cutoff) {
    const source = this.context.createBufferSource();
    source.buffer = this.noise;
    const filter = this.context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, when);
    const envelope = this.context.createGain();
    source.connect(filter); filter.connect(envelope);
    this.voice(source, envelope, filter, bus, when, duration, amplitude);
  }

  loadEncounter() {
    if(!this.context?.decodeAudioData||!this.fetch)return Promise.resolve(null);
    if(!this.encounterReady)this.encounterReady=this.fetch('/assets/encounter.mp3')
      .then(r=>{if(!r.ok)throw Error('Encounter audio unavailable');return r.arrayBuffer();})
      .then(bytes=>this.context.decodeAudioData(bytes)).catch(()=>null);
    return this.encounterReady;
  }

  async playEncounter() {
    const transport=this.transport,generation=this.encounterGeneration;
    const buffer=await this.loadEncounter();
    if(!buffer||this.scene!=='battle'||generation!==this.encounterGeneration||this.destroyed||this.paused||transport!==this.transport||this.context.state!=='running')return;
    for(const voice of [...this.voices])if(voice.encounter){try{voice.source.stop();}catch{}this.disconnect(voice);}
    const source=this.context.createBufferSource(),envelope=this.context.createGain();
    source.buffer=buffer;envelope.gain.setValueAtTime(.85,this.context.currentTime);
    source.connect(envelope);envelope.connect(this.effects);
    const entry={source,envelope,extra:null,bus:'effects',encounter:true};
    this.voices.add(entry);source.onended=()=>this.disconnect(entry);source.start(this.context.currentTime+.005);
  }

  async playRecordedEffect(name) {
    const context=this.context,transport=this.transport,generation=this.encounterGeneration;
    let pending=this.effectBuffers.get(name);
    if(!pending){pending=this.fetch('/assets/'+RECORDED_EFFECTS[name]+'.mp3').then(r=>{if(!r.ok)throw Error('Missing effect');return r.arrayBuffer();}).then(data=>context.decodeAudioData(data)).catch(()=>null);this.effectBuffers.set(name,pending);}
    const buffer=await pending;
    if(this.paused||this.destroyed||context!==this.context||transport!==this.transport||context.state!=='running')return;
    if(name==='wolfEncounter'&&(this.scene!=='battle'||generation!==this.encounterGeneration))return;
    if(!buffer)return name.startsWith('sfx-impact-')?this.effect('hurt'):this.effect(name,true);
    const source=context.createBufferSource(),envelope=context.createGain();source.buffer=buffer;
    envelope.gain.setValueAtTime(['hit','hurt'].includes(name)||name.startsWith('sfx-impact-')?1.25:.85,context.currentTime);
    source.connect(envelope);envelope.connect(this.effects);const entry={source,envelope,bus:'effects'};
    this.voices.add(entry);source.onended=()=>this.disconnect(entry);source.start(context.currentTime+.005);
  }

  playRoyalDungeonVoice(id) {
    if (!/^(?:royal-heckler-[0-7]|royal-torturer-intro)$/.test(id) || !this.MediaAudio) return Promise.resolve();
    const generation = this.royalVoiceGeneration;
    this.royalVoiceQueue = this.royalVoiceQueue.then(() => {
      if (generation !== this.royalVoiceGeneration || this.paused || this.destroyed || !this.effectsVolume) return;
      return new Promise(resolve => {
        const clip = new this.MediaAudio('/assets/voice-' + id + '.mp3');
        let timeout;
        const finish = () => {
          clearTimeout(timeout);
          clip.onended = clip.onerror = clip.onplaying = null;
          if (this.cancelRoyalVoice === cancel) this.cancelRoyalVoice = null;
          resolve();
        };
        const cancel = () => { clip.pause(); finish(); };
        this.cancelRoyalVoice = cancel;
        clip.volume = this.effectsVolume;
        clip.onended = clip.onerror = finish;
        clip.onplaying = () => {
          clearTimeout(timeout);
          const remaining = Number.isFinite(clip.duration) ? clip.duration - clip.currentTime : 20;
          timeout = setTimeout(cancel, Math.max(1, remaining + 3) * 1000);
        };
        timeout = setTimeout(cancel, 10000);
        try { Promise.resolve(clip.play()).catch(finish); } catch { finish(); }
      });
    }).catch(() => {});
    return this.royalVoiceQueue;
  }

  stopRoyalDungeonVoice() {
    this.royalVoiceGeneration++;
    this.cancelRoyalVoice?.();
    this.royalVoiceQueue = Promise.resolve();
  }

  effect(name,fallback=false) {
    if(name==='step'&&this.skipNextGenericStep){this.skipNextGenericStep=false;return;}
    if (!this.context || this.paused || this.destroyed || !this.effectsVolume || this.context.state !== 'running') return;
    if(!fallback&&RECORDED_EFFECTS[name]&&this.fetch&&this.context.decodeAudioData)return this.playRecordedEffect(name);
    const now = this.context.currentTime + .005;
    const combatGain=['hit','hurt','block','magic','miss'].includes(name)?2.2:1;
    const tone = (frequency, delay, length, amplitude = .14, end, type = 'triangle') =>
      this.tone(frequency, now + delay, length, type, amplitude*combatGain, 'effects', end);
    switch (name) {
      case 'stat-fanfare': {
        const brass = (midi, delay, length, gain) => {
          const note = hz(midi);
          tone(note,delay,length,gain);
          tone(note*2,delay,length,gain*.32,undefined,'sine');
          tone(note*3,delay+.018,length*.72,gain*.21,undefined,'sine');
          tone(note,delay+.095,length+.16,gain*.17,undefined,'sine');
        };
        [60,64,67,72].forEach((midi,i)=>brass(midi,i*.16,i===3?.92:.21,.17));
        [48,55,64,67].forEach(midi=>brass(midi,.48,.92,.065));
        break;
      }
      case 'lousy-ballad': [196,247,208,277,185,233,207,130].forEach((pitch,i)=>tone(pitch,i*.3,.26,.045,pitch*.98,'triangle'));break;
      case 'hal-panic': for(let i=0;i<12;i++)tone(220+(i%3)*160,i*.16,.18,.14,80,'square');break;
      case 'hal-explode': this.brush(now,1.1,.5,'effects',800);tone(90,0,.9,.4,22,'sawtooth');break;
      case 'hal-crush': this.brush(now,.85,.28,'effects',280);tone(180,0,1,.24,35,'sawtooth');break;
      case 'dragon-greep': tone(220,0,.16,.32,700,'sawtooth');tone(780,.14,.85,.32,1450,'sawtooth');tone(1500,.2,.7,.11,2400,'sine');tone(470,.95,.2,.22,160,'triangle');break;
      case 'launch': for(let i=0;i<12;i++)this.brush(now+i*.25,.65,.10+Math.sin(i/12*Math.PI)*.12,'effects',350+i*320);tone(55,0,3.6,.12,240,'sawtooth');break;
      case 'multiverse':
        tone(46,0,3.95,.13,330,'sawtooth');
        for(let i=0;i<28;i++){const delay=i*.135;this.brush(now+delay,.09,.022,'effects',500+i*105);tone(520+(i%7)*95,delay,.22,.045,860+(i%4)*140,'sine');}
        break;
      case 'wolfEncounter':
      case 'encounter': return this.playEncounter();
      case 'roulette': for(let i=0;i<42;i++)this.brush(now+Math.pow(i/41,1.5)*2.9,.025,.035,'effects',3200);break;
      case 'vomit': for(let i=0;i<7;i++)tone(140+i%2*60,i*.08,.13,.10,45,'sawtooth');this.brush(now+.1,.5,.035,'effects',500);break;
      case 'whinny': tone(420,0,.22,.10,1100,'sawtooth');for(let i=0;i<9;i++)tone(1000-i*60,.2+i*.085,.10,.085,650-i*35,'triangle');this.brush(now+.85,.18,.035,'effects',900);break;
      case 'campfire': for(let i=0;i<90;i++)this.brush(now+i*.05,.045+(i%4)*.012,.014+(i%7)*.004,'effects',700+(i%9)*350);break;
      case 'step': this.brush(now, .055, .07, 'effects', 700); break;
      case 'wildernessStep': this.brush(now,.072,.055,'effects',420);tone(82,0,.075,.055,48,'triangle');break;
      case 'cobblestoneStep': this.brush(now,.034,.105,'effects',1850);tone(310,0,.045,.07,150,'triangle');tone(690,.018,.035,.035,280,'square');break;
      case 'chestDiscovery': [72,76,79,84].forEach((note,i)=>tone(hz(note),i*.055,.15,.075));this.brush(now+.16,.04,.06,'effects',2500);break;
      case 'thwack': this.brush(now,.035,.20,'effects',1250);tone(125,0,.16,.28,48,'triangle');tone(390,.018,.07,.09,120,'square');break;
      case 'castleFootstep': tone(540, 0, .035, .12, 300);this.brush(now, .018, .045, 'effects', 1750);break;
      case 'hit':
        // A stronger impact and cha-ching, with quieter inharmonic partials for a steel ring.
        this.brush(now, .035, .198, 'effects', 3600);
        tone(1319, .025, .12, .21); tone(2093, .105, .38, .20); tone(2637, .11, .25, .065);
        tone(3187, .018, .44, .06, 3150, 'sine'); tone(4379, .024, .24, .03, undefined, 'sine');
        break;
      case 'miss': this.brush(now, .15, .198, 'effects', 1600); break;
      case 'block': this.brush(now, .07, .264, 'effects', 4000); tone(880, 0, .18, .13, 420, 'square'); break;
      case 'victory': [60, 64, 67, 72].forEach((note, i) => tone(hz(note), i * .08, .25, .09)); break;
      case 'hurt': tone(210, 0, .21, .16, 70, 'sawtooth'); break;
      case 'applause': for(let i=0;i<42;i++)this.brush(now+i*.047+(i%3)*.009,.055+(i%4)*.012,.045*(1-i/60),'effects',1100+(i%7)*370); [72,76,79,84].forEach((n,i)=>tone(hz(n),i*.09,.35,.055)); break;
      case 'fire-whoosh': for(let i=0;i<8;i++)this.brush(now+i*.06,.25,.16,'effects',250+i*220);break;
      case 'psychic-crackle':
        // Short, dry arcs and a descending buzz suggest electricity inside the head.
        // Low amplitudes feed the ordinary effects bus; no media/autoplay is created.
        for(let i=0;i<12;i++)this.brush(now+i*.031,.025+(i%3)*.008,.075,'effects',2200+(i%4)*730);
        tone(1320,0,.23,.045,330,'square');tone(610,.13,.25,.035,120,'sawtooth');break;
      case 'lightning-crackle': for(let i=0;i<16;i++)this.brush(now+i*.035,.04,.19,'effects',1800+(i%4)*1100);break;
      case 'buzzer': tone(110,0,.35,.25,undefined,'sawtooth');tone(103,.12,.4,.19,undefined,'sawtooth');break;
      case 'townEntrance': tone(784,0,.14,.12);tone(1175,.1,.25,.10);break;
      case 'casinoWin': case 'goldFound': case 'coin': tone(988, 0, .12, .10); tone(1319, .08, .24, .09); break;
      case 'door': this.brush(now, .18, .11, 'effects', 450); tone(110, 0, .20, .12, 55); break;
      case 'sage-transform':
        [60,64,67,72,76,79,84].forEach((note,i)=>{tone(hz(note),i*.13,.8,.09);tone(hz(note+12),i*.13+.03,.9,.025,undefined,'sine');});
        break;
      case 'drink':
        for(let i=0;i<4;i++){
          tone(180+i%2*65,i*.16,.15,.16,75,'sine');
          tone(430-i*35,i*.16+.025,.09,.055,160,'triangle');
          this.brush(now+i*.16,.045,.025,'effects',480);
        }
        break;
      case 'magic': [64, 71, 76, 83, 88].forEach((note, i) => tone(hz(note), i * .055, .26, .09)); break;
      case 'click': tone(660, 0, .045, .06, 440); break;
      case 'defeat': [64, 60, 57, 52].forEach((note, i) => tone(hz(note), i * .18, .35, .12)); break;
      default: break;
    }
  }

  disconnect(entry) {
    entry.source.disconnect();
    entry.envelope.disconnect();
    entry.extra?.disconnect();
    this.voices.delete(entry);
  }

  retire(bus) {
    for (const entry of [...this.voices]) {
      if (bus && entry.bus !== bus) continue;
      try { entry.source.stop(); } catch { /* Already ended. */ }
      this.disconnect(entry);
    }
  }

  async suspend() {
    this.stopRoyalDungeonVoice();
    this.positions.set(this.scene,this.beat||0);
    this.paused = true;
    this.titlePlayer?.pause();
    for(const player of this.backgroundPlayers.values())player.pause();
    this.transport++;
    this.stopSchedule();
    this.retire();
    if (this.context && !this.destroyed && this.context.state !== 'closed') {
      try { await this.context.suspend(); } catch { /* Device was removed. */ }
    }
  }

  async resume() {
    if (this.destroyed) return false;
    this.paused = false;
    const transport = ++this.transport;
    if (!this.context) return false;
    try {
      await this.context.resume();
      if (transport !== this.transport || this.paused || this.destroyed) return false;
      this.start();
      return true;
    } catch { return false; }
  }

  async destroy() {
    if (this.destroyed) return;
    this.stopRoyalDungeonVoice();
    this.destroyed = true;
    this.titlePlayer?.pause();
    for(const player of this.backgroundPlayers.values())player.pause();
    this.transport++;
    this.stopSchedule();
    this.retire();
    this.music?.disconnect();
    this.effects?.disconnect();
    if (this.context && this.context.state !== 'closed') {
      try { await this.context.close(); } catch { /* Already closed externally. */ }
    }
  }
}

// Keep gate dialogue above the score, including when the effects slider is at maximum.
export function boostGateVoice(clip,director,effectsVolume){const context=director.context;if(context?.state==='running'&&context.createMediaElementSource){const source=context.createMediaElementSource(clip),gain=context.createGain();gain.gain.value=1.5;clip.volume=1;source.connect(gain);gain.connect(director.effects);const disconnect=()=>{source.disconnect();gain.disconnect();};clip.addEventListener('ended',disconnect,{once:true});clip.addEventListener('error',disconnect,{once:true});}else clip.volume=Math.min(1,Math.max(0,effectsVolume)*1.5);}
