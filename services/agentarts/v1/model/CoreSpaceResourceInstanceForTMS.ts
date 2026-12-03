import { CoreSpaceTagForTMS } from './CoreSpaceTagForTMS';


export class CoreSpaceResourceInstanceForTMS {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    public tags?: Array<CoreSpaceTagForTMS>;
    private 'resource_detail'?: string;
    public constructor() { 
    }
    public withResourceId(resourceId: string): CoreSpaceResourceInstanceForTMS {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): CoreSpaceResourceInstanceForTMS {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withTags(tags: Array<CoreSpaceTagForTMS>): CoreSpaceResourceInstanceForTMS {
        this['tags'] = tags;
        return this;
    }
    public withResourceDetail(resourceDetail: string): CoreSpaceResourceInstanceForTMS {
        this['resource_detail'] = resourceDetail;
        return this;
    }
    public set resourceDetail(resourceDetail: string  | undefined) {
        this['resource_detail'] = resourceDetail;
    }
    public get resourceDetail(): string | undefined {
        return this['resource_detail'];
    }
}