import { CpuResource } from './CpuResource';
import { MemoryResource } from './MemoryResource';
import { ResourceQuantity } from './ResourceQuantity';


export class ResourceSummary {
    public cpu?: CpuResource;
    public gpu?: Array<ResourceQuantity>;
    public npu?: Array<ResourceQuantity>;
    public memory?: MemoryResource;
    public constructor() { 
    }
    public withCpu(cpu: CpuResource): ResourceSummary {
        this['cpu'] = cpu;
        return this;
    }
    public withGpu(gpu: Array<ResourceQuantity>): ResourceSummary {
        this['gpu'] = gpu;
        return this;
    }
    public withNpu(npu: Array<ResourceQuantity>): ResourceSummary {
        this['npu'] = npu;
        return this;
    }
    public withMemory(memory: MemoryResource): ResourceSummary {
        this['memory'] = memory;
        return this;
    }
}