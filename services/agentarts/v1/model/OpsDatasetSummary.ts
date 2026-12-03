import { OpsBaseInfo } from './OpsBaseInfo';
import { OpsSchemaInfo } from './OpsSchemaInfo';
import { OpsTmsTag } from './OpsTmsTag';


export class OpsDatasetSummary {
    public id?: string;
    public name?: string;
    public description?: string;
    private 'latest_version'?: string;
    private 'item_count'?: number;
    private 'change_uncommitted'?: boolean;
    public schemas?: Array<OpsSchemaInfo>;
    private 'base_info'?: OpsBaseInfo;
    private 'latest_version_id'?: string;
    private 'turn_type'?: string;
    private 'is_preset'?: boolean;
    private 'can_delete'?: boolean;
    private 'reference_count'?: number;
    public tags?: Array<OpsTmsTag>;
    public constructor() { 
    }
    public withId(id: string): OpsDatasetSummary {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsDatasetSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsDatasetSummary {
        this['description'] = description;
        return this;
    }
    public withLatestVersion(latestVersion: string): OpsDatasetSummary {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withItemCount(itemCount: number): OpsDatasetSummary {
        this['item_count'] = itemCount;
        return this;
    }
    public set itemCount(itemCount: number  | undefined) {
        this['item_count'] = itemCount;
    }
    public get itemCount(): number | undefined {
        return this['item_count'];
    }
    public withChangeUncommitted(changeUncommitted: boolean): OpsDatasetSummary {
        this['change_uncommitted'] = changeUncommitted;
        return this;
    }
    public set changeUncommitted(changeUncommitted: boolean  | undefined) {
        this['change_uncommitted'] = changeUncommitted;
    }
    public get changeUncommitted(): boolean | undefined {
        return this['change_uncommitted'];
    }
    public withSchemas(schemas: Array<OpsSchemaInfo>): OpsDatasetSummary {
        this['schemas'] = schemas;
        return this;
    }
    public withBaseInfo(baseInfo: OpsBaseInfo): OpsDatasetSummary {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsBaseInfo | undefined {
        return this['base_info'];
    }
    public withLatestVersionId(latestVersionId: string): OpsDatasetSummary {
        this['latest_version_id'] = latestVersionId;
        return this;
    }
    public set latestVersionId(latestVersionId: string  | undefined) {
        this['latest_version_id'] = latestVersionId;
    }
    public get latestVersionId(): string | undefined {
        return this['latest_version_id'];
    }
    public withTurnType(turnType: string): OpsDatasetSummary {
        this['turn_type'] = turnType;
        return this;
    }
    public set turnType(turnType: string  | undefined) {
        this['turn_type'] = turnType;
    }
    public get turnType(): string | undefined {
        return this['turn_type'];
    }
    public withIsPreset(isPreset: boolean): OpsDatasetSummary {
        this['is_preset'] = isPreset;
        return this;
    }
    public set isPreset(isPreset: boolean  | undefined) {
        this['is_preset'] = isPreset;
    }
    public get isPreset(): boolean | undefined {
        return this['is_preset'];
    }
    public withCanDelete(canDelete: boolean): OpsDatasetSummary {
        this['can_delete'] = canDelete;
        return this;
    }
    public set canDelete(canDelete: boolean  | undefined) {
        this['can_delete'] = canDelete;
    }
    public get canDelete(): boolean | undefined {
        return this['can_delete'];
    }
    public withReferenceCount(referenceCount: number): OpsDatasetSummary {
        this['reference_count'] = referenceCount;
        return this;
    }
    public set referenceCount(referenceCount: number  | undefined) {
        this['reference_count'] = referenceCount;
    }
    public get referenceCount(): number | undefined {
        return this['reference_count'];
    }
    public withTags(tags: Array<OpsTmsTag>): OpsDatasetSummary {
        this['tags'] = tags;
        return this;
    }
}