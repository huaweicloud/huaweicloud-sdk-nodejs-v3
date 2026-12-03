

export class OpsLogConfigInfo {
    public enabled?: boolean;
    private 'project_id'?: string;
    private 'storage_mode'?: OpsLogConfigInfoStorageModeEnum | string;
    private 'group_id'?: string;
    private 'stream_id'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): OpsLogConfigInfo {
        this['enabled'] = enabled;
        return this;
    }
    public withProjectId(projectId: string): OpsLogConfigInfo {
        this['project_id'] = projectId;
        return this;
    }
    public set projectId(projectId: string  | undefined) {
        this['project_id'] = projectId;
    }
    public get projectId(): string | undefined {
        return this['project_id'];
    }
    public withStorageMode(storageMode: OpsLogConfigInfoStorageModeEnum | string): OpsLogConfigInfo {
        this['storage_mode'] = storageMode;
        return this;
    }
    public set storageMode(storageMode: OpsLogConfigInfoStorageModeEnum | string  | undefined) {
        this['storage_mode'] = storageMode;
    }
    public get storageMode(): OpsLogConfigInfoStorageModeEnum | string | undefined {
        return this['storage_mode'];
    }
    public withGroupId(groupId: string): OpsLogConfigInfo {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withStreamId(streamId: string): OpsLogConfigInfo {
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
export enum OpsLogConfigInfoStorageModeEnum {
    PREFABRICATE = 'prefabricate',
    CUSTOMIZE = 'customize'
}
