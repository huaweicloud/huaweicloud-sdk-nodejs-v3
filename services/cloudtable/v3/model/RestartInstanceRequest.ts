import { RestartInstanceRequestBody } from './RestartInstanceRequestBody';


export class RestartInstanceRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: RestartInstanceRequestXLanguageEnum | string;
    private 'Content-Type'?: RestartInstanceRequestContentTypeEnum | string;
    public body?: RestartInstanceRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): RestartInstanceRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: RestartInstanceRequestXLanguageEnum | string): RestartInstanceRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: RestartInstanceRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): RestartInstanceRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: RestartInstanceRequestContentTypeEnum | string): RestartInstanceRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: RestartInstanceRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): RestartInstanceRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: RestartInstanceRequestBody): RestartInstanceRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum RestartInstanceRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum RestartInstanceRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
