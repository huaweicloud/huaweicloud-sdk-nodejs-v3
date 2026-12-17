

export class EndpointsRes {
    private 'dev_service'?: string;
    private 'key_pair_names'?: Array<string>;
    public service?: EndpointsResServiceEnum | string;
    public uri?: string;
    public version?: string;
    public extensions?: { [key: string]: string; };
    private 'allowed_access_ips'?: Array<string>;
    public constructor() { 
    }
    public withDevService(devService: string): EndpointsRes {
        this['dev_service'] = devService;
        return this;
    }
    public set devService(devService: string  | undefined) {
        this['dev_service'] = devService;
    }
    public get devService(): string | undefined {
        return this['dev_service'];
    }
    public withKeyPairNames(keyPairNames: Array<string>): EndpointsRes {
        this['key_pair_names'] = keyPairNames;
        return this;
    }
    public set keyPairNames(keyPairNames: Array<string>  | undefined) {
        this['key_pair_names'] = keyPairNames;
    }
    public get keyPairNames(): Array<string> | undefined {
        return this['key_pair_names'];
    }
    public withService(service: EndpointsResServiceEnum | string): EndpointsRes {
        this['service'] = service;
        return this;
    }
    public withUri(uri: string): EndpointsRes {
        this['uri'] = uri;
        return this;
    }
    public withVersion(version: string): EndpointsRes {
        this['version'] = version;
        return this;
    }
    public withExtensions(extensions: { [key: string]: string; }): EndpointsRes {
        this['extensions'] = extensions;
        return this;
    }
    public withAllowedAccessIps(allowedAccessIps: Array<string>): EndpointsRes {
        this['allowed_access_ips'] = allowedAccessIps;
        return this;
    }
    public set allowedAccessIps(allowedAccessIps: Array<string>  | undefined) {
        this['allowed_access_ips'] = allowedAccessIps;
    }
    public get allowedAccessIps(): Array<string> | undefined {
        return this['allowed_access_ips'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EndpointsResServiceEnum {
    NOTEBOOK = 'NOTEBOOK',
    SSH = 'SSH',
    CODE_SERVER = 'CODE_SERVER'
}
