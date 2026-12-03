import { ListClientVersionStatisticsReq } from './ListClientVersionStatisticsReq';


export class ListClientVersionStatisticsRequest {
    public body?: ListClientVersionStatisticsReq;
    public constructor() { 
    }
    public withBody(body: ListClientVersionStatisticsReq): ListClientVersionStatisticsRequest {
        this['body'] = body;
        return this;
    }
}