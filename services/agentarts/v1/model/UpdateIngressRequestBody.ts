import { CoreIngressVpcConfig } from './CoreIngressVpcConfig';


export class UpdateIngressRequestBody {
    public description?: string;
    private 'enable_public_network'?: boolean;
    public vpc?: CoreIngressVpcConfig;
    public constructor() { 
    }
    public withDescription(description: string): UpdateIngressRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnablePublicNetwork(enablePublicNetwork: boolean): UpdateIngressRequestBody {
        this['enable_public_network'] = enablePublicNetwork;
        return this;
    }
    public set enablePublicNetwork(enablePublicNetwork: boolean  | undefined) {
        this['enable_public_network'] = enablePublicNetwork;
    }
    public get enablePublicNetwork(): boolean | undefined {
        return this['enable_public_network'];
    }
    public withVpc(vpc: CoreIngressVpcConfig): UpdateIngressRequestBody {
        this['vpc'] = vpc;
        return this;
    }
}