import { ClientVersionUser } from './ClientVersionUser';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListClientVersionUsersResponse extends SdkResponse {
    private 'total_count'?: number;
    public users?: Array<ClientVersionUser>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListClientVersionUsersResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withUsers(users: Array<ClientVersionUser>): ListClientVersionUsersResponse {
        this['users'] = users;
        return this;
    }
}