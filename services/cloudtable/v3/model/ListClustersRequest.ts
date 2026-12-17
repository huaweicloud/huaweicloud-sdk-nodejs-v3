

export class ListClustersRequest {
    private 'X-Language'?: ListClustersRequestXLanguageEnum | string;
    private 'Content-Type'?: ListClustersRequestContentTypeEnum | string;
    public offset?: number;
    public limit?: number;
    private 'enterprise_project_id'?: string;
    private 'cluster_id'?: string;
    private 'cluster_name'?: string;
    public constructor(contentType?: string) { 
        this['Content-Type'] = contentType;
    }
    public withXLanguage(xLanguage: ListClustersRequestXLanguageEnum | string): ListClustersRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListClustersRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListClustersRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListClustersRequestContentTypeEnum | string): ListClustersRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListClustersRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListClustersRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withOffset(offset: number): ListClustersRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListClustersRequest {
        this['limit'] = limit;
        return this;
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): ListClustersRequest {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withClusterId(clusterId: string): ListClustersRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withClusterName(clusterName: string): ListClustersRequest {
        this['cluster_name'] = clusterName;
        return this;
    }
    public set clusterName(clusterName: string  | undefined) {
        this['cluster_name'] = clusterName;
    }
    public get clusterName(): string | undefined {
        return this['cluster_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListClustersRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListClustersRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
