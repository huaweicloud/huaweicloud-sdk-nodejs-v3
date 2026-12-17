import { AddClusterDiskRequestBody } from './AddClusterDiskRequestBody';


export class AddClusterDiskRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: AddClusterDiskRequestXLanguageEnum | string;
    private 'Content-Type'?: AddClusterDiskRequestContentTypeEnum | string;
    public body?: AddClusterDiskRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): AddClusterDiskRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: AddClusterDiskRequestXLanguageEnum | string): AddClusterDiskRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: AddClusterDiskRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): AddClusterDiskRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: AddClusterDiskRequestContentTypeEnum | string): AddClusterDiskRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: AddClusterDiskRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): AddClusterDiskRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: AddClusterDiskRequestBody): AddClusterDiskRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum AddClusterDiskRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum AddClusterDiskRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
