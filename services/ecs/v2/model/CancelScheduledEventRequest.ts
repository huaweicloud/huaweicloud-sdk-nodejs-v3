

export class CancelScheduledEventRequest {
    public id?: string;
    public constructor(id?: string) { 
        this['id'] = id;
    }
    public withId(id: string): CancelScheduledEventRequest {
        this['id'] = id;
        return this;
    }
}