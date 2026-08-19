import { ResourceType } from './resource-type';
export type JsonApiResource<T extends ResourceType, A> = {
    type: T;
    id: string;
    attributes: A;
};
export type JsonApiSingleResponse<T extends ResourceType, A> = {
    data: JsonApiResource<T, A>;
};
export type JsonApiListResponse<T extends ResourceType, A> = {
    meta: Record<string, never>;
    data: JsonApiResource<T, A>[];
};
export type JsonApiCreateRequest<T extends ResourceType, A> = {
    data: {
        type: T;
        attributes: A;
    };
};
export type JsonApiUpdateRequest<T extends ResourceType, A> = {
    data: {
        type: T;
        id: string;
        attributes: A;
    };
};
//# sourceMappingURL=json-api.d.ts.map