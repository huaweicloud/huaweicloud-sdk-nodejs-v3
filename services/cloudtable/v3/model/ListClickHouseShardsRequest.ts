

export class ListClickHouseShardsRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ListClickHouseShardsRequestXLanguageEnum | string;
    private 'Content-Type'?: ListClickHouseShardsRequestContentTypeEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ListClickHouseShardsRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ListClickHouseShardsRequestXLanguageEnum | string): ListClickHouseShardsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListClickHouseShardsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListClickHouseShardsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListClickHouseShardsRequestContentTypeEnum | string): ListClickHouseShardsRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListClickHouseShardsRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListClickHouseShardsRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListClickHouseShardsRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListClickHouseShardsRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
