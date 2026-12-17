import { PluginSpec } from './PluginSpec';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class PatchPluginResponse extends SdkResponse {
    public spec?: PluginSpec;
    public constructor() { 
        super();
    }
    public withSpec(spec: PluginSpec): PatchPluginResponse {
        this['spec'] = spec;
        return this;
    }
}