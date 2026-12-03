import { UpdateCoreCodeInterpreterRequestBody } from './UpdateCoreCodeInterpreterRequestBody';


export class UpdateCoreCodeInterpreterRequest {
    private 'code_interpreter_id'?: string;
    public body?: UpdateCoreCodeInterpreterRequestBody;
    public constructor(codeInterpreterId?: string) { 
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public withCodeInterpreterId(codeInterpreterId: string): UpdateCoreCodeInterpreterRequest {
        this['code_interpreter_id'] = codeInterpreterId;
        return this;
    }
    public set codeInterpreterId(codeInterpreterId: string  | undefined) {
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public get codeInterpreterId(): string | undefined {
        return this['code_interpreter_id'];
    }
    public withBody(body: UpdateCoreCodeInterpreterRequestBody): UpdateCoreCodeInterpreterRequest {
        this['body'] = body;
        return this;
    }
}