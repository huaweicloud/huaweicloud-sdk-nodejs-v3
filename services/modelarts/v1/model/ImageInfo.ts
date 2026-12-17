

export class ImageInfo {
    public id?: string;
    public source?: string;
    private 'swr_path'?: string;
    public category?: string;
    private 'os_warm_up_name'?: string;
    public constructor(source?: string, swrPath?: string) { 
        this['source'] = source;
        this['swr_path'] = swrPath;
    }
    public withId(id: string): ImageInfo {
        this['id'] = id;
        return this;
    }
    public withSource(source: string): ImageInfo {
        this['source'] = source;
        return this;
    }
    public withSwrPath(swrPath: string): ImageInfo {
        this['swr_path'] = swrPath;
        return this;
    }
    public set swrPath(swrPath: string  | undefined) {
        this['swr_path'] = swrPath;
    }
    public get swrPath(): string | undefined {
        return this['swr_path'];
    }
    public withCategory(category: string): ImageInfo {
        this['category'] = category;
        return this;
    }
    public withOsWarmUpName(osWarmUpName: string): ImageInfo {
        this['os_warm_up_name'] = osWarmUpName;
        return this;
    }
    public set osWarmUpName(osWarmUpName: string  | undefined) {
        this['os_warm_up_name'] = osWarmUpName;
    }
    public get osWarmUpName(): string | undefined {
        return this['os_warm_up_name'];
    }
}