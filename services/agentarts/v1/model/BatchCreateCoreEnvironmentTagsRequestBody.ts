import { EnvironmentTagForPostTMS } from './EnvironmentTagForPostTMS';


export class BatchCreateCoreEnvironmentTagsRequestBody {
    public tags?: Array<EnvironmentTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<EnvironmentTagForPostTMS>): BatchCreateCoreEnvironmentTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}