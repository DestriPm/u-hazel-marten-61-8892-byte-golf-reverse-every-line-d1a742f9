import{readFileSync as r,writeFileSync as w}from'fs';
const t=r(process.argv[2],'utf8').trimEnd().split('\n');
w(process.argv[3],t.map(l=>[...l].reverse().join('')).join('\n')+'\n');
