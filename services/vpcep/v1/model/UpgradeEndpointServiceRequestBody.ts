

export class UpgradeEndpointServiceRequestBody {
    public action?: UpgradeEndpointServiceRequestBodyActionEnum | string;
    private 'enable_multi_server'?: boolean;
    public constructor(action?: string) { 
        this['action'] = action;
    }
    public withAction(action: UpgradeEndpointServiceRequestBodyActionEnum | string): UpgradeEndpointServiceRequestBody {
        this['action'] = action;
        return this;
    }
    public withEnableMultiServer(enableMultiServer: boolean): UpgradeEndpointServiceRequestBody {
        this['enable_multi_server'] = enableMultiServer;
        return this;
    }
    public set enableMultiServer(enableMultiServer: boolean  | undefined) {
        this['enable_multi_server'] = enableMultiServer;
    }
    public get enableMultiServer(): boolean | undefined {
        return this['enable_multi_server'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpgradeEndpointServiceRequestBodyActionEnum {
    UPGRADE = 'upgrade',
    ROLLBACK = 'rollback'
}
