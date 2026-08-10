import {
  JsonApiCreateRequest,
  JsonApiUpdateRequest,
} from '../../core/types/json-api';
import { ResourceType } from '../../core/types/resource-type';
import { VideoAttributes } from './video-attributes';

// Тело запроса на создание video: { data: { type, attributes } }.
export type VideoCreateInput = JsonApiCreateRequest<
  ResourceType.Videos,
  VideoAttributes
>;

// Тело запроса на обновление: { data: { type, id, attributes } }.
export type VideoUpdateInput = JsonApiUpdateRequest<
  ResourceType.Videos,
  VideoAttributes
>;