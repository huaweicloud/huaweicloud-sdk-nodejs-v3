import { DatastoreFlavors } from './DatastoreFlavors';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListFlavorsResponse extends SdkResponse {
    public datastores?: Array<DatastoreFlavors>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withDatastores(datastores: Array<DatastoreFlavors>): ListFlavorsResponse {
        this['datastores'] = datastores;
        return this;
    }
    public withXRequestId(xRequestId: string): ListFlavorsResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}