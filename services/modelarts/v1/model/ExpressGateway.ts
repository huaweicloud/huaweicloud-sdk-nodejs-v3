

export class ExpressGateway {
    public enable?: boolean;
    public constructor(enable?: boolean) { 
        this['enable'] = enable;
    }
    public withEnable(enable: boolean): ExpressGateway {
        this['enable'] = enable;
        return this;
    }
}