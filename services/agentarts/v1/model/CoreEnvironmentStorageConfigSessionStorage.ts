

export class CoreEnvironmentStorageConfigSessionStorage {
    private 'mount_path'?: string;
    public uid?: number;
    public gid?: number;
    public umask?: string;
    private 'default_permissions'?: boolean;
    public constructor() { 
    }
    public withMountPath(mountPath: string): CoreEnvironmentStorageConfigSessionStorage {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withUid(uid: number): CoreEnvironmentStorageConfigSessionStorage {
        this['uid'] = uid;
        return this;
    }
    public withGid(gid: number): CoreEnvironmentStorageConfigSessionStorage {
        this['gid'] = gid;
        return this;
    }
    public withUmask(umask: string): CoreEnvironmentStorageConfigSessionStorage {
        this['umask'] = umask;
        return this;
    }
    public withDefaultPermissions(defaultPermissions: boolean): CoreEnvironmentStorageConfigSessionStorage {
        this['default_permissions'] = defaultPermissions;
        return this;
    }
    public set defaultPermissions(defaultPermissions: boolean  | undefined) {
        this['default_permissions'] = defaultPermissions;
    }
    public get defaultPermissions(): boolean | undefined {
        return this['default_permissions'];
    }
}