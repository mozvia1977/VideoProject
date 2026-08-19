import { Video } from '../../types/video';
import { VideoAttributes } from '../../dto/video-attributes';
import { VideoOutput } from '../../dto/video.output';
import { JsonApiResource } from '../../../core/types/json-api';
import { ResourceType } from '../../../core/types/resource-type';
export declare const mapVideoToResource: (video: Video) => JsonApiResource<ResourceType.Videos, VideoAttributes>;
export declare const mapToVideoOutput: (video: Video) => VideoOutput;
//# sourceMappingURL=map-video-to-output.d.ts.map