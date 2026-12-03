import { OpsTurnInput } from './OpsTurnInput';


export class UpdateOpsDatasetItemRequestBody {
    public turns?: Array<OpsTurnInput>;
    public constructor(turns?: Array<OpsTurnInput>) { 
        this['turns'] = turns;
    }
    public withTurns(turns: Array<OpsTurnInput>): UpdateOpsDatasetItemRequestBody {
        this['turns'] = turns;
        return this;
    }
}