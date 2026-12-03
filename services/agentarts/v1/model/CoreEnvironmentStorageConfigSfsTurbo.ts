

export class CoreEnvironmentStorageConfigSfsTurbo {
    private 'sfs_turbo_id'?: string;
    private 'sfs_path'?: string;
    private 'user_id'?: number;
    private 'group_id'?: number;
    private 'mount_path'?: string;
    private 'read_only'?: boolean;
    public constructor(sfsTurboId?: string, mountPath?: string) { 
        this['sfs_turbo_id'] = sfsTurboId;
        this['mount_path'] = mountPath;
    }
    public withSfsTurboId(sfsTurboId: string): CoreEnvironmentStorageConfigSfsTurbo {
        this['sfs_turbo_id'] = sfsTurboId;
        return this;
    }
    public set sfsTurboId(sfsTurboId: string  | undefined) {
        this['sfs_turbo_id'] = sfsTurboId;
    }
    public get sfsTurboId(): string | undefined {
        return this['sfs_turbo_id'];
    }
    public withSfsPath(sfsPath: string): CoreEnvironmentStorageConfigSfsTurbo {
        this['sfs_path'] = sfsPath;
        return this;
    }
    public set sfsPath(sfsPath: string  | undefined) {
        this['sfs_path'] = sfsPath;
    }
    public get sfsPath(): string | undefined {
        return this['sfs_path'];
    }
    public withUserId(userId: number): CoreEnvironmentStorageConfigSfsTurbo {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: number  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): number | undefined {
        return this['user_id'];
    }
    public withGroupId(groupId: number): CoreEnvironmentStorageConfigSfsTurbo {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: number  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): number | undefined {
        return this['group_id'];
    }
    public withMountPath(mountPath: string): CoreEnvironmentStorageConfigSfsTurbo {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withReadOnly(readOnly: boolean): CoreEnvironmentStorageConfigSfsTurbo {
        this['read_only'] = readOnly;
        return this;
    }
    public set readOnly(readOnly: boolean  | undefined) {
        this['read_only'] = readOnly;
    }
    public get readOnly(): boolean | undefined {
        return this['read_only'];
    }
}