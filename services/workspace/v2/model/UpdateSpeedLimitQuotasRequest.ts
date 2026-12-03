import { UpdateSpeedLimitQuotasReq } from './UpdateSpeedLimitQuotasReq';


export class UpdateSpeedLimitQuotasRequest {
    public body?: UpdateSpeedLimitQuotasReq;
    public constructor() { 
    }
    public withBody(body: UpdateSpeedLimitQuotasReq): UpdateSpeedLimitQuotasRequest {
        this['body'] = body;
        return this;
    }
}