import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as MailhubApi from "../../../index.js";

export declare namespace TemplateClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class TemplateClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<TemplateClient.Options>;

    constructor(options: TemplateClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetTemplatesRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.getTemplates()
     */
    public getTemplates(
        request: MailhubApi.GetTemplatesRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.TemplateModelPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getTemplates(request, requestOptions));
    }

    private async __getTemplates(
        request: MailhubApi.GetTemplatesRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.TemplateModelPagedResult>> {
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
                "v1/templates",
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
            return { data: _response.body as MailhubApi.TemplateModelPagedResult, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/templates");
    }

    /**
     * @param {MailhubApi.CreateTemplateRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.createTemplate()
     */
    public createTemplate(
        request: MailhubApi.CreateTemplateRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.TemplateModel> {
        return core.HttpResponsePromise.fromPromise(this.__createTemplate(request, requestOptions));
    }

    private async __createTemplate(
        request: MailhubApi.CreateTemplateRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.TemplateModel>> {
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
                "v1/templates",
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
            return { data: _response.body as MailhubApi.TemplateModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/templates");
    }

    /**
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.getTemplateExpressions()
     */
    public getTemplateExpressions(
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.TemplateExpressionModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getTemplateExpressions(requestOptions));
    }

    private async __getTemplateExpressions(
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.TemplateExpressionModel[]>> {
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
                "v1/templates/meta/expressions",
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
            return { data: _response.body as MailhubApi.TemplateExpressionModel[], rawResponse: _response.rawResponse };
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
            "/v1/templates/meta/expressions",
        );
    }

    /**
     * @param {MailhubApi.GetTemplateRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.getTemplate({
     *         code: "code"
     *     })
     */
    public getTemplate(
        request: MailhubApi.GetTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.TemplateModel> {
        return core.HttpResponsePromise.fromPromise(this.__getTemplate(request, requestOptions));
    }

    private async __getTemplate(
        request: MailhubApi.GetTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.TemplateModel>> {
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
                `v1/templates/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.TemplateModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/templates/{code}");
    }

    /**
     * @param {MailhubApi.UpdateTemplateRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.updateTemplate({
     *         code: "code"
     *     })
     */
    public updateTemplate(
        request: MailhubApi.UpdateTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.TemplateModel> {
        return core.HttpResponsePromise.fromPromise(this.__updateTemplate(request, requestOptions));
    }

    private async __updateTemplate(
        request: MailhubApi.UpdateTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.TemplateModel>> {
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
                `v1/templates/${core.url.encodePathParam(code)}`,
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
            return { data: _response.body as MailhubApi.TemplateModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/templates/{code}");
    }

    /**
     * @param {MailhubApi.DeleteTemplateRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.deleteTemplate({
     *         code: "code"
     *     })
     */
    public deleteTemplate(
        request: MailhubApi.DeleteTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteTemplate(request, requestOptions));
    }

    private async __deleteTemplate(
        request: MailhubApi.DeleteTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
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
                `v1/templates/${core.url.encodePathParam(code)}`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/v1/templates/{code}");
    }

    /**
     * @param {MailhubApi.PreviewTemplateRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.previewTemplate({
     *         code: "code"
     *     })
     */
    public previewTemplate(
        request: MailhubApi.PreviewTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<string> {
        return core.HttpResponsePromise.fromPromise(this.__previewTemplate(request, requestOptions));
    }

    private async __previewTemplate(
        request: MailhubApi.PreviewTemplateRequest,
        requestOptions?: TemplateClient.RequestOptions,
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
                `v1/templates/${core.url.encodePathParam(code)}/preview`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/templates/{code}/preview");
    }

    /**
     * @param {MailhubApi.GetTemplateRenderedPreviewRequest} request
     * @param {TemplateClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.template.renderTemplatePreview()
     */
    public renderTemplatePreview(
        request: MailhubApi.GetTemplateRenderedPreviewRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): core.HttpResponsePromise<string> {
        return core.HttpResponsePromise.fromPromise(this.__renderTemplatePreview(request, requestOptions));
    }

    private async __renderTemplatePreview(
        request: MailhubApi.GetTemplateRenderedPreviewRequest = {},
        requestOptions?: TemplateClient.RequestOptions,
    ): Promise<core.WithRawResponse<string>> {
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
                "v1/templates/preview",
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/templates/preview");
    }
}
