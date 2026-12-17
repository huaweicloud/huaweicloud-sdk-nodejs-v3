

export class AddClusterDiskRequestBody {
    private 'instance_type'?: AddClusterDiskRequestBodyInstanceTypeEnum | string;
    private 'disk_num'?: number;
    public constructor(instanceType?: string, diskNum?: number) { 
        this['instance_type'] = instanceType;
        this['disk_num'] = diskNum;
    }
    public withInstanceType(instanceType: AddClusterDiskRequestBodyInstanceTypeEnum | string): AddClusterDiskRequestBody {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: AddClusterDiskRequestBodyInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): AddClusterDiskRequestBodyInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withDiskNum(diskNum: number): AddClusterDiskRequestBody {
        this['disk_num'] = diskNum;
        return this;
    }
    public set diskNum(diskNum: number  | undefined) {
        this['disk_num'] = diskNum;
    }
    public get diskNum(): number | undefined {
        return this['disk_num'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum AddClusterDiskRequestBodyInstanceTypeEnum {
    BACKEND = 'backend'
}
