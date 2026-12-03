

export class SpeedLimitQuotaItem {
    public id?: string;
    private 'site_id'?: string;
    private 'site_name'?: string;
    private 'upload_speed_limit'?: number;
    private 'download_speed_limit'?: number;
    public enabled?: boolean;
    private 'create_time'?: string;
    private 'update_time'?: string;
    public constructor(siteId?: string, uploadSpeedLimit?: number, downloadSpeedLimit?: number, enabled?: boolean) { 
        this['site_id'] = siteId;
        this['upload_speed_limit'] = uploadSpeedLimit;
        this['download_speed_limit'] = downloadSpeedLimit;
        this['enabled'] = enabled;
    }
    public withId(id: string): SpeedLimitQuotaItem {
        this['id'] = id;
        return this;
    }
    public withSiteId(siteId: string): SpeedLimitQuotaItem {
        this['site_id'] = siteId;
        return this;
    }
    public set siteId(siteId: string  | undefined) {
        this['site_id'] = siteId;
    }
    public get siteId(): string | undefined {
        return this['site_id'];
    }
    public withSiteName(siteName: string): SpeedLimitQuotaItem {
        this['site_name'] = siteName;
        return this;
    }
    public set siteName(siteName: string  | undefined) {
        this['site_name'] = siteName;
    }
    public get siteName(): string | undefined {
        return this['site_name'];
    }
    public withUploadSpeedLimit(uploadSpeedLimit: number): SpeedLimitQuotaItem {
        this['upload_speed_limit'] = uploadSpeedLimit;
        return this;
    }
    public set uploadSpeedLimit(uploadSpeedLimit: number  | undefined) {
        this['upload_speed_limit'] = uploadSpeedLimit;
    }
    public get uploadSpeedLimit(): number | undefined {
        return this['upload_speed_limit'];
    }
    public withDownloadSpeedLimit(downloadSpeedLimit: number): SpeedLimitQuotaItem {
        this['download_speed_limit'] = downloadSpeedLimit;
        return this;
    }
    public set downloadSpeedLimit(downloadSpeedLimit: number  | undefined) {
        this['download_speed_limit'] = downloadSpeedLimit;
    }
    public get downloadSpeedLimit(): number | undefined {
        return this['download_speed_limit'];
    }
    public withEnabled(enabled: boolean): SpeedLimitQuotaItem {
        this['enabled'] = enabled;
        return this;
    }
    public withCreateTime(createTime: string): SpeedLimitQuotaItem {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withUpdateTime(updateTime: string): SpeedLimitQuotaItem {
        this['update_time'] = updateTime;
        return this;
    }
    public set updateTime(updateTime: string  | undefined) {
        this['update_time'] = updateTime;
    }
    public get updateTime(): string | undefined {
        return this['update_time'];
    }
}