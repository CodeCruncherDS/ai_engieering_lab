import {run,defaults,visual} from '../experiment/model.js';
export const sequences=[{duration:40,visual,frames:run(defaults).frames},{duration:35,visual,frames:run(defaults).frames.map(f=>({...f,title:'Audit: '+f.title}))}];
