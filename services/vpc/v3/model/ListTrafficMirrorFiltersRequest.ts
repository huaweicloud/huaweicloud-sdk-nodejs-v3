

export class ListTrafficMirrorFiltersRequest {
    public id?: string;
    public name?: string;
    public description?: string;
    public limit?: number;
    public marker?: string;
    public constructor() { 
    }
    public withId(id: string): ListTrafficMirrorFiltersRequest {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ListTrafficMirrorFiltersRequest {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ListTrafficMirrorFiltersRequest {
        this['description'] = description;
        return this;
    }
    public withLimit(limit: number): ListTrafficMirrorFiltersRequest {
        this['limit'] = limit;
        return this;
    }
    public withMarker(marker: string): ListTrafficMirrorFiltersRequest {
        this['marker'] = marker;
        return this;
    }
}