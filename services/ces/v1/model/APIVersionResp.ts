import { LinkResp } from './LinkResp';


export class APIVersionResp {
    public id?: string;
    public links?: Array<LinkResp>;
    public version?: string;
    public status?: string;
    public updated?: Date;
    private 'min_version'?: string;
    public constructor() { 
    }
    public withId(id: string): APIVersionResp {
        this['id'] = id;
        return this;
    }
    public withLinks(links: Array<LinkResp>): APIVersionResp {
        this['links'] = links;
        return this;
    }
    public withVersion(version: string): APIVersionResp {
        this['version'] = version;
        return this;
    }
    public withStatus(status: string): APIVersionResp {
        this['status'] = status;
        return this;
    }
    public withUpdated(updated: Date): APIVersionResp {
        this['updated'] = updated;
        return this;
    }
    public withMinVersion(minVersion: string): APIVersionResp {
        this['min_version'] = minVersion;
        return this;
    }
    public set minVersion(minVersion: string  | undefined) {
        this['min_version'] = minVersion;
    }
    public get minVersion(): string | undefined {
        return this['min_version'];
    }
}