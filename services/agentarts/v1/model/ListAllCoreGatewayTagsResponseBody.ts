import { CoreGatewaysTagsForTMS } from './CoreGatewaysTagsForTMS';


export class ListAllCoreGatewayTagsResponseBody {
    private 'total_count'?: number;
    public tags?: Array<CoreGatewaysTagsForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): ListAllCoreGatewayTagsResponseBody {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTags(tags: Array<CoreGatewaysTagsForTMS>): ListAllCoreGatewayTagsResponseBody {
        this['tags'] = tags;
        return this;
    }
}