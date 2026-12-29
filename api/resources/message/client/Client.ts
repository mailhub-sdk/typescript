import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { mergeAdditionalBodyParameters } from "../../../../core/requestBody.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import type * as MailhubApi from "../../../index.js";

export declare namespace MessageClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class MessageClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<MessageClient.Options>;

    constructor(options: MessageClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {MailhubApi.GetMessagesRequest} request
     * @param {MessageClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.message.getMessages()
     */
    public getMessages(
        request: MailhubApi.GetMessagesRequest = {},
        requestOptions?: MessageClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MessageModelCursorPagedResult> {
        return core.HttpResponsePromise.fromPromise(this.__getMessages(request, requestOptions));
    }

    private async __getMessages(
        request: MailhubApi.GetMessagesRequest = {},
        requestOptions?: MessageClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MessageModelCursorPagedResult>> {
        const { toEmail, campaignId, source, status, from: from_, to, cursor, pageSize } = request;
        const _queryParams: Record<string, unknown> = {
            toEmail,
            campaignId,
            source: source != null ? source : undefined,
            status: status != null ? status : undefined,
            from: from_ != null ? from_ : undefined,
            to: to != null ? to : undefined,
            cursor,
            pageSize,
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
                "messages",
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
                data: _response.body as MailhubApi.MessageModelCursorPagedResult,
                rawResponse: _response.rawResponse,
            };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/messages");
    }

    /**
     * @param {MailhubApi.SendMessageRequest} request
     * @param {MessageClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.message.sendMessage()
     */
    public sendMessage(
        request: MailhubApi.SendMessageRequest = {},
        requestOptions?: MessageClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MessageModel> {
        return core.HttpResponsePromise.fromPromise(this.__sendMessage(request, requestOptions));
    }

    private async __sendMessage(
        request: MailhubApi.SendMessageRequest = {},
        requestOptions?: MessageClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MessageModel>> {
        const { "idempotency-Key": idempotencyKey, ..._body } = request;
        const _authRequest: core.AuthRequest = await this._options.authProvider.getAuthRequest();
        const _headers: core.Fetcher.Args["headers"] = mergeHeaders(
            _authRequest.headers,
            this._options?.headers,
            mergeOnlyDefinedHeaders({ "idempotency-Key": idempotencyKey }),
            requestOptions?.headers,
        );
        const _response = await core.fetcher({
            url: core.url.join(
                (await core.Supplier.get(this._options.baseUrl)) ??
                    (await core.Supplier.get(this._options.environment)),
                "messages",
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
            return { data: _response.body as MailhubApi.MessageModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/messages");
    }

    /**
     * @param {MailhubApi.GetMessageRequest} request
     * @param {MessageClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.message.getMessage({
     *         id: 1000000
     *     })
     */
    public getMessage(
        request: MailhubApi.GetMessageRequest,
        requestOptions?: MessageClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.MessageDetailModel> {
        return core.HttpResponsePromise.fromPromise(this.__getMessage(request, requestOptions));
    }

    private async __getMessage(
        request: MailhubApi.GetMessageRequest,
        requestOptions?: MessageClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.MessageDetailModel>> {
        const { id } = request;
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
                `messages/${core.url.encodePathParam(id)}`,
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
            return { data: _response.body as MailhubApi.MessageDetailModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/messages/{id}");
    }

    /**
     * @param {MessageClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.message.getSendUsage()
     */
    public getSendUsage(
        requestOptions?: MessageClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.SendUsageModel> {
        return core.HttpResponsePromise.fromPromise(this.__getSendUsage(requestOptions));
    }

    private async __getSendUsage(
        requestOptions?: MessageClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.SendUsageModel>> {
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
                "messages/usage",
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
            return { data: _response.body as MailhubApi.SendUsageModel, rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/messages/usage");
    }

    /**
     * @param {MailhubApi.CancelMessageRequest} request
     * @param {MessageClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.message.cancelMessage({
     *         id: 1000000
     *     })
     */
    public cancelMessage(
        request: MailhubApi.CancelMessageRequest,
        requestOptions?: MessageClient.RequestOptions,
    ): core.HttpResponsePromise<void> {
        return core.HttpResponsePromise.fromPromise(this.__cancelMessage(request, requestOptions));
    }

    private async __cancelMessage(
        request: MailhubApi.CancelMessageRequest,
        requestOptions?: MessageClient.RequestOptions,
    ): Promise<core.WithRawResponse<void>> {
        const { id } = request;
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
                `messages/${core.url.encodePathParam(id)}/cancel`,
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
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "POST", "/messages/{id}/cancel");
    }
}
