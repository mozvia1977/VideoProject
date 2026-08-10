import {
  JsonApiListResponse,
  JsonApiSingleResponse,
} from '../../core/types/json-api';
import { ResourceType } from '../../core/types/resource-type';
import { VideoAttributes } from './video-attributes';

// Ответ с одним водителем: { data: { type, id, attributes } }.
export type VideoOutput = JsonApiSingleResponse<
  ResourceType.Videos,
  VideoAttributes
>;

// Ответ со списком водителей: { meta, data: [...] }.
export type VideoListOutput = JsonApiListResponse<
  ResourceType.Videos,
  VideoAttributes
>;