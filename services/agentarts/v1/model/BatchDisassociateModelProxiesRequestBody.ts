import { CoreModelProxyDetails } from './CoreModelProxyDetails';


export class BatchDisassociateModelProxiesRequestBody {
    public unbindings?: Array<CoreModelProxyDetails>;
    public constructor(unbindings?: Array<CoreModelProxyDetails>) { 
        this['unbindings'] = unbindings;
    }
    public withUnbindings(unbindings: Array<CoreModelProxyDetails>): BatchDisassociateModelProxiesRequestBody {
        this['unbindings'] = unbindings;
        return this;
    }
}