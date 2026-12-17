import { UpdateClusterFlavorRequestBody } from './UpdateClusterFlavorRequestBody';


export class UpdateClusterFlavorRequest {
    private 'cluster_id'?: string;
    private 'instance_type'?: UpdateClusterFlavorRequestInstanceTypeEnum | string;
    private 'X-Language'?: UpdateClusterFlavorRequestXLanguageEnum | string;
    private 'Content-Type'?: UpdateClusterFlavorRequestContentTypeEnum | string;
    public body?: UpdateClusterFlavorRequestBody;
    public constructor(clusterId?: string, instanceType?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['instance_type'] = instanceType;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): UpdateClusterFlavorRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withInstanceType(instanceType: UpdateClusterFlavorRequestInstanceTypeEnum | string): UpdateClusterFlavorRequest {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: UpdateClusterFlavorRequestInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): UpdateClusterFlavorRequestInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withXLanguage(xLanguage: UpdateClusterFlavorRequestXLanguageEnum | string): UpdateClusterFlavorRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: UpdateClusterFlavorRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): UpdateClusterFlavorRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: UpdateClusterFlavorRequestContentTypeEnum | string): UpdateClusterFlavorRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: UpdateClusterFlavorRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): UpdateClusterFlavorRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: UpdateClusterFlavorRequestBody): UpdateClusterFlavorRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterFlavorRequestInstanceTypeEnum {
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    REGIONSERVER = 'regionserver',
    HMASTER = 'hmaster',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterFlavorRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateClusterFlavorRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
