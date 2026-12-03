import { OpsTasksResourceInstanceForTMS } from './OpsTasksResourceInstanceForTMS';


export class OpsTaskResourcesForTMS {
    private 'total_count'?: number;
    public resources?: Array<OpsTasksResourceInstanceForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): OpsTaskResourcesForTMS {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<OpsTasksResourceInstanceForTMS>): OpsTaskResourcesForTMS {
        this['resources'] = resources;
        return this;
    }
}