

export class ShowSpeedLimitQuotasRequest {
    private 'site_id'?: string;
    private 'sort_key'?: ShowSpeedLimitQuotasRequestSortKeyEnum | string;
    private 'sort_dir'?: ShowSpeedLimitQuotasRequestSortDirEnum | string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withSiteId(siteId: string): ShowSpeedLimitQuotasRequest {
        this['site_id'] = siteId;
        return this;
    }
    public set siteId(siteId: string  | undefined) {
        this['site_id'] = siteId;
    }
    public get siteId(): string | undefined {
        return this['site_id'];
    }
    public withSortKey(sortKey: ShowSpeedLimitQuotasRequestSortKeyEnum | string): ShowSpeedLimitQuotasRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ShowSpeedLimitQuotasRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ShowSpeedLimitQuotasRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ShowSpeedLimitQuotasRequestSortDirEnum | string): ShowSpeedLimitQuotasRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ShowSpeedLimitQuotasRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ShowSpeedLimitQuotasRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
    public withOffset(offset: number): ShowSpeedLimitQuotasRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ShowSpeedLimitQuotasRequest {
        this['limit'] = limit;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowSpeedLimitQuotasRequestSortKeyEnum {
    SITE_ID = 'site_id',
    CREATE_TIME = 'create_time',
    UPDATE_TIME = 'update_time',
    UPLOAD_SPEED_LIMIT = 'upload_speed_limit',
    DOWNLOAD_SPEED_LIMIT = 'download_speed_limit',
    ENABLED = 'enabled'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowSpeedLimitQuotasRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
