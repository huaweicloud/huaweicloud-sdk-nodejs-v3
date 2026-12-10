

export class EnvironmentStorageConfigObsBucket {
    private 'bucket_name'?: string;
    private 'bucket_path'?: string;
    private 'mount_path'?: string;
    private 'read_only'?: boolean;
    public constructor(bucketName?: string, mountPath?: string) { 
        this['bucket_name'] = bucketName;
        this['mount_path'] = mountPath;
    }
    public withBucketName(bucketName: string): EnvironmentStorageConfigObsBucket {
        this['bucket_name'] = bucketName;
        return this;
    }
    public set bucketName(bucketName: string  | undefined) {
        this['bucket_name'] = bucketName;
    }
    public get bucketName(): string | undefined {
        return this['bucket_name'];
    }
    public withBucketPath(bucketPath: string): EnvironmentStorageConfigObsBucket {
        this['bucket_path'] = bucketPath;
        return this;
    }
    public set bucketPath(bucketPath: string  | undefined) {
        this['bucket_path'] = bucketPath;
    }
    public get bucketPath(): string | undefined {
        return this['bucket_path'];
    }
    public withMountPath(mountPath: string): EnvironmentStorageConfigObsBucket {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withReadOnly(readOnly: boolean): EnvironmentStorageConfigObsBucket {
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