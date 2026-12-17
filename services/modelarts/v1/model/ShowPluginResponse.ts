import { PluginMetadata } from './PluginMetadata';
import { PluginSpec } from './PluginSpec';
import { PluginStatus } from './PluginStatus';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowPluginResponse extends SdkResponse {
    public apiVersion?: string;
    public kind?: string;
    public metadata?: PluginMetadata;
    public spec?: PluginSpec;
    public status?: PluginStatus;
    public constructor() { 
        super();
    }
    public withApiVersion(apiVersion: string): ShowPluginResponse {
        this['apiVersion'] = apiVersion;
        return this;
    }
    public withKind(kind: string): ShowPluginResponse {
        this['kind'] = kind;
        return this;
    }
    public withMetadata(metadata: PluginMetadata): ShowPluginResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withSpec(spec: PluginSpec): ShowPluginResponse {
        this['spec'] = spec;
        return this;
    }
    public withStatus(status: PluginStatus): ShowPluginResponse {
        this['status'] = status;
        return this;
    }
}