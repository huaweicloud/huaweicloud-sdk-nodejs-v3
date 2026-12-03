import { OpsFailureSpan } from './OpsFailureSpan';


export class OpsFailureSession {
    private 'session_id'?: string;
    public explanation?: string;
    private 'failure_spans'?: Array<OpsFailureSpan>;
    public constructor() { 
    }
    public withSessionId(sessionId: string): OpsFailureSession {
        this['session_id'] = sessionId;
        return this;
    }
    public set sessionId(sessionId: string  | undefined) {
        this['session_id'] = sessionId;
    }
    public get sessionId(): string | undefined {
        return this['session_id'];
    }
    public withExplanation(explanation: string): OpsFailureSession {
        this['explanation'] = explanation;
        return this;
    }
    public withFailureSpans(failureSpans: Array<OpsFailureSpan>): OpsFailureSession {
        this['failure_spans'] = failureSpans;
        return this;
    }
    public set failureSpans(failureSpans: Array<OpsFailureSpan>  | undefined) {
        this['failure_spans'] = failureSpans;
    }
    public get failureSpans(): Array<OpsFailureSpan> | undefined {
        return this['failure_spans'];
    }
}