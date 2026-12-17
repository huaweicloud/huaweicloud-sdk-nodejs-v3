
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowMetricDisplayConfigResponse extends SdkResponse {
    private 'storage_region'?: ShowMetricDisplayConfigResponseStorageRegionEnum | string;
    public constructor() { 
        super();
    }
    public withStorageRegion(storageRegion: ShowMetricDisplayConfigResponseStorageRegionEnum | string): ShowMetricDisplayConfigResponse {
        this['storage_region'] = storageRegion;
        return this;
    }
    public set storageRegion(storageRegion: ShowMetricDisplayConfigResponseStorageRegionEnum | string  | undefined) {
        this['storage_region'] = storageRegion;
    }
    public get storageRegion(): ShowMetricDisplayConfigResponseStorageRegionEnum | string | undefined {
        return this['storage_region'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowMetricDisplayConfigResponseStorageRegionEnum {
    LOCAL = 'local',
    REMOTE = 'remote',
    NONE = 'none'
}
