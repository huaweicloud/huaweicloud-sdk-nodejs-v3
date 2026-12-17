import { DeleteAlarmResourceDimension } from './DeleteAlarmResourceDimension';


export class ResourcesReqV2 {
    public resources?: Array<Array<DeleteAlarmResourceDimension>>;
    public constructor(resources?: Array<Array<DeleteAlarmResourceDimension>>) { 
        this['resources'] = resources;
    }
    public withResources(resources: Array<Array<DeleteAlarmResourceDimension>>): ResourcesReqV2 {
        this['resources'] = resources;
        return this;
    }
}