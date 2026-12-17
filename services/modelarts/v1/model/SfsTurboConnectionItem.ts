

export class SfsTurboConnectionItem {
    public name?: string;
    public sfsId?: string;
    public constructor(name?: string, sfsId?: string) { 
        this['name'] = name;
        this['sfsId'] = sfsId;
    }
    public withName(name: string): SfsTurboConnectionItem {
        this['name'] = name;
        return this;
    }
    public withSfsId(sfsId: string): SfsTurboConnectionItem {
        this['sfsId'] = sfsId;
        return this;
    }
}