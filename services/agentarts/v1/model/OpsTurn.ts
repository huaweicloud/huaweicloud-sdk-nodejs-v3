import { OpsFieldValue } from './OpsFieldValue';


export class OpsTurn {
    private 'turn_id'?: string;
    public fields?: { [key: string]: OpsFieldValue; };
    public constructor() { 
    }
    public withTurnId(turnId: string): OpsTurn {
        this['turn_id'] = turnId;
        return this;
    }
    public set turnId(turnId: string  | undefined) {
        this['turn_id'] = turnId;
    }
    public get turnId(): string | undefined {
        return this['turn_id'];
    }
    public withFields(fields: { [key: string]: OpsFieldValue; }): OpsTurn {
        this['fields'] = fields;
        return this;
    }
}