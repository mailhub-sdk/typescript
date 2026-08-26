import { CampaignClient } from "./api/resources/campaign/client/Client.js";
import { ContactClient } from "./api/resources/contact/client/Client.js";
import { CustomFieldClient } from "./api/resources/customField/client/Client.js";
import { MediaClient } from "./api/resources/media/client/Client.js";
import { MessageClient } from "./api/resources/message/client/Client.js";
import { SegmentClient } from "./api/resources/segment/client/Client.js";
import { TemplateClient } from "./api/resources/template/client/Client.js";
import type { BaseClientOptions, BaseRequestOptions } from "./BaseClient.js";
import { type NormalizedClientOptionsWithAuth, normalizeClientOptionsWithAuth } from "./BaseClient.js";
import * as core from "./core/index.js";

export declare namespace MailhubApiClient {
    export type Options = BaseClientOptions;

    export interface RequestOptions extends BaseRequestOptions {}
}

export class MailhubApiClient {
    protected readonly _options: NormalizedClientOptionsWithAuth<MailhubApiClient.Options>;
    protected _campaign: CampaignClient | undefined;
    protected _contact: ContactClient | undefined;
    protected _customField: CustomFieldClient | undefined;
    protected _media: MediaClient | undefined;
    protected _message: MessageClient | undefined;
    protected _segment: SegmentClient | undefined;
    protected _template: TemplateClient | undefined;

    constructor(options: MailhubApiClient.Options) {
        this._options = normalizeClientOptionsWithAuth(options);
    }

    public get campaign(): CampaignClient {
        return (this._campaign ??= new CampaignClient(this._options));
    }

    public get contact(): ContactClient {
        return (this._contact ??= new ContactClient(this._options));
    }

    public get customField(): CustomFieldClient {
        return (this._customField ??= new CustomFieldClient(this._options));
    }

    public get media(): MediaClient {
        return (this._media ??= new MediaClient(this._options));
    }

    public get message(): MessageClient {
        return (this._message ??= new MessageClient(this._options));
    }

    public get segment(): SegmentClient {
        return (this._segment ??= new SegmentClient(this._options));
    }

    public get template(): TemplateClient {
        return (this._template ??= new TemplateClient(this._options));
    }

    /**
     * Make a passthrough request using the SDK's configured auth, retry, logging, etc.
     * This is useful for making requests to endpoints not yet supported in the SDK.
     * The input can be a URL string, URL object, or Request object. Relative paths are resolved against the configured base URL.
     *
     * @param {Request | string | URL} input - The URL, path, or Request object.
     * @param {RequestInit} init - Standard fetch RequestInit options.
     * @param {core.PassthroughRequest.RequestOptions} requestOptions - Per-request overrides (timeout, retries, headers, abort signal).
     * @returns {Promise<Response>} A standard Response object.
     */
    public async fetch(
        input: Request | string | URL,
        init?: RequestInit,
        requestOptions?: core.PassthroughRequest.RequestOptions,
    ): Promise<Response> {
        return core.makePassthroughRequest(
            input,
            init,
            {
                baseUrl: this._options.baseUrl ?? this._options.environment,
                headers: this._options.headers,
                timeoutInSeconds: this._options.timeoutInSeconds,
                maxRetries: this._options.maxRetries,
                fetch: this._options.fetch,
                logging: this._options.logging,
                getAuthHeaders: async () => (await this._options.authProvider.getAuthRequest()).headers,
            },
            requestOptions,
        );
    }
}
