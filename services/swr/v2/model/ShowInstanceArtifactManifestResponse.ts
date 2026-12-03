import { ManifestDescriptor } from './ManifestDescriptor';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowInstanceArtifactManifestResponse extends SdkResponse {
    public schemaVersion?: number;
    public mediaType?: string;
    public config?: ManifestDescriptor;
    public layers?: Array<ManifestDescriptor>;
    public constructor() { 
        super();
    }
    public withSchemaVersion(schemaVersion: number): ShowInstanceArtifactManifestResponse {
        this['schemaVersion'] = schemaVersion;
        return this;
    }
    public withMediaType(mediaType: string): ShowInstanceArtifactManifestResponse {
        this['mediaType'] = mediaType;
        return this;
    }
    public withConfig(config: ManifestDescriptor): ShowInstanceArtifactManifestResponse {
        this['config'] = config;
        return this;
    }
    public withLayers(layers: Array<ManifestDescriptor>): ShowInstanceArtifactManifestResponse {
        this['layers'] = layers;
        return this;
    }
}