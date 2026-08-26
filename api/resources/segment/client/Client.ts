import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as MailhubApi from "../../../index.js";

export declare namespace SegmentClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class SegmentClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<SegmentClient.Options>;

    constructor(options: SegmentClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetSegmentsRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.getSegments()
     */
    public getSegments(
        request: MailhubApi.GetSegmentsRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SegmentModelPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getSegments(request, requestOptions));
    }

    private async __getSegments(
        request: MailhubApi.GetSegmentsRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SegmentModelPagedResult>> {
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
                "v1/segments",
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
            return { data: _response.body as MailhubApi.SegmentModelPagedResult, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/segments");
    }

    /**
     * @param {MailhubApi.CreateSegmentRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.createSegment()
     */
    public createSegment(
        request: MailhubApi.CreateSegmentRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__createSegment(request, requestOptions));
    }

    private async __createSegment(
        request: MailhubApi.CreateSegmentRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SegmentModel>> {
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
                "v1/segments",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(request, requestOptions?.additionalBodyParameters),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.SegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/segments");
    }

    /**
     * @param {MailhubApi.GetSegmentRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.getSegment({
     *         code: "code"
     *     })
     */
    public getSegment(
        request: MailhubApi.GetSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__getSegment(request, requestOptions));
    }

    private async __getSegment(
        request: MailhubApi.GetSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SegmentModel>> {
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
                `v1/segments/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.SegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/segments/{code}");
    }

    /**
     * @param {MailhubApi.UpdateSegmentRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.updateSegment({
     *         code: "code"
     *     })
     */
    public updateSegment(
        request: MailhubApi.UpdateSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__updateSegment(request, requestOptions));
    }

    private async __updateSegment(
        request: MailhubApi.UpdateSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SegmentModel>> {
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
                `v1/segments/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.SegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/segments/{code}");
    }

    /**
     * @param {MailhubApi.DeleteSegmentRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.deleteSegment({
     *         code: "code"
     *     })
     */
    public deleteSegment(
        request: MailhubApi.DeleteSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteSegment(request, requestOptions));
    }

    private async __deleteSegment(
        request: MailhubApi.DeleteSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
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
                `v1/segments/${core.url.encodePathParam(code)}`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/v1/segments/{code}");
    }

    /**
     * @param {MailhubApi.DeleteSegmentsByCodeRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.deleteSegments()
     */
    public deleteSegments(
        request: MailhubApi.DeleteSegmentsByCodeRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteSegments(request, requestOptions));
    }

    private async __deleteSegments(
        request: MailhubApi.DeleteSegmentsByCodeRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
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
                "v1/segments/delete",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(request, requestOptions?.additionalBodyParameters),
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/segments/delete");
    }

    /**
     * @param {MailhubApi.GetSegmentPreviewRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.previewSegment()
     */
    public previewSegment(
        request: MailhubApi.GetSegmentPreviewRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.PreviewSegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__previewSegment(request, requestOptions));
    }

    private async __previewSegment(
        request: MailhubApi.GetSegmentPreviewRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.PreviewSegmentModel>> {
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
                "v1/segments/preview",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(request, requestOptions?.additionalBodyParameters),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.PreviewSegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/segments/preview");
    }

    /**
     * @param {MailhubApi.GetSegmentsUnionPreviewByCodeRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.previewSegmentsUnion()
     */
    public previewSegmentsUnion(
        request: MailhubApi.GetSegmentsUnionPreviewByCodeRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.PreviewSegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__previewSegmentsUnion(request, requestOptions));
    }

    private async __previewSegmentsUnion(
        request: MailhubApi.GetSegmentsUnionPreviewByCodeRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.PreviewSegmentModel>> {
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
                "v1/segments/preview/union",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(request, requestOptions?.additionalBodyParameters),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.PreviewSegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/segments/preview/union");
    }

    /**
     * @param {MailhubApi.GetSegmentContactsRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.querySegmentContacts()
     */
    public querySegmentContacts(
        request: MailhubApi.GetSegmentContactsRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactModelPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__querySegmentContacts(request, requestOptions));
    }

    private async __querySegmentContacts(
        request: MailhubApi.GetSegmentContactsRequest = {},
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactModelPagedResult>> {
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
                "v1/segments/preview/contacts",
            ),
            method: "POST",
            headers: _headers,
            contentType: "application/json",
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            requestType: "json",
            body: mergeAdditionalBodyParameters(request, requestOptions?.additionalBodyParameters),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.ContactModelPagedResult, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "POST",
            "/v1/segments/preview/contacts",
        );
    }

    /**
     * @param {MailhubApi.SyncSegmentRequest} request
     * @param {SegmentClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.segment.syncSegment({
     *         code: "code"
     *     })
     */
    public syncSegment(
        request: MailhubApi.SyncSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SegmentModel> {
        return core.HttpResponsePromise.fromPromise(this.__syncSegment(request, requestOptions));
    }

    private async __syncSegment(
        request: MailhubApi.SyncSegmentRequest,
        requestOptions?: SegmentClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SegmentModel>> {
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
                `v1/segments/${core.url.encodePathParam(code)}/sync`,
            ),
            method: "POST",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.SegmentModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/segments/{code}/sync");
    }
}
