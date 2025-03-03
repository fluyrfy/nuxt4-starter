import { useCustomApi } from '~/utils/request'

export const frontendApi = () => {
  // 確認帳號登入類型 0代表帳號不存在 5是免密碼登入
  const check_account_exist_and_type = async (obj: { username: string }) => {
    const formData = new FormData()
    formData.append('username', obj.username)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/check_account_exist_and_type',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 登入帳號
  const account_login = async (obj: { username: string; password: string }) => {
    const formData = new FormData()
    formData.append('username', obj.username)
    formData.append('password', obj.password)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/login',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 登出帳號
  const account_logout = async () => {
    const formData = new FormData()
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/logout',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: true,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 開始WebAuthn註冊
  const startWebAuthnRegistration = async (obj: { username: string }) => {
    const formData = new FormData()
    formData.append('username', obj.username)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/webauthn/startRegistration',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  const finishWebAuthnLogin = async (obj: {
    username: string
    credential: string
  }) => {
    const formData = new FormData()
    formData.append('username', obj.username)
    formData.append('credential', obj.credential)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/webauthn/finishLogin',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  const authenticate = async (json: Object) => {
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/account/webauthn/authenticate',
      params: json,
      contentType: 'application/json',
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // (測試) 取得回應
  const monitor_test = async (message: string) => {
    const formData = new FormData()
    formData.append('message', message)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/monitor/test',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: true,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }
  // 取得資料庫提示詞
  const get_guidelines = async () => {
    const id = 1
    const ApiObj = {
      method: 'GET' as 'GET',
      url: '/guidelines/' + id,
      params: undefined,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: true,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }
  // 手動新增提示詞
  const guidelines_create = async (obj: any) => {
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/guidelines',
      params: obj,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }
  // 會話摘要提示詞
  const snapshot_create = async (obj: any) => {
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/snapshot',
      params: obj,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 手動編輯提示詞
  const guidelines_update = async (obj: any, id: any) => {
    const ApiObj = {
      method: 'PUT' as 'PUT',
      url: '/guidelines/' + id,
      params: obj,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 手動刪除提示詞
  const guidelines_delete = async (valUrl: any) => {
    const ApiObj = {
      method: 'DELETE' as 'DELETE',
      url: '/guidelines/' + valUrl,
      params: undefined,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: false,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 獲取當天使用量
  const fetchDailyUsage = async () => {
    const ApiObj = {
      method: 'GET' as 'GET',
      url: '/daily-usage',
      params: undefined,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: true,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  // 獲取每日用量上限數
  const fetchDailyLimit = async () => {
    const ApiObj = {
      method: 'GET' as 'GET',
      url: '/daily-limit',
      params: undefined,
      contentType: undefined,
      responseTypeText: 'json' as 'json',
      auth: true,
    }
    const res = await useCustomApi(ApiObj)
    return res
  }

  return {
    check_account_exist_and_type,
    account_login,
    account_logout,
    startWebAuthnRegistration,
    finishWebAuthnLogin,
    authenticate,
    monitor_test,
    get_guidelines,
    guidelines_create,
    guidelines_update,
    guidelines_delete,
    snapshot_create,
    fetchDailyUsage,
    fetchDailyLimit,
  }
}
