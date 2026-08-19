import { JsonApiUpdateRequest } from '../../core/types/json-api';
import { ResourceType } from '../../core/types/resource-type';
import { VideoAttributes } from './video-attributes';
export type VideoCreateInput = {
    title: string;
    author: string;
    availableResolutions: [];
};
export declare enum  {
}
export type VideoUpdateInput = JsonApiUpdateRequest<ResourceType.Videos, VideoAttributes>;
//# sourceMappingURL=video.input.d.ts.map