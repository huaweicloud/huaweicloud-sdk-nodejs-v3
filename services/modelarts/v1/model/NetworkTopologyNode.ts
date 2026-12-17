

export class NetworkTopologyNode {
    public type?: string;
    public count?: number;
    public availableCount?: number;
    public resourceflavor?: string;
    public labelkey?: string;
    public labelvalue?: string;
    public subs?: Array<NetworkTopologyNode>;
    public constructor(type?: string, count?: number, availableCount?: number, resourceflavor?: string, labelkey?: string, labelvalue?: string) { 
        this['type'] = type;
        this['count'] = count;
        this['availableCount'] = availableCount;
        this['resourceflavor'] = resourceflavor;
        this['labelkey'] = labelkey;
        this['labelvalue'] = labelvalue;
    }
    public withType(type: string): NetworkTopologyNode {
        this['type'] = type;
        return this;
    }
    public withCount(count: number): NetworkTopologyNode {
        this['count'] = count;
        return this;
    }
    public withAvailableCount(availableCount: number): NetworkTopologyNode {
        this['availableCount'] = availableCount;
        return this;
    }
    public withResourceflavor(resourceflavor: string): NetworkTopologyNode {
        this['resourceflavor'] = resourceflavor;
        return this;
    }
    public withLabelkey(labelkey: string): NetworkTopologyNode {
        this['labelkey'] = labelkey;
        return this;
    }
    public withLabelvalue(labelvalue: string): NetworkTopologyNode {
        this['labelvalue'] = labelvalue;
        return this;
    }
    public withSubs(subs: Array<NetworkTopologyNode>): NetworkTopologyNode {
        this['subs'] = subs;
        return this;
    }
}