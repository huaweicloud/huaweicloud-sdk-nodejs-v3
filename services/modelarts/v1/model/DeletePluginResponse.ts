import { PluginMetadata } from './PluginMetadata';
import { PluginSpec } from './PluginSpec';
import { PluginStatus } from './PluginStatus';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DeletePluginResponse extends SdkResponse {
    public apiVersion?: string;
    public kind?: string;
    public metadata?: PluginMetadata;
    public spec?: PluginSpec;
    public status?: PluginStatus;
    public constructor() { 
        super();
    }
    public withApiVersion(apiVersion: string): DeletePluginResponse {
        this['apiVersion'] = apiVersion;
        return this;
    }
    public withKind(kind: string): DeletePluginResponse {
        this['kind'] = kind;
        return this;
    }
    public withMetadata(metadata: PluginMetadata): DeletePluginResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withSpec(spec: PluginSpec): DeletePluginResponse {
        this['spec'] = spec;
        return this;
    }
    public withStatus(status: PluginStatus): DeletePluginResponse {
        this['status'] = status;
        return this;
    }
}