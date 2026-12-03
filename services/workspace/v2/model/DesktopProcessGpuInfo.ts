

export class DesktopProcessGpuInfo {
    private 'utilization_percent'?: number;
    private 'memory_bytes'?: number;
    public constructor() { 
    }
    public withUtilizationPercent(utilizationPercent: number): DesktopProcessGpuInfo {
        this['utilization_percent'] = utilizationPercent;
        return this;
    }
    public set utilizationPercent(utilizationPercent: number  | undefined) {
        this['utilization_percent'] = utilizationPercent;
    }
    public get utilizationPercent(): number | undefined {
        return this['utilization_percent'];
    }
    public withMemoryBytes(memoryBytes: number): DesktopProcessGpuInfo {
        this['memory_bytes'] = memoryBytes;
        return this;
    }
    public set memoryBytes(memoryBytes: number  | undefined) {
        this['memory_bytes'] = memoryBytes;
    }
    public get memoryBytes(): number | undefined {
        return this['memory_bytes'];
    }
}