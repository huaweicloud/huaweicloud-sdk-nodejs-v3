import { CoreRunResourceInstanceForTMS } from './CoreRunResourceInstanceForTMS';


export class ListCoreRuntimesByTagsResponseBody {
    private 'total_count'?: number;
    public resources?: Array<CoreRunResourceInstanceForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): ListCoreRuntimesByTagsResponseBody {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreRunResourceInstanceForTMS>): ListCoreRuntimesByTagsResponseBody {
        this['resources'] = resources;
        return this;
    }
}