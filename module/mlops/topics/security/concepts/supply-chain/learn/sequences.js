import {run,defaults,alternate} from '../experiment/model.js';
export const sequences=[{duration:40,frames:run(defaults).frames},{duration:45,frames:run({...defaults,...alternate}).frames}];
