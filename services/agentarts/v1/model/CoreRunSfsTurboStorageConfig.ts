

export class CoreRunSfsTurboStorageConfig {
    private 'sfs_turbo_id'?: string;
    private 'sfs_path'?: string;
    private 'mount_path'?: string;
    private 'read_only'?: boolean;
    public constructor(sfsTurboId?: string, mountPath?: string) { 
        this['sfs_turbo_id'] = sfsTurboId;
        this['mount_path'] = mountPath;
    }
    public withSfsTurboId(sfsTurboId: string): CoreRunSfsTurboStorageConfig {
        this['sfs_turbo_id'] = sfsTurboId;
        return this;
    }
    public set sfsTurboId(sfsTurboId: string  | undefined) {
        this['sfs_turbo_id'] = sfsTurboId;
    }
    public get sfsTurboId(): string | undefined {
        return this['sfs_turbo_id'];
    }
    public withSfsPath(sfsPath: string): CoreRunSfsTurboStorageConfig {
        this['sfs_path'] = sfsPath;
        return this;
    }
    public set sfsPath(sfsPath: string  | undefined) {
        this['sfs_path'] = sfsPath;
    }
    public get sfsPath(): string | undefined {
        return this['sfs_path'];
    }
    public withMountPath(mountPath: string): CoreRunSfsTurboStorageConfig {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withReadOnly(readOnly: boolean): CoreRunSfsTurboStorageConfig {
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