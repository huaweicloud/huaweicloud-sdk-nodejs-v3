

export class Datastore {
    public version?: string;
    public type?: DatastoreTypeEnum | string;
    public constructor(version?: string, type?: string) { 
        this['version'] = version;
        this['type'] = type;
    }
    public withVersion(version: string): Datastore {
        this['version'] = version;
        return this;
    }
    public withType(type: DatastoreTypeEnum | string): Datastore {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DatastoreTypeEnum {
    DORIS = 'doris',
    HBASE = 'hbase',
    CLICKHOUSE = 'clickhouse',
    STARROCKS = 'starrocks'
}
