import { UpdateOpsSynthesisTaskRequestBody } from './UpdateOpsSynthesisTaskRequestBody';


export class UpdateOpsSynthesisTaskRequest {
    private 'synthesis_id'?: string;
    public body?: UpdateOpsSynthesisTaskRequestBody;
    public constructor(synthesisId?: string) { 
        this['synthesis_id'] = synthesisId;
    }
    public withSynthesisId(synthesisId: string): UpdateOpsSynthesisTaskRequest {
        this['synthesis_id'] = synthesisId;
        return this;
    }
    public set synthesisId(synthesisId: string  | undefined) {
        this['synthesis_id'] = synthesisId;
    }
    public get synthesisId(): string | undefined {
        return this['synthesis_id'];
    }
    public withBody(body: UpdateOpsSynthesisTaskRequestBody): UpdateOpsSynthesisTaskRequest {
        this['body'] = body;
        return this;
    }
}