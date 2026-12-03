import { OpsFieldValueInput } from './OpsFieldValueInput';


export class OpsTurnInput {
    private 'turn_id'?: string;
    public fields?: Array<OpsFieldValueInput>;
    public constructor(fields?: Array<OpsFieldValueInput>) { 
        this['fields'] = fields;
    }
    public withTurnId(turnId: string): OpsTurnInput {
        this['turn_id'] = turnId;
        return this;
    }
    public set turnId(turnId: string  | undefined) {
        this['turn_id'] = turnId;
    }
    public get turnId(): string | undefined {
        return this['turn_id'];
    }
    public withFields(fields: Array<OpsFieldValueInput>): OpsTurnInput {
        this['fields'] = fields;
        return this;
    }
}