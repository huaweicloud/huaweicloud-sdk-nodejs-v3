import { ExpandClusterDiskRequestBody } from './ExpandClusterDiskRequestBody';


export class ExpandClusterDiskRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ExpandClusterDiskRequestXLanguageEnum | string;
    private 'Content-Type'?: ExpandClusterDiskRequestContentTypeEnum | string;
    public body?: ExpandClusterDiskRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ExpandClusterDiskRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ExpandClusterDiskRequestXLanguageEnum | string): ExpandClusterDiskRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ExpandClusterDiskRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ExpandClusterDiskRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ExpandClusterDiskRequestContentTypeEnum | string): ExpandClusterDiskRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ExpandClusterDiskRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ExpandClusterDiskRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: ExpandClusterDiskRequestBody): ExpandClusterDiskRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterDiskRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterDiskRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
