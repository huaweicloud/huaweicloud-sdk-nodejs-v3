import { CoreRunApiKey } from './CoreRunApiKey';


export class CoreRunKeyAuthAuthorizerConfiguration {
    private 'api_keys'?: Array<CoreRunApiKey>;
    public constructor(apiKeys?: Array<CoreRunApiKey>) { 
        this['api_keys'] = apiKeys;
    }
    public withApiKeys(apiKeys: Array<CoreRunApiKey>): CoreRunKeyAuthAuthorizerConfiguration {
        this['api_keys'] = apiKeys;
        return this;
    }
    public set apiKeys(apiKeys: Array<CoreRunApiKey>  | undefined) {
        this['api_keys'] = apiKeys;
    }
    public get apiKeys(): Array<CoreRunApiKey> | undefined {
        return this['api_keys'];
    }
}