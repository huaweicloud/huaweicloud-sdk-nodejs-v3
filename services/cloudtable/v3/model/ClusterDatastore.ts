

export class ClusterDatastore {
    public type?: ClusterDatastoreTypeEnum | string;
    public version?: string;
    public constructor(type?: string) { 
        this['type'] = type;
    }
    public withType(type: ClusterDatastoreTypeEnum | string): ClusterDatastore {
        this['type'] = type;
        return this;
    }
    public withVersion(version: string): ClusterDatastore {
        this['version'] = version;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ClusterDatastoreTypeEnum {
    HBASE = 'hbase',
    DORIS = 'doris',
    STARROCKS = 'starrocks',
    CLICKHOUSE = 'clickhouse'
}
