

export class ListFlavorsRequest {
    private 'X-Language'?: ListFlavorsRequestXLanguageEnum | string;
    private 'Content-Type'?: ListFlavorsRequestContentTypeEnum | string;
    private 'datastore_type'?: ListFlavorsRequestDatastoreTypeEnum | string;
    private 'datastore_version'?: string;
    public constructor(contentType?: string) { 
        this['Content-Type'] = contentType;
    }
    public withXLanguage(xLanguage: ListFlavorsRequestXLanguageEnum | string): ListFlavorsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListFlavorsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListFlavorsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListFlavorsRequestContentTypeEnum | string): ListFlavorsRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListFlavorsRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListFlavorsRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withDatastoreType(datastoreType: ListFlavorsRequestDatastoreTypeEnum | string): ListFlavorsRequest {
        this['datastore_type'] = datastoreType;
        return this;
    }
    public set datastoreType(datastoreType: ListFlavorsRequestDatastoreTypeEnum | string  | undefined) {
        this['datastore_type'] = datastoreType;
    }
    public get datastoreType(): ListFlavorsRequestDatastoreTypeEnum | string | undefined {
        return this['datastore_type'];
    }
    public withDatastoreVersion(datastoreVersion: string): ListFlavorsRequest {
        this['datastore_version'] = datastoreVersion;
        return this;
    }
    public set datastoreVersion(datastoreVersion: string  | undefined) {
        this['datastore_version'] = datastoreVersion;
    }
    public get datastoreVersion(): string | undefined {
        return this['datastore_version'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListFlavorsRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListFlavorsRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
/**
    * @export
    * @enum {string}
    */
export enum ListFlavorsRequestDatastoreTypeEnum {
    HBASE = 'hbase',
    DORIS = 'doris',
    STARROCKS = 'starrocks',
    CLICKHOUSE = 'clickhouse'
}
