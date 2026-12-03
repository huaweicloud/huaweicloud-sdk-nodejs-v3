import { EvaluationOpsTurnField } from './EvaluationOpsTurnField';


export class EvaluationOpsTurn {
    private 'turn_id'?: string;
    public fields?: Array<EvaluationOpsTurnField>;
    public constructor() { 
    }
    public withTurnId(turnId: string): EvaluationOpsTurn {
        this['turn_id'] = turnId;
        return this;
    }
    public set turnId(turnId: string  | undefined) {
        this['turn_id'] = turnId;
    }
    public get turnId(): string | undefined {
        return this['turn_id'];
    }
    public withFields(fields: Array<EvaluationOpsTurnField>): EvaluationOpsTurn {
        this['fields'] = fields;
        return this;
    }
}