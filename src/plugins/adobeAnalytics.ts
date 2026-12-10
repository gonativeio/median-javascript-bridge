import { AdobeAnalytics } from '../types/adobeAnalytics.js';
import { addCommandCallback } from '../utils/index.js';

const adobeAnalytics = {
  trackState: function (params: AdobeAnalytics.TrackStateParams) {
    return addCommandCallback<AdobeAnalytics.Result>('median://adobeAnalytics/trackState', params);
  },
  trackAction: function (params: AdobeAnalytics.TrackActionParams) {
    return addCommandCallback<AdobeAnalytics.Result>('median://adobeAnalytics/trackAction', params);
  },
  getExperienceCloudId: function () {
    return addCommandCallback<AdobeAnalytics.GetExperienceCloudIdResponse>(
      'median://adobeAnalytics/getExperienceCloudId'
    );
  },
  setPrivacyStatus: function (params: AdobeAnalytics.SetPrivacyStatusParams) {
    return addCommandCallback<AdobeAnalytics.Result>('median://adobeAnalytics/setPrivacyStatus', params);
  },
  getPrivacyStatus: function () {
    return addCommandCallback<AdobeAnalytics.GetPrivacyStatusResponse>('median://adobeAnalytics/getPrivacyStatus');
  },
  startAssuranceSession: function (params: AdobeAnalytics.StartAssuranceSessionParams) {
    return addCommandCallback<AdobeAnalytics.Result>('median://adobeAnalytics/startAssuranceSession', params);
  },
};

export default adobeAnalytics;
