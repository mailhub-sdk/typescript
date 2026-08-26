import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as MailhubApi from "../../../index.js";

export declare namespace MediaClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class MediaClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<MediaClient.Options>;

    constructor(options: MediaClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetMediasRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.media.getMedias()
     */
    public getMedias(
        request: MailhubApi.GetMediasRequest = {},
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MediaModelPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getMedias(request, requestOptions));
    }

    private async __getMedias(
        request: MailhubApi.GetMediasRequest = {},
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MediaModelPagedResult>> {
        const { search, sortBy, sortDirection, pageSize, pageIndex } = request;
        const _queryParams: Record<string, unknown> = {
            search,
            sortBy,
            sortDirection,
            pageSize,
            pageIndex,
        };
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                "v1/media",
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url
                .queryBuilder()
                .addMany(_queryParams)
                .mergeAdditional(requestOptions?.queryParams)
                .build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.MediaModelPagedResult, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/media");
    }

    /**
     * @param {MailhubApi.UploadMediaRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     import { createReadStream } from "fs";
     *     await client.media.uploadMedia({})
     */
    public uploadMedia(
        request: MailhubApi.UploadMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MediaModel> {
        return core.HttpResponsePromise.fromPromise(this.__uploadMedia(request, requestOptions));
    }

    private async __uploadMedia(
        request: MailhubApi.UploadMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MediaModel>> {
        const _body = await core.newFormData();
        if (request.file != null) {
            await _body.appendFile("file", request.file);
        }

        const _maybeEncodedRequest = await _body.getRequest();
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ ..._maybeEncodedRequest.headers }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                "v1/media",
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "file",
            duplex: _maybeEncodedRequest.duplex,
            body: _maybeEncodedRequest.body,
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.MediaModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/media");
    }

    /**
     * @param {MailhubApi.GetMediaRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.media.getMedia({
     *         code: "code"
     *     })
     */
    public getMedia(
        request: MailhubApi.GetMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MediaModel> {
        return core.HttpResponsePromise.fromPromise(this.__getMedia(request, requestOptions));
    }

    private async __getMedia(
        request: MailhubApi.GetMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MediaModel>> {
        const { code } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                `v1/media/${core.url.encodePathParam(code)}`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.MediaModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/media/{code}");
    }

    /**
     * @param {MailhubApi.UpdateMediaRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.media.updateMedia({
     *         code: "code"
     *     })
     */
    public updateMedia(
        request: MailhubApi.UpdateMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MediaModel> {
        return core.HttpResponsePromise.fromPromise(this.__updateMedia(request, requestOptions));
    }

    private async __updateMedia(
        request: MailhubApi.UpdateMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MediaModel>> {
        const { code, ..._body } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                `v1/media/${core.url.encodePathParam(code)}`,
            ),
            method: "PUT",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(_body, requestOptions?.additionalBodyParameters),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.MediaModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/media/{code}");
    }

    /**
     * @param {MailhubApi.DeleteMediaRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.media.deleteMedia({
     *         code: "code"
     *     })
     */
    public deleteMedia(
        request: MailhubApi.DeleteMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteMedia(request, requestOptions));
    }

    private async __deleteMedia(
        request: MailhubApi.DeleteMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { code } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                `v1/media/${core.url.encodePathParam(code)}`,
            ),
            method: "DELETE",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/v1/media/{code}");
    }

    /**
     * @param {MailhubApi.DownloadMediaRequest} request
     * @param {MediaClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link MailhubApi.BadRequestError}
     * @throws {@link MailhubApi.UnauthorizedError}
     * @throws {@link MailhubApi.ForbiddenError}
     * @throws {@link MailhubApi.NotFoundError}
     * @throws {@link MailhubApi.ConflictError}
     * @throws {@link MailhubApi.InternalServerError}
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.media.downloadMedia({
     *         code: "code"
     *     })
     */
    public downloadMedia(
        request: MailhubApi.DownloadMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__downloadMedia(request, requestOptions));
    }

    private async __downloadMedia(
        request: MailhubApi.DownloadMediaRequest,
        requestOptions?: MediaClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { code } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                `v1/media/${core.url.encodePathParam(code)}/download`,
            ),
            method: "GET",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: undefined, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            switch (_response.error.statusCode) {
                case 400:
                    throw new MailhubApi.BadRequestError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 401:
                    throw new MailhubApi.UnauthorizedError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 403:
                    throw new MailhubApi.ForbiddenError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 404:
                    throw new MailhubApi.NotFoundError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 409:
                    throw new MailhubApi.ConflictError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                case 500:
                    throw new MailhubApi.InternalServerError(
                        _response.error.body as MailhubApi.ApiError,
                        _response.rawResponse,
                    );
                default:
                    throw new errors.MailhubApiError({
                        statusCode: _response.error.statusCode,
                        body: _response.error.body,
                        rawResponse: _response.rawResponse,
                    });
            }
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/media/{code}/download");
    }
}
