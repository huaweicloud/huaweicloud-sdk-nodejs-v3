

export class QuotaHostStatistics {
    public version?: QuotaHostStatisticsVersionEnum | string;
    private 'total_num'?: number;
    private 'about_to_expire_num'?: number;
    private 'idle_num'?: number;
    private 'host_num'?: number;
    public constructor() { 
    }
    public withVersion(version: QuotaHostStatisticsVersionEnum | string): QuotaHostStatistics {
        this['version'] = version;
        return this;
    }
    public withTotalNum(totalNum: number): QuotaHostStatistics {
        this['total_num'] = totalNum;
        return this;
    }
    public set totalNum(totalNum: number  | undefined) {
        this['total_num'] = totalNum;
    }
    public get totalNum(): number | undefined {
        return this['total_num'];
    }
    public withAboutToExpireNum(aboutToExpireNum: number): QuotaHostStatistics {
        this['about_to_expire_num'] = aboutToExpireNum;
        return this;
    }
    public set aboutToExpireNum(aboutToExpireNum: number  | undefined) {
        this['about_to_expire_num'] = aboutToExpireNum;
    }
    public get aboutToExpireNum(): number | undefined {
        return this['about_to_expire_num'];
    }
    public withIdleNum(idleNum: number): QuotaHostStatistics {
        this['idle_num'] = idleNum;
        return this;
    }
    public set idleNum(idleNum: number  | undefined) {
        this['idle_num'] = idleNum;
    }
    public get idleNum(): number | undefined {
        return this['idle_num'];
    }
    public withHostNum(hostNum: number): QuotaHostStatistics {
        this['host_num'] = hostNum;
        return this;
    }
    public set hostNum(hostNum: number  | undefined) {
        this['host_num'] = hostNum;
    }
    public get hostNum(): number | undefined {
        return this['host_num'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum QuotaHostStatisticsVersionEnum {
    HSS_VERSION_BASIC = 'hss.version.basic',
    HSS_VERSION_ADVANCED = 'hss.version.advanced',
    HSS_VERSION_ENTERPRISE = 'hss.version.enterprise',
    HSS_VERSION_PREMIUM = 'hss.version.premium',
    HSS_VERSION_CONTAINER_ENTERPRISE = 'hss.version.container.enterprise',
    HSS_VERSION_WTP = 'hss.version.wtp',
    HSS_VERSION_CONTAINER_WTP = 'hss.version.container.wtp'
}
