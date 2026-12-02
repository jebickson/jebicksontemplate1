import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {projects,filterProjects} from '../projects.js';
test('category and search combine without case sensitivity',()=>{assert.deepEqual(filterProjects('Cloud',' PYTHON ').map(p=>p.id),['cloudnotes']);assert.equal(filterProjects('Backend','MongoDB').length,0);assert.equal(filterProjects('All','websocket')[0].id,'sportz');assert.equal(filterProjects('All','not-a-project').length,0);assert.equal(filterProjects('All').length,5);});
test('all project image files exist and IDs are unique',async()=>{assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);for(const p of projects){assert.match(p.source,/^https:\/\/github.com\/jebickson\//);if(p.image)await access(new URL('../assets/'+p.image,import.meta.url));}});
test('all local navigation targets and document assets resolve',async()=>{const html=await readFile(new URL('../index.html',import.meta.url),'utf8');for(const match of html.matchAll(/href="#([^"]+)"/g)){assert.ok(html.includes(`id="${match[1]}"`),match[1]);}for(const match of html.matchAll(/href="(assets\/[^"]+)"/g))await access(new URL('../'+match[1],import.meta.url));});
