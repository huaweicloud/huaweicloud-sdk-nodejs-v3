import { OpsEvaluationUserInfo } from './OpsEvaluationUserInfo';
import { OpsSchemaInfo } from './OpsSchemaInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsDatasetVersionResponse extends SdkResponse {
    private 'created_by'?: OpsEvaluationUserInfo;
    public id?: string;
    private 'reference_count'?: number;
    public version?: string;
    private 'can_delete'?: boolean;
    private 'version_num'?: number;
    public description?: string;
    private 'item_count'?: number;
    private 'schema_snapshot'?: Array<OpsSchemaInfo>;
    private 'created_at'?: Date;
    public constructor() { 
        super();
    }
    public withCreatedBy(createdBy: OpsEvaluationUserInfo): ShowOpsDatasetVersionResponse {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: OpsEvaluationUserInfo  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): OpsEvaluationUserInfo | undefined {
        return this['created_by'];
    }
    public withId(id: string): ShowOpsDatasetVersionResponse {
        this['id'] = id;
        return this;
    }
    public withReferenceCount(referenceCount: number): ShowOpsDatasetVersionResponse {
        this['reference_count'] = referenceCount;
        return this;
    }
    public set referenceCount(referenceCount: number  | undefined) {
        this['reference_count'] = referenceCount;
    }
    public get referenceCount(): number | undefined {
        return this['reference_count'];
    }
    public withVersion(version: string): ShowOpsDatasetVersionResponse {
        this['version'] = version;
        return this;
    }
    public withCanDelete(canDelete: boolean): ShowOpsDatasetVersionResponse {
        this['can_delete'] = canDelete;
        return this;
    }
    public set canDelete(canDelete: boolean  | undefined) {
        this['can_delete'] = canDelete;
    }
    public get canDelete(): boolean | undefined {
        return this['can_delete'];
    }
    public withVersionNum(versionNum: number): ShowOpsDatasetVersionResponse {
        this['version_num'] = versionNum;
        return this;
    }
    public set versionNum(versionNum: number  | undefined) {
        this['version_num'] = versionNum;
    }
    public get versionNum(): number | undefined {
        return this['version_num'];
    }
    public withDescription(description: string): ShowOpsDatasetVersionResponse {
        this['description'] = description;
        return this;
    }
    public withItemCount(itemCount: number): ShowOpsDatasetVersionResponse {
        this['item_count'] = itemCount;
        return this;
    }
    public set itemCount(itemCount: number  | undefined) {
        this['item_count'] = itemCount;
    }
    public get itemCount(): number | undefined {
        return this['item_count'];
    }
    public withSchemaSnapshot(schemaSnapshot: Array<OpsSchemaInfo>): ShowOpsDatasetVersionResponse {
        this['schema_snapshot'] = schemaSnapshot;
        return this;
    }
    public set schemaSnapshot(schemaSnapshot: Array<OpsSchemaInfo>  | undefined) {
        this['schema_snapshot'] = schemaSnapshot;
    }
    public get schemaSnapshot(): Array<OpsSchemaInfo> | undefined {
        return this['schema_snapshot'];
    }
    public withCreatedAt(createdAt: Date): ShowOpsDatasetVersionResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
}