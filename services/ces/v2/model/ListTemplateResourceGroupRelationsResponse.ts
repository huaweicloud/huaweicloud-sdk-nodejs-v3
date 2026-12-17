import { AssociateResourceGroupResp } from './AssociateResourceGroupResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListTemplateResourceGroupRelationsResponse extends SdkResponse {
    private 'resource_groups'?: Array<AssociateResourceGroupResp>;
    public count?: number;
    public constructor() { 
        super();
    }
    public withResourceGroups(resourceGroups: Array<AssociateResourceGroupResp>): ListTemplateResourceGroupRelationsResponse {
        this['resource_groups'] = resourceGroups;
        return this;
    }
    public set resourceGroups(resourceGroups: Array<AssociateResourceGroupResp>  | undefined) {
        this['resource_groups'] = resourceGroups;
    }
    public get resourceGroups(): Array<AssociateResourceGroupResp> | undefined {
        return this['resource_groups'];
    }
    public withCount(count: number): ListTemplateResourceGroupRelationsResponse {
        this['count'] = count;
        return this;
    }
}