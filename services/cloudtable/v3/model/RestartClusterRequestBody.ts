import { RestartClusterAction } from './RestartClusterAction';


export class RestartClusterRequestBody {
    public restart?: RestartClusterAction;
    public constructor() { 
    }
    public withRestart(restart: RestartClusterAction): RestartClusterRequestBody {
        this['restart'] = restart;
        return this;
    }
}