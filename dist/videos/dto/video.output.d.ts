import { JsonApiListResponse, JsonApiSingleResponse } from '../../core/types/json-api';
import { ResourceType } from '../../core/types/resource-type';
import { VideoAttributes } from './video-attributes';
export type VideoOutput = JsonApiSingleResponse<ResourceType.Videos, VideoAttributes>;
export type VideoListOutput = JsonApiListResponse<ResourceType.Videos, VideoAttributes>;
//# sourceMappingURL=video.output.d.ts.map