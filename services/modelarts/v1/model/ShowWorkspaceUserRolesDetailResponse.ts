
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowWorkspaceUserRolesDetailResponse extends SdkResponse {
    public roles?: Array<string>;
    public constructor() { 
        super();
    }
    public withRoles(roles: Array<string>): ShowWorkspaceUserRolesDetailResponse {
        this['roles'] = roles;
        return this;
    }
}