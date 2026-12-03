import { OpsInputSource } from './OpsInputSource';
import { OpsTmsTag } from './OpsTmsTag';
import { RuntimeConfig } from './RuntimeConfig';


export class CreateOpsEvaluationTaskRequestBody {
    private 'account_id'?: string;
    public creator?: string;
    private 'domain_id'?: string;
    private 'run_at'?: Date;
    public tags?: Array<OpsTmsTag>;
    private 'eval_mode'?: CreateOpsEvaluationTaskRequestBodyEvalModeEnum | string;
    public name?: string;
    public description?: string;
    private 'dataset_id'?: string;
    private 'dataset_version'?: string;
    private 'human_read_version'?: string;
    private 'dataset_name'?: string;
    private 'input_source_type'?: CreateOpsEvaluationTaskRequestBodyInputSourceTypeEnum | string;
    private 'input_source'?: OpsInputSource;
    private 'runtime_config'?: RuntimeConfig;
    private 'evaluation_object_config'?: object;
    public constructor() { 
    }
    public withAccountId(accountId: string): CreateOpsEvaluationTaskRequestBody {
        this['account_id'] = accountId;
        return this;
    }
    public set accountId(accountId: string  | undefined) {
        this['account_id'] = accountId;
    }
    public get accountId(): string | undefined {
        return this['account_id'];
    }
    public withCreator(creator: string): CreateOpsEvaluationTaskRequestBody {
        this['creator'] = creator;
        return this;
    }
    public withDomainId(domainId: string): CreateOpsEvaluationTaskRequestBody {
        this['domain_id'] = domainId;
        return this;
    }
    public set domainId(domainId: string  | undefined) {
        this['domain_id'] = domainId;
    }
    public get domainId(): string | undefined {
        return this['domain_id'];
    }
    public withRunAt(runAt: Date): CreateOpsEvaluationTaskRequestBody {
        this['run_at'] = runAt;
        return this;
    }
    public set runAt(runAt: Date  | undefined) {
        this['run_at'] = runAt;
    }
    public get runAt(): Date | undefined {
        return this['run_at'];
    }
    public withTags(tags: Array<OpsTmsTag>): CreateOpsEvaluationTaskRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withEvalMode(evalMode: CreateOpsEvaluationTaskRequestBodyEvalModeEnum | string): CreateOpsEvaluationTaskRequestBody {
        this['eval_mode'] = evalMode;
        return this;
    }
    public set evalMode(evalMode: CreateOpsEvaluationTaskRequestBodyEvalModeEnum | string  | undefined) {
        this['eval_mode'] = evalMode;
    }
    public get evalMode(): CreateOpsEvaluationTaskRequestBodyEvalModeEnum | string | undefined {
        return this['eval_mode'];
    }
    public withName(name: string): CreateOpsEvaluationTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsEvaluationTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withDatasetId(datasetId: string): CreateOpsEvaluationTaskRequestBody {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetVersion(datasetVersion: string): CreateOpsEvaluationTaskRequestBody {
        this['dataset_version'] = datasetVersion;
        return this;
    }
    public set datasetVersion(datasetVersion: string  | undefined) {
        this['dataset_version'] = datasetVersion;
    }
    public get datasetVersion(): string | undefined {
        return this['dataset_version'];
    }
    public withHumanReadVersion(humanReadVersion: string): CreateOpsEvaluationTaskRequestBody {
        this['human_read_version'] = humanReadVersion;
        return this;
    }
    public set humanReadVersion(humanReadVersion: string  | undefined) {
        this['human_read_version'] = humanReadVersion;
    }
    public get humanReadVersion(): string | undefined {
        return this['human_read_version'];
    }
    public withDatasetName(datasetName: string): CreateOpsEvaluationTaskRequestBody {
        this['dataset_name'] = datasetName;
        return this;
    }
    public set datasetName(datasetName: string  | undefined) {
        this['dataset_name'] = datasetName;
    }
    public get datasetName(): string | undefined {
        return this['dataset_name'];
    }
    public withInputSourceType(inputSourceType: CreateOpsEvaluationTaskRequestBodyInputSourceTypeEnum | string): CreateOpsEvaluationTaskRequestBody {
        this['input_source_type'] = inputSourceType;
        return this;
    }
    public set inputSourceType(inputSourceType: CreateOpsEvaluationTaskRequestBodyInputSourceTypeEnum | string  | undefined) {
        this['input_source_type'] = inputSourceType;
    }
    public get inputSourceType(): CreateOpsEvaluationTaskRequestBodyInputSourceTypeEnum | string | undefined {
        return this['input_source_type'];
    }
    public withInputSource(inputSource: OpsInputSource): CreateOpsEvaluationTaskRequestBody {
        this['input_source'] = inputSource;
        return this;
    }
    public set inputSource(inputSource: OpsInputSource  | undefined) {
        this['input_source'] = inputSource;
    }
    public get inputSource(): OpsInputSource | undefined {
        return this['input_source'];
    }
    public withRuntimeConfig(runtimeConfig: RuntimeConfig): CreateOpsEvaluationTaskRequestBody {
        this['runtime_config'] = runtimeConfig;
        return this;
    }
    public set runtimeConfig(runtimeConfig: RuntimeConfig  | undefined) {
        this['runtime_config'] = runtimeConfig;
    }
    public get runtimeConfig(): RuntimeConfig | undefined {
        return this['runtime_config'];
    }
    public withEvaluationObjectConfig(evaluationObjectConfig: object): CreateOpsEvaluationTaskRequestBody {
        this['evaluation_object_config'] = evaluationObjectConfig;
        return this;
    }
    public set evaluationObjectConfig(evaluationObjectConfig: object  | undefined) {
        this['evaluation_object_config'] = evaluationObjectConfig;
    }
    public get evaluationObjectConfig(): object | undefined {
        return this['evaluation_object_config'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsEvaluationTaskRequestBodyEvalModeEnum {
    OFFLINE = 'OFFLINE',
    ONLINE = 'ONLINE'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsEvaluationTaskRequestBodyInputSourceTypeEnum {
    DATASET_DYNAMIC = 'DATASET_DYNAMIC',
    DATASET_STATIC = 'DATASET_STATIC',
    TRACE_STREAM = 'TRACE_STREAM'
}
