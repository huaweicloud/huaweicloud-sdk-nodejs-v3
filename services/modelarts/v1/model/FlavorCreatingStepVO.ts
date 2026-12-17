import { DisplayInfo } from './DisplayInfo';


export class FlavorCreatingStepVO {
    public displayInfo?: DisplayInfo;
    public step?: number;
    public type?: FlavorCreatingStepVOTypeEnum | string;
    public constructor() { 
    }
    public withDisplayInfo(displayInfo: DisplayInfo): FlavorCreatingStepVO {
        this['displayInfo'] = displayInfo;
        return this;
    }
    public withStep(step: number): FlavorCreatingStepVO {
        this['step'] = step;
        return this;
    }
    public withType(type: FlavorCreatingStepVOTypeEnum | string): FlavorCreatingStepVO {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum FlavorCreatingStepVOTypeEnum {
    RACK = 'rack',
    HYPERINSTANCE = 'hyperinstance',
    Empty = ''
}
