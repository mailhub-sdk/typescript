import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as MailhubApi from "../../../index.js";

export declare namespace CampaignClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class CampaignClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<CampaignClient.Options>;

    constructor(options: CampaignClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetCampaignsRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaigns()
     */
    public getCampaigns(
        request: MailhubApi.GetCampaignsRequest = {},
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModelPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaigns(request, requestOptions));
    }

    private async __getCampaigns(
        request: MailhubApi.GetCampaignsRequest = {},
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModelPagedResult>> {
        const { search, status, sortBy, sortDirection, pageSize, pageIndex } = request;
        const _queryParams: Record<string, unknown> = {
            search,
            status: status != null ? status : undefined,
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
                "v1/campaigns",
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
            return { data: _response.body as MailhubApi.CampaignModelPagedResult, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns");
    }

    /**
     * @param {MailhubApi.CreateCampaignByCodeRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.createCampaign()
     */
    public createCampaign(
        request: MailhubApi.CreateCampaignByCodeRequest = {},
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__createCampaign(request, requestOptions));
    }

    private async __createCampaign(
        request: MailhubApi.CreateCampaignByCodeRequest = {},
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                "v1/campaigns",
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
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/campaigns");
    }

    /**
     * @param {MailhubApi.GetCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaign({
     *         code: "code"
     *     })
     */
    public getCampaign(
        request: MailhubApi.GetCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaign(request, requestOptions));
    }

    private async __getCampaign(
        request: MailhubApi.GetCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns/{code}");
    }

    /**
     * @param {MailhubApi.UpdateCampaignByCodeRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.updateCampaign({
     *         code: "code"
     *     })
     */
    public updateCampaign(
        request: MailhubApi.UpdateCampaignByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__updateCampaign(request, requestOptions));
    }

    private async __updateCampaign(
        request: MailhubApi.UpdateCampaignByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}");
    }

    /**
     * @param {MailhubApi.DeleteCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.deleteCampaign({
     *         code: "code"
     *     })
     */
    public deleteCampaign(
        request: MailhubApi.DeleteCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteCampaign(request, requestOptions));
    }

    private async __deleteCampaign(
        request: MailhubApi.DeleteCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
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
                `v1/campaigns/${core.url.encodePathParam(code)}`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/v1/campaigns/{code}");
    }

    /**
     * @param {MailhubApi.PreviewCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.previewCampaign({
     *         code: "code"
     *     })
     */
    public previewCampaign(
        request: MailhubApi.PreviewCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<string> {
        return core.HttpResponsePromise.fromPromise(this.__previewCampaign(request, requestOptions));
    }

    private async __previewCampaign(
        request: MailhubApi.PreviewCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<string>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/preview`,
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
            return { data: _response.body as string, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns/{code}/preview");
    }

    /**
     * @param {MailhubApi.GetCampaignRenderedPreviewByCodeRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.renderCampaignPreview({
     *         code: "code"
     *     })
     */
    public renderCampaignPreview(
        request: MailhubApi.GetCampaignRenderedPreviewByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<string> {
        return core.HttpResponsePromise.fromPromise(this.__renderCampaignPreview(request, requestOptions));
    }

    private async __renderCampaignPreview(
        request: MailhubApi.GetCampaignRenderedPreviewByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<string>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/preview`,
            ),
            method: "POST",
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
            return { data: _response.body as string, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/campaigns/{code}/preview");
    }

    /**
     * @param {MailhubApi.TestCampaignByCodeRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.testCampaign({
     *         code: "code"
     *     })
     */
    public testCampaign(
        request: MailhubApi.TestCampaignByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<boolean> {
        return core.HttpResponsePromise.fromPromise(this.__testCampaign(request, requestOptions));
    }

    private async __testCampaign(
        request: MailhubApi.TestCampaignByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<boolean>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/test`,
            ),
            method: "POST",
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
            return { data: _response.body as boolean, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/campaigns/{code}/test");
    }

    /**
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getRunningCampaignStats()
     */
    public getRunningCampaignStats(
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.RunningCampaignStatsModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getRunningCampaignStats(requestOptions));
    }

    private async __getRunningCampaignStats(
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.RunningCampaignStatsModel[]>> {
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
                "v1/campaigns/stats/running",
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
            return {
                data: _response.body as MailhubApi.RunningCampaignStatsModel[],
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns/stats/running");
    }

    /**
     * @param {MailhubApi.GetCampaignAnalyticsRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaignAnalytics({
     *         code: "code"
     *     })
     */
    public getCampaignAnalytics(
        request: MailhubApi.GetCampaignAnalyticsRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignAnalyticsModel> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaignAnalytics(request, requestOptions));
    }

    private async __getCampaignAnalytics(
        request: MailhubApi.GetCampaignAnalyticsRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignAnalyticsModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/analytics`,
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
            return { data: _response.body as MailhubApi.CampaignAnalyticsModel, rawResponse: _response.rawResponse };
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
            "GET",
            "/v1/campaigns/{code}/analytics",
        );
    }

    /**
     * @param {MailhubApi.GetCampaignActivityRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaignActivity({
     *         code: "code"
     *     })
     */
    public getCampaignActivity(
        request: MailhubApi.GetCampaignActivityRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignActivityPointModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaignActivity(request, requestOptions));
    }

    private async __getCampaignActivity(
        request: MailhubApi.GetCampaignActivityRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignActivityPointModel[]>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/activity`,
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
            return {
                data: _response.body as MailhubApi.CampaignActivityPointModel[],
                rawResponse: _response.rawResponse,
            };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns/{code}/activity");
    }

    /**
     * @param {MailhubApi.GetCampaignLinkStatsRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaignLinkStats({
     *         code: "code"
     *     })
     */
    public getCampaignLinkStats(
        request: MailhubApi.GetCampaignLinkStatsRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignLinkStatModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaignLinkStats(request, requestOptions));
    }

    private async __getCampaignLinkStats(
        request: MailhubApi.GetCampaignLinkStatsRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignLinkStatModel[]>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/link-stats`,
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
            return { data: _response.body as MailhubApi.CampaignLinkStatModel[], rawResponse: _response.rawResponse };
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
            "GET",
            "/v1/campaigns/{code}/link-stats",
        );
    }

    /**
     * @param {MailhubApi.GetCampaignMediaRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.getCampaignMedia({
     *         code: "code"
     *     })
     */
    public getCampaignMedia(
        request: MailhubApi.GetCampaignMediaRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignMediaModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getCampaignMedia(request, requestOptions));
    }

    private async __getCampaignMedia(
        request: MailhubApi.GetCampaignMediaRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignMediaModel[]>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/media`,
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
            return { data: _response.body as MailhubApi.CampaignMediaModel[], rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/campaigns/{code}/media");
    }

    /**
     * @param {MailhubApi.AddCampaignMediaByCodeRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.addCampaignMedia({
     *         code: "code"
     *     })
     */
    public addCampaignMedia(
        request: MailhubApi.AddCampaignMediaByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignMediaModel> {
        return core.HttpResponsePromise.fromPromise(this.__addCampaignMedia(request, requestOptions));
    }

    private async __addCampaignMedia(
        request: MailhubApi.AddCampaignMediaByCodeRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignMediaModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/media`,
            ),
            method: "POST",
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
            return { data: _response.body as MailhubApi.CampaignMediaModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/campaigns/{code}/media");
    }

    /**
     * @param {MailhubApi.RemoveCampaignMediaRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.removeCampaignMedia({
     *         code: "code",
     *         mediaCode: "mediaCode"
     *     })
     */
    public removeCampaignMedia(
        request: MailhubApi.RemoveCampaignMediaRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__removeCampaignMedia(request, requestOptions));
    }

    private async __removeCampaignMedia(
        request: MailhubApi.RemoveCampaignMediaRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { code, mediaCode } = request;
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
                `v1/campaigns/${core.url.encodePathParam(code)}/media/${core.url.encodePathParam(mediaCode)}`,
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

        return handleNonStatusCodeError(
            _response.error,
            _response.rawResponse,
            "DELETE",
            "/v1/campaigns/{code}/media/{mediaCode}",
        );
    }

    /**
     * @param {MailhubApi.ScheduleCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.scheduleCampaign({
     *         code: "code"
     *     })
     */
    public scheduleCampaign(
        request: MailhubApi.ScheduleCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__scheduleCampaign(request, requestOptions));
    }

    private async __scheduleCampaign(
        request: MailhubApi.ScheduleCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/schedule`,
            ),
            method: "PUT",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}/schedule");
    }

    /**
     * @param {MailhubApi.SendCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.sendCampaign({
     *         code: "code"
     *     })
     */
    public sendCampaign(
        request: MailhubApi.SendCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__sendCampaign(request, requestOptions));
    }

    private async __sendCampaign(
        request: MailhubApi.SendCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/send`,
            ),
            method: "PUT",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}/send");
    }

    /**
     * @param {MailhubApi.PauseCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.pauseCampaign({
     *         code: "code"
     *     })
     */
    public pauseCampaign(
        request: MailhubApi.PauseCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__pauseCampaign(request, requestOptions));
    }

    private async __pauseCampaign(
        request: MailhubApi.PauseCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/pause`,
            ),
            method: "PUT",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}/pause");
    }

    /**
     * @param {MailhubApi.CancelCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.cancelCampaign({
     *         code: "code"
     *     })
     */
    public cancelCampaign(
        request: MailhubApi.CancelCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__cancelCampaign(request, requestOptions));
    }

    private async __cancelCampaign(
        request: MailhubApi.CancelCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/cancel`,
            ),
            method: "PUT",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}/cancel");
    }

    /**
     * @param {MailhubApi.CatchUpCampaignRequest} request
     * @param {CampaignClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.campaign.catchUpCampaign({
     *         code: "code"
     *     })
     */
    public catchUpCampaign(
        request: MailhubApi.CatchUpCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.CampaignModel> {
        return core.HttpResponsePromise.fromPromise(this.__catchUpCampaign(request, requestOptions));
    }

    private async __catchUpCampaign(
        request: MailhubApi.CatchUpCampaignRequest,
        requestOptions?: CampaignClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.CampaignModel>> {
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
                `v1/campaigns/${core.url.encodePathParam(code)}/catch-up`,
            ),
            method: "PUT",
            headers: _headers,
            queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
            timeoutMs: (requestOptions?.timeoutInSeconds ?? this._options?.timeoutInSeconds ?? 60) * 1000,
            maxRetries: requestOptions?.maxRetries ?? this._options?.maxRetries,
            abortSignal: requestOptions?.abortSignal,
            fetchFn: this._options?.fetch,
            logging: this._options.logging,
        });
        if (_response.ok) {
            return { data: _response.body as MailhubApi.CampaignModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/campaigns/{code}/catch-up");
    }
}
