import { EvaluatorContent } from './EvaluatorContent';
import { OpsEvaluatorBaseInfo } from './OpsEvaluatorBaseInfo';


export class ListOpsEvaluatorVersionsResponseBodyVersions {
    private 'evaluator_id'?: string;
    public version?: string;
    public description?: string;
    private 'base_info'?: OpsEvaluatorBaseInfo;
    private 'evaluator_content'?: EvaluatorContent;
    public constructor() { 
    }
    public withEvaluatorId(evaluatorId: string): ListOpsEvaluatorVersionsResponseBodyVersions {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withVersion(version: string): ListOpsEvaluatorVersionsResponseBodyVersions {
        this['version'] = version;
        return this;
    }
    public withDescription(description: string): ListOpsEvaluatorVersionsResponseBodyVersions {
        this['description'] = description;
        return this;
    }
    public withBaseInfo(baseInfo: OpsEvaluatorBaseInfo): ListOpsEvaluatorVersionsResponseBodyVersions {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: OpsEvaluatorBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): OpsEvaluatorBaseInfo | undefined {
        return this['base_info'];
    }
    public withEvaluatorContent(evaluatorContent: EvaluatorContent): ListOpsEvaluatorVersionsResponseBodyVersions {
        this['evaluator_content'] = evaluatorContent;
        return this;
    }
    public set evaluatorContent(evaluatorContent: EvaluatorContent  | undefined) {
        this['evaluator_content'] = evaluatorContent;
    }
    public get evaluatorContent(): EvaluatorContent | undefined {
        return this['evaluator_content'];
    }
}