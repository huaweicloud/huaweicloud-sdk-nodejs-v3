import { CoreGatewaysMatchForTMS } from './CoreGatewaysMatchForTMS';
import { CoreGatewaysTagValuesForTMS } from './CoreGatewaysTagValuesForTMS';
import { ListCoreGatewaysByTagsRequestBody } from './ListCoreGatewaysByTagsRequestBody';


export class ListCustomModelProvidersByTagsRequestBody {
    private 'without_any_tag'?: boolean;
    public tags?: Array<CoreGatewaysTagValuesForTMS>;
    public matches?: Array<CoreGatewaysMatchForTMS>;
    public constructor() { 
    }
    public withWithoutAnyTag(withoutAnyTag: boolean): ListCustomModelProvidersByTagsRequestBody {
        this['without_any_tag'] = withoutAnyTag;
        return this;
    }
    public set withoutAnyTag(withoutAnyTag: boolean  | undefined) {
        this['without_any_tag'] = withoutAnyTag;
    }
    public get withoutAnyTag(): boolean | undefined {
        return this['without_any_tag'];
    }
    public withTags(tags: Array<CoreGatewaysTagValuesForTMS>): ListCustomModelProvidersByTagsRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withMatches(matches: Array<CoreGatewaysMatchForTMS>): ListCustomModelProvidersByTagsRequestBody {
        this['matches'] = matches;
        return this;
    }
}