import { CentralNetworkErInstanceStateEnum } from './CentralNetworkErInstanceStateEnum';


export class CentralNetworkErInstanceState {
    public state?: CentralNetworkErInstanceStateEnum;
    public constructor(state?: CentralNetworkErInstanceStateEnum) { 
        this['state'] = state;
    }
    public withState(state: CentralNetworkErInstanceStateEnum): CentralNetworkErInstanceState {
        this['state'] = state;
        return this;
    }
}