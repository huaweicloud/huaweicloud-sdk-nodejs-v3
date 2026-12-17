import { ExpandClusterNodesRequestBody } from './ExpandClusterNodesRequestBody';


export class ExpandClusterNodesRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ExpandClusterNodesRequestXLanguageEnum | string;
    private 'Content-Type'?: ExpandClusterNodesRequestContentTypeEnum | string;
    public body?: ExpandClusterNodesRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ExpandClusterNodesRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ExpandClusterNodesRequestXLanguageEnum | string): ExpandClusterNodesRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ExpandClusterNodesRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ExpandClusterNodesRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ExpandClusterNodesRequestContentTypeEnum | string): ExpandClusterNodesRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ExpandClusterNodesRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ExpandClusterNodesRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: ExpandClusterNodesRequestBody): ExpandClusterNodesRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterNodesRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterNodesRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
