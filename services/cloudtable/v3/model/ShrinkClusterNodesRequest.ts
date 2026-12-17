import { ShrinkClusterNodesRequestBody } from './ShrinkClusterNodesRequestBody';


export class ShrinkClusterNodesRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ShrinkClusterNodesRequestXLanguageEnum | string;
    private 'Content-Type'?: ShrinkClusterNodesRequestContentTypeEnum | string;
    public body?: ShrinkClusterNodesRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ShrinkClusterNodesRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ShrinkClusterNodesRequestXLanguageEnum | string): ShrinkClusterNodesRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShrinkClusterNodesRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShrinkClusterNodesRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShrinkClusterNodesRequestContentTypeEnum | string): ShrinkClusterNodesRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShrinkClusterNodesRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShrinkClusterNodesRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: ShrinkClusterNodesRequestBody): ShrinkClusterNodesRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShrinkClusterNodesRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShrinkClusterNodesRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
