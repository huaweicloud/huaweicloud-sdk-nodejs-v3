import { OpsTasksTagForPostTMS } from './OpsTasksTagForPostTMS';


export class OpsModifyTags {
    public tags?: Array<OpsTasksTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<OpsTasksTagForPostTMS>): OpsModifyTags {
        this['tags'] = tags;
        return this;
    }
}