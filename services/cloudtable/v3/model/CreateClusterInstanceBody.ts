

export class CreateClusterInstanceBody {
    private 'instance_type'?: CreateClusterInstanceBodyInstanceTypeEnum | string;
    private 'instance_num'?: number;
    public flavor?: string;
    private 'volume_type'?: CreateClusterInstanceBodyVolumeTypeEnum | string;
    private 'volume_size'?: number;
    private 'flavor_type'?: string;
    public constructor(instanceType?: string, instanceNum?: number, flavor?: string, volumeSize?: number) { 
        this['instance_type'] = instanceType;
        this['instance_num'] = instanceNum;
        this['flavor'] = flavor;
        this['volume_size'] = volumeSize;
    }
    public withInstanceType(instanceType: CreateClusterInstanceBodyInstanceTypeEnum | string): CreateClusterInstanceBody {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: CreateClusterInstanceBodyInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): CreateClusterInstanceBodyInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withInstanceNum(instanceNum: number): CreateClusterInstanceBody {
        this['instance_num'] = instanceNum;
        return this;
    }
    public set instanceNum(instanceNum: number  | undefined) {
        this['instance_num'] = instanceNum;
    }
    public get instanceNum(): number | undefined {
        return this['instance_num'];
    }
    public withFlavor(flavor: string): CreateClusterInstanceBody {
        this['flavor'] = flavor;
        return this;
    }
    public withVolumeType(volumeType: CreateClusterInstanceBodyVolumeTypeEnum | string): CreateClusterInstanceBody {
        this['volume_type'] = volumeType;
        return this;
    }
    public set volumeType(volumeType: CreateClusterInstanceBodyVolumeTypeEnum | string  | undefined) {
        this['volume_type'] = volumeType;
    }
    public get volumeType(): CreateClusterInstanceBodyVolumeTypeEnum | string | undefined {
        return this['volume_type'];
    }
    public withVolumeSize(volumeSize: number): CreateClusterInstanceBody {
        this['volume_size'] = volumeSize;
        return this;
    }
    public set volumeSize(volumeSize: number  | undefined) {
        this['volume_size'] = volumeSize;
    }
    public get volumeSize(): number | undefined {
        return this['volume_size'];
    }
    public withFlavorType(flavorType: string): CreateClusterInstanceBody {
        this['flavor_type'] = flavorType;
        return this;
    }
    public set flavorType(flavorType: string  | undefined) {
        this['flavor_type'] = flavorType;
    }
    public get flavorType(): string | undefined {
        return this['flavor_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateClusterInstanceBodyInstanceTypeEnum {
    HMASTER = 'hmaster',
    REGIONSERVER = 'regionserver',
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateClusterInstanceBodyVolumeTypeEnum {
    COMMON = 'COMMON',
    HIGH = 'HIGH',
    NORMALHIGH = 'NORMALHIGH',
    ULTRAHIGH = 'ULTRAHIGH',
    EXTREMEHIGH = 'EXTREMEHIGH'
}
