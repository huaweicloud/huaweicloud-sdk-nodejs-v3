import { BatchCreateCoreCodeInterpreterTagsRequestBody } from './BatchCreateCoreCodeInterpreterTagsRequestBody';


export class BatchCreateCoreCodeInterpreterTagsRequest {
    private 'code_interpreter_id'?: string;
    public body?: BatchCreateCoreCodeInterpreterTagsRequestBody;
    public constructor(codeInterpreterId?: string) { 
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public withCodeInterpreterId(codeInterpreterId: string): BatchCreateCoreCodeInterpreterTagsRequest {
        this['code_interpreter_id'] = codeInterpreterId;
        return this;
    }
    public set codeInterpreterId(codeInterpreterId: string  | undefined) {
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public get codeInterpreterId(): string | undefined {
        return this['code_interpreter_id'];
    }
    public withBody(body: BatchCreateCoreCodeInterpreterTagsRequestBody): BatchCreateCoreCodeInterpreterTagsRequest {
        this['body'] = body;
        return this;
    }
}