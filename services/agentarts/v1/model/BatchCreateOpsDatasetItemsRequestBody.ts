import { OpsAddItemRequest } from './OpsAddItemRequest';


export class BatchCreateOpsDatasetItemsRequestBody {
    public items?: Array<OpsAddItemRequest>;
    public constructor(items?: Array<OpsAddItemRequest>) { 
        this['items'] = items;
    }
    public withItems(items: Array<OpsAddItemRequest>): BatchCreateOpsDatasetItemsRequestBody {
        this['items'] = items;
        return this;
    }
}