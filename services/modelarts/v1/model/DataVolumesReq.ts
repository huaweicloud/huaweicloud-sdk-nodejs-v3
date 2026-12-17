

export class DataVolumesReq {
    public category?: DataVolumesReqCategoryEnum | string;
    private 'mount_path'?: string;
    public uri?: string;
    private 'efs_id'?: string;
    private 'read_only'?: boolean;
    private 'mount_options'?: Array<string>;
    public constructor(category?: string, mountPath?: string, uri?: string) { 
        this['category'] = category;
        this['mount_path'] = mountPath;
        this['uri'] = uri;
    }
    public withCategory(category: DataVolumesReqCategoryEnum | string): DataVolumesReq {
        this['category'] = category;
        return this;
    }
    public withMountPath(mountPath: string): DataVolumesReq {
        this['mount_path'] = mountPath;
        return this;
    }
    public set mountPath(mountPath: string  | undefined) {
        this['mount_path'] = mountPath;
    }
    public get mountPath(): string | undefined {
        return this['mount_path'];
    }
    public withUri(uri: string): DataVolumesReq {
        this['uri'] = uri;
        return this;
    }
    public withEfsId(efsId: string): DataVolumesReq {
        this['efs_id'] = efsId;
        return this;
    }
    public set efsId(efsId: string  | undefined) {
        this['efs_id'] = efsId;
    }
    public get efsId(): string | undefined {
        return this['efs_id'];
    }
    public withReadOnly(readOnly: boolean): DataVolumesReq {
        this['read_only'] = readOnly;
        return this;
    }
    public set readOnly(readOnly: boolean  | undefined) {
        this['read_only'] = readOnly;
    }
    public get readOnly(): boolean | undefined {
        return this['read_only'];
    }
    public withMountOptions(mountOptions: Array<string>): DataVolumesReq {
        this['mount_options'] = mountOptions;
        return this;
    }
    public set mountOptions(mountOptions: Array<string>  | undefined) {
        this['mount_options'] = mountOptions;
    }
    public get mountOptions(): Array<string> | undefined {
        return this['mount_options'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DataVolumesReqCategoryEnum {
    OBSFS = 'OBSFS',
    OBS = 'OBS'
}
