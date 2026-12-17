import { RestartClusterRequestBody } from './RestartClusterRequestBody';


export class RestartClusterRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: RestartClusterRequestXLanguageEnum | string;
    private 'Content-Type'?: RestartClusterRequestContentTypeEnum | string;
    public body?: RestartClusterRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): RestartClusterRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: RestartClusterRequestXLanguageEnum | string): RestartClusterRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: RestartClusterRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): RestartClusterRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: RestartClusterRequestContentTypeEnum | string): RestartClusterRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: RestartClusterRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): RestartClusterRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: RestartClusterRequestBody): RestartClusterRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum RestartClusterRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum RestartClusterRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
