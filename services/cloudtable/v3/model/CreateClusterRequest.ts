import { CreateClusterRequestBody } from './CreateClusterRequestBody';


export class CreateClusterRequest {
    private 'X-Language'?: CreateClusterRequestXLanguageEnum | string;
    private 'Content-Type'?: CreateClusterRequestContentTypeEnum | string;
    public body?: CreateClusterRequestBody;
    public constructor(contentType?: string) { 
        this['Content-Type'] = contentType;
    }
    public withXLanguage(xLanguage: CreateClusterRequestXLanguageEnum | string): CreateClusterRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: CreateClusterRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): CreateClusterRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: CreateClusterRequestContentTypeEnum | string): CreateClusterRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: CreateClusterRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): CreateClusterRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: CreateClusterRequestBody): CreateClusterRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateClusterRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateClusterRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
