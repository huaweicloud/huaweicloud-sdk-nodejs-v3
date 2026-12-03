

export class ShowCoreCodeInterpreterRequest {
    private 'code_interpreter_id'?: string;
    public constructor(codeInterpreterId?: string) { 
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public withCodeInterpreterId(codeInterpreterId: string): ShowCoreCodeInterpreterRequest {
        this['code_interpreter_id'] = codeInterpreterId;
        return this;
    }
    public set codeInterpreterId(codeInterpreterId: string  | undefined) {
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public get codeInterpreterId(): string | undefined {
        return this['code_interpreter_id'];
    }
}