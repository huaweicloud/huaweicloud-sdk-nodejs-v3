import { DebugOpsEvaluatorRequestBodyGevalConfig } from './DebugOpsEvaluatorRequestBodyGevalConfig';
import { EvaluationOpsLLMConfig } from './EvaluationOpsLLMConfig';


export class DebugOpsEvaluatorRequestBody {
    public type?: string;
    private 'turn_type'?: string;
    private 'llm_config'?: EvaluationOpsLLMConfig;
    private 'evaluator_content_type'?: string;
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    private 'geval_config'?: DebugOpsEvaluatorRequestBodyGevalConfig;
    public constructor() { 
    }
    public withType(type: string): DebugOpsEvaluatorRequestBody {
        this['type'] = type;
        return this;
    }
    public withTurnType(turnType: string): DebugOpsEvaluatorRequestBody {
        this['turn_type'] = turnType;
        return this;
    }
    public set turnType(turnType: string  | undefined) {
        this['turn_type'] = turnType;
    }
    public get turnType(): string | undefined {
        return this['turn_type'];
    }
    public withLlmConfig(llmConfig: EvaluationOpsLLMConfig): DebugOpsEvaluatorRequestBody {
        this['llm_config'] = llmConfig;
        return this;
    }
    public set llmConfig(llmConfig: EvaluationOpsLLMConfig  | undefined) {
        this['llm_config'] = llmConfig;
    }
    public get llmConfig(): EvaluationOpsLLMConfig | undefined {
        return this['llm_config'];
    }
    public withEvaluatorContentType(evaluatorContentType: string): DebugOpsEvaluatorRequestBody {
        this['evaluator_content_type'] = evaluatorContentType;
        return this;
    }
    public set evaluatorContentType(evaluatorContentType: string  | undefined) {
        this['evaluator_content_type'] = evaluatorContentType;
    }
    public get evaluatorContentType(): string | undefined {
        return this['evaluator_content_type'];
    }
    public withEvaluatorId(evaluatorId: string): DebugOpsEvaluatorRequestBody {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): DebugOpsEvaluatorRequestBody {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withGevalConfig(gevalConfig: DebugOpsEvaluatorRequestBodyGevalConfig): DebugOpsEvaluatorRequestBody {
        this['geval_config'] = gevalConfig;
        return this;
    }
    public set gevalConfig(gevalConfig: DebugOpsEvaluatorRequestBodyGevalConfig  | undefined) {
        this['geval_config'] = gevalConfig;
    }
    public get gevalConfig(): DebugOpsEvaluatorRequestBodyGevalConfig | undefined {
        return this['geval_config'];
    }
}