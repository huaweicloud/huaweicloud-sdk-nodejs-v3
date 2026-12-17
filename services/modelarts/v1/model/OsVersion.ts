

export class OsVersion {
    public name?: string;
    public endOfService?: string;
    public constructor() { 
    }
    public withName(name: string): OsVersion {
        this['name'] = name;
        return this;
    }
    public withEndOfService(endOfService: string): OsVersion {
        this['endOfService'] = endOfService;
        return this;
    }
}