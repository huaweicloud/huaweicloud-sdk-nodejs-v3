

export class FlavorDetail {
    public flavor?: string;
    public cpu?: number;
    private 'memory_gb'?: number;
    private 'flavor_disk_type'?: FlavorDetailFlavorDiskTypeEnum | string;
    private 'volume_size_range'?: string;
    private 'az_status'?: Array<{ [key: string]: string; }>;
    public constructor(flavor?: string, cpu?: number, memoryGb?: number, flavorDiskType?: string, volumeSizeRange?: string, azStatus?: Array<{ [key: string]: string; }>) { 
        this['flavor'] = flavor;
        this['cpu'] = cpu;
        this['memory_gb'] = memoryGb;
        this['flavor_disk_type'] = flavorDiskType;
        this['volume_size_range'] = volumeSizeRange;
        this['az_status'] = azStatus;
    }
    public withFlavor(flavor: string): FlavorDetail {
        this['flavor'] = flavor;
        return this;
    }
    public withCpu(cpu: number): FlavorDetail {
        this['cpu'] = cpu;
        return this;
    }
    public withMemoryGb(memoryGb: number): FlavorDetail {
        this['memory_gb'] = memoryGb;
        return this;
    }
    public set memoryGb(memoryGb: number  | undefined) {
        this['memory_gb'] = memoryGb;
    }
    public get memoryGb(): number | undefined {
        return this['memory_gb'];
    }
    public withFlavorDiskType(flavorDiskType: FlavorDetailFlavorDiskTypeEnum | string): FlavorDetail {
        this['flavor_disk_type'] = flavorDiskType;
        return this;
    }
    public set flavorDiskType(flavorDiskType: FlavorDetailFlavorDiskTypeEnum | string  | undefined) {
        this['flavor_disk_type'] = flavorDiskType;
    }
    public get flavorDiskType(): FlavorDetailFlavorDiskTypeEnum | string | undefined {
        return this['flavor_disk_type'];
    }
    public withVolumeSizeRange(volumeSizeRange: string): FlavorDetail {
        this['volume_size_range'] = volumeSizeRange;
        return this;
    }
    public set volumeSizeRange(volumeSizeRange: string  | undefined) {
        this['volume_size_range'] = volumeSizeRange;
    }
    public get volumeSizeRange(): string | undefined {
        return this['volume_size_range'];
    }
    public withAzStatus(azStatus: Array<{ [key: string]: string; }>): FlavorDetail {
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
export enum FlavorDetailFlavorDiskTypeEnum {
    EVS_TYPE = 'evs_type'
}
