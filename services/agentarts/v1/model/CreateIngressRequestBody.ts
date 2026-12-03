import { CoreIngressVpcConfig } from './CoreIngressVpcConfig';


export class CreateIngressRequestBody {
    public name?: string;
    public description?: string;
    private 'enable_public_network'?: boolean;
    public vpc?: CoreIngressVpcConfig;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateIngressRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateIngressRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnablePublicNetwork(enablePublicNetwork: boolean): CreateIngressRequestBody {
        this['enable_public_network'] = enablePublicNetwork;
        return this;
    }
    public set enablePublicNetwork(enablePublicNetwork: boolean  | undefined) {
        this['enable_public_network'] = enablePublicNetwork;
    }
    public get enablePublicNetwork(): boolean | undefined {
        return this['enable_public_network'];
    }
    public withVpc(vpc: CoreIngressVpcConfig): CreateIngressRequestBody {
        this['vpc'] = vpc;
        return this;
    }
}