import {
  JsonApiCreateRequest,
  JsonApiUpdateRequest,
} from '../../core/types/json-api';
import { ResourceType } from '../../core/types/resource-type';
import { VideoAttributes } from './video-attributes';


// Тело запроса на создание video: { data: { type, attributes } }.
export type VideoCreateInput = {
  title: string;
  author:string;
  availableResolutions:[]
}

export enum

// Тело запроса на обновление: { data: { type, id, attributes } }.
export type VideoUpdateInput = JsonApiUpdateRequest<
  ResourceType.Videos,
  VideoAttributes
>;