import { FlavorDetail } from './FlavorDetail';
import { VolumeTypeDetail } from './VolumeTypeDetail';


export class InstanceTypeFlavorGroup {
    private 'instance_type'?: InstanceTypeFlavorGroupInstanceTypeEnum | string;
    private 'instance_num_range'?: string;
    private 'volume_types'?: Array<VolumeTypeDetail>;
    public flavors?: Array<FlavorDetail>;
    public constructor(instanceType?: string, instanceNumRange?: string, volumeTypes?: Array<VolumeTypeDetail>, flavors?: Array<FlavorDetail>) { 
        this['instance_type'] = instanceType;
        this['instance_num_range'] = instanceNumRange;
        this['volume_types'] = volumeTypes;
        this['flavors'] = flavors;
    }
    public withInstanceType(instanceType: InstanceTypeFlavorGroupInstanceTypeEnum | string): InstanceTypeFlavorGroup {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: InstanceTypeFlavorGroupInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): InstanceTypeFlavorGroupInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withInstanceNumRange(instanceNumRange: string): InstanceTypeFlavorGroup {
        this['instance_num_range'] = instanceNumRange;
        return this;
    }
    public set instanceNumRange(instanceNumRange: string  | undefined) {
        this['instance_num_range'] = instanceNumRange;
    }
    public get instanceNumRange(): string | undefined {
        return this['instance_num_range'];
    }
    public withVolumeTypes(volumeTypes: Array<VolumeTypeDetail>): InstanceTypeFlavorGroup {
        this['volume_types'] = volumeTypes;
        return this;
    }
    public set volumeTypes(volumeTypes: Array<VolumeTypeDetail>  | undefined) {
        this['volume_types'] = volumeTypes;
    }
    public get volumeTypes(): Array<VolumeTypeDetail> | undefined {
        return this['volume_types'];
    }
    public withFlavors(flavors: Array<FlavorDetail>): InstanceTypeFlavorGroup {
        this['flavors'] = flavors;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum InstanceTypeFlavorGroupInstanceTypeEnum {
    HMASTER = 'hmaster',
    REGIONSERVER = 'regionserver',
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
