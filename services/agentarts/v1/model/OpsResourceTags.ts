import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';


export class OpsResourceTags {
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): OpsResourceTags {
        this['tags'] = tags;
        return this;
    }
}