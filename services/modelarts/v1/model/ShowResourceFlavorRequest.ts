

export class ShowResourceFlavorRequest {
    private 'resourceflavor_name'?: string;
    public pool?: string;
    public nodePool?: string;
    public constructor(resourceflavorName?: string) { 
        this['resourceflavor_name'] = resourceflavorName;
    }
    public withResourceflavorName(resourceflavorName: string): ShowResourceFlavorRequest {
        this['resourceflavor_name'] = resourceflavorName;
        return this;
    }
    public set resourceflavorName(resourceflavorName: string  | undefined) {
        this['resourceflavor_name'] = resourceflavorName;
    }
    public get resourceflavorName(): string | undefined {
        return this['resourceflavor_name'];
    }
    public withPool(pool: string): ShowResourceFlavorRequest {
        this['pool'] = pool;
        return this;
    }
    public withNodePool(nodePool: string): ShowResourceFlavorRequest {
        this['nodePool'] = nodePool;
        return this;
    }
}