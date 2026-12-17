import { UpdateNotificationMasksRequestBodyDimensions } from './UpdateNotificationMasksRequestBodyDimensions';


export class UpdateNotificationMasksRequestBodyResources {
    public namespace?: string;
    public dimensions?: Array<UpdateNotificationMasksRequestBodyDimensions>;
    public constructor(namespace?: string, dimensions?: Array<UpdateNotificationMasksRequestBodyDimensions>) { 
        this['namespace'] = namespace;
        this['dimensions'] = dimensions;
    }
    public withNamespace(namespace: string): UpdateNotificationMasksRequestBodyResources {
        this['namespace'] = namespace;
        return this;
    }
    public withDimensions(dimensions: Array<UpdateNotificationMasksRequestBodyDimensions>): UpdateNotificationMasksRequestBodyResources {
        this['dimensions'] = dimensions;
        return this;
    }
}