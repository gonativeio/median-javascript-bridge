export namespace AdobeAnalytics {
  export type PrivacyStatus = 'optedIn' | 'optedOut' | 'unknown';

  export type ContextData = Record<string, string | number | boolean>;

  export type Result = {
    success: boolean;
    error?: string;
  };

  export type TrackStateParams = {
    state: string;
    contextData?: ContextData;
  };

  export type TrackActionParams = {
    action: string;
    contextData?: ContextData;
  };

  export type GetExperienceCloudIdResponse = {
    ecid: string | null;
  };

  export type SetPrivacyStatusParams = {
    status: PrivacyStatus;
  };

  export type GetPrivacyStatusResponse = {
    status: PrivacyStatus;
  };

  export type StartAssuranceSessionParams = {
    url: string;
  };
}
