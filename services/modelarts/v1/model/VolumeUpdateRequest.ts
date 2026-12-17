

export class VolumeUpdateRequest {
    private 'mount_options'?: Array<string>;
    public constructor() { 
    }
    public withMountOptions(mountOptions: Array<string>): VolumeUpdateRequest {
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