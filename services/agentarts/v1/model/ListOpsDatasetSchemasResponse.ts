import { OpsSchemaInfo } from './OpsSchemaInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsDatasetSchemasResponse extends SdkResponse {
    public body?: Array<OpsSchemaInfo>;
    public constructor() { 
        super();
    }
    public withBody(body: Array<OpsSchemaInfo>): ListOpsDatasetSchemasResponse {
        this['body'] = body;
        return this;
    }
}