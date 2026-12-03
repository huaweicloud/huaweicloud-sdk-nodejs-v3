import { CoreGatewaysResourceInstanceForTMS } from './CoreGatewaysResourceInstanceForTMS';


export class ListCoreGatewaysByTagsResponseBody {
    private 'total_count'?: number;
    public resources?: Array<CoreGatewaysResourceInstanceForTMS>;
    public constructor() { 
    }
    public withTotalCount(totalCount: number): ListCoreGatewaysByTagsResponseBody {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withResources(resources: Array<CoreGatewaysResourceInstanceForTMS>): ListCoreGatewaysByTagsResponseBody {
        this['resources'] = resources;
        return this;
    }
}