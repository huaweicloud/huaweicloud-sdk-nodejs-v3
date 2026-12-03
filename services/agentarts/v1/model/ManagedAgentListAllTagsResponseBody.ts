import { ManagedAgentTagValuesForTMS } from './ManagedAgentTagValuesForTMS';


export class ManagedAgentListAllTagsResponseBody {
    private 'total_count'?: number;
    public tags?: Array<ManagedAgentTagValuesForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): ManagedAgentListAllTagsResponseBody {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<ManagedAgentTagValuesForTMS>): ManagedAgentListAllTagsResponseBody {
        this['tags'] = tags;
        return this;
    }
}