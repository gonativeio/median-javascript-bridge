import { CallbackData, CallbackParams } from '../types/index.js';
import { addCommand, addCommandCallback } from '../utils/index.js';

type SendbirdInitializedData = {
  initialized: boolean;
  appId?: string;
};

type SendbirdSetUserIdParams = {
  userId: string;
  accessToken?: string;
};

type SendbirdUpdateUserInfoParams = {
  nickname?: string;
  profileImageUrl?: string;
};

type SendbirdCreateGroupChannelParams = {
  name: string;
  userIds: string[];
  coverImageUrl?: string;
  customType?: string;
  isDistinct?: boolean;
};

type SendbirdCreateGroupChannelData = CallbackData & {
  channelUrl?: string;
};

type SendbirdPermissionData = {
  granted: boolean;
};

const sendbird = {
  initialize: function (appId: string) {
    return addCommandCallback<CallbackData>('median://sendbird/initialize', { appId });
  },
  isInitialized: function (params: CallbackParams<SendbirdInitializedData>) {
    return addCommandCallback<SendbirdInitializedData>('median://sendbird/isInitialized', params);
  },
  setUserId: function (params: string | SendbirdSetUserIdParams) {
    const data = typeof params === 'string' ? { userId: params } : params;
    return addCommandCallback<CallbackData>('median://sendbird/setUserId', data);
  },
  getUserId: function (params: CallbackParams<{ userId: string }>) {
    return addCommandCallback<{ userId: string }>('median://sendbird/getUserId', params);
  },
  isConnected: function (params: CallbackParams<{ connected: boolean }>) {
    return addCommandCallback<{ connected: boolean }>('median://sendbird/isConnected', params);
  },
  updateUserInfo: function (params: SendbirdUpdateUserInfoParams) {
    return addCommandCallback<CallbackData>('median://sendbird/updateUserInfo', params);
  },
  logout: function (params: CallbackParams<CallbackData>) {
    return addCommandCallback<CallbackData>('median://sendbird/logout', params);
  },
  disconnect: function (params: CallbackParams<CallbackData>) {
    return addCommandCallback<CallbackData>('median://sendbird/disconnect', params);
  },
  showUI: function () {
    addCommand('median://sendbird/showUI');
  },
  createGroupChannel: function (params: SendbirdCreateGroupChannelParams) {
    return addCommandCallback<SendbirdCreateGroupChannelData>('median://sendbird/createGroupChannel', params);
  },
  showChannelUI: function (params: { url: string }) {
    return addCommandCallback<CallbackData>('median://sendbird/showChannelUI', params);
  },
  notificationEnabled: function (params: CallbackParams<SendbirdPermissionData>) {
    return addCommandCallback<SendbirdPermissionData>('median://sendbird/notificationEnabled', params);
  },
  promptNotification: function (params: CallbackParams<SendbirdPermissionData>) {
    return addCommandCallback<SendbirdPermissionData>('median://sendbird/promptNotification', params);
  },
};

export default sendbird;
