

export class CoreRunSessionStorageConfig {
    private 'mount_path'?: string;
    public constructor() { 
    }
    public withMountPath(mountPath: string): CoreRunSessionStorageConfig {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
}