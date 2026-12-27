import {cpSync,mkdirSync,writeFileSync,existsSync} from 'node:fs';
const out='/output'; mkdirSync(out,{recursive:true});
for(const d of ['game','screenshots']) if(existsSync(d)) cpSync(d,`${out}/${d}`,{recursive:true});
writeFileSync(`${out}/dossier.json`,JSON.stringify({name:'BotArena',screens:['arena','replay','leaderboard','compare','developer'],bots:['Sprint','Marge','Taktik','Taktik-v2','Zufall-fix'],deterministic:true},null,2));
