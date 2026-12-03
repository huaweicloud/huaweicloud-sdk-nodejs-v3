import { OpsBaseInfo } from './OpsBaseInfo';
import { OpsSchemaInfo } from './OpsSchemaInfo';
import { OpsTmsTag } from './OpsTmsTag';
import { OpsVersionInfo } from './OpsVersionInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsDatasetResponse extends SdkResponse {
    public tags?: Array<OpsTmsTag>;
    public id?: string;
    public name?: string;
    private 'can_delete'?: boolean;
    public description?: string;
    private 'is_preset'?: boolean;
    private 'latest_version'?: string;
    private 'turn_type'?: string;
    private 'latest_version_id'?: string;
    private 'reference_count'?: number;
    private 'item_count'?: number;
    private 'change_uncommitted'?: boolean;
    public schemas?: Array<OpsSchemaInfo>;
    public versions?: Array<OpsVersionInfo>;
    private 'base_info'?: OpsBaseInfo;
    public constructor() { 
        super();
    }
    public withTags(tags: Array<OpsTmsTag>): ShowOpsDatasetResponse {
        this['tags'] = tags;
        return this;
    }
    public withId(id: string): ShowOpsDatasetResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowOpsDatasetResponse {
        this['name'] = name;
        return this;
    }
    public withCanDelete(canDelete: boolean): ShowOpsDatasetResponse {
        this['can_delete'] = canDelete;
        return this;
    }
    public set canDelete(canDelete: boolean  | undefined) {
        this['can_delete'] = canDelete;
    }
    public get canDelete(): boolean | undefined {
        return this['can_delete'];
    }
    public withDescription(description: string): ShowOpsDatasetResponse {
        this['description'] = description;
        return this;
    }
    public withIsPreset(isPreset: boolean): ShowOpsDatasetResponse {
        this['is_preset'] = isPreset;
        return this;
    }
    public set isPreset(isPreset: boolean  | undefined) {
        this['is_preset'] = isPreset;
    }
    public get isPreset(): boolean | undefined {
        return this['is_preset'];
    }
    public withLatestVersion(latestVersion: string): ShowOpsDatasetResponse {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withTurnType(turnType: string): ShowOpsDatasetResponse {
        this['turn_type'] = turnType;
        return this;
    }
    public set turnType(turnType: string  | undefined) {
        this['turn_type'] = turnType;
    }
    public get turnType(): string | undefined {
        return this['turn_type'];
    }
    public withLatestVersionId(latestVersionId: string): ShowOpsDatasetResponse {
        this['latest_version_id'] = latestVersionId;
        return this;
    }
    public set latestVersionId(latestVersionId: string  | undefined) {
        this['latest_version_id'] = latestVersionId;
    }
    public get latestVersionId(): string | undefined {
        return this['latest_version_id'];
    }
    public withReferenceCount(referenceCount: number): ShowOpsDatasetResponse {
        this['reference_count'] = referenceCount;
        return this;
    }
    public set referenceCount(referenceCount: number  | undefined) {
        this['reference_count'] = referenceCount;
    }
    public get referenceCount(): number | undefined {
        return this['reference_count'];
    }
    public withItemCount(itemCount: number): ShowOpsDatasetResponse {
        this['item_count'] = itemCount;
        return this;
    }
    public set itemCount(itemCount: number  | undefined) {
        this['item_count'] = itemCount;
    }
    public get itemCount(): number | undefined {
        return this['item_count'];
    }
    public withChangeUncommitted(changeUncommitted: boolean): ShowOpsDatasetResponse {
        this['change_uncommitted'] = changeUncommitted;
        return this;
    }
    public set changeUncommitted(changeUncommitted: boolean  | undefined) {
        this['change_uncommitted'] = changeUncommitted;
    }
    public get changeUncommitted(): boolean | undefined {
        return this['change_uncommitted'];
    }
    public withSchemas(schemas: Array<OpsSchemaInfo>): ShowOpsDatasetResponse {
        this['schemas'] = schemas;
        return this;
    }
    public withVersions(versions: Array<OpsVersionInfo>): ShowOpsDatasetResponse {
        this['versions'] = versions;
        return this;
    }
    public withBaseInfo(baseInfo: OpsBaseInfo): ShowOpsDatasetResponse {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsBaseInfo | undefined {
        return this['base_info'];
    }
}