import { BatchDeleteCoreCodeInterpreterTagsRequestBody } from './BatchDeleteCoreCodeInterpreterTagsRequestBody';


export class BatchDeleteCoreCodeInterpreterTagsRequest {
    private 'code_interpreter_id'?: string;
    public body?: BatchDeleteCoreCodeInterpreterTagsRequestBody;
    public constructor(codeInterpreterId?: string) { 
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public withCodeInterpreterId(codeInterpreterId: string): BatchDeleteCoreCodeInterpreterTagsRequest {
        this['code_interpreter_id'] = codeInterpreterId;
        return this;
    }
    public set codeInterpreterId(codeInterpreterId: string  | undefined) {
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public get codeInterpreterId(): string | undefined {
        return this['code_interpreter_id'];
    }
    public withBody(body: BatchDeleteCoreCodeInterpreterTagsRequestBody): BatchDeleteCoreCodeInterpreterTagsRequest {
        this['body'] = body;
        return this;
    }
}