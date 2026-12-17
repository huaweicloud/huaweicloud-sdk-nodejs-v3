

export class NodeFault {
    public code?: string;
    public anomalyName?: string;
    public constructor() { 
    }
    public withCode(code: string): NodeFault {
        this['code'] = code;
        return this;
    }
    public withAnomalyName(anomalyName: string): NodeFault {
        this['anomalyName'] = anomalyName;
        return this;
    }
}