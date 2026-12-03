

export class EvaluationOpsCurrentVersion {
    public description?: string;
    private 'evaluator_content'?: object;
    public version?: string;
    public constructor() { 
    }
    public withDescription(description: string): EvaluationOpsCurrentVersion {
        this['description'] = description;
        return this;
    }
    public withEvaluatorContent(evaluatorContent: object): EvaluationOpsCurrentVersion {
        this['evaluator_content'] = evaluatorContent;
        return this;
    }
    public set evaluatorContent(evaluatorContent: object  | undefined) {
        this['evaluator_content'] = evaluatorContent;
    }
    public get evaluatorContent(): object | undefined {
        return this['evaluator_content'];
    }
    public withVersion(version: string): EvaluationOpsCurrentVersion {
        this['version'] = version;
        return this;
    }
}