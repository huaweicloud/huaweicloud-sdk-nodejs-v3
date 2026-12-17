

export class ResourceFlavorLabel {
    private 'os.modelarts/scope'?: string;
    private 'os.modelarts.flavor/baremetal'?: string;
    private 'os.modelarts.flavor/localdisk'?: string;
    private 'os.modelarts/region'?: string;
    private 'os.modelarts.flavor/XParameterPlane'?: string;
    public constructor(osModelartsScope?: string) { 
        this['os.modelarts/scope'] = osModelartsScope;
    }
    public withOsModelartsScope(osModelartsScope: string): ResourceFlavorLabel {
        this['os.modelarts/scope'] = osModelartsScope;
        return this;
    }
    public set osModelartsScope(osModelartsScope: string  | undefined) {
        this['os.modelarts/scope'] = osModelartsScope;
    }
    public get osModelartsScope(): string | undefined {
        return this['os.modelarts/scope'];
    }
    public withOsModelartsFlavorBaremetal(osModelartsFlavorBaremetal: string): ResourceFlavorLabel {
        this['os.modelarts.flavor/baremetal'] = osModelartsFlavorBaremetal;
        return this;
    }
    public set osModelartsFlavorBaremetal(osModelartsFlavorBaremetal: string  | undefined) {
        this['os.modelarts.flavor/baremetal'] = osModelartsFlavorBaremetal;
    }
    public get osModelartsFlavorBaremetal(): string | undefined {
        return this['os.modelarts.flavor/baremetal'];
    }
    public withOsModelartsFlavorLocaldisk(osModelartsFlavorLocaldisk: string): ResourceFlavorLabel {
        this['os.modelarts.flavor/localdisk'] = osModelartsFlavorLocaldisk;
        return this;
    }
    public set osModelartsFlavorLocaldisk(osModelartsFlavorLocaldisk: string  | undefined) {
        this['os.modelarts.flavor/localdisk'] = osModelartsFlavorLocaldisk;
    }
    public get osModelartsFlavorLocaldisk(): string | undefined {
        return this['os.modelarts.flavor/localdisk'];
    }
    public withOsModelartsRegion(osModelartsRegion: string): ResourceFlavorLabel {
        this['os.modelarts/region'] = osModelartsRegion;
        return this;
    }
    public set osModelartsRegion(osModelartsRegion: string  | undefined) {
        this['os.modelarts/region'] = osModelartsRegion;
    }
    public get osModelartsRegion(): string | undefined {
        return this['os.modelarts/region'];
    }
    public withOsModelartsFlavorXParameterPlane(osModelartsFlavorXParameterPlane: string): ResourceFlavorLabel {
        this['os.modelarts.flavor/XParameterPlane'] = osModelartsFlavorXParameterPlane;
        return this;
    }
    public set osModelartsFlavorXParameterPlane(osModelartsFlavorXParameterPlane: string  | undefined) {
        this['os.modelarts.flavor/XParameterPlane'] = osModelartsFlavorXParameterPlane;
    }
    public get osModelartsFlavorXParameterPlane(): string | undefined {
        return this['os.modelarts.flavor/XParameterPlane'];
    }
}