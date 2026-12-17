import { ResourceFlavorMetadata } from './ResourceFlavorMetadata';
import { ResourceFlavorSpec } from './ResourceFlavorSpec';
import { ResourceFlavorStatus } from './ResourceFlavorStatus';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowResourceFlavorResponse extends SdkResponse {
    public apiVersion?: string;
    public kind?: string;
    public metadata?: ResourceFlavorMetadata;
    public spec?: ResourceFlavorSpec;
    public status?: ResourceFlavorStatus;
    public constructor() { 
        super();
    }
    public withApiVersion(apiVersion: string): ShowResourceFlavorResponse {
        this['apiVersion'] = apiVersion;
        return this;
    }
    public withKind(kind: string): ShowResourceFlavorResponse {
        this['kind'] = kind;
        return this;
    }
    public withMetadata(metadata: ResourceFlavorMetadata): ShowResourceFlavorResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withSpec(spec: ResourceFlavorSpec): ShowResourceFlavorResponse {
        this['spec'] = spec;
        return this;
    }
    public withStatus(status: ResourceFlavorStatus): ShowResourceFlavorResponse {
        this['status'] = status;
        return this;
    }
}