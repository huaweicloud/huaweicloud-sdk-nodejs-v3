import { EvaluationOpsCurrentVersion } from './EvaluationOpsCurrentVersion';
import { OpsEvaluatorBaseInfo } from './OpsEvaluatorBaseInfo';
import { OpsTmsTag } from './OpsTmsTag';


export class OpsListEvaluatorsInfo {
    private 'base_info'?: OpsEvaluatorBaseInfo;
    private 'evaluator_id'?: string;
    private 'account_id'?: string;
    public name?: string;
    public description?: string;
    private 'evaluator_type'?: number;
    private 'turn_type'?: OpsListEvaluatorsInfoTurnTypeEnum | string;
    private 'latest_version'?: string;
    private 'current_version'?: EvaluationOpsCurrentVersion;
    private 'current_version_id'?: string;
    private 'reference_count'?: number;
    public tags?: Array<OpsTmsTag>;
    public constructor() { 
    }
    public withBaseInfo(baseInfo: OpsEvaluatorBaseInfo): OpsListEvaluatorsInfo {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsEvaluatorBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsEvaluatorBaseInfo | undefined {
        return this['base_info'];
    }
    public withEvaluatorId(evaluatorId: string): OpsListEvaluatorsInfo {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withAccountId(accountId: string): OpsListEvaluatorsInfo {
        this['account_id'] = accountId;
        return this;
    }
    public set accountId(accountId: string  | undefined) {
        this['account_id'] = accountId;
    }
    public get accountId(): string | undefined {
        return this['account_id'];
    }
    public withName(name: string): OpsListEvaluatorsInfo {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsListEvaluatorsInfo {
        this['description'] = description;
        return this;
    }
    public withEvaluatorType(evaluatorType: number): OpsListEvaluatorsInfo {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: number  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): number | undefined {
        return this['evaluator_type'];
    }
    public withTurnType(turnType: OpsListEvaluatorsInfoTurnTypeEnum | string): OpsListEvaluatorsInfo {
        this['turn_type'] = turnType;
        return this;
    }
    public set turnType(turnType: OpsListEvaluatorsInfoTurnTypeEnum | string  | undefined) {
        this['turn_type'] = turnType;
    }
    public get turnType(): OpsListEvaluatorsInfoTurnTypeEnum | string | undefined {
        return this['turn_type'];
    }
    public withLatestVersion(latestVersion: string): OpsListEvaluatorsInfo {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCurrentVersion(currentVersion: EvaluationOpsCurrentVersion): OpsListEvaluatorsInfo {
        this['current_version'] = currentVersion;
        return this;
    }
    public set currentVersion(currentVersion: EvaluationOpsCurrentVersion  | undefined) {
        this['current_version'] = currentVersion;
    }
    public get currentVersion(): EvaluationOpsCurrentVersion | undefined {
        return this['current_version'];
    }
    public withCurrentVersionId(currentVersionId: string): OpsListEvaluatorsInfo {
        this['current_version_id'] = currentVersionId;
        return this;
    }
    public set currentVersionId(currentVersionId: string  | undefined) {
        this['current_version_id'] = currentVersionId;
    }
    public get currentVersionId(): string | undefined {
        return this['current_version_id'];
    }
    public withReferenceCount(referenceCount: number): OpsListEvaluatorsInfo {
        this['reference_count'] = referenceCount;
        return this;
    }
    public set referenceCount(referenceCount: number  | undefined) {
        this['reference_count'] = referenceCount;
    }
    public get referenceCount(): number | undefined {
        return this['reference_count'];
    }
    public withTags(tags: Array<OpsTmsTag>): OpsListEvaluatorsInfo {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsListEvaluatorsInfoTurnTypeEnum {
    SINGLE = 'single',
    MULTI = 'multi'
}
