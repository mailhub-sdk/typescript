import type { BaseClientOptions, BaseRequestOptions } from "../../../../BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "../../../../BaseClient.js";
import { mergeHeaders } from "../../../../core/headers.js";
import * as core from "../../../../core/index.js";
import { handleNonStatusCodeError } from "../../../../errors/handleNonStatusCodeError.js";
import * as errors from "../../../../errors/index.js";
import type * as MailhubApi from "../../../index.js";

export declare namespace ContactFieldClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class ContactFieldClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<ContactFieldClient.Options>;

    constructor(options: ContactFieldClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    /**
     * @param {ContactFieldClient.RequestOptions} requestOptions - Request-specific configuration.
     *
     * @throws {@link errors.MailhubApiError}
     * @throws {@link errors.MailhubApiTimeoutError}
     *
     * @example
     *     await client.contactField.getContactFields()
     */
    public getContactFields(
        requestOptions?: ContactFieldClient.RequestOptions,
    ): core.HttpResponsePromise<MailhubApi.ContactFieldModel[]> {
        return core.HttpResponsePromise.fromPromise(this.__getContactFields(requestOptions));
    }

    private async __getContactFields(
        requestOptions?: ContactFieldClient.RequestOptions,
    ): Promise<core.WithRawResponse<MailhubApi.ContactFieldModel[]>> {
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
                "contact-fields",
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
            return { data: _response.body as MailhubApi.ContactFieldModel[], rawResponse: _response.rawResponse };
        }

        if (_response.error.reason === "status-code") {
            throw new errors.MailhubApiError({
                statusCode: _response.error.statusCode,
                body: _response.error.body,
                rawResponse: _response.rawResponse,
            });
        }

        return handleNonStatusCodeError(_response.error, _response.rawResponse, "GET", "/contact-fields");
    }
}
