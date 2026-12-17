

export class ListClusterInstancesRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ListClusterInstancesRequestXLanguageEnum | string;
    private 'Content-Type'?: ListClusterInstancesRequestContentTypeEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ListClusterInstancesRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ListClusterInstancesRequestXLanguageEnum | string): ListClusterInstancesRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListClusterInstancesRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListClusterInstancesRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListClusterInstancesRequestContentTypeEnum | string): ListClusterInstancesRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListClusterInstancesRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListClusterInstancesRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListClusterInstancesRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListClusterInstancesRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
