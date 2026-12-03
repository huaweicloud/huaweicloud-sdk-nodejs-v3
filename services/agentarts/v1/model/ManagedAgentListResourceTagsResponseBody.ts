import { ManagedAgentTagForTMS } from './ManagedAgentTagForTMS';


export class ManagedAgentListResourceTagsResponseBody {
    public tags?: Array<ManagedAgentTagForTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<ManagedAgentTagForTMS>): ManagedAgentListResourceTagsResponseBody {
        this['tags'] = tags;
        return this;
    }
}