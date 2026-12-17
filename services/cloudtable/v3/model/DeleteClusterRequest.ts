

export class DeleteClusterRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: DeleteClusterRequestXLanguageEnum | string;
    private 'Content-Type'?: DeleteClusterRequestContentTypeEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): DeleteClusterRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: DeleteClusterRequestXLanguageEnum | string): DeleteClusterRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: DeleteClusterRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): DeleteClusterRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: DeleteClusterRequestContentTypeEnum | string): DeleteClusterRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: DeleteClusterRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): DeleteClusterRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DeleteClusterRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum DeleteClusterRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
