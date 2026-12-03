import { OpsThirdPartyAgentKeyValuePair } from './OpsThirdPartyAgentKeyValuePair';
import { OpsThirdPartyAgentRequestBodyConfig } from './OpsThirdPartyAgentRequestBodyConfig';


export class OpsThirdPartyAgentApiConfig {
    public url?: string;
    public headers?: Array<OpsThirdPartyAgentKeyValuePair>;
    private 'query_params'?: Array<OpsThirdPartyAgentKeyValuePair>;
    public body?: OpsThirdPartyAgentRequestBodyConfig;
    public constructor() { 
    }
    public withUrl(url: string): OpsThirdPartyAgentApiConfig {
        this['url'] = url;
        return this;
    }
    public withHeaders(headers: Array<OpsThirdPartyAgentKeyValuePair>): OpsThirdPartyAgentApiConfig {
        this['headers'] = headers;
        return this;
    }
    public withQueryParams(queryParams: Array<OpsThirdPartyAgentKeyValuePair>): OpsThirdPartyAgentApiConfig {
        this['query_params'] = queryParams;
        return this;
    }
    public set queryParams(queryParams: Array<OpsThirdPartyAgentKeyValuePair>  | undefined) {
        this['query_params'] = queryParams;
    }
    public get queryParams(): Array<OpsThirdPartyAgentKeyValuePair> | undefined {
        return this['query_params'];
    }
    public withBody(body: OpsThirdPartyAgentRequestBodyConfig): OpsThirdPartyAgentApiConfig {
        this['body'] = body;
        return this;
    }
}