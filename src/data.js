export const goods=['Metal','Energy','Crystals','Components','Fuel','Fragments']
export const icons=['metal','bolt','gem','chip','fuel','cube']
export const colors=['#c3d6f5','#25f8ff','#dc86ff','#ffab4e','#91ed87','#ff5f95']
export const weapons=[
 ['Vektor rifle',19,.145,0,'Standard','Unlimited rounds · sustained fire'],
 ['Arc blade',65,.38,0,'Standard','Wide melee sweep · restores 6 energy'],
 ['Scattergun',18,.59,5,'Uncommon','Seven kinetic pellets per shot'],
 ['Plasma lance',86,.46,12,'Rare','Explosive rounds · slows machines'],
 ['Helix railgun',170,.61,17,'Legendary','High velocity · triple critical chance']
]
export const buildings=[
// label, hp, power supply or demand, cost, description, icon
 ['Command center',900,2,[55,10,0,10],'Respawn point and grid core. Rebuild if destroyed.','home'],
 ['Power generator',300,10,[20,0,0,3],'Powers structures and generates energy cells.','bolt'],
 ['Extractor',240,-2,[18,4,0,3],'Mines metal and the closest deposit within 4 tiles.','pick'],
 ['Storage depot',310,0,[22,0,0,2],'Expands each stock limit by 100 and pack by 4.','box'],
 ['Barricade',620,0,[6],'Armored wall. Stops movement and enemy fire.','wall'],
 ['Auto turret',270,-3,[24,5,1,4],'Targets machines within 440 units.','aim'],
 ['Research lab',270,-3,[28,6,2,5],'Connect to power to unlock research tiers 2–4.','flask'],
 ['Medical bay',240,-2,[24,5,2,3],'Heals nearby commanders automatically.','plus'],
 ['Robot factory',340,-5,[44,12,4,7,4,1],'Launches an escort drone and prints components.','bot'],
 ['Shield tower',250,-4,[30,10,5,4],'Halves structure damage nearby and restores shield.','shield']
]
export const branches=['Combat','Defense','Engineering','Automation','Energy','Intelligence']
export const tech=[
 ['Accelerator','+20% weapon damage'],['Plasma weapons','Enables plasma lance'],['Target lock','+15% critical chance'],['Orbital strike','Q calls a strike for 60 energy'],
 ['Ceramic weave','−18% incoming damage'],['Adaptive armor','+40 max shield'],['Nanomedicine','Regenerate 2 HP/s'],['Phase shift','Dodge costs half stamina'],
 ['Modular kits','−20% metal for construction'],['Exoskeleton','+15% run speed'],['Fortification','−35% building damage'],['Repair bots','Buildings repair 3 HP/s'],
 ['Mining rigs','+100% metal extraction'],['Sentinels','+40% turret damage'],['Assembly line','Extractors also produce components'],['Drone swarm','Two extra companions'],
 ['Capacitors','+40 energy capacity'],['Fusion cores','+60% generator output'],['Induction','+60% energy recharge'],['Overcharge','EMP radius +80 and damage ×2'],
 ['Long-range scan','Wider fog reveal and cache detection'],['Neural mesh','+50% experience'],['Defense drone','One permanent escort'],['Sabotage','EMP freezes machines for 5s']
]
export const researchCost=i=>[[4,6,1],[8,12,3,2],[14,18,5,4,0,1],[20,24,6,6,2,2]][i%4]
export const recipes=[
 ['Medkit','Restore 50 HP · H',[4,4,0,1],'med'],
 ['Power cell','Restore 65 energy · F',[0,6,1],'cell'],
 ['Alloy plates','Refine fuel and components into 22 metal',[0,0,0,3,2],'alloy'],
 ['Scattergun',weapons[2][4],[25,5,0,6,2],2],
 ['Plasma lance',weapons[3][4],[30,15,5,6,0,1],3],
 ['Helix railgun',weapons[4][4],[50,20,10,10,4,4],4],
 ['Weapon tuning','+10% damage per rank · max 5',[20,10,2,4],'tune'],
 ['Titan mesh','+20 HP per rank · max 5',[20,5,1,4,2],'armor'],
 ['Aegis coil','Rare · +30 shield per rank · max 3',[18,12,3,3,0,1],'coil']
]
export const enemies=[
// name, health, speed, radius, vision, range, damage, delay, color
 ['Scout drone',55,106,15,395,235,9,1.65,'#ff477e'],
 ['Siege mech',206,62,24,385,178,17,2.15,'#ff853d'],
 ['Sniper',72,81,16,540,450,22,3.1,'#f052ff'],
 ['Swarm',30,168,11,335,33,8,.93,'#ffcc46'],
 ['Specter',98,147,16,435,45,17,1.38,'#aa79ff'],
 ['ARCHON',1480,78,37,790,355,15,1.72,'#ff245c'],
 ['WARDEN',850,84,31,620,300,12,1.8,'#faa23b']
]
export const regions=[
// name, ground, accent, enemies, resource
 ['Neon Ward','#17293b','#28dbff',[0,0,3,2],3],
 ['Iron Foundry','#332630','#ff9648',[1,0,1,3],0],
 ['Ash Expanse','#303329','#c2ef55',[3,3,4,1],4],
 ['Underground Labs','#19263d','#b38aff',[4,2,0,4],2],
 ['Verdant Ruins','#112f32','#53ef9b',[3,0,4,3],1],
 ['Citadel Zero','#322136','#ff437a',[1,2,4,2],5]
]
export const sites=[
 {x:0,y:0,name:'Haven',type:'base'},
 {x:-384,y:192,name:'Relay Market',type:'trade'},
 {x:2176,y:0,name:'Vault 06',type:'rescue'},
 {x:0,y:-2496,name:'Archon Spire',type:'boss'},
 {x:-2624,y:128,name:'Iron Arena',type:'boss'},
 {x:-2560,y:-2624,name:'The lost archive',type:'secret'},
 {x:2880,y:2688,name:'Solar bunker',type:'secret'}
]
export const story=[
 ['Salvage run','Recover three deposits with E.'],
 ['First light','Build a power generator with B.'],
 ['Hold the line','Build an extractor and an auto turret.'],
 ['Neural link','Power a research lab and unlock any technology with T.'],
 ['Distress signal','Reach Vault 06 in the eastern labs. Use E to free the engineer.'],
 ['Sever the link','Activate Archon Spire in the north with E. Defeat ARCHON.'],
 ['Genesis','Return to your command center and transmit the reboot with E.'],
 ['The last frontier','Humanity is online. Explore the frontier.']
]
export const quests=[
 ['Machine hunter','Eliminate 12 machines',12,'kills',[22,10,4,6,2,1]],
 ['Survey team','Discover four regions',4,'regions',[28,14,3,6,2,1]],
 ['Steel reserve','Collect 60 metal from the field',60,'metal',[0,20,6,5,4,1]],
 ['Haven guard','Repel one raid with your core intact',1,'defenses',[40,22,6,8,6,2]],
 ['Second signal','Defeat WARDEN at the western Iron Arena',1,'warden',[50,30,10,12,10,5]],
 ['Data ghosts','Find a hidden archive or bunker',1,'secrets',[20,10,8,10,6,4]]
]
