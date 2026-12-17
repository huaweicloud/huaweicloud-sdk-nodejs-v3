import { AttachableQuantityVO } from './AttachableQuantityVO';
import { DataVolumeItem } from './DataVolumeItem';
import { FlavorCreatingStepVO } from './FlavorCreatingStepVO';
import { ResourceFlavorSpecDataVolume } from './ResourceFlavorSpecDataVolume';
import { ResourceFlavorXpu } from './ResourceFlavorXpu';
import { RootVolume } from './RootVolume';


export class ResourceFlavorSpec {
    public type?: string;
    public cpuArch?: string;
    public cpu?: string;
    public memory?: string;
    public gpu?: ResourceFlavorXpu;
    public npu?: ResourceFlavorXpu;
    public dataVolume?: Array<ResourceFlavorSpecDataVolume>;
    public billingModes?: Array<number>;
    public billingCode?: string;
    public jobFlavors?: Array<string>;
    public dataVolumes?: Array<DataVolumeItem>;
    public rootVolume?: RootVolume;
    public nodeConfigTemplate?: string;
    public creatingSteps?: Array<FlavorCreatingStepVO>;
    public flavorBootType?: ResourceFlavorSpecFlavorBootTypeEnum | string;
    public localDiskDetail?: string;
    public attachableQuantity?: AttachableQuantityVO;
    public constructor() { 
    }
    public withType(type: string): ResourceFlavorSpec {
        this['type'] = type;
        return this;
    }
    public withCpuArch(cpuArch: string): ResourceFlavorSpec {
        this['cpuArch'] = cpuArch;
        return this;
    }
    public withCpu(cpu: string): ResourceFlavorSpec {
        this['cpu'] = cpu;
        return this;
    }
    public withMemory(memory: string): ResourceFlavorSpec {
        this['memory'] = memory;
        return this;
    }
    public withGpu(gpu: ResourceFlavorXpu): ResourceFlavorSpec {
        this['gpu'] = gpu;
        return this;
    }
    public withNpu(npu: ResourceFlavorXpu): ResourceFlavorSpec {
        this['npu'] = npu;
        return this;
    }
    public withDataVolume(dataVolume: Array<ResourceFlavorSpecDataVolume>): ResourceFlavorSpec {
        this['dataVolume'] = dataVolume;
        return this;
    }
    public withBillingModes(billingModes: Array<number>): ResourceFlavorSpec {
        this['billingModes'] = billingModes;
        return this;
    }
    public withBillingCode(billingCode: string): ResourceFlavorSpec {
        this['billingCode'] = billingCode;
        return this;
    }
    public withJobFlavors(jobFlavors: Array<string>): ResourceFlavorSpec {
        this['jobFlavors'] = jobFlavors;
        return this;
    }
    public withDataVolumes(dataVolumes: Array<DataVolumeItem>): ResourceFlavorSpec {
        this['dataVolumes'] = dataVolumes;
        return this;
    }
    public withRootVolume(rootVolume: RootVolume): ResourceFlavorSpec {
        this['rootVolume'] = rootVolume;
        return this;
    }
    public withNodeConfigTemplate(nodeConfigTemplate: string): ResourceFlavorSpec {
        this['nodeConfigTemplate'] = nodeConfigTemplate;
        return this;
    }
    public withCreatingSteps(creatingSteps: Array<FlavorCreatingStepVO>): ResourceFlavorSpec {
        this['creatingSteps'] = creatingSteps;
        return this;
    }
    public withFlavorBootType(flavorBootType: ResourceFlavorSpecFlavorBootTypeEnum | string): ResourceFlavorSpec {
        this['flavorBootType'] = flavorBootType;
        return this;
    }
    public withLocalDiskDetail(localDiskDetail: string): ResourceFlavorSpec {
        this['localDiskDetail'] = localDiskDetail;
        return this;
    }
    public withAttachableQuantity(attachableQuantity: AttachableQuantityVO): ResourceFlavorSpec {
        this['attachableQuantity'] = attachableQuantity;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ResourceFlavorSpecFlavorBootTypeEnum {
    LOCALDISK = 'LocalDisk',
    VOLUME = 'Volume'
}
