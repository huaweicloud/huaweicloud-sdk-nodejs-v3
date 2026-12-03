import { UpdateCustomVersionConfigReq } from './UpdateCustomVersionConfigReq';


export class UpdateCustomVersionConfigRequest {
    private 'version_config_id'?: string;
    public body?: UpdateCustomVersionConfigReq;
    public constructor(versionConfigId?: string) { 
        this['version_config_id'] = versionConfigId;
    }
    public withVersionConfigId(versionConfigId: string): UpdateCustomVersionConfigRequest {
        this['version_config_id'] = versionConfigId;
        return this;
    }
    public set versionConfigId(versionConfigId: string  | undefined) {
        this['version_config_id'] = versionConfigId;
    }
    public get versionConfigId(): string | undefined {
        return this['version_config_id'];
    }
    public withBody(body: UpdateCustomVersionConfigReq): UpdateCustomVersionConfigRequest {
        this['body'] = body;
        return this;
    }
}