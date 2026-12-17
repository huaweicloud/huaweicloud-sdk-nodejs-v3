
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCnadAdvancedAlarmConfigResponse extends SdkResponse {
    private 'topic_urn'?: string;
    public constructor() { 
        super();
    }
    public withTopicUrn(topicUrn: string): CreateCnadAdvancedAlarmConfigResponse {
        this['topic_urn'] = topicUrn;
        return this;
    }
    public set topicUrn(topicUrn: string  | undefined) {
        this['topic_urn'] = topicUrn;
    }
    public get topicUrn(): string | undefined {
        return this['topic_urn'];
    }
}