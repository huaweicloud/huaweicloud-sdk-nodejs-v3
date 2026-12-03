import { CoreRunTagForTMS } from './CoreRunTagForTMS';


export class CoreRunResourceInstanceForTMS {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    public tags?: Array<CoreRunTagForTMS>;
    public constructor() { 
    }
    public withResourceId(resourceId: string): CoreRunResourceInstanceForTMS {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): CoreRunResourceInstanceForTMS {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withTags(tags: Array<CoreRunTagForTMS>): CoreRunResourceInstanceForTMS {
        this['tags'] = tags;
        return this;
    }
}