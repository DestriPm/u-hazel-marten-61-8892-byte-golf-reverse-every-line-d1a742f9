import{readFileSync as r,writeFileSync as w}from'fs';
// Optimized line reverser for byte golf (Node 22)
const t=r(process.argv[2],'utf8').replace(/\r\n/g,'\n').trimEnd().split('\n');
w(process.argv[3],t.map(l=>[...l].reverse().join('')).join('\n')+'\n');
