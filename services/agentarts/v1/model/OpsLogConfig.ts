

export class OpsLogConfig {
    public enabled?: boolean;
    private 'storage_mode'?: OpsLogConfigStorageModeEnum | string;
    private 'group_id'?: string;
    private 'stream_id'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): OpsLogConfig {
        this['enabled'] = enabled;
        return this;
    }
    public withStorageMode(storageMode: OpsLogConfigStorageModeEnum | string): OpsLogConfig {
        this['storage_mode'] = storageMode;
        return this;
    }
    public set storageMode(storageMode: OpsLogConfigStorageModeEnum | string  | undefined) {
        this['storage_mode'] = storageMode;
    }
    public get storageMode(): OpsLogConfigStorageModeEnum | string | undefined {
        return this['storage_mode'];
    }
    public withGroupId(groupId: string): OpsLogConfig {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withStreamId(streamId: string): OpsLogConfig {
        this['stream_id'] = streamId;
        return this;
    }
    public set streamId(streamId: string  | undefined) {
        this['stream_id'] = streamId;
    }
    public get streamId(): string | undefined {
        return this['stream_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsLogConfigStorageModeEnum {
    PREFABRICATE = 'prefabricate',
    CUSTOMIZE = 'customize'
}
