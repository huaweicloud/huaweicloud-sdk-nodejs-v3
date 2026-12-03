import { OpsTurnInput } from './OpsTurnInput';


export class OpsAddItemRequest {
    public turns?: Array<OpsTurnInput>;
    public constructor(turns?: Array<OpsTurnInput>) { 
        this['turns'] = turns;
    }
    public withTurns(turns: Array<OpsTurnInput>): OpsAddItemRequest {
        this['turns'] = turns;
        return this;
    }
}