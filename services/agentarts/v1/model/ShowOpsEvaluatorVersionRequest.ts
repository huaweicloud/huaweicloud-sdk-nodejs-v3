

export class ShowOpsEvaluatorVersionRequest {
    private 'evaluator_id'?: string;
    private 'version_id'?: string;
    public constructor(evaluatorId?: string, versionId?: string) { 
        this['evaluator_id'] = evaluatorId;
        this['version_id'] = versionId;
    }
    public withEvaluatorId(evaluatorId: string): ShowOpsEvaluatorVersionRequest {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withVersionId(versionId: string): ShowOpsEvaluatorVersionRequest {
        this['version_id'] = versionId;
        return this;
    }
    public set versionId(versionId: string  | undefined) {
        this['version_id'] = versionId;
    }
    public get versionId(): string | undefined {
        return this['version_id'];
    }
}