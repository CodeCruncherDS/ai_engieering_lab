import meta from './content.js';
import {run,defaults,alternate} from './experiment/model.js';
import {sequences} from './learn/sequences.js';
import {makeConcept} from '../../../../../common/simulation/training.js';
const c=makeConcept(meta,run,defaults,alternate);c.batch=3;let i=0;for(const s of c.sections)if(s.animation)s.animation=sequences[i++];export default c;
