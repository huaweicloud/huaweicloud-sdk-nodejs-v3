import { ManagedAgentResourceInstanceForTMS } from './ManagedAgentResourceInstanceForTMS';


export class ManagedAgentFilterTagsResponseBody {
    private 'total_count'?: number;
    public resources?: Array<ManagedAgentResourceInstanceForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): ManagedAgentFilterTagsResponseBody {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<ManagedAgentResourceInstanceForTMS>): ManagedAgentFilterTagsResponseBody {
        this['resources'] = resources;
        return this;
    }
}