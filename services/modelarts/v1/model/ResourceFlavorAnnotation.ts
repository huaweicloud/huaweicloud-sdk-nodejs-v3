

export class ResourceFlavorAnnotation {
    private 'os.modelarts.flavor/image.filter'?: string;
    private 'os.modelarts.resourceflavor/volume.configs'?: string;
    public constructor() { 
    }
    public withOsModelartsFlavorImageFilter(osModelartsFlavorImageFilter: string): ResourceFlavorAnnotation {
        this['os.modelarts.flavor/image.filter'] = osModelartsFlavorImageFilter;
        return this;
    }
    public set osModelartsFlavorImageFilter(osModelartsFlavorImageFilter: string  | undefined) {
        this['os.modelarts.flavor/image.filter'] = osModelartsFlavorImageFilter;
    }
    public get osModelartsFlavorImageFilter(): string | undefined {
        return this['os.modelarts.flavor/image.filter'];
    }
    public withOsModelartsResourceflavorVolumeConfigs(osModelartsResourceflavorVolumeConfigs: string): ResourceFlavorAnnotation {
        this['os.modelarts.resourceflavor/volume.configs'] = osModelartsResourceflavorVolumeConfigs;
        return this;
    }
    public set osModelartsResourceflavorVolumeConfigs(osModelartsResourceflavorVolumeConfigs: string  | undefined) {
        this['os.modelarts.resourceflavor/volume.configs'] = osModelartsResourceflavorVolumeConfigs;
    }
    public get osModelartsResourceflavorVolumeConfigs(): string | undefined {
        return this['os.modelarts.resourceflavor/volume.configs'];
    }
}