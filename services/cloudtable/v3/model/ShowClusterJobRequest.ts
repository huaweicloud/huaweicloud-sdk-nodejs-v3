

export class ShowClusterJobRequest {
    private 'job_id'?: string;
    private 'X-Language'?: ShowClusterJobRequestXLanguageEnum | string;
    private 'Content-Type'?: ShowClusterJobRequestContentTypeEnum | string;
    public constructor(jobId?: string, contentType?: string) { 
        this['job_id'] = jobId;
        this['Content-Type'] = contentType;
    }
    public withJobId(jobId: string): ShowClusterJobRequest {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withXLanguage(xLanguage: ShowClusterJobRequestXLanguageEnum | string): ShowClusterJobRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShowClusterJobRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShowClusterJobRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShowClusterJobRequestContentTypeEnum | string): ShowClusterJobRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShowClusterJobRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShowClusterJobRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowClusterJobRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowClusterJobRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
