import { CloudConnectionSyncTagValue } from './CloudConnectionSyncTagValue';
import { CloudConnectionUsedSceneValue } from './CloudConnectionUsedSceneValue';
import { Description } from './Description';
import { EnterpriseProjectId } from './EnterpriseProjectId';
import { Name } from './Name';
import { Tag } from './Tag';
import { Tags } from './Tags';


export class CreateCloudConnection {
    public name?: string;
    public description?: string;
    private 'enterprise_project_id'?: string;
    private 'used_scene'?: CreateCloudConnectionUsedSceneEnum | string;
    public tags?: Array<Tag>;
    private 'sync_tag'?: Array<CreateCloudConnectionSyncTagEnum> | Array<string>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateCloudConnection {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCloudConnection {
        this['description'] = description;
        return this;
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): CreateCloudConnection {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withUsedScene(usedScene: CreateCloudConnectionUsedSceneEnum | string): CreateCloudConnection {
        this['used_scene'] = usedScene;
        return this;
    }
    public set usedScene(usedScene: CreateCloudConnectionUsedSceneEnum | string  | undefined) {
        this['used_scene'] = usedScene;
    }
    public get usedScene(): CreateCloudConnectionUsedSceneEnum | string | undefined {
        return this['used_scene'];
    }
    public withTags(tags: Array<Tag>): CreateCloudConnection {
        this['tags'] = tags;
        return this;
    }
    public withSyncTag(syncTag: Array<CreateCloudConnectionSyncTagEnum> | Array<string>): CreateCloudConnection {
        this['sync_tag'] = syncTag;
        return this;
    }
    public set syncTag(syncTag: Array<CreateCloudConnectionSyncTagEnum> | Array<string>  | undefined) {
        this['sync_tag'] = syncTag;
    }
    public get syncTag(): Array<CreateCloudConnectionSyncTagEnum> | Array<string> | undefined {
        return this['sync_tag'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCloudConnectionUsedSceneEnum {
    VPC = 'vpc',
    ER = 'er'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCloudConnectionSyncTagEnum {
    GCB = 'gcb'
}
