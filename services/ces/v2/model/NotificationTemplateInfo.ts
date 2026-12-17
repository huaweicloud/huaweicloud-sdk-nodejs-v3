import { NotificationTemplate } from './NotificationTemplate';


export class NotificationTemplateInfo {
    private 'metric_template_info'?: Array<NotificationTemplate>;
    public constructor(metricTemplateInfo?: Array<NotificationTemplate>) { 
        this['metric_template_info'] = metricTemplateInfo;
    }
    public withMetricTemplateInfo(metricTemplateInfo: Array<NotificationTemplate>): NotificationTemplateInfo {
        this['metric_template_info'] = metricTemplateInfo;
        return this;
    }
    public set metricTemplateInfo(metricTemplateInfo: Array<NotificationTemplate>  | undefined) {
        this['metric_template_info'] = metricTemplateInfo;
    }
    public get metricTemplateInfo(): Array<NotificationTemplate> | undefined {
        return this['metric_template_info'];
    }
}