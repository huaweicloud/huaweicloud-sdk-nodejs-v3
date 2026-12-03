

export class DesktopProcessMemoryInfo {
    private 'working_set_bytes'?: number;
    public constructor() { 
    }
    public withWorkingSetBytes(workingSetBytes: number): DesktopProcessMemoryInfo {
        this['working_set_bytes'] = workingSetBytes;
        return this;
    }
    public set workingSetBytes(workingSetBytes: number  | undefined) {
        this['working_set_bytes'] = workingSetBytes;
    }
    public get workingSetBytes(): number | undefined {
        return this['working_set_bytes'];
    }
}