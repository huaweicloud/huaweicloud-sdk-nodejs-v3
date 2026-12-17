

export class ShowClusterDetailRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ShowClusterDetailRequestXLanguageEnum | string;
    private 'Content-Type'?: ShowClusterDetailRequestContentTypeEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ShowClusterDetailRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ShowClusterDetailRequestXLanguageEnum | string): ShowClusterDetailRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShowClusterDetailRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShowClusterDetailRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShowClusterDetailRequestContentTypeEnum | string): ShowClusterDetailRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShowClusterDetailRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShowClusterDetailRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowClusterDetailRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowClusterDetailRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
