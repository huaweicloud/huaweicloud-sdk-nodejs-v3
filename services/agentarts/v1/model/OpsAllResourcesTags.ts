import { OpsTasksTagValuesForTMS } from './OpsTasksTagValuesForTMS';


export class OpsAllResourcesTags {
    private 'total_count'?: number;
    public tags?: Array<OpsTasksTagValuesForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): OpsAllResourcesTags {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<OpsTasksTagValuesForTMS>): OpsAllResourcesTags {
        this['tags'] = tags;
        return this;
    }
}