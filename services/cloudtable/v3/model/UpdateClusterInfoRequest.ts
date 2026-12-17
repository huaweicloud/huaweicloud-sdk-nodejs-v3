import { UpdateClusterInfoRequestBody } from './UpdateClusterInfoRequestBody';


export class UpdateClusterInfoRequest {
    private 'X-Language'?: UpdateClusterInfoRequestXLanguageEnum | string;
    private 'Content-Type'?: UpdateClusterInfoRequestContentTypeEnum | string;
    private 'cluster_id'?: string;
    public body?: UpdateClusterInfoRequestBody;
    public constructor(contentType?: string, clusterId?: string) { 
        this['Content-Type'] = contentType;
        this['cluster_id'] = clusterId;
    }
    public withXLanguage(xLanguage: UpdateClusterInfoRequestXLanguageEnum | string): UpdateClusterInfoRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: UpdateClusterInfoRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): UpdateClusterInfoRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: UpdateClusterInfoRequestContentTypeEnum | string): UpdateClusterInfoRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: UpdateClusterInfoRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): UpdateClusterInfoRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withClusterId(clusterId: string): UpdateClusterInfoRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withBody(body: UpdateClusterInfoRequestBody): UpdateClusterInfoRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterInfoRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterInfoRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
