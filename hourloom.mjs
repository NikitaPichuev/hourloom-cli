#!/usr/bin/env node
import {readFile} from 'node:fs/promises';

const origin = 'https://hourloom-planner.vercel.app';
const [a,b,date,file,...extra] = process.argv.slice(2);
if (!date || extra.length || a === '--help') {
  console.log('Usage: node hourloom.mjs <city-slug> <city-slug> 2027-MM-DD [overlaps-2027.json]');
  process.exitCode = a === '--help' ? 0 : 2;
} else {
  try {
    if (!/^2027-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0,10) !== date)
      throw Error('Expected a valid UTC date in 2027.');
    if (a === b) throw Error('Choose two different cities.');
    const data = file ? JSON.parse(await readFile(file,'utf8')) : await load();
    const pair = data.pairs.find(p => (p.a===a && p.b===b) || (p.a===b && p.b===a));
    if (!pair) throw Error('Available cities: '+Object.keys(data.cities).join(', '));
    const period = pair.periods.find(p=>p.from<=date && p.through>=date);
    if (!period) throw Error('No data for this date.');
    const windowsUTC = period.ranges.map(([start,end])=>({start:hm(start),end:hm(end)}));
    const minutes = period.ranges.reduce((total,[start,end])=>total+end-start,0);
    const params = new URLSearchParams({a,b,date});
    if (minutes) params.set('utc',String(period.ranges[0][0]));
    console.log(JSON.stringify({a,b,date,windowsUTC,minutes,through:period.through,
      planner:origin+'/?'+params+'#planner'},null,2));
  } catch(error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

function hm(n) {
  return [Math.floor(n/60),n%60].map(i=>String(i).padStart(2,'0')).join(':');
}
async function load() {
  const res = await fetch(origin+'/overlaps-2027.json', {
    redirect:'error', signal:AbortSignal.timeout(15000), headers:{'user-agent':'hourloom-cli/1.0'}
  });
  if (!res.ok) throw Error('Hourloom HTTP '+res.status);
  return res.json();
}
