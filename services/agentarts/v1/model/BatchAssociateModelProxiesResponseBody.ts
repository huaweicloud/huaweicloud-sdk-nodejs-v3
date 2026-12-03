import { CodeModelProxyFailedItem } from './CodeModelProxyFailedItem';
import { CoreModelProxyDetails } from './CoreModelProxyDetails';


export class BatchAssociateModelProxiesResponseBody {
    private 'success_details'?: Array<CoreModelProxyDetails>;
    private 'failed_details'?: Array<CodeModelProxyFailedItem>;
    public constructor() { 
    }
    public withSuccessDetails(successDetails: Array<CoreModelProxyDetails>): BatchAssociateModelProxiesResponseBody {
        this['success_details'] = successDetails;
        return this;
    }
    public set successDetails(successDetails: Array<CoreModelProxyDetails>  | undefined) {
        this['success_details'] = successDetails;
    }
    public get successDetails(): Array<CoreModelProxyDetails> | undefined {
        return this['success_details'];
    }
    public withFailedDetails(failedDetails: Array<CodeModelProxyFailedItem>): BatchAssociateModelProxiesResponseBody {
        this['failed_details'] = failedDetails;
        return this;
    }
    public set failedDetails(failedDetails: Array<CodeModelProxyFailedItem>  | undefined) {
        this['failed_details'] = failedDetails;
    }
    public get failedDetails(): Array<CodeModelProxyFailedItem> | undefined {
        return this['failed_details'];
    }
}