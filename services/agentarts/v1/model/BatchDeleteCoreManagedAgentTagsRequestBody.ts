import { ManagedAgentTagForPostTMS } from './ManagedAgentTagForPostTMS';


export class BatchDeleteCoreManagedAgentTagsRequestBody {
    public tags?: Array<ManagedAgentTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<ManagedAgentTagForPostTMS>): BatchDeleteCoreManagedAgentTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}