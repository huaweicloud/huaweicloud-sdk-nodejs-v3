import { ManagedAgentTagForTMS } from './ManagedAgentTagForTMS';


export class ManagedAgentResourceInstanceForTMS {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    public tags?: Array<ManagedAgentTagForTMS>;
    public constructor() { 
    }
    public withResourceId(resourceId: string): ManagedAgentResourceInstanceForTMS {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): ManagedAgentResourceInstanceForTMS {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withTags(tags: Array<ManagedAgentTagForTMS>): ManagedAgentResourceInstanceForTMS {
        this['tags'] = tags;
        return this;
    }
}