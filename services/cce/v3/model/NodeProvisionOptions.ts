

export class NodeProvisionOptions {
    public allocationStrategy?: string;
    public availableZones?: Array<string>;
    public flavors?: Array<string>;
    public constructor(availableZones?: Array<string>, flavors?: Array<string>) { 
        this['availableZones'] = availableZones;
        this['flavors'] = flavors;
    }
    public withAllocationStrategy(allocationStrategy: string): NodeProvisionOptions {
        this['allocationStrategy'] = allocationStrategy;
        return this;
    }
    public withAvailableZones(availableZones: Array<string>): NodeProvisionOptions {
        this['availableZones'] = availableZones;
        return this;
    }
    public withFlavors(flavors: Array<string>): NodeProvisionOptions {
        this['flavors'] = flavors;
        return this;
    }
}