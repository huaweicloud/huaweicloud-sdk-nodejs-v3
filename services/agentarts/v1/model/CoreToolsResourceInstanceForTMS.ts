import { CoreToolsTagItemForResponse } from './CoreToolsTagItemForResponse';


export class CoreToolsResourceInstanceForTMS {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    public tags?: Array<CoreToolsTagItemForResponse>;
    private 'resource_detail'?: object;
    public constructor() { 
    }
    public withResourceId(resourceId: string): CoreToolsResourceInstanceForTMS {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): CoreToolsResourceInstanceForTMS {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withTags(tags: Array<CoreToolsTagItemForResponse>): CoreToolsResourceInstanceForTMS {
        this['tags'] = tags;
        return this;
    }
    public withResourceDetail(resourceDetail: object): CoreToolsResourceInstanceForTMS {
        this['resource_detail'] = resourceDetail;
        return this;
    }
    public set resourceDetail(resourceDetail: object  | undefined) {
        this['resource_detail'] = resourceDetail;
    }
    public get resourceDetail(): object | undefined {
        return this['resource_detail'];
    }
}