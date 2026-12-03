

export class CoreRunFileTransferConfig {
    public enabled?: boolean;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreRunFileTransferConfig {
        this['enabled'] = enabled;
        return this;
    }
}