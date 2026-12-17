import { InheritNotification } from './InheritNotification';


export class UpdateTemplateResourceGroupRelationsRequestBody {
    private 'resource_group_ids'?: Array<string>;
    private 'inherit_notification'?: InheritNotification;
    public constructor(resourceGroupIds?: Array<string>) { 
        this['resource_group_ids'] = resourceGroupIds;
    }
    public withResourceGroupIds(resourceGroupIds: Array<string>): UpdateTemplateResourceGroupRelationsRequestBody {
        this['resource_group_ids'] = resourceGroupIds;
        return this;
    }
    public set resourceGroupIds(resourceGroupIds: Array<string>  | undefined) {
        this['resource_group_ids'] = resourceGroupIds;
    }
    public get resourceGroupIds(): Array<string> | undefined {
        return this['resource_group_ids'];
    }
    public withInheritNotification(inheritNotification: InheritNotification): UpdateTemplateResourceGroupRelationsRequestBody {
        this['inherit_notification'] = inheritNotification;
        return this;
    }
    public set inheritNotification(inheritNotification: InheritNotification  | undefined) {
        this['inherit_notification'] = inheritNotification;
    }
    public get inheritNotification(): InheritNotification | undefined {
        return this['inherit_notification'];
    }
}