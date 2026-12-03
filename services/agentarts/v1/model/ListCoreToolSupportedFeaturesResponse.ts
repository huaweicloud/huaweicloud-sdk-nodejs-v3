
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreToolSupportedFeaturesResponse extends SdkResponse {
    private 'supported_features'?: Array<ListCoreToolSupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withSupportedFeatures(supportedFeatures: Array<ListCoreToolSupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>): ListCoreToolSupportedFeaturesResponse {
        this['supported_features'] = supportedFeatures;
        return this;
    }
    public set supportedFeatures(supportedFeatures: Array<ListCoreToolSupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>  | undefined) {
        this['supported_features'] = supportedFeatures;
    }
    public get supportedFeatures(): Array<ListCoreToolSupportedFeaturesResponseSupportedFeaturesEnum> | Array<string> | undefined {
        return this['supported_features'];
    }
    public withSize(size: number): ListCoreToolSupportedFeaturesResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreToolSupportedFeaturesResponse {
        this['total'] = total;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreToolSupportedFeaturesResponseSupportedFeaturesEnum {
    TS_LANGUAGE = 'ts_language',
    SSE_RSP = 'sse_rsp'
}
