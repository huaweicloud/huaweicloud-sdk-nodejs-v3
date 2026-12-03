import { EnvironmentTagForPostTMS } from './EnvironmentTagForPostTMS';


export class BatchDeleteCoreEnvironmentTagsRequestBody {
    public tags?: Array<EnvironmentTagForPostTMS>;
    public constructor() { 
    }
    public withTags(tags: Array<EnvironmentTagForPostTMS>): BatchDeleteCoreEnvironmentTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
}