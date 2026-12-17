

export class ExpandClusterDiskRequestBody {
    private 'instance_type'?: ExpandClusterDiskRequestBodyInstanceTypeEnum | string;
    private 'disk_size'?: number;
    public constructor(instanceType?: string, diskSize?: number) { 
        this['instance_type'] = instanceType;
        this['disk_size'] = diskSize;
    }
    public withInstanceType(instanceType: ExpandClusterDiskRequestBodyInstanceTypeEnum | string): ExpandClusterDiskRequestBody {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: ExpandClusterDiskRequestBodyInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): ExpandClusterDiskRequestBodyInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withDiskSize(diskSize: number): ExpandClusterDiskRequestBody {
        this['disk_size'] = diskSize;
        return this;
    }
    public set diskSize(diskSize: number  | undefined) {
        this['disk_size'] = diskSize;
    }
    public get diskSize(): number | undefined {
        return this['disk_size'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterDiskRequestBodyInstanceTypeEnum {
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    REGIONSERVER = 'regionserver',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
