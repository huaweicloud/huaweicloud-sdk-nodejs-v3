import { EvaluationOpsCurrentVersion } from './EvaluationOpsCurrentVersion';
import { OpsTmsTag } from './OpsTmsTag';


export class CreateOpsEvaluatorRequestBody {
    private 'evaluator_type'?: number;
    public tags?: Array<OpsTmsTag>;
    private 'current_version'?: EvaluationOpsCurrentVersion;
    public name?: string;
    public description?: string;
    public constructor(currentVersion?: EvaluationOpsCurrentVersion, name?: string) { 
        this['current_version'] = currentVersion;
        this['name'] = name;
    }
    public withEvaluatorType(evaluatorType: number): CreateOpsEvaluatorRequestBody {
        this['evaluator_type'] = evaluatorType;
        return this;
    }
    public set evaluatorType(evaluatorType: number  | undefined) {
        this['evaluator_type'] = evaluatorType;
    }
    public get evaluatorType(): number | undefined {
        return this['evaluator_type'];
    }
    public withTags(tags: Array<OpsTmsTag>): CreateOpsEvaluatorRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withCurrentVersion(currentVersion: EvaluationOpsCurrentVersion): CreateOpsEvaluatorRequestBody {
        this['current_version'] = currentVersion;
        return this;
    }
    public set currentVersion(currentVersion: EvaluationOpsCurrentVersion  | undefined) {
        this['current_version'] = currentVersion;
    }
    public get currentVersion(): EvaluationOpsCurrentVersion | undefined {
        return this['current_version'];
    }
    public withName(name: string): CreateOpsEvaluatorRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsEvaluatorRequestBody {
        this['description'] = description;
        return this;
    }
}