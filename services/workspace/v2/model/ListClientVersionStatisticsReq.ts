import { ClientVersionOsType } from './ClientVersionOsType';


export class ListClientVersionStatisticsReq {
    private 'client_version_filters'?: Array<ClientVersionOsType>;
    public constructor(clientVersionFilters?: Array<ClientVersionOsType>) { 
        this['client_version_filters'] = clientVersionFilters;
    }
    public withClientVersionFilters(clientVersionFilters: Array<ClientVersionOsType>): ListClientVersionStatisticsReq {
        this['client_version_filters'] = clientVersionFilters;
        return this;
    }
    public set clientVersionFilters(clientVersionFilters: Array<ClientVersionOsType>  | undefined) {
        this['client_version_filters'] = clientVersionFilters;
    }
    public get clientVersionFilters(): Array<ClientVersionOsType> | undefined {
        return this['client_version_filters'];
    }
}