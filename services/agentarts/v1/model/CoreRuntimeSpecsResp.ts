

export class CoreRuntimeSpecsResp {
    private 'cpu_milli_cores'?: number;
    private 'memory_size'?: number;
    public constructor() { 
    }
    public withCpuMilliCores(cpuMilliCores: number): CoreRuntimeSpecsResp {
        this['cpu_milli_cores'] = cpuMilliCores;
        return this;
    }
    public set cpuMilliCores(cpuMilliCores: number  | undefined) {
        this['cpu_milli_cores'] = cpuMilliCores;
    }
    public get cpuMilliCores(): number | undefined {
        return this['cpu_milli_cores'];
    }
    public withMemorySize(memorySize: number): CoreRuntimeSpecsResp {
        this['memory_size'] = memorySize;
        return this;
    }
    public set memorySize(memorySize: number  | undefined) {
        this['memory_size'] = memorySize;
    }
    public get memorySize(): number | undefined {
        return this['memory_size'];
    }
}