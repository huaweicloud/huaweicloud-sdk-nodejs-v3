

export class VolumeTypeDetail {
    private 'volume_type'?: VolumeTypeDetailVolumeTypeEnum | string;
    private 'az_status'?: Array<{ [key: string]: string; }>;
    public constructor(volumeType?: string, azStatus?: Array<{ [key: string]: string; }>) { 
        this['volume_type'] = volumeType;
        this['az_status'] = azStatus;
    }
    public withVolumeType(volumeType: VolumeTypeDetailVolumeTypeEnum | string): VolumeTypeDetail {
        this['volume_type'] = volumeType;
        return this;
    }
    public set volumeType(volumeType: VolumeTypeDetailVolumeTypeEnum | string  | undefined) {
        this['volume_type'] = volumeType;
    }
    public get volumeType(): VolumeTypeDetailVolumeTypeEnum | string | undefined {
        return this['volume_type'];
    }
    public withAzStatus(azStatus: Array<{ [key: string]: string; }>): VolumeTypeDetail {
        this['az_status'] = azStatus;
        return this;
    }
    public set azStatus(azStatus: Array<{ [key: string]: string; }>  | undefined) {
        this['az_status'] = azStatus;
    }
    public get azStatus(): Array<{ [key: string]: string; }> | undefined {
        return this['az_status'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum VolumeTypeDetailVolumeTypeEnum {
    COMMON = 'COMMON',
    HIGH = 'HIGH',
    NORMALHIGH = 'NORMALHIGH',
    ULTRAHIGH = 'ULTRAHIGH',
    EXTREMEHIGH = 'EXTREMEHIGH'
}
