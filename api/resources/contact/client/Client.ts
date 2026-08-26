import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import * as MailhubApi from "../../../index.js";

export declare namespace ContactClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class ContactClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<ContactClient.Options>;

    constructor(options: ContactClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetContactsRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.getContacts()
     */
    public getContacts(
        request: MailhubApi.GetContactsRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactModelCursorPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getContacts(request, requestOptions));
    }

    private async __getContacts(
        request: MailhubApi.GetContactsRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactModelCursorPagedResult>> {
        const { search, segmentId, status, sortBy, sortDirection, pageSize, cursor } = request;
        const _queryParams: Record<string, unknown> = {
            search,
            segmentId,
            status: status != null ? status : undefined,
            sortBy,
            sortDirection,
            pageSize,
            cursor,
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
                "v1/contacts",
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
            return {
                data: _response.body as MailhubApi.ContactModelCursorPagedResult,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/contacts");
    }

    /**
     * @param {MailhubApi.CreateContactRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.createContact()
     */
    public createContact(
        request: MailhubApi.CreateContactRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactModel> {
        return core.HttpResponsePromise.fromPromise(this.__createContact(request, requestOptions));
    }

    private async __createContact(
        request: MailhubApi.CreateContactRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactModel>> {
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
                "v1/contacts",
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
            return { data: _response.body as MailhubApi.ContactModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/contacts");
    }

    /**
     * @param {MailhubApi.GetContactRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.getContact({
     *         guid: "guid"
     *     })
     */
    public getContact(
        request: MailhubApi.GetContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactModel> {
        return core.HttpResponsePromise.fromPromise(this.__getContact(request, requestOptions));
    }

    private async __getContact(
        request: MailhubApi.GetContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactModel>> {
        const { guid } = request;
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
                `v1/contacts/${core.url.encodePathParam(guid)}`,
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
            return { data: _response.body as MailhubApi.ContactModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/contacts/{guid}");
    }

    /**
     * @param {MailhubApi.UpdateContactRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.updateContact({
     *         guid: "guid"
     *     })
     */
    public updateContact(
        request: MailhubApi.UpdateContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactModel> {
        return core.HttpResponsePromise.fromPromise(this.__updateContact(request, requestOptions));
    }

    private async __updateContact(
        request: MailhubApi.UpdateContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactModel>> {
        const { guid, ..._body } = request;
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
                `v1/contacts/${core.url.encodePathParam(guid)}`,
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
            return { data: _response.body as MailhubApi.ContactModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "PUT", "/v1/contacts/{guid}");
    }

    /**
     * @param {MailhubApi.DeleteContactRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.deleteContact({
     *         guid: "guid"
     *     })
     */
    public deleteContact(
        request: MailhubApi.DeleteContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteContact(request, requestOptions));
    }

    private async __deleteContact(
        request: MailhubApi.DeleteContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { guid } = request;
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
                `v1/contacts/${core.url.encodePathParam(guid)}`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "DELETE", "/v1/contacts/{guid}");
    }

    /**
     * @param {MailhubApi.BlockContactRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.blockContact({
     *         guid: "guid"
     *     })
     */
    public blockContact(
        request: MailhubApi.BlockContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__blockContact(request, requestOptions));
    }

    private async __blockContact(
        request: MailhubApi.BlockContactRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { guid } = request;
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
                `v1/contacts/${core.url.encodePathParam(guid)}/block`,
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/contacts/{guid}/block");
    }

    /**
     * @param {MailhubApi.BlockContactsByGuidRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.blockContacts()
     */
    public blockContacts(
        request: MailhubApi.BlockContactsByGuidRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__blockContacts(request, requestOptions));
    }

    private async __blockContacts(
        request: MailhubApi.BlockContactsByGuidRequest = {},
        requestOptions?: ContactClient.RequestOptions,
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
                "v1/contacts/block",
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/contacts/block");
    }

    /**
     * @param {MailhubApi.DeleteContactsByGuidRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.deleteContacts()
     */
    public deleteContacts(
        request: MailhubApi.DeleteContactsByGuidRequest = {},
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__deleteContacts(request, requestOptions));
    }

    private async __deleteContacts(
        request: MailhubApi.DeleteContactsByGuidRequest = {},
        requestOptions?: ContactClient.RequestOptions,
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
                "v1/contacts/delete",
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/contacts/delete");
    }

    /**
     * @param {MailhubApi.ImportContactsRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.importContacts({})
     */
    public importContacts(
        request: MailhubApi.ImportContactsRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactImportModel> {
        return core.HttpResponsePromise.fromPromise(this.__importContacts(request, requestOptions));
    }

    private async __importContacts(
        request: MailhubApi.ImportContactsRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactImportModel>> {
        const _body = await core.newFormData();
        if (request.file != null) {
            await _body.appendFile("file", request.file);
        }

        if (request.validateEmailDomain != null) {
            _body.append("validateEmailDomain", request.validateEmailDomain?.toString());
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
                "v1/contacts/import",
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
            return { data: _response.body as MailhubApi.ContactImportModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/v1/contacts/import");
    }

    /**
     * @param {MailhubApi.GetImportJobRequest} request
     * @param {ContactClient.RequestOptions} requestOptions - Request-specific configuration.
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
     *     await client.contact.getImportJob({
     *         jobId: "jobId"
     *     })
     */
    public getImportJob(
        request: MailhubApi.GetImportJobRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactImportJobModel> {
        return core.HttpResponsePromise.fromPromise(this.__getImportJob(request, requestOptions));
    }

    private async __getImportJob(
        request: MailhubApi.GetImportJobRequest,
        requestOptions?: ContactClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactImportJobModel>> {
        const { jobId } = request;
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
                `v1/contacts/import/${core.url.encodePathParam(jobId)}`,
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
            return { data: _response.body as MailhubApi.ContactImportJobModel, rawResponse: _response.rawResponse };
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

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/v1/contacts/import/{jobId}");
    }
}
