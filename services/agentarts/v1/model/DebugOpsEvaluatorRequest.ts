import { DebugOpsEvaluatorRequestBody } from './DebugOpsEvaluatorRequestBody';


export class DebugOpsEvaluatorRequest {
    public body?: DebugOpsEvaluatorRequestBody;
    public constructor() { 
    }
    public withBody(body: DebugOpsEvaluatorRequestBody): DebugOpsEvaluatorRequest {
        this['body'] = body;
        return this;
    }
}