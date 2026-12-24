

export class ServerEndpoint {
    public service?: ServerEndpointServiceEnum | string;
    public uri?: string;
    private 'key_pair_names'?: Array<string>;
    public extensions?: { [key: string]: string; };
    public constructor() { 
    }
    public withService(service: ServerEndpointServiceEnum | string): ServerEndpoint {
        this['service'] = service;
        return this;
    }
    public withUri(uri: string): ServerEndpoint {
        this['uri'] = uri;
        return this;
    }
    public withKeyPairNames(keyPairNames: Array<string>): ServerEndpoint {
        this['key_pair_names'] = keyPairNames;
        return this;
    }
    public set keyPairNames(keyPairNames: Array<string>  | undefined) {
        this['key_pair_names'] = keyPairNames;
    }
    public get keyPairNames(): Array<string> | undefined {
        return this['key_pair_names'];
    }
    public withExtensions(extensions: { [key: string]: string; }): ServerEndpoint {
        this['extensions'] = extensions;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ServerEndpointServiceEnum {
    SSH = 'SSH'
}
