import { ManagedAgentTagForPostTMS } from './ManagedAgentTagForPostTMS';


export class BatchCreateCoreManagedAgentTagsRequestBody {
    public tags?: Array<ManagedAgentTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<ManagedAgentTagForPostTMS>): BatchCreateCoreManagedAgentTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}