

export class DeleteOpsSynthesisTaskRequest {
    private 'synthesis_id'?: string;
    public constructor(synthesisId?: string) { 
        this['synthesis_id'] = synthesisId;
    }
    public withSynthesisId(synthesisId: string): DeleteOpsSynthesisTaskRequest {
        this['synthesis_id'] = synthesisId;
        return this;
    }
    public set synthesisId(synthesisId: string  | undefined) {
        this['synthesis_id'] = synthesisId;
    }
    public get synthesisId(): string | undefined {
        return this['synthesis_id'];
    }
}