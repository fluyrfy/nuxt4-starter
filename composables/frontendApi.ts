import { useCustomApi } from '~/utils/request';

export const frontendApi = () => {
  // POST FormData 帶資料
  const getTechnique = async(obj: { id: string }) => {
    const formData = new FormData()
    formData.append('id', obj.id)
    const ApiObj = {
      method: 'POST' as 'POST',
      url: '/config/technique/get',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json'
    }
    const res = await useCustomApi(ApiObj)
    return res
	}

  // GET 帶資料
  const techniqueGetAll = async() => {
    const formData = new FormData()
    const ApiObj = {
      method: 'GET' as 'GET',
      url: '/config/technique/getAll',
      params: formData,
      contentType: undefined,
      responseTypeText: 'json' as 'json'
    }
    const res = await useCustomApi(ApiObj)
    return res
  }
  return {
    getTechnique,
    techniqueGetAll
  }
}